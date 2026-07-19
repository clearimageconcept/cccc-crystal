import { ArrowRight, PlayCircle, TrendingUp, Target, DollarSign } from "lucide-react";
import { DashboardMock } from "./DashboardMock";

export function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
          </span>
          Now accepting early access — 2,000+ marketers waiting
        </div>

        <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
          Stop Guessing Your <br />
          <span className="gradient-text animate-gradient bg-[linear-gradient(90deg,#fff,#06B6D4,#2563EB,#fff)] bg-clip-text text-transparent">
            Ad Budget.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground animate-in fade-in slide-in-from-bottom-6 duration-1000">
          Know exactly how much to spend before launching your next campaign using
          AI-powered forecasting. Predict ROAS, CPA, revenue and profit — with
          confidence.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-in fade-in duration-1000">
          <a
            href="#waitlist"
            className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Join Waitlist
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm text-muted-foreground opacity-80 cursor-not-allowed"
            disabled
          >
            <PlayCircle className="h-4 w-4" />
            Watch Demo (Coming Soon)
          </button>
        </div>

        {/* Floating cards + dashboard */}
        <div className="relative mt-20">
          <div className="hidden md:block absolute -left-4 top-10 animate-float">
            <FloatCard icon={<TrendingUp className="h-4 w-4" />} label="Predicted ROAS" value="4.82x" tone="cyan" />
          </div>
          <div className="hidden md:block absolute -right-4 top-6 animate-float-slow">
            <FloatCard icon={<Target className="h-4 w-4" />} label="Est. CPA" value="$18.40" tone="primary" />
          </div>
          <div className="hidden lg:block absolute -right-20 top-64 animate-float">
            <FloatCard icon={<DollarSign className="h-4 w-4" />} label="Profit / Mo" value="$142k" tone="cyan" />
          </div>

          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-primary/40 to-cyan/40 blur-2xl opacity-60" />
            <DashboardMock />
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone: "primary" | "cyan";
}) {
  return (
    <div className="glass-strong rounded-2xl p-4 min-w-[180px] text-left shadow-elegant">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-md ${
            tone === "primary" ? "bg-primary/20 text-primary" : "bg-cyan/20 text-cyan"
          }`}
        >
          {icon}
        </span>
        {label}
      </div>
      <div className="mt-2 font-display text-2xl font-semibold">{value}</div>
    </div>
  );
}
