import { Check, X, FileSpreadsheet, Sparkles, Database, Wallet, Zap, Shield } from "lucide-react";

const rows: {
  icon: React.ReactNode;
  cap: string;
  trad: string;
  croas: string;
}[] = [
  { icon: <FileSpreadsheet className="h-4 w-4" />, cap: "Planning Method",     trad: "Manual spreadsheets",        croas: "AI prediction models" },
  { icon: <Database className="h-4 w-4" />,        cap: "Data Source",         trad: "Past isolated campaigns",    croas: "Billions of global impressions" },
  { icon: <Wallet className="h-4 w-4" />,          cap: "Budget Allocation",   trad: "Gut feeling & habit",        croas: "Mathematical optimization" },
  { icon: <Zap className="h-4 w-4" />,             cap: "Speed to Insight",    trad: "Days or weeks",              croas: "Instant generation" },
  { icon: <Sparkles className="h-4 w-4" />,        cap: "Adaptability",        trad: "Static & rigid",             croas: "Dynamic & real time" },
  { icon: <Shield className="h-4 w-4" />,          cap: "Risk Level",          trad: "High. Spend to learn.",      croas: "Low. Learn before spending." },
];

export function WhyCroas() {
  return (
    <section id="roadmap" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-xs text-muted-foreground shadow-sm">
            Why CIROAS
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-[color:var(--ink)]">
            The old way vs <span className="gradient-text">The CIROAS way</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Six ways predictive AI puts your ad budget on rails, side by side with
            the way most teams still plan today.
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet-200/40 via-blue-200/30 to-transparent blur-3xl" />

          {/* Desktop / tablet table */}
          <div className="relative hidden md:block overflow-hidden rounded-3xl border border-border bg-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.18)]">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-border">
              <div className="p-5 md:p-6">
                <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Capability</div>
              </div>
              <div className="p-5 md:p-6 text-center border-l border-border">
                <div className="font-display text-base md:text-lg font-semibold text-slate-500">Traditional</div>
                <div className="mt-1 text-[11px] text-slate-400">Spreadsheets & Guesswork</div>
              </div>
              <div className="relative p-5 md:p-6 text-center border-l border-border bg-gradient-to-b from-violet-50 to-white">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-violet-500 via-blue-500 to-fuchsia-500" />
                <div className="inline-flex items-center gap-1.5 font-display text-base md:text-lg font-semibold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                  <Sparkles className="h-4 w-4 text-violet-600" />
                  CIROAS
                </div>
                <div className="mt-1 text-[11px] text-violet-700/80 font-medium">Predictive AI Platform</div>
              </div>
            </div>

            {rows.map((r, i) => (
              <div
                key={r.cap}
                className={`grid grid-cols-[1.1fr_1fr_1fr] ${i !== rows.length - 1 ? "border-b border-border" : ""} group transition`}
              >
                <div className="p-4 md:p-5 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 group-hover:bg-violet-50 group-hover:text-violet-600 transition">
                    {r.icon}
                  </span>
                  <span className="text-sm font-medium text-slate-800">{r.cap}</span>
                </div>
                <div className="p-4 md:p-5 border-l border-border flex items-start gap-2 text-sm text-slate-500">
                  <X className="h-4 w-4 mt-0.5 text-rose-400 shrink-0" />
                  <span>{r.trad}</span>
                </div>
                <div className="p-4 md:p-5 border-l border-border flex items-start gap-2 text-sm bg-violet-50/40 group-hover:bg-violet-50/70 transition">
                  <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 shrink-0">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  <span className="font-medium text-slate-800">{r.croas}</span>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-[1.1fr_2fr] border-t border-border bg-slate-50/60">
              <div className="p-4 md:p-5 text-xs uppercase tracking-widest text-slate-400 font-semibold">
                Bottom Line
              </div>
              <div className="p-4 md:p-5 border-l border-border text-sm text-slate-700">
                Teams on CIROAS report{" "}
                <span className="font-semibold text-violet-700">2.3× higher ROAS</span>{" "}
                and cut planning cycles from weeks to minutes.
              </div>
            </div>
          </div>

          {/* Mobile stacked view */}
          <div className="relative md:hidden space-y-4">
            {rows.map((r) => (
              <div
                key={r.cap}
                className="rounded-2xl border border-border bg-white shadow-sm overflow-hidden"
              >
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-slate-50/60">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-600 border border-slate-200">
                    {r.icon}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">{r.cap}</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-border text-sm">
                  <div className="p-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                      <X className="h-3 w-3 text-rose-400" />
                      Traditional
                    </div>
                    <div className="mt-1.5 text-slate-500">{r.trad}</div>
                  </div>
                  <div className="p-3 bg-violet-50/40">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-violet-700 font-semibold">
                      <Sparkles className="h-3 w-3" />
                      CIROAS
                    </div>
                    <div className="mt-1.5 text-slate-800 font-medium">{r.croas}</div>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-slate-50/60 p-4 text-sm text-slate-700">
              Teams on CIROAS report{" "}
              <span className="font-semibold text-violet-700">2.3× higher ROAS</span>{" "}
              and cut planning cycles from weeks to minutes.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
