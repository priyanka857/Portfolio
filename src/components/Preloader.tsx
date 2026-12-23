import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const COUNTER_DURATION_MS = 900;
const IRIS_DURATION_MS = 880;
const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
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
    let finishTimer = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNTER_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - t, 2.3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setOpening(true);
        document.body.style.overflow = "";
        onComplete?.();
        finishTimer = window.setTimeout(() => setDone(true), IRIS_DURATION_MS + 60);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (done) return null;

  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[300] ${
        opening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Full-screen active theme deep primary curtain opening via circular Liquid Iris Portal */}
      <div
        className={`iris-curtain absolute inset-0 bg-forestDeep ${
          opening ? "iris-open" : ""
        }`}
      >
        {/* Subtle radial accent backlight behind emblem */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent-primary) 18%, transparent) 0%, transparent 55%)",
          }}
        />
      </div>

      {/* Expanding glowing accent iris edge ring */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={
          opening
            ? { scale: 18, opacity: [0.95, 0.5, 0] }
            : { scale: 1, opacity: 0.85 }
        }
        transition={
          opening
            ? { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
            : { duration: 0.4 }
        }
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-36 w-36 sm:h-44 sm:w-44 rounded-full pointer-events-none"
        style={{
          border: "2px solid var(--accent-primary)",
          boxShadow:
            "0 0 28px color-mix(in srgb, var(--accent-primary) 65%, transparent), inset 0 0 18px color-mix(in srgb, var(--accent-primary) 35%, transparent)",
        }}
      />

      {/* Centered Inline SVG >_P Emblem + Glowing Progress Ring */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 1.18 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div className="relative h-36 w-36 sm:h-44 sm:w-44 flex items-center justify-center">
          {/* Glowing accent progress ring */}
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full -rotate-90"
            fill="none"
          >
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
            />
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              style={{
                stroke: "var(--accent-primary)",
                filter:
                  "drop-shadow(0 0 8px color-mix(in srgb, var(--accent-primary) 80%, transparent))",
              }}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>

          {/* Clean transparent >_P SVG emblem */}
          <svg
            viewBox="0 0 120 120"
            fill="none"
            className="relative h-24 w-24 sm:h-28 sm:w-28"
            style={{
              filter:
                "drop-shadow(0 0 18px color-mix(in srgb, var(--accent-primary) 55%, transparent))",
            }}
          >
            <motion.path
              d="M24 38L44 60L24 82"
              style={{ stroke: "var(--on-secondary)" }}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0.45 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M46 82H64"
              style={{ stroke: "var(--accent-primary)" }}
              strokeWidth="7.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.36, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M72 82V38H88C96 38 101 43 101 51C101 59 96 64 88 64H72"
              style={{ stroke: "var(--accent-primary)" }}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.48, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>
      </motion.div>

      {/* Bottom-Right Kinetic Fraunces Italic Counter */}
      <motion.div
        animate={opening ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="fixed bottom-7 right-7 sm:bottom-10 sm:right-10 z-10 pointer-events-none flex items-baseline gap-1"
      >
        <span className="font-serif italic font-semibold text-5xl sm:text-7xl leading-none tracking-[-0.04em] text-onSecondary tabular-nums">
          {String(progress).padStart(2, "0")}
        </span>
        <span className="font-mono text-lg sm:text-2xl text-coral">%</span>
      </motion.div>
    </div>
  );
}
