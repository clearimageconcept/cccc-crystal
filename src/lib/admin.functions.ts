import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdminRole, assertDashboardAccess } from "./admin-access";

import { viewerEmailSchema } from "./dashboard-viewers";
import { dashboardOverviewSchema, dashboardReportsSchema } from "./dashboard-overview";

const requireAdmin = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
  const { data, error } = await context.supabase.rpc("is_waitlist_owner");
  assertAdminRole(data, error);
  return next();
});

const requireDashboard = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
  const { data, error } = await context.supabase.rpc("can_view_dashboard");
  assertDashboardAccess(data, error);
  return next();
});

export const getDashboardAccess = createServerFn({ method: "GET" })
  .middleware([requireDashboard])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("is_waitlist_owner");
    if (error) throw new Error("We couldn't check dashboard access.");
    if (!data) return { canManage: false, viewers: [] };
    const result = await context.supabase.from("dashboard_viewers").select("email,created_at").order("email").limit(1000);
    if (result.error) throw new Error("We couldn't load viewer access.");
    return { canManage: true, viewers: result.data };
  });

export const addDashboardViewer = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => viewerEmailSchema.parse(data))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("dashboard_viewers").upsert({ email: data.email, invited_by: context.userId }, { onConflict: "email", ignoreDuplicates: true });
    if (error) throw new Error("We couldn't add this viewer. Please try again.");
    return { email: data.email };
  });

export const removeDashboardViewer = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => viewerEmailSchema.parse(data))
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase.from("dashboard_viewers").delete().eq("email", data.email);
    if (error) throw new Error("We couldn't remove this viewer. Please try again.");
    return { email: data.email };
  });

export const getWeeklyReports = createServerFn({ method: "GET" })
  .middleware([requireDashboard])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("dashboard_weekly_reports");
    if (error) throw new Error("We couldn't load weekly summaries. Please try again.");
    return dashboardReportsSchema.parse(data);
  });

export const getDashboardOverview = createServerFn({ method: "GET" })
  .middleware([requireDashboard])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("waitlist_overview");
    if (error) throw new Error("We couldn't load the waitlist overview. Please try again.");
    return dashboardOverviewSchema.parse(data);
  });

export const createWeeklyReport = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .handler(async () => {
    try {
      const { generateWeeklyReport } = await import("./weekly-summary.server");
      return await generateWeeklyReport(new Date().toISOString());
    } catch {
      return { status: "unavailable" };
    }
  });

export const getAdminWaitlist = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => z.object({ page: z.number().int().min(1).max(100000).default(1), filter: z.enum(["all", "early", "demo"]).default("all"), q: z.string().trim().max(100).default("") }).parse(data))
  .handler(async ({ context, data }) => {
    const pageSize = 25;
    const offset = (data.page - 1) * pageSize;
    const query = () => {
      let request = context.supabase.from("waitlist").select("id,first_name,last_name,email,phone,company,country,early_tester,demo_requested,demo_requested_at,joined_at,status,referral_channel,referred_by", { count: "exact" }).order("joined_at", { ascending: false }).order("id", { ascending: false });
      if (data.filter === "early") request = request.eq("early_tester", true);
      if (data.filter === "demo") request = request.eq("demo_requested", true);
      if (data.q) request = request.ilike("email", `%${data.q.replace(/[%_\\]/g, "")}%`);
      return request;
    };
    const first = await query().range(offset, offset + pageSize - 1);
    if (first.error) throw new Error("We couldn't load the waitlist. Please try again.");
    const rows = first.data ?? [];
    const total = first.count ?? 0;
    while (rows.length < pageSize && offset + rows.length < total) {
      const next = await query().range(offset + rows.length, offset + pageSize - 1);
      if (next.error) throw new Error("We couldn't load the waitlist. Please try again.");
      if (!next.data?.length) break;
      rows.push(...next.data);
    }
    const { data: summary, error } = await context.supabase.rpc("waitlist_summary");
    if (error) throw new Error("We couldn't load referral totals. Please try again.");
    return { rows, total, summary: z.object({ total: z.number(), early_testers: z.number(), demo_requests: z.number(), channels: z.array(z.object({ channel: z.string(), signups: z.number(), referred_signups: z.number() })), shares: z.array(z.object({ channel: z.string(), shares: z.number() })) }).parse(summary) };
  });