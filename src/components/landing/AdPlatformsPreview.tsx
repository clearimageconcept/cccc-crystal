import { motion } from "framer-motion";
import { SiGoogleads, SiMeta, SiTiktok, SiSnapchat } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

type Snapshot = {
  key: string;
  name: string;
  chrome: string; // header bg
  chromeText: string;
  icon: React.ReactNode;
  metrics: { l: string; v: string; d: string }[];
  bars: { l: string; v: number; c: string }[];
};

const snapshots: Snapshot[] = [
  {
    key: "meta",
    name: "Meta Ads Manager",
    chrome: "#0866FF",
    chromeText: "#ffffff",
    icon: <SiMeta />,
    metrics: [
      { l: "Reach", v: "1.24M", d: "+18%" },
      { l: "ROAS", v: "4.6x", d: "+0.7" },
      { l: "CPA", v: "$14.20", d: "-9%" },
    ],
    bars: [
      { l: "Instagram Reels", v: 82, c: "#E1306C" },
      { l: "Facebook Feed", v: 61, c: "#0866FF" },
      { l: "Stories", v: 44, c: "#8B5CF6" },
    ],
  },
  {
    key: "google",
    name: "Google Ads",
    chrome: "#ffffff",
    chromeText: "#202124",
    icon: <SiGoogleads />,
    metrics: [
      { l: "Clicks", v: "84.2k", d: "+12%" },
      { l: "ROAS", v: "3.9x", d: "+0.4" },
      { l: "CPC", v: "$1.24", d: "-6%" },
    ],
    bars: [
      { l: "Search", v: 88, c: "#4285F4" },
      { l: "Performance Max", v: 66, c: "#34A853" },
      { l: "YouTube", v: 48, c: "#EA4335" },
    ],
  },
  {
    key: "tiktok",
    name: "TikTok Ads Manager",
    chrome: "#000000",
    chromeText: "#ffffff",
    icon: <SiTiktok />,
    metrics: [
      { l: "Views", v: "3.8M", d: "+41%" },
      { l: "ROAS", v: "5.2x", d: "+1.1" },
      { l: "CPM", v: "$3.10", d: "-14%" },
    ],
    bars: [
      { l: "Spark Ads", v: 92, c: "#25F4EE" },
      { l: "In-Feed", v: 71, c: "#FE2C55" },
      { l: "TopView", v: 40, c: "#ffffff" },
    ],
  },
  {
    key: "linkedin",
    name: "LinkedIn Campaign Manager",
    chrome: "#0A66C2",
    chromeText: "#ffffff",
    icon: <FaLinkedin />,
    metrics: [
      { l: "Impressions", v: "612k", d: "+9%" },
      { l: "ROAS", v: "2.8x", d: "+0.3" },
      { l: "CPL", v: "$34", d: "-7%" },
    ],
    bars: [
      { l: "Sponsored Content", v: 78, c: "#0A66C2" },
      { l: "Message Ads", v: 55, c: "#70B5F9" },
      { l: "Text Ads", v: 32, c: "#004182" },
    ],
  },
  {
    key: "snap",
    name: "Snapchat Ads Manager",
    chrome: "#FFFC00",
    chromeText: "#111827",
    icon: <SiSnapchat />,
    metrics: [
      { l: "Swipes", v: "421k", d: "+22%" },
      { l: "ROAS", v: "3.4x", d: "+0.6" },
      { l: "CPA", v: "$11.80", d: "-8%" },
    ],
    bars: [
      { l: "Snap Ads", v: 74, c: "#FFFC00" },
      { l: "Story Ads", v: 58, c: "#0EA5E9" },
      { l: "Collection", v: 36, c: "#8B5CF6" },
    ],
  },
];

export function AdPlatformsPreview() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-center mb-8">
        <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
          Live predictions, every major platform
        </div>
        <div className="mt-2 text-sm text-slate-600">
          A snapshot of what your CIROAS view looks like across ad networks.
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {snapshots.map((s, i) => (
          <motion.article
            key={s.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-25px_rgba(15,23,42,0.25)] hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-25px_rgba(139,92,246,0.35)] transition"
          >
            {/* Platform chrome */}
            <header
              className="flex items-center justify-between px-4 py-2.5"
              style={{ background: s.chrome, color: s.chromeText }}
            >
              <div className="flex items-center gap-2 text-[13px] font-semibold">
                <span className="text-lg leading-none">{s.icon}</span>
                {s.name}
              </div>
              <span
                className="text-[10px] font-medium rounded-full px-2 py-0.5"
                style={{
                  background: s.chromeText === "#ffffff" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.06)",
                }}
              >
                Live
              </span>
            </header>

            <div className="p-4 text-left">
              {/* Metric row */}
              <div className="grid grid-cols-3 gap-2">
                {s.metrics.map((m) => (
                  <div key={m.l} className="rounded-lg bg-slate-50 border border-slate-100 p-2">
                    <div className="text-[9px] uppercase tracking-wider text-slate-500">
                      {m.l}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-slate-900 tabular-nums">
                      {m.v}
                    </div>
                    <div className="text-[10px] text-emerald-600 font-medium">↑ {m.d}</div>
                  </div>
                ))}
              </div>

              {/* Bars */}
              <div className="mt-3 space-y-2">
                {s.bars.map((b, idx) => (
                  <div key={b.l} className="flex items-center gap-2">
                    <span className="w-28 text-[10px] text-slate-500 truncate">{b.l}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: b.c === "#ffffff" ? "#94a3b8" : b.c,
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${b.v}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: 0.3 + idx * 0.08 }}
                      />
                    </div>
                    <span className="w-8 text-right text-[10px] font-medium text-slate-700 tabular-nums">
                      {b.v}
                    </span>
                  </div>
                ))}
              </div>

              {/* Micro chart baseline */}
              <div className="mt-3 flex items-end gap-0.5 h-8">
                {Array.from({ length: 22 }).map((_, k) => (
                  <motion.span
                    key={k}
                    initial={{ height: 4 }}
                    whileInView={{ height: 4 + Math.abs(Math.sin(k / 2 + i)) * 26 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 + k * 0.02 }}
                    className="w-1 rounded-full"
                    style={{ background: s.bars[0].c === "#ffffff" ? "#94a3b8" : s.bars[0].c, opacity: 0.55 }}
                  />
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
