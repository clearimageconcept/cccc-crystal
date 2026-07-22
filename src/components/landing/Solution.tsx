import { Activity, Network, BarChart3, ArrowRight } from "lucide-react";

const bullets = [
  {
    i: <Activity className="h-5 w-5" />,
    t: "Proactive, not reactive",
    d: "Know your expected ROAS, CPA and ROI before committing a single dollar.",
  },
  {
    i: <Network className="h-5 w-5" />,
    t: "Cross platform intelligence",
    d: "Our AI tells you exactly how to split budget between Meta, Google and TikTok for maximum return.",
  },
  {
    i: <BarChart3 className="h-5 w-5" />,
    t: "Dynamic adjustments",
    d: "Forecasts adapt in real time to market conditions, seasonality and competitor spend.",
  },
];

const transform: [string, string][] = [
  ["Guesswork", "Data driven certainty"],
  ["Manual spreadsheets", "AI powered models"],
  ["Spend to learn", "Learn before you spend"],
  ["Platform silos", "Unified cross platform strategy"],
  ["Gut feeling allocation", "Mathematical optimization"],
];

export function Solution() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-[color:var(--ink)]">
              Predict the future.
              <br />
              <span className="gradient-text">Don't wait for it.</span>
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed max-w-lg">
              CIROAS flips the model. Instead of spending to learn, you learn
              before you spend. Our predictive AI analyzes billions of ad
              impressions to forecast your exact metrics before you launch.
            </p>

            <div className="mt-10 space-y-6">
              {bullets.map((b) => (
                <div key={b.t} className="flex gap-4 group">
                  <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-700 transition group-hover:scale-105">
                    {b.i}
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-slate-900">
                      {b.t}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed max-w-md">
                      {b.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-br from-violet-200/50 to-blue-200/40 blur-3xl" />
            <div className="relative rounded-3xl bg-white border border-border p-7 md:p-8 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.2)]">
              <div className="flex items-center justify-between">
                <div className="font-display text-xl font-semibold text-slate-900">
                  The Transformation
                </div>
                <span className="text-[10px] uppercase tracking-widest text-violet-700 font-semibold">
                  Before → After
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {transform.map(([from, to]) => (
                  <div
                    key={from}
                    className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl border border-border bg-slate-50/50 px-4 py-3.5 hover:border-violet-200 hover:bg-violet-50/40 transition"
                  >
                    <span className="text-sm text-slate-500 line-through decoration-rose-300 decoration-[1.5px]">
                      {from}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-violet-500" />
                    <span className="text-sm font-medium text-slate-900">
                      {to}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
