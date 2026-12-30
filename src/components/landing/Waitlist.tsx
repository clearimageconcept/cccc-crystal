import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2, AlertCircle, Check, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import {
  SiGoogleads,
  SiMeta,
  SiTiktok,
  SiPinterest,
  SiReddit,
  SiSnapchat,
  SiX,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { joinWaitlist, requestDemo } from "@/lib/waitlist.functions";
import { SectionHeader } from "./Sections";
import { trackFieldFocus, trackWaitlistSubmit, trackCta } from "@/lib/analytics";
import { referralAttribution } from "@/lib/referrals";
import { ReferralShare } from "./ReferralShare";

const platforms: { name: string; icon: React.ReactNode }[] = [
  { name: "Google Ads", icon: <SiGoogleads /> },
  { name: "Meta Ads", icon: <SiMeta /> },
  { name: "TikTok Ads", icon: <SiTiktok /> },
  { name: "LinkedIn Ads", icon: <FaLinkedin /> },
  { name: "Pinterest Ads", icon: <SiPinterest /> },
  { name: "Reddit Ads", icon: <SiReddit /> },
  { name: "Snapchat Ads", icon: <SiSnapchat /> },
  { name: "X (Twitter)", icon: <SiX /> },
];
const businessTypes = ["Agency", "E-commerce", "SaaS", "Small business", "Startup", "Freelancer", "Individual", "Other"];
const budgets = ["Under $1k / mo", "$1k to $5k", "$5k to $20k", "$20k to $100k", "$100k+"];

type Stage = "form" | "success" | "demo_success";

export function Waitlist() {
  const submit = useServerFn(joinWaitlist);
  const submitDemo = useServerFn(requestDemo);
  const signupMutation = useMutation({ mutationFn: submit });
  const demoMutation = useMutation({ mutationFn: submitDemo });
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [stage, setStage] = useState<Stage>("form");
  const [message, setMessage] = useState<string>("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [signupId, setSignupId] = useState<string | null>(null);
  const [referralCode, setReferralCode] = useState("");
  const [confirmationToken, setConfirmationToken] = useState("");
  const [demoLoading, setDemoLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(true);

  function togglePlatform(p: string) {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage("");
    trackWaitlistSubmit("attempt", { platforms: selectedPlatforms.length });
    const fd = new FormData(e.currentTarget);
    const data = {
      first_name: String(fd.get("first_name") ?? ""),
      last_name: String(fd.get("last_name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      company: String(fd.get("company") ?? ""),
      job_title: String(fd.get("job_title") ?? ""),
      country: String(fd.get("country") ?? ""),
      business_type: String(fd.get("business_type") ?? ""),
      monthly_ad_budget: String(fd.get("monthly_ad_budget") ?? ""),
      preferred_platform: selectedPlatforms,
      biggest_challenge: String(fd.get("biggest_challenge") ?? ""),
      receive_updates: fd.get("receive_updates") === "on",
      early_tester: fd.get("early_tester") === "on",
      ...referralAttribution(window.location.search),
    };

    try {
      const res = await signupMutation.mutateAsync({ data });
      if (res.ok) {
        setStage("success");
        setState("idle");
        setSignupId(res.id);
        setReferralCode(res.referralCode);
        setConfirmationToken(res.confirmationToken);
        toast.success("You're on the waitlist. Check your inbox.");
        trackWaitlistSubmit("success", { platforms: selectedPlatforms.length });
        window.__lovableEvents?.track?.("project.waitlist_signup", { channel: res.referralChannel, referred: res.referred });
      } else {
        setState("error");
        setMessage(res.message);
        toast.error(res.message);
        trackWaitlistSubmit("error", { code: res.code });
      }
    } catch (err) {
      setState("error");
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setMessage("Something went wrong. Please try again.");
      toast.error("Network error. Please try again.");
      trackWaitlistSubmit("error", { code: "exception", detail: msg });
    }
  }

  async function onRequestDemo() {
    if (!signupId || demoLoading) return;
    setDemoLoading(true);
    trackCta("request_demo", "waitlist_success");
    try {
      const res = await demoMutation.mutateAsync({ data: { id: signupId, token: confirmationToken } });
      if (res.ok) {
        setStage("demo_success");
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("Couldn't submit request. Please try again.");
    } finally {
      setDemoLoading(false);
    }
  }

  return (
    <section id="waitlist" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader
          eyebrow="Join the waitlist"
          title={<>Be first to <span className="gradient-text">predict smarter.</span></>}
          desc="Join 2,000+ marketers waiting for launch. Early access members get priority onboarding and founding member pricing."
        />

        <div className="relative">
          <div className="relative rounded-3xl border border-border bg-white p-6 md:p-8 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.2)]">
            {stage === "demo_success" ? (
              <SuccessBlock
                title="You're on the exclusive demo list."
                body="Thanks. We'll email you the private CIROAS walkthrough as soon as it's ready."
              />
            ) : stage === "success" ? (
              <div>
                <SuccessBlock
                  title="You're on the list."
                  body="We'll keep you updated as we build the Advertising Decision Platform. Early access spots go out in waves."
                />

                {showDemo && (
                  <div className="mt-8 relative border-t border-border pt-8 pb-2">
                    <button
                      onClick={() => setShowDemo(false)}
                      className="absolute right-0 top-4 rounded-full p-1.5 text-button-blue transition"
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <h3 className="pr-8 font-display text-3xl font-semibold leading-tight">
                      Want a sneak peek?
                    </h3>
                    <h4 className="mt-2 font-display text-xl font-semibold text-slate-900">
                      Request access to the CIROAS Demo.
                    </h4>
                    <p className="mt-2 text-sm text-slate-600">
                      We're currently preparing an exclusive product walkthrough.
                      We'll send it to your email as soon as it's available.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setShowDemo(false)}
                        className="btn-primary rounded-full px-5 py-2.5 text-sm font-medium"
                      >
                        Close
                      </button>
                      <button
                        onClick={onRequestDemo}
                        disabled={demoLoading}
                        className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {demoLoading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting…
                          </>
                        ) : (
                          "Request Demo Access"
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="First name" name="first_name" required />
                  <Field label="Last name" name="last_name" required />
                </div>

                <label className="block">
                  <span className="flex items-center justify-between text-sm">
                    <span className="text-foreground font-semibold">Email <span className="text-primary">(required)</span></span>
                    <span className="text-[11px] text-muted-foreground">Work email or Personal welcome.</span>
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                    onFocus={() => trackFieldFocus("email", "waitlist")}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl bg-white border border-border px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition"
                  />
                </label>

                <Field
                  label="Mobile number"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+1 555 123 4567"
                  pattern="[+]?[\d\s()-]{7,20}"
                  inputMode="tel"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Company (optional)" name="company" />
                  <Field label="Job title (optional)" name="job_title" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Country" name="country" />
                  <Select label="I am a…" name="business_type" options={businessTypes} />
                </div>
                <Select label="Monthly ad budget" name="monthly_ad_budget" options={budgets} />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-800 font-medium">Preferred platforms</span>
                    <span className="text-[11px] text-muted-foreground">Select one or more</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {platforms.map((p) => {
                      const active = selectedPlatforms.includes(p.name);
                      return (
                        <button
                          key={p.name}
                          type="button"
                          aria-pressed={active}
                          onClick={() => { togglePlatform(p.name); trackCta(`platform:${p.name}`, "waitlist"); }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                            active
                              ? "border-ink bg-ink text-white"
                              : "border-border bg-white text-ink hover:border-ink"
                          }`}
                        >
                          {active ? <Check className="h-3 w-3" /> : <span className="text-sm">{p.icon}</span>}
                          {p.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block">
                  <span className="text-sm text-slate-800 font-medium">Biggest marketing challenge</span>
                  <textarea
                    name="biggest_challenge"
                    rows={3}
                    onFocus={() => trackFieldFocus("biggest_challenge", "waitlist")}
                    className="mt-1.5 w-full rounded-xl bg-white border border-border px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition"
                    placeholder="What's holding your ad performance back?"
                  />
                </label>

                <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
                  <label className="flex items-start gap-3 text-sm text-slate-700 select-none cursor-pointer">
                    <input type="checkbox" name="early_tester" className="mt-0.5 h-4 w-4 rounded border-border accent-violet-600" />
                    <span>
                      <span className="font-medium text-slate-900">Request to be an Early Tester</span>{" "}
                      <span className="text-muted-foreground">(optional). Priority beta invite when spots open.</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-3 text-sm text-muted-foreground select-none cursor-pointer">
                    <input type="checkbox" name="receive_updates" defaultChecked className="mt-0.5 h-4 w-4 rounded border-border accent-violet-600" />
                    Send me product updates and launch news.
                  </label>
                </div>

                {state === "error" && (
                  <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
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
            {stage !== "form" && signupId && referralCode && confirmationToken && <ReferralShare id={signupId} code={referralCode} token={confirmationToken} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex flex-col items-center text-center py-8">
      <svg className="signup-checkmark h-20 w-20 text-button-blue" viewBox="0 0 80 80" role="img" aria-label="Signup confirmed">
        <circle className="signup-checkmark-ring" cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="3" pathLength="1" />
        <path className="signup-checkmark-tick" d="M24 40L35 51L56 29" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      </svg>
      <h3 className="mt-4 font-display text-2xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-muted-foreground max-w-md">{body}</p>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  pattern,
  inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  pattern?: string;
  inputMode?: "tel" | "email" | "text" | "numeric";
}) {
  return (
    <label className="block">
      <span className="text-sm text-slate-800 font-medium">{label}{required && <span className="text-primary font-semibold"> (required)</span>}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        pattern={pattern}
        inputMode={inputMode}
        onFocus={() => trackFieldFocus(name, "waitlist")}
        className="mt-1.5 w-full rounded-xl bg-white border border-border px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition"
      />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-800 font-medium">{label}</span>
      <select
        name={name}
        defaultValue=""
        onFocus={() => trackFieldFocus(name, "waitlist")}
        className="mt-1.5 w-full rounded-xl bg-white border border-border px-4 py-3 text-sm text-slate-900 outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 transition"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
