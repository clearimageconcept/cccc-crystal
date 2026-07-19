import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

const areaData = Array.from({ length: 14 }).map((_, i) => ({
  d: `D${i + 1}`,
  spend: 800 + Math.sin(i / 2) * 400 + i * 90,
  revenue: 2400 + Math.sin(i / 1.5) * 900 + i * 260,
}));

const barData = [
  { p: "Google", v: 92 },
  { p: "Meta", v: 78 },
  { p: "TikTok", v: 64 },
  { p: "LinkedIn", v: 51 },
  { p: "Reddit", v: 42 },
  { p: "X", v: 36 },
];

export function DashboardMock() {
  return (
    <div className="glass-strong relative rounded-3xl p-4 md:p-6 shadow-elegant">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-3 text-xs text-muted-foreground">croas.app / forecast</span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-md bg-white/5 px-2 py-1">Q1 2026</span>
          <span className="rounded-md bg-primary/20 text-primary px-2 py-1">Live forecast</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { l: "Budget", v: "$24,000", d: "+12%" },
          { l: "ROAS", v: "4.82x", d: "+0.6" },
          { l: "CPA", v: "$18.40", d: "-9%" },
          { l: "Revenue", v: "$115.6k", d: "+22%" },
        ].map((m) => (
          <div key={m.l} className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{m.l}</div>
            <div className="mt-1 font-display text-xl font-semibold">{m.v}</div>
            <div className="text-xs text-cyan">{m.d}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">Spend vs. Revenue forecast</div>
            <div className="text-xs text-muted-foreground">14-day projection</div>
          </div>
          <div className="h-56">
            <ResponsiveContainer>
              <AreaChart data={areaData} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="d" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15,23,42,0.9)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#06B6D4" strokeWidth={2} fill="url(#g2)" />
                <Area type="monotone" dataKey="spend" stroke="#2563EB" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <div className="text-sm font-medium mb-2">Platform ROAS index</div>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={barData} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="p" stroke="rgba(255,255,255,0.4)" tick={{ fontSize: 10 }} />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  contentStyle={{
                    background: "rgba(15,23,42,0.9)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="v" fill="url(#g3)" radius={[6, 6, 0, 0]} />
                <defs>
                  <linearGradient id="g3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI recommendation */}
      <div className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-4 text-left">
        <div className="text-xs uppercase tracking-wider text-primary">AI Recommendation</div>
        <div className="mt-1 text-sm">
          Shift <span className="font-semibold">18%</span> of Meta budget to Google Search — projected +
          <span className="text-cyan font-semibold"> $8.4k revenue</span> at same CPA.
        </div>
      </div>
    </div>
  );
}
