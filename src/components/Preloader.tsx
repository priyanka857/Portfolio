import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const LOUVER_COUNT = 6;
const LOUVER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const COUNTER_DURATION_MS = 950;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [lifting, setLifting] = useState(false);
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
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNTER_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setLifting(true);
        document.body.style.overflow = "";
        onComplete?.();
        window.setTimeout(() => setDone(true), 1150);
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
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[300] ${
        lifting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* 6 Vertical Full-Height Deep Forest Green Louver Columns */}
      <div className="grid h-full w-full grid-cols-6">
        {Array.from({ length: LOUVER_COUNT }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "0%" }}
            animate={{ y: lifting ? "-100%" : "0%" }}
            transition={{
              duration: 0.74,
              delay: lifting ? i * 0.055 : 0,
              ease: LOUVER_EASE,
            }}
            className="h-full w-full bg-[#1B3026] border-r border-cream/[0.05] last:border-r-0 will-change-transform"
          />
        ))}
      </div>

      {/* Centered Inline SVG >_P Emblem Ignition */}
      <motion.div
        animate={lifting ? { opacity: 0, scale: 0.92 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.26, ease: "easeOut" }}
        className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div
          className="relative h-28 w-28 sm:h-36 sm:w-36 flex items-center justify-center"
          style={{
            filter: "drop-shadow(0 0 24px rgba(255,127,80,0.6))",
          }}
        >
          <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
            <rect
              x="6"
              y="6"
              width="108"
              height="108"
              rx="28"
              stroke="rgba(243,234,219,0.22)"
              strokeWidth="1.5"
              fill="rgba(27,48,38,0.65)"
            />

            {/* Brushed Warm Cream chevron > drawn via stroke-dashoffset */}
            <motion.path
              d="M24 38L44 60L24 82"
              stroke="#F3EADB"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0.45 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Luminous Coral underscore _ igniting */}
            <motion.path
              d="M46 82H64"
              stroke="#FF7F50"
              strokeWidth="7.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.38, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Luminous Coral geometric P igniting */}
            <motion.path
              d="M72 82V38H88C96 38 101 43 101 51C101 59 96 64 88 64H72"
              stroke="#FF7F50"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>
      </motion.div>

      {/* Bottom-Right Sleek Fraunces Italic Kinetic Counter */}
      <motion.div
        animate={lifting ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="fixed bottom-7 right-7 sm:bottom-10 sm:right-10 z-10 pointer-events-none flex items-baseline gap-1"
      >
        <span className="font-serif italic font-semibold text-5xl sm:text-7xl leading-none tracking-[-0.04em] text-cream tabular-nums">
          {String(progress).padStart(2, "0")}
        </span>
        <span className="font-mono text-lg sm:text-2xl text-coral">%</span>
      </motion.div>
    </div>
  );
}
