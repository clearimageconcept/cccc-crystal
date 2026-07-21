import {
  AlertTriangle,
  Target,
  Users,
  Wallet,
  TrendingDown,
  Gauge,
  Brain,
  BarChart3,
  Calculator,
  Coins,
  PieChart,
  Globe2,
  Sparkles,
  LineChart,
  Rocket,
} from "lucide-react";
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

/* PROBLEM */
export function Problem() {
  const items = [
    { icon: <AlertTriangle />, title: "Guesswork", d: "Budgets are set by gut feel, not data." },
    { icon: <Target />, title: "Poor planning", d: "No visibility into what a campaign will actually return." },
    { icon: <Users />, title: "Wrong audience", d: "Money spent reaching people who never convert." },
    { icon: <Wallet />, title: "Overspending", d: "Budgets balloon before insights arrive." },
    { icon: <TrendingDown />, title: "Low ROAS", d: "Campaigns underperform without a benchmark." },
    { icon: <Gauge />, title: "High CPA", d: "Cost per acquisition eats every margin." },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="The Problem"
          title={<>Businesses lose money on ads <span className="gradient-text">every day.</span></>}
          desc="Most teams launch campaigns without knowing what to expect. The result is predictable — wasted spend and unmet targets."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((i) => (
            <div key={i.title} className="card-glass rounded-2xl p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                {i.icon}
              </div>
              <div className="mt-4 font-display text-lg font-semibold text-slate-900">{i.title}</div>
              <p className="mt-2 text-sm text-muted-foreground">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FEATURES */
export function Features() {
  const features = [
    { i: <Calculator />, t: "AI Budget Calculator", d: "Enter goals and get a budget breakdown in seconds." },
    { i: <LineChart />, t: "Campaign Forecasting", d: "See projected performance before launch." },
    { i: <Brain />, t: "ROAS Prediction", d: "Know your return before you spend." },
    { i: <Coins />, t: "ROI Calculator", d: "Profit-driven planning, not vanity metrics." },
    { i: <PieChart />, t: "Smart Budget Allocation", d: "Split spend across platforms optimally." },
    { i: <Globe2 />, t: "Country Targeting", d: "Regional CPC and CPM baked into every model." },
    { i: <Wallet />, t: "Currency Support", d: "Plan in your preferred currency." },
    { i: <BarChart3 />, t: "Platform Comparison", d: "See which channels win before committing." },
    { i: <Target />, t: "Campaign Planner", d: "Multi-campaign, multi-platform, one plan." },
    { i: <Sparkles />, t: "AI Recommendations", d: "Get suggestions tuned to your goals and margin." },
  ];
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Features"
          title={<>Everything you need to plan <span className="gradient-text">smarter campaigns.</span></>}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.t} className="card-glass rounded-2xl p-6 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-700 group-hover:scale-105 transition">
                {f.i}
              </div>
              <div className="mt-4 font-display text-lg font-semibold text-slate-900">{f.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* PLATFORMS */
const platforms = [
  { name: "Google Ads", icon: <SiGoogleads />, color: "text-[#4285F4]" },
  { name: "Meta", icon: <SiMeta />, color: "text-[#0866FF]" },
  { name: "TikTok", icon: <SiTiktok />, color: "text-slate-900" },
  { name: "LinkedIn", icon: <FaLinkedin />, color: "text-[#0A66C2]" },
  { name: "Pinterest", icon: <SiPinterest />, color: "text-[#E60023]" },
  { name: "Reddit", icon: <SiReddit />, color: "text-[#FF4500]" },
  { name: "Snapchat", icon: <SiSnapchat />, color: "text-[#FFFC00]" },
  { name: "X", icon: <SiX />, color: "text-slate-900" },
];

export function Platforms() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Supported Platforms"
          title={<>Forecast every channel that <span className="gradient-text">matters.</span></>}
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

/* HOW IT WORKS */
export function HowItWorks() {
  const steps = [
    { n: "01", t: "Choose your campaign goal", d: "Awareness, conversions, revenue — pick what matters." },
    { n: "02", t: "Select country & platform", d: "Get region-aware CPC, CPM and audience data." },
    { n: "03", t: "Receive AI recommendations", d: "A complete forecast with budget, ROAS and allocation." },
  ];
  return (
    <section id="how" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="How it Works"
          title={<>From goal to forecast in <span className="gradient-text">under a minute.</span></>}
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

/* TESTIMONIALS */
export function Testimonials() {
  const items = [
    {
      q: "We used to spend two weeks modeling budgets in spreadsheets. CROAS does it in ninety seconds.",
      n: "Marcus Whitfield",
      r: "Founder, Northwind Agency",
    },
    {
      q: "Our ROAS on paid social went from 2.1x to 4.6x once we let CROAS choose the allocation.",
      n: "Priya Ramanathan",
      r: "CMO, Lumen Beauty (DTC)",
    },
    {
      q: "Finally a forecasting tool that treats profit — not clicks — as the north star.",
      n: "Diego Alvarez",
      r: "Independent Marketing Consultant",
    },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Loved by early users"
          title={<>What marketers are <span className="gradient-text">saying.</span></>}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((t) => (
            <figure key={t.n} className="card-glass rounded-2xl p-6">
              <blockquote className="text-sm text-slate-700 leading-relaxed">
                “{t.q}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500" />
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
