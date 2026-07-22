import { motion } from "framer-motion";
import { SiGoogleads, SiMeta, SiTiktok, SiSnapchat } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const platforms = [
  { name: "Meta Ads",     icon: <SiMeta />,     color: "#0866FF", roas: "4.6x", spend: "$12.4k", trend: "+18%" },
  { name: "Google Ads",   icon: <SiGoogleads/>, color: "#4285F4", roas: "3.9x", spend: "$9.8k",  trend: "+11%" },
  { name: "TikTok Ads",   icon: <SiTiktok />,   color: "#000000", roas: "5.2x", spend: "$6.1k",  trend: "+27%" },
  { name: "LinkedIn Ads", icon: <FaLinkedin />, color: "#0A66C2", roas: "2.8x", spend: "$4.5k",  trend: "+7%"  },
  { name: "Snapchat Ads", icon: <SiSnapchat />, color: "#FFFC00", roas: "3.4x", spend: "$3.2k",  trend: "+14%" },
];

export function AdPlatformsPreview() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center mb-6">
        <div className="text-[10px] uppercase tracking-[0.25em] text-slate-400">
          Live forecasts, every major platform
        </div>
        <div className="mt-2 text-sm text-slate-600">
          A snapshot of what your CIROAS dashboard looks like across networks.
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {platforms.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.15)] hover:shadow-[0_20px_40px_-20px_rgba(139,92,246,0.3)] hover:-translate-y-0.5 transition"
          >
            <div className="flex items-center justify-between">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white text-sm"
                style={{ background: p.color === "#FFFC00" ? "#111" : p.color }}
              >
                <span style={{ color: p.color === "#FFFC00" ? p.color : "white" }}>{p.icon}</span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-600">↑ {p.trend}</span>
            </div>
            <div className="mt-3 text-[11px] text-slate-500 font-medium">{p.name}</div>
            <div className="mt-1 font-display text-xl font-semibold text-slate-900 tabular-nums">
              {p.roas}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Spend {p.spend}</div>
            <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${p.color}, #8b5cf6)` }}
                initial={{ width: 0 }}
                whileInView={{ width: `${60 + i * 6}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.06 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
