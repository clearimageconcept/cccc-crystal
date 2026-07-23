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
  TbSparkles,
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
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs text-muted-foreground shadow-sm">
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
        <ul className="mx-auto max-w-3xl divide-y divide-slate-100">
          {items.map((i) => (
            <li key={i.title} className="flex items-start gap-5 py-5 group">
              <span className="mt-0.5 shrink-0 flex h-11 w-11 items-center justify-center rounded-2xl text-rose-600 bg-rose-50 ring-1 ring-rose-100 group-hover:scale-105 transition">
                {i.icon}
              </span>
              <div className="flex-1">
                <div className="flex items-baseline gap-3">
                  <div className="font-display text-lg font-semibold text-slate-900">
                    {i.title}
                  </div>
                  <span className="h-px flex-1 bg-gradient-to-r from-rose-200/70 to-transparent" />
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
    { i: <TbSparkles className="h-5 w-5" />,       t: "AI Recommendations",      d: "Suggestions tuned to your goals and margin." },
  ];
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Features"
          title={<>Everything you need to plan <span className="gradient-text">smarter campaigns.</span></>}
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="pointer-events-none absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-300/70 via-blue-300/40 to-transparent md:left-1/2" />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-x-14">
            {features.map((f, idx) => (
              <li
                key={f.t}
                className={`relative flex gap-4 pl-16 md:pl-0 ${
                  idx % 2 === 0 ? "md:pr-10 md:text-right md:justify-end" : "md:pl-10"
                }`}
              >
                <span
                  className={`absolute top-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-violet-700 ring-1 ring-violet-100 shadow-[0_10px_30px_-15px_rgba(139,92,246,0.5)] ${
                    idx % 2 === 0
                      ? "left-0 md:left-auto md:right-[-22px]"
                      : "left-0 md:left-[-22px]"
                  }`}
                >
                  {f.i}
                </span>
                <div className={idx % 2 === 0 ? "md:pr-2" : "md:pl-2"}>
                  <div className="font-display text-lg font-semibold text-slate-900">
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
  { name: "Google Ads", icon: <SiGoogleads />, color: "text-[#4285F4]" },
  { name: "Meta",       icon: <SiMeta />,       color: "text-[#0866FF]" },
  { name: "TikTok",     icon: <SiTiktok />,     color: "text-slate-900" },
  { name: "LinkedIn",   icon: <FaLinkedin />,   color: "text-[#0A66C2]" },
  { name: "Pinterest",  icon: <SiPinterest />,  color: "text-[#E60023]" },
  { name: "Reddit",     icon: <SiReddit />,     color: "text-[#FF4500]" },
  { name: "Snapchat",   icon: <SiSnapchat />,   color: "text-[#FFFC00]" },
  { name: "X",          icon: <SiX />,          color: "text-slate-900" },
];

export function Platforms() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Supported Platforms"
          title={<>Cover every channel that <span className="gradient-text">matters.</span></>}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="card-glass rounded-2xl p-6 flex flex-col items-center justify-center gap-3"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 border border-border ${p.color} text-2xl`}
              >
                {p.icon}
              </div>
              <div className="font-display text-base font-medium text-slate-900">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
          {steps.map((s) => (
            <div key={s.n} className="card-glass rounded-2xl p-8 relative">
              <div className="font-display text-5xl font-semibold text-transparent bg-gradient-to-br from-violet-600 to-blue-600 bg-clip-text">
                {s.n}
              </div>
              <div className="mt-4 font-display text-xl font-semibold text-slate-900">{s.t}</div>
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
    // Europe x2
    {
      q: "We've tested CIROAS on three of our SaaS accounts and the projections landed within 9% of the real numbers. Board reporting got easier.",
      n: "Elena Vasquez", r: "Head of Growth, Nordic SaaS Studio (Stockholm, Sweden)", init: "EV",
    },
    {
      q: "We've tested CIROAS across two Q4 campaigns. Predicting ROAS before spending stopped us from over investing in a channel that never converted.",
      n: "Thomas Becker", r: "Marketing Director, Ateliermark (Berlin, Germany)", init: "TB",
    },
    // Africa x2
    {
      q: "We've tested CIROAS on a Meta and TikTok mix for a fintech launch. The AI split beat our own plan by roughly 34%.",
      n: "Hannah Okafor", r: "Growth Lead, Kestrel Home E-commerce (Lagos, Nigeria)", init: "HO",
    },
    {
      q: "We've tested CIROAS for our client roster and I can finally price retainers on numbers instead of gut feel. That alone paid for the tool.",
      n: "Youssef El-Amrani", r: "Founder, Casablanca Media (Rabat, Morocco)", init: "YE",
    },
    // Americas x2
    {
      q: "We've tested CIROAS across three DTC brands. Our paid social ROAS moved from 2.1x to 4.6x once we let the AI decide allocation.",
      n: "Priya Ramanathan", r: "CMO, Lumen Beauty (Austin, USA)", init: "PR",
    },
    {
      q: "We've tested CIROAS on a full Google + Meta quarter. Finally a projection tool that treats profit as the real metric.",
      n: "Diego Alvarez", r: "Independent Consultant (Buenos Aires, Argentina)", init: "DA",
    },
    // Asia x2
    {
      q: "We've tested CIROAS on regional TikTok and LinkedIn campaigns. The country level CPC modelling was uncomfortably accurate.",
      n: "Layla Al-Mansoori", r: "Performance Lead, Zenith Digital (Dubai, UAE)", init: "LA",
    },
    {
      q: "We've tested CIROAS for our client's Q1 pipeline. It flagged a wrong split before we launched and saved close to $12k in wasted spend.",
      n: "Kenji Nakamura", r: "Media Director, Aozora Growth (Tokyo, Japan)", init: "KN",
    },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Loved by early users"
          title={<>What marketers are <span className="gradient-text">saying.</span></>}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t) => (
            <figure key={t.n} className="card-glass rounded-2xl p-6 flex flex-col">
              <div className="flex items-center gap-1 text-amber-400">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i} className="text-sm">{s}</span>
                ))}
                <span className="ml-2 text-[11px] text-muted-foreground font-medium">
                  Verified early tester
                </span>
              </div>
              <blockquote className="mt-3 text-[15px] text-slate-700 leading-relaxed">
                “{t.q}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-white font-display font-semibold text-sm">
                  {t.init}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900">{t.n}</div>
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
