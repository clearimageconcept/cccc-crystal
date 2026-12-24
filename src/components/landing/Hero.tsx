import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  SiGoogleads,
  SiMeta,
  SiTiktok,
  SiPinterest,
  SiReddit,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { DashboardMock } from "./DashboardMock";
import { PhoneMock } from "./PhoneMock";
import { AdPlatformsPreview } from "./AdPlatformsPreview";
import teamImg from "@/assets/marketing-team.jpg";
import brandMark from "@/assets/ciroas-logo.png.asset.json";
import { trackCta } from "@/lib/analytics";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 80%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-xs text-muted-foreground shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Early access open • 2,000+ marketers waiting
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.03] tracking-tight text-[color:var(--ink)]"
        >
          Stop guessing your <br />
          <span className="gradient-text animate-gradient bg-[linear-gradient(90deg,#8b5cf6,#3b82f6,#8b5cf6)] bg-clip-text text-transparent">
            ad budget.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Know exactly how much to spend before launching your next campaign.
          AI powered predictions for ROAS, CPA, revenue and profit, with
          confidence, on every platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#waitlist"
            onClick={() => trackCta("join_waitlist", "hero_primary")}
            className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
          >
            Join the Waitlist
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#how"
            onClick={() => trackCta("see_how", "hero_secondary")}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm text-foreground hover:bg-accent transition"
          >
            See how it works
          </a>
        </motion.div>

        {/* Showcase */}
        <div className="relative mt-20 lg:mt-24">
          <div className="pointer-events-none absolute -inset-12 rounded-[3rem] bg-gradient-to-br from-primary/30 via-accent/20 to-accent/30 blur-3xl" />

          <div className="relative mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative"
            >
              <div className="macbook-display" aria-label="MacBook product showcase">
                <div className="macbook-camera" aria-hidden="true" />
                <DashboardMock />
                <div className="macbook-wordmark">MacBook Pro</div>
              </div>
              <div className="macbook-base" aria-hidden="true"><div className="macbook-grip" /></div>
            </motion.div>

            {/* Floating stat cards - phone no longer overlaps any of these */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="hidden sm:block absolute -top-6 -left-4 md:-left-10 z-20 animate-float"
            >
              <StatCard label="Predicted ROAS" value="4.2x" sub="+18% accuracy" accent="violet" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1 }}
              className="hidden sm:block absolute -bottom-10 -left-4 md:-left-14 z-30 animate-float-slow"
            >
              <StatCard label="Est. CPC" value="$1.24" sub="Optimal" accent="cyan" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.3 }}
              className="hidden sm:block absolute top-1/3 -right-4 md:-right-10 z-20 animate-float"
            >
              <StatCard label="Target ROI" value="340%" progress={78} accent="primary" />
            </motion.div>
          </div>

          {/* Separate phone showcase row so it never overlaps the laptop or stat cards */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-12">
            <div className="hidden md:block text-right">
              <div className="section-kicker">
                On the go
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-foreground leading-tight">
                Same intelligence, in your pocket.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs ml-auto">
                Track live ROAS, spend and attributable revenue from anywhere.
                Rotates between iOS and Android to reflect real device parity.
              </p>
            </div>
            <div className="justify-self-center">
              <PhoneMock />
            </div>
            <div className="hidden md:block">
              <div className="section-kicker">
                Always in sync
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-foreground leading-tight">
                Decide from anywhere.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs">
                Push updated budget allocations to your team the moment a
                prediction shifts. Never wait for a laptop again.
              </p>
            </div>
          </div>
        </div>

        {/* Per-platform snapshot cards */}
        <div className="mt-32">
          <AdPlatformsPreview />
        </div>

        {/* CIROAS product snapshot using the brand mark */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24"
        >
          <div className="relative mx-auto max-w-4xl py-10 md:py-14 text-center">
            <img
              src={brandMark.url}
              alt="CIROAS brand mark"
              width={96}
              height={96}
              className="mx-auto h-24 w-24 rounded-3xl"
            />
            <h3 className="mt-6 font-display text-3xl md:text-4xl font-semibold text-foreground">
              The <span className="gradient-text">Advertising Decision Platform</span>.
            </h3>
            <p className="mt-3 mx-auto max-w-xl text-muted-foreground">
              Predict outcomes, allocate confidently and prove ROI before a
              single dollar leaves your account.
            </p>
          </div>
        </motion.div>

        {/* Real marketing team photo (human touch) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 items-center text-left"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-[0_30px_80px_-30px_rgba(15,23,42,0.25)]">
            <img
              src={teamImg}
              alt="Marketing team reviewing ad performance dashboards"
              width={1280}
              height={896}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="section-kicker">
              Built for real teams
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-foreground leading-tight">
              For marketers, agencies and founders who spend every dollar with intent.
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              CIROAS gives your team the numbers you wish you had before pressing
              publish. Predict revenue, compare platforms and align spend with the
              outcomes your leadership actually asks about.
            </p>
          </div>
        </motion.div>

        {/* Trust bar */}
        <div className="mt-28">
          <div className="section-kicker text-center mb-6">
            Predictions across every major ad platform
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-muted-foreground">
            <PlatformBadge icon={<SiGoogleads />} name="Google Ads" />
            <PlatformBadge icon={<SiMeta />} name="Meta" />
            <PlatformBadge icon={<SiTiktok />} name="TikTok" />
            <PlatformBadge icon={<FaLinkedin />} name="LinkedIn" />
            <PlatformBadge icon={<SiPinterest />} name="Pinterest" />
            <PlatformBadge icon={<SiReddit />} name="Reddit" />
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformBadge({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition">
      <span className="text-lg">{icon}</span>
      {name}
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  progress,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  progress?: number;
  accent: "violet" | "cyan" | "primary";
}) {
  const ring =
    accent === "violet"
      ? "border-border shadow-[0_20px_50px_-20px_rgba(139,92,246,0.35)]"
      : accent === "cyan"
      ? "border-border shadow-[0_20px_50px_-20px_rgba(59,130,246,0.35)]"
      : "border-border shadow-[0_20px_50px_-20px_rgba(217,70,239,0.3)]";
  return (
    <div
      className={`rounded-2xl border ${ring} bg-card/95 backdrop-blur-xl px-5 py-4 min-w-[180px] text-left`}
    >
      <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1.5 font-display text-3xl font-semibold text-foreground leading-none tabular-nums">
        {value}
      </div>
      {sub && (
        <div className="mt-2 text-xs font-medium text-success">↑ {sub}</div>
      )}
      {typeof progress === "number" && (
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-cyan"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.4, delay: 1.5, ease: "easeOut" }}
          />
        </div>
      )}
    </div>
  );
}
