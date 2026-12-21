import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"intro" | "split" | "done">("intro");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      onComplete?.();
      return;
    }

    document.body.style.overflow = "hidden";

    // 1.4s logo studio intro before crisp vertical shutter split
    const splitTimer = window.setTimeout(() => {
      setPhase("split");
      document.body.style.overflow = "";
      onComplete?.();
    }, 1400);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 2200);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (phase === "done") return null;

  const isSplitting = phase === "split";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[300] pointer-events-none flex flex-col"
    >
      {/* Top shutter (#1B3026 Deep Forest Green) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 0.72, ease: SHUTTER_EASE }}
        className="h-1/2 w-full bg-[#1B3026] border-b border-cream/[0.06]"
      />

      {/* Bottom shutter */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 0.72, ease: SHUTTER_EASE }}
        className="h-1/2 w-full bg-[#1B3026] border-t border-cream/[0.06]"
      />

      {/* Centered Logo Studio Emblem with Coral Backlight & Diagonal Shimmer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          isSplitting
            ? { opacity: 0, scale: 1.06 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: isSplitting ? 0.28 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 flex flex-col items-center justify-center z-10"
      >
        <div className="relative flex items-center justify-center">
          {/* Warm Coral radial backlight glow */}
          <div
            className="pointer-events-none absolute h-52 w-52 rounded-full blur-3xl opacity-55"
            style={{
              background:
                "radial-gradient(circle, rgba(255,127,80,0.85) 0%, rgba(255,176,103,0.28) 48%, transparent 74%)",
            }}
          />

          {/* Framed Logo Badge with Diagonal Light-Shimmer Sweep */}
          <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-[28px] overflow-hidden border border-coral/35 bg-[#1B3026] shadow-[0_24px_60px_rgba(0,0,0,0.45),0_0_40px_rgba(255,127,80,0.35)]">
            <img
              src="/assets/priyanka-logo.png"
              alt=""
              width={128}
              height={128}
              className="h-full w-full object-contain p-2.5"
            />
            <span className="preloader-shimmer-sweep pointer-events-none absolute inset-0" />
          </div>
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.26em] text-cream/80">
          Priyanka Pandiyan
        </p>
      </motion.div>
    </div>
  );
}
