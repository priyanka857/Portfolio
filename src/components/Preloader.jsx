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
      const t = Math.min((now - start) / duration, 1);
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
        }, 840);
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
        {/* Top shutter */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "-100%" : "0%" }}
          transition={{ duration: 0.74, ease: CURTAIN_EASE }}
          className="relative h-1/2 w-full bg-[#040406] border-b border-white/[0.04]"
        />

        {/* Bottom shutter */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: splitting ? "100%" : "0%" }}
          transition={{ duration: 0.74, ease: CURTAIN_EASE }}
          className="relative h-1/2 w-full bg-[#040406] border-t border-white/[0.04]"
        />

        {/* Centered laser progress line + large Syne monospace counter */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 1.03 : 1 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-x-0 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center px-6 md:px-12"
        >
          <div className="mb-4 flex w-full max-w-[520px] items-end justify-between gap-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted pb-1.5">
              Priyanka Pandiyan &bull; Boot
            </span>
            <span className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.05em] leading-none text-[#F4F5FA] tabular-nums">
              {String(progress).padStart(2, "0")}
              <span className="font-mono text-2xl sm:text-3xl text-[#38BDF8] ml-0.5">
                %
              </span>
            </span>
          </div>

          <div className="h-[1px] w-full max-w-[520px] bg-white/10 overflow-hidden">
            <div
              className="h-full bg-[#38BDF8] origin-left will-change-transform shadow-[0_0_18px_rgba(56,189,248,0.95)]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
