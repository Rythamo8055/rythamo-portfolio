"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const t0 = performance.now();
    const DURATION = 1400;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / DURATION, 1);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLoading(false), 200);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
        >
          <div className="w-[min(360px,74vw)] text-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mb-6 text-3xl font-bold tracking-tight"
            >
              RYTH
            </motion.div>
            <div className="relative h-px w-full overflow-hidden bg-white/15">
              <div
                className="absolute inset-y-0 left-0 bg-white"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] tracking-[0.2em] uppercase text-dim">
              <span>Setting the stage</span>
              <span className="tabular-nums">{pct}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
