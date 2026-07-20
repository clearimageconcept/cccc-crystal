import { ArrowRight, TrendingUp, DollarSign, Target } from "lucide-react";
import { DashboardMock } from "./DashboardMock";
import { PhoneMock } from "./PhoneMock";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-32 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          Early access open — 2,000+ marketers waiting
        </div>

        <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
          Stop guessing your <br />
          <span className="gradient-text animate-gradient bg-[linear-gradient(90deg,#fff,oklch(0.7_0.22_290),oklch(0.68_0.19_250),#fff)] bg-clip-text text-transparent">
            ad budget.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-6 duration-1000">
          Know exactly how much to spend before launching your next campaign.
          AI-powered forecasting for ROAS, CPA, revenue and profit — with
          confidence, on every platform.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-in fade-in duration-1000">
          <a
            href="#waitlist"
            className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Join the Waitlist
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#how"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm text-foreground/90 hover:text-foreground hover:bg-white/[0.06] transition"
          >
            See how it works
          </a>
        </div>

        {/* Showcase: laptop + phone with floating cards in front */}
        <div className="relative mt-20 lg:mt-24">
          {/* Aurora glow behind */}
          <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-r from-violet/40 via-primary/30 to-cyan/40 blur-3xl opacity-60" />

          <div className="relative mx-auto max-w-5xl">
            {/* Laptop mock */}
            <div className="relative animate-in fade-in zoom-in-95 duration-1000">
              <DashboardMock />
              {/* Laptop base */}
              <div className="mx-auto -mt-1 h-3 w-[92%] rounded-b-2xl bg-gradient-to-b from-white/10 to-white/[0.02] border-x border-b border-white/10" />
              <div className="mx-auto mt-1 h-1.5 w-[40%] rounded-full bg-white/5" />
            </div>

            {/* Floating cards positioned in front of the laptop screen */}
            <div className="absolute -top-4 -left-4 md:-left-10 z-20 animate-float">
              <StatCard
                label="Predicted ROAS"
                value="4.2x"
                sub="+18% accuracy"
                subTone="up"
                accent="violet"
              />
            </div>

            <div className="absolute top-1/3 -right-4 md:-right-10 z-20 animate-float-slow">
              <StatCard
                label="Est. CPC"
                value="$1.24"
                sub="Optimal"
                subTone="down"
                accent="cyan"
              />
            </div>

            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 z-20 animate-float">
              <StatCard
                label="Target ROI"
                value="340%"
                progress={78}
                accent="primary"
              />
            </div>

            {/* Phone mock — right side, overlapping */}
            <div className="hidden md:block absolute -bottom-16 -right-10 lg:-right-20 z-30 animate-in fade-in slide-in-from-right-10 duration-1000">
              <PhoneMock />
            </div>
          </div>

          {/* Mobile phone (stacked under on small) */}
          <div className="mt-10 md:hidden flex justify-center">
            <PhoneMock />
          </div>
        </div>

        {/* Trust bar */}
        <div className="mt-24 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
          <span>Google Ads</span>
          <span>Meta</span>
          <span>TikTok</span>
          <span>LinkedIn</span>
          <span>Pinterest</span>
          <span>Reddit</span>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  sub,
  subTone,
  progress,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  subTone?: "up" | "down";
  progress?: number;
  accent: "violet" | "cyan" | "primary";
}) {
  const ring =
    accent === "violet"
      ? "border-violet/40 shadow-[0_20px_60px_-20px_var(--violet)]"
      : accent === "cyan"
      ? "border-cyan/40 shadow-[0_20px_60px_-20px_var(--cyan)]"
      : "border-primary/40 shadow-[0_20px_60px_-20px_var(--primary)]";
  return (
    <div
      className={`glass-strong rounded-2xl border ${ring} px-5 py-4 min-w-[180px] text-left backdrop-blur-2xl`}
    >
      <div className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1.5 font-display text-3xl font-semibold text-white leading-none">
        {value}
      </div>
      {sub && (
        <div
          className={`mt-2 text-xs font-medium ${
            subTone === "down" ? "text-cyan" : "text-emerald-400"
          }`}
        >
          {subTone === "up" ? "↑" : "↓"} {sub}
        </div>
      )}
      {typeof progress === "number" && (
        <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet to-cyan"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
