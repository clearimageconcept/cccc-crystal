import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const waitlistSchema = z.object({
  first_name: z.string().trim().min(1, "First name required").max(80),
  last_name: z.string().trim().min(1, "Last name required").max(80),
  email: z.string().trim().toLowerCase().email("Invalid email").max(255),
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
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;

function isNewKey(v: string) {
  return v.startsWith("sb_publishable_") || v.startsWith("sb_secret_");
}

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => waitlistSchema.parse(data))
  .handler(async ({ data }) => {
    const url = process.env.SUPABASE_URL!;
    const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
    const supabase = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (isNewKey(key) && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email,
      company: data.company || null,
      job_title: data.job_title || null,
      country: data.country || null,
      business_type: data.business_type || null,
      monthly_ad_budget: data.monthly_ad_budget || null,
      preferred_platform: data.preferred_platform || null,
      biggest_challenge: data.biggest_challenge || null,
      receive_updates: data.receive_updates,
    };

    const { error } = await (supabase.from as any)("waitlist").insert(payload);
    if (error) {
      if (error.code === "23505") {
        return { ok: false as const, code: "duplicate" as const, message: "This email is already on the waitlist." };
      }
      console.error("waitlist insert error", error);
      return { ok: false as const, code: "error" as const, message: "Something went wrong. Please try again." };
    }
    return { ok: true as const };
  });
