import { TrendingUp, ArrowUpRight, Zap } from "lucide-react";

export function PhoneMock() {
  return (
    <div className="relative w-[240px] animate-float-slow">
      {/* Phone frame */}
      <div className="relative rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-slate-800/80 to-slate-950/90 p-2 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        {/* Notch */}
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />
        {/* Screen */}
        <div className="relative overflow-hidden rounded-[2.1rem] bg-gradient-to-br from-[#0d0b1f] via-[#0f1030] to-[#111427] aspect-[9/19]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] text-white/70">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
              <span className="h-2 w-3 rounded-sm border border-white/40" />
            </span>
          </div>

          {/* Header */}
          <div className="px-4 pt-6">
            <div className="text-[10px] uppercase tracking-widest text-white/40">
              Today
            </div>
            <div className="mt-1 font-display text-lg font-semibold text-white">
              Forecast
            </div>
          </div>

          {/* Big metric */}
          <div className="mx-4 mt-4 rounded-2xl border border-violet/30 bg-gradient-to-br from-violet/25 to-primary/10 p-4">
            <div className="text-[9px] uppercase tracking-widest text-white/60">
              Projected Revenue
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <div className="font-display text-2xl font-semibold text-white">
                $28.4k
              </div>
              <div className="flex items-center gap-0.5 text-[10px] font-medium text-emerald-400">
                <ArrowUpRight className="h-3 w-3" />
                22%
              </div>
            </div>
            {/* Mini sparkline */}
            <svg viewBox="0 0 200 40" className="mt-2 w-full h-8">
              <defs>
                <linearGradient id="pspark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.19 250)" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="oklch(0.68 0.19 250)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,30 L20,25 L40,28 L60,20 L80,22 L100,15 L120,18 L140,10 L160,12 L180,6 L200,8 L200,40 L0,40 Z"
                fill="url(#pspark)"
              />
              <path
                d="M0,30 L20,25 L40,28 L60,20 L80,22 L100,15 L120,18 L140,10 L160,12 L180,6 L200,8"
                fill="none"
                stroke="oklch(0.72 0.2 260)"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* List */}
          <div className="mx-4 mt-3 space-y-2">
            {[
              { i: <TrendingUp className="h-3 w-3" />, l: "ROAS", v: "4.82x", c: "violet" },
              { i: <Zap className="h-3 w-3" />, l: "CPA", v: "$18.40", c: "cyan" },
            ].map((r) => (
              <div
                key={r.l}
                className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                      r.c === "violet" ? "bg-violet/20 text-violet" : "bg-cyan/20 text-cyan"
                    }`}
                  >
                    {r.i}
                  </span>
                  <span className="text-[11px] text-white/70">{r.l}</span>
                </div>
                <span className="font-display text-sm font-semibold text-white">
                  {r.v}
                </span>
              </div>
            ))}
          </div>

          {/* AI tip */}
          <div className="mx-4 mt-3 rounded-xl border border-cyan/20 bg-cyan/[0.08] p-3">
            <div className="text-[9px] uppercase tracking-widest text-cyan">
              AI Tip
            </div>
            <div className="mt-1 text-[10px] leading-snug text-white/80">
              Shift 18% Meta → Google Search. +$8.4k revenue.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
