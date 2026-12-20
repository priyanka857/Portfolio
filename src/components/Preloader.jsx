import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState("loading"); // loading -> splitting -> done
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(100);
      setPhase("done");
      onComplete?.();
      return;
    }

    const duration = 800;
    const start = performance.now();
    let rafId = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 2.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      setPhase("splitting");
      onComplete?.();
      doneTimer = window.setTimeout(() => setPhase("done"), 780);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const isSplitting = phase === "splitting";
  const pctLabel = `${String(progress).padStart(2, "0")}%`;

  return (
    <div
      className="fixed inset-0 z-[200] pointer-events-none"
      aria-hidden="true"
    >
      {/* Top curtain half */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-velvet flex items-end justify-between px-6 md:px-12 pb-5"
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
            PRIYANKA PANDIYAN
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone/70">
            ED. 2027
          </span>
        </div>

        {/* Kinetic percentage counter */}
        <span className="font-display font-extrabold tabular-nums text-[clamp(3.2rem,9vw,6.8rem)] leading-none tracking-[-0.04em] text-amber">
          {pctLabel}
        </span>
      </motion.div>

      {/* Bottom curtain half */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-velvet flex items-start justify-between px-6 md:px-12 pt-5"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
          WEB &bull; AI SYSTEMS
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
          COIMBATORE, IN
        </span>
      </motion.div>

      {/* Razor-thin 1px #FF3B00 horizontal progress line splitting vertically */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isSplitting ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute top-1/2 left-0 right-0 h-[1px] -translate-y-1/2 origin-left bg-amber shadow-[0_0_16px_rgba(255,59,0,0.65)] will-change-transform"
        style={{ transform: `translateY(-50%) scaleX(${progress / 100})` }}
      />
    </div>
  );
}
