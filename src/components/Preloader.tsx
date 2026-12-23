import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const HOLD_BEFORE_IRIS_MS = 850;
const IRIS_EXIT_MS = 750;
const HARD_SAFETY_TIMEOUT_MS = 2500;

export default function Preloader({ onComplete }: PreloaderProps) {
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
    let finished = false;
    let opened = false;
    let exitTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = "";
      setIsVisible(false);
      onCompleteRef.current?.();
    };

    const triggerOpen = () => {
      if (opened || finished) return;
      opened = true;
      setOpening(true);
      document.body.style.overflow = "";
      exitTimer = window.setTimeout(finish, IRIS_EXIT_MS);
    };

    const openTimer = window.setTimeout(triggerOpen, HOLD_BEFORE_IRIS_MS);
    const safetyTimer = window.setTimeout(finish, HARD_SAFETY_TIMEOUT_MS);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[300] ${
        opening ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Active theme deep curtain opening via circular Liquid Iris Portal */}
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

      {/* Centered >_P Logo with Dual-Axis Orbital Light-Rings & Radar Pulse Ripple */}
      <motion.div
        animate={opening ? { opacity: 0, scale: 1.18 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        <div className="relative h-44 w-44 sm:h-52 sm:w-52 flex items-center justify-center">
          {/* Soft expanding radar pulse wave behind >_P */}
          <motion.span
            initial={{ scale: 0.62, opacity: 0.55 }}
            animate={{ scale: 1.55, opacity: 0 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-4 rounded-full"
            style={{
              border: "1.5px solid var(--accent-primary)",
              boxShadow:
                "0 0 22px color-mix(in srgb, var(--accent-primary) 45%, transparent)",
            }}
          />

          {/* Outer orbital glowing accent arc (clockwise) */}
          <motion.svg
            viewBox="0 0 140 140"
            fill="none"
            className="absolute inset-0 h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="70"
              cy="70"
              r="60"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="95 282"
              style={{
                stroke: "var(--accent-primary)",
                filter:
                  "drop-shadow(0 0 8px color-mix(in srgb, var(--accent-primary) 85%, transparent))",
              }}
            />
          </motion.svg>

          {/* Inner orbital light arc (counter-clockwise) */}
          <motion.svg
            viewBox="0 0 140 140"
            fill="none"
            className="absolute inset-0 h-full w-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="70"
              cy="70"
              r="47"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="72 224"
              style={{
                stroke: "var(--on-secondary)",
                opacity: 0.65,
              }}
            />
          </motion.svg>

          {/* Crisp transparent >_P SVG emblem with blinking underscore */}
          <svg
            viewBox="0 0 120 120"
            fill="none"
            className="relative h-20 w-20 sm:h-24 sm:w-24"
            style={{
              filter:
                "drop-shadow(0 0 18px color-mix(in srgb, var(--accent-primary) 55%, transparent))",
            }}
          >
            <motion.path
              d="M24 38L44 60L24 82"
              style={{ stroke: "var(--on-secondary)" }}
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0.5 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
            <path
              d="M46 82H64"
              style={{ stroke: "var(--accent-primary)" }}
              strokeWidth="8"
              strokeLinecap="round"
              className="brand-cursor-blink"
            />
            <motion.path
              d="M72 82V38H88C96 38 101 43 101 51C101 59 96 64 88 64H72"
              style={{ stroke: "var(--accent-primary)" }}
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              initial={{ strokeDashoffset: 1, opacity: 0 }}
              animate={{ strokeDashoffset: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
