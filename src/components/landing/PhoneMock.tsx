import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Zap } from "lucide-react";

export function PhoneMock() {
  return (
    <div className="relative w-[240px] animate-float-slow">
      <div className="relative rounded-[2.5rem] border border-slate-200 bg-slate-100 p-2 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
        <div className="relative overflow-hidden rounded-[2.1rem] bg-white aspect-[9/19]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] text-slate-500">
            <span className="tabular-nums">9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span className="h-2 w-3 rounded-sm border border-slate-400" />
            </span>
          </div>

          <div className="px-4 pt-6">
            <div className="text-[10px] uppercase tracking-widest text-slate-400">
              Today
            </div>
            <div className="mt-0.5 font-display text-lg font-semibold text-slate-900">
              Forecast
            </div>
          </div>

          {/* Big metric card */}
          <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 p-4 text-white shadow-[0_20px_40px_-15px_rgba(139,92,246,0.5)]">
            <div className="text-[9px] uppercase tracking-widest text-white/70">
              Projected Revenue
            </div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <div className="font-display text-2xl font-semibold tabular-nums">
                $28.4k
              </div>
              <div className="flex items-center gap-0.5 text-[10px] font-medium text-emerald-200">
                <ArrowUpRight className="h-3 w-3" />
                22%
              </div>
            </div>
            <svg viewBox="0 0 200 40" className="mt-2 w-full h-8">
              <motion.path
                d="M0,30 L20,25 L40,28 L60,20 L80,22 L100,15 L120,18 L140,10 L160,12 L180,6 L200,8"
                fill="none"
                stroke="white"
                strokeOpacity="0.85"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.4, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <div className="mx-4 mt-3 space-y-2">
            {[
              { i: <TrendingUp className="h-3 w-3" />, l: "ROAS", v: "4.82x", tone: "text-violet-600 bg-violet-50" },
              { i: <Zap className="h-3 w-3" />, l: "CPA", v: "$18.40", tone: "text-blue-600 bg-blue-50" },
            ].map((r) => (
              <div
                key={r.l}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span className={`flex h-6 w-6 items-center justify-center rounded-lg ${r.tone}`}>
                    {r.i}
                  </span>
                  <span className="text-[11px] text-slate-600">{r.l}</span>
                </div>
                <span className="font-display text-sm font-semibold text-slate-900 tabular-nums">
                  {r.v}
                </span>
              </div>
            ))}
          </div>

          <div className="mx-4 mt-3 rounded-xl border border-violet-100 bg-violet-50/60 p-3">
            <div className="text-[9px] uppercase tracking-widest text-violet-700 font-semibold">
              AI Tip
            </div>
            <div className="mt-1 text-[10px] leading-snug text-slate-700">
              Shift 18% Meta → Google Search. +$8.4k revenue.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
