import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { shareChannels } from "./referrals";

/* -------------------------------------------------------------------------- */
/*  Validation                                                                */
/* -------------------------------------------------------------------------- */

const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;

const waitlistSchema = z.object({
  first_name: z.string().trim().min(1, "First name required").max(80),
  last_name: z.string().trim().min(1, "Last name required").max(80),
  email: z.string().trim().toLowerCase().email("Invalid email").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number required")
    .max(20)
    .regex(phoneRegex, "Invalid phone number"),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  job_title: z.string().trim().max(120).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  business_type: z.string().trim().max(80).optional().or(z.literal("")),
  monthly_ad_budget: z.string().trim().max(80).optional().or(z.literal("")),
  preferred_platform: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => {
      if (!v) return "";
      if (Array.isArray(v)) return v.join(", ").slice(0, 400);
      return v.slice(0, 400);
    }),
  biggest_challenge: z.string().trim().max(1000).optional().or(z.literal("")),
  receive_updates: z.boolean().default(true),
  early_tester: z.boolean().default(false),
  referral_code: z.string().uuid().or(z.literal("")).default(""),
  referral_channel: z.enum([...shareChannels, "direct", "other"]).default("direct"),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

/* -------------------------------------------------------------------------- */
/*  Email templates (kept simple, brand consistent)                           */
/* -------------------------------------------------------------------------- */

function welcomeEmailHtml(firstName: string, earlyTester: boolean) {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#f7f7fb;font-family:Inter,Arial,sans-serif;color:#0f172a">
  <div style="max-width:560px;margin:0 auto;padding:32px 20px">
    <div style="text-align:center;margin-bottom:24px">
      <div style="display:inline-block;padding:12px 20px;background:linear-gradient(135deg,#8b5cf6,#3b82f6);color:#fff;border-radius:14px;font-weight:700;letter-spacing:0.02em">CIROAS</div>
    </div>
    <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:20px;padding:32px 28px">
      <h1 style="margin:0 0 12px;font-size:22px;font-weight:600">Welcome to the CIROAS waitlist, ${firstName}.</h1>
      <p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#334155">
        Thank you for joining. We're building the <strong>Advertising Decision Platform</strong>
        that lets you know before you spend. Predict ROAS, CPA, revenue and profit for every
        campaign across Google, Meta, TikTok, LinkedIn and more, all before launch.
      </p>
      <p style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#334155">
        We'll email you updates as we get closer to launch, and beta invitations will be
        sent to selected <strong>Early Testers</strong> in waves.
      </p>
      ${
        earlyTester
          ? `<div style="margin:18px 0;padding:14px 16px;border-radius:12px;background:#f5f3ff;border:1px solid #ddd6fe;color:#5b21b6;font-size:14px">
              You've opted in as an Early Tester. We'll prioritize your invite when spots open.
            </div>`
          : ""
      }
      <p style="margin:20px 0 0;font-size:13px;color:#64748b">
        Questions? Just reply to this email.
      </p>
    </div>
    <p style="margin:16px 0 0;text-align:center;font-size:12px;color:#94a3b8">
      © ${new Date().getFullYear()} CIROAS. Make smarter advertising decisions before you spend.
    </p>
  </div>
  </body></html>`;
}

function adminNotifyHtml(row: {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  early_tester: boolean;
  joined_at: string;
}) {
  return `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;color:#0f172a;padding:20px">
    <h2 style="margin:0 0 12px">New CIROAS Waitlist Signup</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
      <tr><td><b>Name</b></td><td>${row.first_name} ${row.last_name}</td></tr>
      <tr><td><b>Email</b></td><td>${row.email}</td></tr>
      <tr><td><b>Phone</b></td><td>${row.phone}</td></tr>
      <tr><td><b>Early Tester</b></td><td>${row.early_tester ? "Yes" : "No"}</td></tr>
      <tr><td><b>Signup</b></td><td>${new Date(row.joined_at).toUTCString()}</td></tr>
    </table>
  </body></html>`;
}

async function sendResendEmail(to: string, subject: string, html: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[waitlist] RESEND_API_KEY missing, skipping email to", to);
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "CIROAS <onboarding@resend.dev>",
        to,
        subject,
        html,
      }),
    });
    if (!res.ok) {
      console.error("[waitlist] resend send failed", res.status, await res.text().catch(() => ""));
    }
  } catch (err) {
    console.error("[waitlist] resend send exception", err);
  }
}

/* -------------------------------------------------------------------------- */
/*  Server functions                                                          */
/* -------------------------------------------------------------------------- */

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => waitlistSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const referral = data.referral_code
      ? await supabaseAdmin.from("waitlist").select("id").eq("referral_code", data.referral_code).maybeSingle()
      : null;
    if (referral?.error) return { ok: false as const, code: "error" as const, message: "Please try joining again in a moment." };
    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      phone: data.phone,
      company: data.company || null,
      job_title: data.job_title || null,
      country: data.country || null,
      business_type: data.business_type || null,
      monthly_ad_budget: data.monthly_ad_budget || null,
      preferred_platform: data.preferred_platform || null,
      biggest_challenge: data.biggest_challenge || null,
      receive_updates: data.receive_updates,
      early_tester: data.early_tester,
      status: "waitlist" as const,
      referred_by: referral?.data?.id ?? null,
      referral_channel: referral?.data ? data.referral_channel : "direct",
    };

    const { data: inserted, error } = await supabaseAdmin
      .from("waitlist")
      .insert(payload as never)
      .select("id, first_name, last_name, email, phone, early_tester, joined_at, referral_code, confirmation_token")
      .single();

    if (error) {
      if ((error as { code?: string }).code === "23505") {
        return {
          ok: false as const,
          code: "duplicate" as const,
          message: "This email is already on the waitlist.",
        };
      }
      console.error("waitlist insert error", error);
      return {
        ok: false as const,
        code: "error" as const,
        message: "Something went wrong. Please try again.",
      };
    }

    const row = inserted as {
      id: string;
      first_name: string;
      last_name: string;
      email: string;
      phone: string;
      early_tester: boolean;
      joined_at: string;
      referral_code: string;
      confirmation_token: string;
    };

    // Fire and forget: emails should never break the signup response.
    await Promise.allSettled([
      sendResendEmail(
        row.email,
        "Welcome to the CIROAS Waitlist",
        welcomeEmailHtml(row.first_name, row.early_tester),
      ),
      sendResendEmail(
        "clearimageconcept@gmail.com",
        "New CIROAS Waitlist Signup",
        adminNotifyHtml(row),
      ),
    ]);

    return { ok: true as const, id: row.id, referralCode: row.referral_code, confirmationToken: row.confirmation_token, referralChannel: payload.referral_channel, referred: Boolean(payload.referred_by) };
  });

export const requestDemo = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ id: z.string().uuid(), token: z.string().uuid() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: updated, error } = await supabaseAdmin
      .from("waitlist")
      .update({
        demo_requested: true,
        demo_requested_at: new Date().toISOString(),
      } as never)
      .eq("id", data.id)
      .eq("confirmation_token", data.token)
      .select("id").maybeSingle();

    if (error || !updated) {
      console.error("demo request error", error);
      return { ok: false as const, message: "Couldn't submit request. Please try again." };
    }
    return { ok: true as const };
  });

export const recordReferralShare = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid(), token: z.string().uuid(), channel: z.enum(shareChannels) }).parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: owner, error: lookupError } = await supabaseAdmin.from("waitlist").select("id").eq("id", data.id).eq("confirmation_token", data.token).maybeSingle();
    if (lookupError || !owner) return { ok: false as const };
    const { error } = await supabaseAdmin.from("referral_shares").insert({ waitlist_id: owner.id, channel: data.channel });
    return { ok: !error };
  });
