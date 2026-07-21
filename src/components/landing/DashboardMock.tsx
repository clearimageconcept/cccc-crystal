import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";

const areaPoints = [
  40, 62, 55, 78, 70, 92, 85, 110, 100, 128, 122, 148, 140, 168,
];
const spendPoints = [
  30, 40, 44, 52, 55, 65, 62, 72, 70, 82, 78, 92, 88, 100,
];

function buildPath(points: number[], w = 520, h = 170) {
  const stepX = w / (points.length - 1);
  const max = Math.max(...points) * 1.15;
  const coords = points.map((p, i) => [i * stepX, h - (p / max) * h] as const);
  const d = coords
    .map((c, i) => (i === 0 ? `M${c[0]},${c[1]}` : `L${c[0]},${c[1]}`))
    .join(" ");
  const area = `${d} L${w},${h} L0,${h} Z`;
  return { line: d, area };
}

export function DashboardMock() {
  const rev = buildPath(areaPoints);
  const spend = buildPath(spendPoints);

  // Live-updating headline number
  const [rev$, setRev$] = useState(115.6);
  useEffect(() => {
    const id = setInterval(() => {
      setRev$((v) => +(v + (Math.random() - 0.3) * 0.4).toFixed(1));
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative rounded-[1.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_-30px_rgba(15,23,42,0.25)] overflow-hidden">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3 bg-slate-50/60">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <div className="ml-3 flex-1 flex justify-center">
          <div className="text-[11px] text-slate-500 bg-white border border-slate-200 rounded-md px-3 py-1">
            croas.app / forecast
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </div>
      </div>

      {/* App body */}
      <div className="p-5 md:p-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400">
              Q1 Forecast
            </div>
            <div className="font-display text-lg font-semibold text-slate-900">
              Campaign Planner
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-violet-50 text-violet-700 px-3 py-1 text-[11px] font-medium">
            <Sparkles className="h-3 w-3" />
            AI running
          </div>
        </div>

        {/* Metrics */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {[
            { l: "Budget", v: "$24,000", d: "+12%", up: true },
            { l: "ROAS", v: "4.82x", d: "+0.6", up: true },
            { l: "CPA", v: "$18.40", d: "-9%", up: true },
            {
              l: "Revenue",
              v: `$${rev$}k`,
              d: "+22%",
              up: true,
              live: true,
            },
          ].map((m, i) => (
            <motion.div
              key={m.l}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-left"
            >
              <div className="text-[10px] uppercase tracking-wider text-slate-500">
                {m.l}
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-slate-900 tabular-nums">
                {m.v}
              </div>
              <div className="mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-emerald-600">
                <ArrowUpRight className="h-3 w-3" />
                {m.d}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="mt-4 rounded-xl border border-slate-100 bg-white p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-slate-800">
              Spend vs. Revenue forecast
            </div>
            <div className="flex items-center gap-3 text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-violet-500" />
                Revenue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Spend
              </span>
            </div>
          </div>

          <svg viewBox="0 0 520 190" className="w-full h-40">
            <defs>
              <linearGradient id="revA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="spendA" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid */}
            {[0, 1, 2, 3].map((i) => (
              <line
                key={i}
                x1="0"
                x2="520"
                y1={40 * (i + 1)}
                y2={40 * (i + 1)}
                stroke="#f1f5f9"
              />
            ))}

            {/* Areas */}
            <motion.path
              d={rev.area}
              fill="url(#revA)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
            />
            <motion.path
              d={spend.area}
              fill="url(#spendA)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.8 }}
            />

            {/* Lines */}
            <motion.path
              d={rev.line}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path
              d={spend.line}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
            />

            {/* Endpoint dot */}
            <motion.circle
              cx="520"
              cy={190 - (areaPoints[areaPoints.length - 1] / (Math.max(...areaPoints) * 1.15)) * 170}
              r="5"
              fill="#8b5cf6"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
            />
            <motion.circle
              cx="520"
              cy={190 - (areaPoints[areaPoints.length - 1] / (Math.max(...areaPoints) * 1.15)) * 170}
              r="10"
              fill="#8b5cf6"
              opacity="0.25"
              className="animate-ping"
            />
          </svg>
        </div>

        {/* Platform allocation bars */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-100 bg-white p-4">
            <div className="text-xs font-medium text-slate-700 mb-3">
              Platform allocation
            </div>
            <div className="space-y-2">
              {[
                { p: "Google", v: 92, c: "bg-blue-500" },
                { p: "Meta", v: 78, c: "bg-indigo-500" },
                { p: "TikTok", v: 64, c: "bg-slate-900" },
                { p: "LinkedIn", v: 51, c: "bg-sky-600" },
              ].map((b, i) => (
                <div key={b.p} className="flex items-center gap-3">
                  <span className="w-16 text-[11px] text-slate-500">
                    {b.p}
                  </span>
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      className={`h-full ${b.c} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.v}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                  <span className="w-8 text-right text-[11px] font-medium text-slate-700 tabular-nums">
                    {b.v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-blue-50/50 p-4">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-violet-700 font-semibold">
              <Sparkles className="h-3 w-3" />
              AI Recommendation
            </div>
            <div className="mt-2 text-sm text-slate-800 leading-snug">
              Shift <span className="font-semibold text-violet-700">18%</span> of
              Meta budget to Google Search — projected{" "}
              <span className="font-semibold text-emerald-600">
                +$8.4k revenue
              </span>{" "}
              at same CPA.
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
              <TrendingUp className="h-3 w-3 text-emerald-600" />
              Updated 2 sec ago
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
