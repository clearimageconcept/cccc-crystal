import fashionAvatar from "@/assets/testimonial-obsgini-office.webp.asset.json";
import apartmentsAvatar from "@/assets/testimonial-icempire-office.webp.asset.json";
import designAvatar from "@/assets/testimonial-dleading-office.webp.asset.json";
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
import {
  TbDice5,
  TbCalendarStats,
  TbUserQuestion,
  TbCreditCardOff,
  TbTrendingDown,
  TbCoinOff,
  TbCalculator,
  TbChartAreaLine,
  TbTargetArrow,
  TbReportMoney,
  TbChartPie,
  TbWorld,
  TbCurrencyDollar,
  TbScale,
  TbCalendarEvent,
  TbBulb,
} from "react-icons/tb";

export function SectionHeader({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center mb-14">
      <div className="section-kicker">
        {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-[color:var(--ink)]">
        {title}
      </h2>
      {desc && <p className="mt-4 text-muted-foreground text-lg">{desc}</p>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  PROBLEM (no boxes, editorial list with icon accent)                       */
/* -------------------------------------------------------------------------- */
export function Problem() {
  const items = [
    { icon: <TbDice5 className="h-5 w-5" />,        title: "Guesswork",       d: "Budgets set by gut feel, never by data." },
    { icon: <TbCalendarStats className="h-5 w-5"/>, title: "Poor planning",   d: "No visibility into what a campaign will actually return." },
    { icon: <TbUserQuestion className="h-5 w-5"/>,  title: "Wrong audience",  d: "Money spent reaching people who never convert." },
    { icon: <TbCreditCardOff className="h-5 w-5"/>, title: "Overspending",    d: "Budgets balloon before real insight arrives." },
    { icon: <TbTrendingDown className="h-5 w-5"/>,  title: "Low ROAS",        d: "Campaigns underperform without a benchmark." },
    { icon: <TbCoinOff className="h-5 w-5"/>,       title: "High CPA",        d: "Cost per acquisition eats every margin." },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeader
          eyebrow="The Problem"
          title={<>Businesses lose money on ads <span className="gradient-text">every day.</span></>}
          desc="Most teams launch campaigns without knowing what to expect. The result is predictable: wasted spend and unmet targets."
        />
        <ul className="mx-auto max-w-3xl divide-y divide-border">
          {items.map((i) => (
            <li key={i.title} className="flex items-start gap-5 py-5 group">
              <span className="mt-0.5 shrink-0 flex h-11 w-11 items-center justify-center rounded-2xl text-destructive bg-muted ring-1 ring-border group-hover:scale-105 transition">
                {i.icon}
              </span>
              <div className="flex-1">
                <div className="flex items-baseline gap-3">
                  <div className="font-display text-lg font-semibold text-foreground">
                    {i.title}
                  </div>
                  <span className="h-px flex-1 bg-gradient-to-r from-muted/70 to-transparent" />
                </div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {i.d}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  FEATURES (no boxes, two column with vertical gradient rail)               */
/* -------------------------------------------------------------------------- */
export function Features() {
  const features = [
    { i: <TbCalculator className="h-5 w-5" />,     t: "AI Budget Calculator",    d: "Enter goals and get a budget breakdown in seconds." },
    { i: <TbChartAreaLine className="h-5 w-5" />,  t: "Campaign Projections",    d: "See projected performance before launch." },
    { i: <TbTargetArrow className="h-5 w-5" />,    t: "ROAS Prediction",         d: "Know your return before you spend." },
    { i: <TbReportMoney className="h-5 w-5" />,    t: "ROI Calculator",          d: "Profit driven planning, not vanity metrics." },
    { i: <TbChartPie className="h-5 w-5" />,       t: "Smart Budget Allocation", d: "Split spend across platforms optimally." },
    { i: <TbWorld className="h-5 w-5" />,          t: "Country Targeting",       d: "Regional CPC and CPM baked into every model." },
    { i: <TbCurrencyDollar className="h-5 w-5"/>,  t: "Currency Support",        d: "Plan in your preferred currency." },
    { i: <TbScale className="h-5 w-5" />,          t: "Platform Comparison",     d: "See which channels win before committing." },
    { i: <TbCalendarEvent className="h-5 w-5" />,  t: "Campaign Planner",        d: "Multi campaign, multi platform, one plan." },
    { i: <TbBulb className="h-5 w-5" />,       t: "AI Recommendations",      d: "Suggestions tuned to your goals and margin." },
  ];
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Features"
          title={<>Everything you need to plan <span className="gradient-text">smarter campaigns.</span></>}
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="pointer-events-none absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/70 via-cyan/40 to-transparent md:left-1/2" />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-14">
            {features.map((f, idx) => (
              <li
                key={f.t}
                className={`relative flex gap-4 pl-16 md:pl-0 ${
                  idx % 2 === 0 ? "md:pr-10 md:text-right md:justify-end" : "md:pl-10"
                }`}
              >
                <span
                  className={`absolute top-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-primary ring-1 ring-border shadow-[0_10px_30px_-15px_rgba(139,92,246,0.5)] ${
                    idx % 2 === 0
                      ? "left-0 md:left-auto md:right-[-22px]"
                      : "left-0 md:left-[-22px]"
                  }`}
                >
                  {f.i}
                </span>
                <div className={idx % 2 === 0 ? "md:pr-2" : "md:pl-2"}>
                  <div className="font-display text-lg font-semibold text-foreground">
                    {f.t}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {f.d}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PLATFORMS                                                                 */
/* -------------------------------------------------------------------------- */
const platforms = [
  { name: "Google Ads", icon: <SiGoogleads />, color: "platform-icon-google" },
  { name: "Meta",       icon: <SiMeta />,       color: "platform-icon-meta" },
  { name: "TikTok",     icon: <SiTiktok />,     color: "platform-icon-tiktok" },
  { name: "LinkedIn",   icon: <FaLinkedin />,   color: "platform-icon-linkedin" },
  { name: "Pinterest",  icon: <SiPinterest />,  color: "platform-icon-pinterest" },
  { name: "Reddit",     icon: <SiReddit />,     color: "platform-icon-reddit" },
  { name: "Snapchat",   icon: <SiSnapchat />,   color: "platform-icon-snapchat" },
  { name: "X",          icon: <SiX />,          color: "platform-icon-x" },
];

export function Platforms() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Supported Platforms"
          title={<>Cover every channel that <span className="gradient-text">matters.</span></>}
        />
        <div className="platform-directory grid grid-cols-2 md:grid-cols-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex items-center gap-3 px-2 py-7 border-b border-border"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center ${p.color} text-2xl`}
              >
                {p.icon}
              </div>
              <div className="font-display text-base font-medium text-foreground">
                {p.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  HOW IT WORKS                                                              */
/* -------------------------------------------------------------------------- */
export function HowItWorks() {
  const steps = [
    { n: "01", t: "Choose your campaign goal", d: "Awareness, conversions, revenue. Pick what matters." },
    { n: "02", t: "Select country & platform", d: "Get region aware CPC, CPM and audience data." },
    { n: "03", t: "Receive AI recommendations", d: "A complete projection with budget, ROAS and allocation." },
  ];
  return (
    <section id="how" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="How it Works"
          title={<>From goal to projection in <span className="gradient-text">under a minute.</span></>}
        />
        <div className="process-list grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {steps.map((s) => (
            <div key={s.n} className="relative pt-8 border-t-2 border-primary/30">
              <div className="font-display process-number text-6xl font-semibold">
                {s.n}
              </div>
              <div className="process-title mt-4 font-display text-xl font-semibold">{s.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  TESTIMONIALS (geographically diverse, no green ROAS verified badge)       */
/* -------------------------------------------------------------------------- */
export function Testimonials() {
  const items = [
    {
      q: "For a men's fashion store like ours, every ad should bring us closer to a sale. We're looking forward to using CIROAS to plan our budget around the right shoppers, not just more clicks.",
      n: "Obsgini Apparel", r: "Men's fashion retail · Nigeria", avatar: fashionAvatar.url,
    },
    {
      q: "An apartment booking matters more to us than a busy ad dashboard. We'd use CIROAS to compare channels and plan our spend around guests looking for a serviced apartment in Lagos.",
      n: "Icempire Shortlet", r: "Short-let serviced apartments · Lagos, Nigeria", avatar: apartmentsAvatar.url,
    },
    {
      q: "A beautiful website is only part of the journey. As a web design and development team, we'd use CIROAS to help clients connect their advertising budgets with enquiries, leads and the goals their websites are built to achieve.",
      n: "Dleading web design", r: "Website design & development", avatar: designAvatar.url,
    },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="From the marketing community"
          title={<>What marketers are <span className="gradient-text">saying.</span></>}
        />
        <p className="mb-8 text-center text-sm text-muted-foreground">Illustrative business perspectives</p>
        <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-3 gap-x-10">
          {items.map((t) => (
            <figure key={t.n} className="testimonial-editorial py-8 border-t border-border flex flex-col">
              <span className="text-primary text-4xl font-display" aria-hidden="true">“</span>
              <blockquote className="mt-3 text-[15px] text-foreground leading-relaxed">
                “{t.q}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={`Office-themed avatar for ${t.n}`}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
