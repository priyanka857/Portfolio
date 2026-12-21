import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 680;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out counter
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setSplitting(true);
        window.setTimeout(() => {
          document.body.style.overflow = "";
          onComplete?.();
        }, 280);
        window.setTimeout(() => {
          setDone(true);
        }, 820);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[300] pointer-events-none flex flex-col"
      >
        {/* Top shutter curtain */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "-100%" : "0%" }}
          transition={{ duration: 0.72, ease: CURTAIN_EASE }}
          className="relative h-1/2 w-full bg-[#050508] overflow-hidden border-b border-white/[0.04]"
        />

        {/* Bottom shutter curtain */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "100%" : "0%" }}
          transition={{ duration: 0.72, ease: CURTAIN_EASE }}
          className="relative h-1/2 w-full bg-[#050508] overflow-hidden border-t border-white/[0.04]"
        />

        {/* Centered horizontal #22D3EE progress line + Syne counter */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 1.04 : 1 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-0 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center px-6 md:px-12"
        >
          <div className="mb-4 flex w-full max-w-[440px] items-baseline justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted">
              Priyanka Pandiyan
            </span>
            <span className="font-display font-extrabold text-3xl md:text-4xl tracking-[-0.04em] text-[#F4F5FA] tabular-nums">
              {String(progress).padStart(2, "0")}
              <span className="text-[#22D3EE] text-xl md:text-2xl ml-0.5">%</span>
            </span>
          </div>

          <div className="h-[1.5px] w-full max-w-[440px] bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#22D3EE] origin-left will-change-transform shadow-[0_0_16px_rgba(34,211,238,0.85)]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
