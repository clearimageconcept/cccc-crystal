import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { joinWaitlist } from "@/lib/waitlist.functions";
import { SectionHeader } from "./Sections";

const platforms = ["Google Ads", "Meta Ads", "TikTok Ads", "LinkedIn Ads", "Pinterest Ads", "Reddit Ads", "Snapchat Ads", "X (Twitter)"];
const businessTypes = ["Agency", "E-commerce", "SaaS", "Small business", "Startup", "Freelancer", "Other"];
const budgets = ["<$1k / mo", "$1k – $5k", "$5k – $20k", "$20k – $100k", "$100k+"];

export function Waitlist() {
  const submit = useServerFn(joinWaitlist);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    const fd = new FormData(e.currentTarget);
    const data = {
      first_name: String(fd.get("first_name") ?? ""),
      last_name: String(fd.get("last_name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      job_title: String(fd.get("job_title") ?? ""),
      country: String(fd.get("country") ?? ""),
      business_type: String(fd.get("business_type") ?? ""),
      monthly_ad_budget: String(fd.get("monthly_ad_budget") ?? ""),
      preferred_platform: String(fd.get("preferred_platform") ?? ""),
      biggest_challenge: String(fd.get("biggest_challenge") ?? ""),
      receive_updates: fd.get("receive_updates") === "on",
    };

    try {
      const res = await submit({ data });
      if (res.ok) {
        setState("success");
      } else {
        setState("error");
        setMessage(res.message);
      }
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="waitlist" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader
          eyebrow="Join the waitlist"
          title={<>Be first to <span className="gradient-text">forecast smarter.</span></>}
          desc="Join 2,000+ marketers waiting for launch. Early-access members get priority onboarding and founding-member pricing."
        />

        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-primary/30 to-cyan/30 blur-2xl opacity-60 pointer-events-none" />
          <div className="glass-strong relative rounded-3xl p-6 md:p-8">
            {state === "success" ? (
              <div className="flex flex-col items-center text-center py-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan/20 text-cyan">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold">You're on the list.</h3>
                <p className="mt-2 text-muted-foreground max-w-md">
                  We'll email you before public launch. Watch your inbox — early access spots go out in waves.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="First name *" name="first_name" required />
                  <Field label="Last name *" name="last_name" required />
                </div>
                <Field label="Work email *" name="email" type="email" required />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Company" name="company" />
                  <Field label="Job title" name="job_title" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Country" name="country" />
                  <Select label="Business type" name="business_type" options={businessTypes} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select label="Monthly ad budget" name="monthly_ad_budget" options={budgets} />
                  <Select label="Preferred platform" name="preferred_platform" options={platforms} />
                </div>
                <label className="block">
                  <span className="text-sm text-muted-foreground">Biggest marketing challenge</span>
                  <textarea
                    name="biggest_challenge"
                    rows={3}
                    className="mt-1.5 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-white/[0.05] transition"
                    placeholder="What's holding your ad performance back?"
                  />
                </label>

                <label className="flex items-start gap-3 text-sm text-muted-foreground select-none cursor-pointer">
                  <input
                    type="checkbox"
                    name="receive_updates"
                    defaultChecked
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 accent-primary"
                  />
                  Send me product updates and launch news.
                </label>

                {state === "error" && (
                  <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    {message || "Something went wrong."}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="btn-primary w-full rounded-xl px-6 py-3.5 text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {state === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Joining…
                    </>
                  ) : (
                    "Join Waitlist"
                  )}
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  Join 2,000+ marketers waiting for launch.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-white/[0.05] transition"
      />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm text-muted-foreground">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="mt-1.5 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm outline-none focus:border-primary/60 focus:bg-white/[0.05] transition"
      >
        <option value="" className="bg-background">Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-background">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
