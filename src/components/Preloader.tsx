import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const COUNTER_DURATION_MS = 850;
const IRIS_EXIT_MS = 750;
const HARD_SAFETY_TIMEOUT_MS = 2500;
const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setIsVisible(false);
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;
    let finished = false;
    let opened = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = "";
      setIsVisible(false);
      onCompleteRef.current?.();
    };

    const triggerOpen = () => {
      if (opened) return;
      opened = true;
      setProgress(100);
      setOpening(true);
      document.body.style.overflow = "";
      exitTimer = window.setTimeout(finish, IRIS_EXIT_MS);
    };

    // Hard safety timeout so the preloader can never get stuck at 100%
    const safetyTimer = window.setTimeout(finish, HARD_SAFETY_TIMEOUT_MS);

    const tick = (now: number) => {
      if (opened || finished) return;
      const t = Math.min((now - start) / COUNTER_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - t, 2.3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        triggerOpen();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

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
        style={{
          transitionDuration: "0.7s",
          transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent-primary) 18%, transparent) 0%, transparent 55%)",
          }}
        />
      </div>

      {/* Centered Inline SVG >_P Emblem with ONE Clean Glowing Progress Ring */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 1.15 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div className="relative h-36 w-36 sm:h-44 sm:w-44 flex items-center justify-center">
          {/* Single perfectly centered glowing accent ring */}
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
        transition={{ duration: 0.22 }}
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
