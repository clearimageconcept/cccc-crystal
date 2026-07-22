import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import phoneShot from "@/assets/ciroas-phone.png.asset.json";

/**
 * Alternating phone mockup: switches between iPhone (notch, rounded)
 * and Android (punch hole camera, slightly squarer) every 5 seconds.
 * The screen content is the uploaded CIROAS mobile UI in both cases.
 */
export function PhoneMock() {
  const [mode, setMode] = useState<"ios" | "android">("ios");

  useEffect(() => {
    const id = setInterval(() => {
      setMode((m) => (m === "ios" ? "android" : "ios"));
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const isIos = mode === "ios";

  return (
    <div className="relative w-[240px] animate-float-slow">
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, rotateY: 25, scale: 0.96 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          exit={{ opacity: 0, rotateY: -25, scale: 0.96 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`relative border border-slate-200 bg-slate-100 p-2 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] ${
            isIos ? "rounded-[2.5rem]" : "rounded-[1.9rem]"
          }`}
        >
          {isIos ? (
            <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
          ) : (
            <div className="absolute left-1/2 top-3 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-slate-900 ring-2 ring-slate-800" />
          )}

          <div
            className={`relative overflow-hidden bg-white aspect-[9/19] ${
              isIos ? "rounded-[2.1rem]" : "rounded-[1.5rem]"
            }`}
          >
            <img
              src={phoneShot.url}
              alt="CIROAS mobile app dashboard"
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>

          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
            {isIos ? "iOS" : "Android"}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
