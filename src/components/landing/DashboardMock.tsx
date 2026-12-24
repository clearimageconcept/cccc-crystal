import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChartNoAxesCombined, TrendingUp, PanelLeft, ChevronLeft, ChevronRight, ShieldHalf, LockKeyhole, RotateCw, Share, Plus, Copy } from "lucide-react";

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
    <div className="safari-window relative overflow-hidden">
      {/* Browser chrome */}
      <div className="safari-toolbar">
        <div className="safari-controls" aria-hidden="true">
          <div className="safari-traffic-lights"><span /><span /><span /></div>
          <PanelLeft className="safari-sidebar" size={17} strokeWidth={1.5} />
          <ChevronLeft className="safari-navigation" size={18} strokeWidth={1.7} />
          <ChevronRight className="safari-navigation opacity-40" size={18} strokeWidth={1.7} />
        </div>
        <div className="safari-address-group">
          <ShieldHalf className="safari-shield" size={15} strokeWidth={1.6} aria-hidden="true" />
          <div className="safari-address"><LockKeyhole size={10} strokeWidth={1.6} aria-hidden="true" /><span>ciroas.app / campaign-planner</span><RotateCw className="safari-reload" size={12} strokeWidth={1.6} aria-hidden="true" /></div>
        </div>
        <div className="safari-actions" aria-hidden="true"><Share size={17} strokeWidth={1.5} /><Plus size={18} strokeWidth={1.5} /><Copy size={16} strokeWidth={1.5} /></div>
      </div>

      {/* App body */}
      <div className="p-5 md:p-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Q1 Forecast
            </div>
            <div className="font-display text-lg font-semibold text-foreground">
              Campaign Planner
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-accent text-primary px-3 py-1 text-[11px] font-medium">
            <ChartNoAxesCombined className="h-3 w-3" />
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
              className="rounded-xl border border-border bg-muted/60 p-3 text-left"
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {m.l}
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-foreground tabular-nums">
                {m.v}
              </div>
              <div className="mt-0.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-success">
                <ArrowUpRight className="h-3 w-3" />
                {m.d}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="mt-4 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium text-foreground">
              Spend vs. Revenue forecast
            </div>
            <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Revenue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-cyan" />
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
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="text-xs font-medium text-foreground mb-3">
              Platform allocation
            </div>
            <div className="space-y-2">
              {[
                { p: "Google", v: 92, c: "bg-cyan" },
                { p: "Meta", v: 78, c: "bg-primary" },
                { p: "TikTok", v: 64, c: "bg-foreground" },
                { p: "LinkedIn", v: 51, c: "bg-cyan" },
              ].map((b, i) => (
                <div key={b.p} className="flex items-center gap-3">
                  <span className="w-16 text-[11px] text-muted-foreground">
                    {b.p}
                  </span>
                  <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className={`h-full ${b.c} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${b.v}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                  <span className="w-8 text-right text-[11px] font-medium text-foreground tabular-nums">
                    {b.v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-gradient-to-br from-accent to-accent/50 p-4">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-primary font-semibold">
              <ChartNoAxesCombined className="h-3 w-3" />
              AI Recommendation
            </div>
            <div className="mt-2 text-sm text-foreground leading-snug">
              Shift <span className="font-semibold text-primary">18%</span> of
              Meta budget to Google Search. Projected{" "}
              <span className="font-semibold text-success">
                +$8.4k revenue
              </span>{" "}
              at same CPA.
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <TrendingUp className="h-3 w-3 text-success" />
              Updated 2 sec ago
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
