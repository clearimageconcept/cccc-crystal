import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdminRole } from "./admin-access";

const requireAdmin = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
  const { data, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  assertAdminRole(data, error);
  return next();
});

export const getWeeklyReports = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.from("waitlist_weekly_reports").select("week_start,week_end,status,metrics,summary,generated_at,model").order("week_start", { ascending: false }).limit(12);
    if (error) throw new Error("We couldn't load weekly summaries. Please try again.");
    return data;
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