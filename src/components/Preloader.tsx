import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface PreloaderProps {
  onComplete?: () => void;
}

const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SAFETY_TIMEOUT_MS = 4500;
const FALLBACK_DURATION_MS = 2200;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"playing" | "split" | "done">("playing");
  const [videoFailed, setVideoFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const triggeredRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const triggerSplit = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setProgress(1);
    setPhase("split");
    document.body.style.overflow = "";
    onCompleteRef.current?.();
    window.setTimeout(() => setPhase("done"), 780);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("done");
      onCompleteRef.current?.();
      return;
    }

    document.body.style.overflow = "hidden";

    // Safety fallback timeout (4.5s max)
    const safetyTimer = window.setTimeout(triggerSplit, SAFETY_TIMEOUT_MS);

    return () => {
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, [triggerSplit]);

  // Smooth bottom Coral progress bar + fallback assembly timing
  useEffect(() => {
    if (phase !== "playing") return;
    const duration = videoFailed ? FALLBACK_DURATION_MS : SAFETY_TIMEOUT_MS;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (triggeredRef.current) return;
      const t = Math.min((now - start) / duration, 1);
      setProgress(t);
      if (videoFailed && t >= 1) {
        triggerSplit();
        return;
      }
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, videoFailed, triggerSplit]);

  if (phase === "done") return null;

  const isSplitting = phase === "split";

  const vignetteMask: React.CSSProperties = {
    maskImage: "radial-gradient(circle, black 62%, transparent 96%)",
    WebkitMaskImage: "radial-gradient(circle, black 62%, transparent 96%)",
  };

  return (
    <div
      aria-label="Intro animation"
      className={`fixed inset-0 z-[300] flex flex-col ${
        isSplitting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Top Shutter (#1B3026 Deep Forest Green) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 0.72, ease: SHUTTER_EASE }}
        className="h-1/2 w-full bg-[#1B3026] border-b border-cream/[0.06]"
      />

      {/* Bottom Shutter */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 0.72, ease: SHUTTER_EASE }}
        className="h-1/2 w-full bg-[#1B3026] border-t border-cream/[0.06]"
      />

      {/* Centered Video / 3D Shards Assembly Stage */}
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={isSplitting ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none"
      >
        {/* Soft Coral ambient backlight */}
        <div
          aria-hidden="true"
          className="absolute h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full blur-3xl opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(255,127,80,0.75) 0%, rgba(255,176,103,0.22) 48%, transparent 72%)",
          }}
        />

        {!videoFailed ? (
          <video
            src="/assets/logo-intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={triggerSplit}
            onError={() => setVideoFailed(true)}
            style={vignetteMask}
            className="relative h-[min(76vw,460px)] w-[min(76vw,460px)] object-contain mix-blend-lighten"
          />
        ) : (
          /* Seamless 2-stage 3D assembly crossfade when /assets/logo-intro.mp4 isn't added yet */
          <div
            style={vignetteMask}
            className="relative flex h-[min(72vw,380px)] w-[min(72vw,380px)] items-center justify-center"
          >
            {/* Stage 1: Flying shattered 3D glass & brushed metal fragments */}
            <motion.img
              src="/assets/logo-shards.png"
              alt=""
              initial={{ scale: 1.24, rotate: -6, opacity: 0.95 }}
              animate={{ scale: 0.88, rotate: 0, opacity: 0 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute h-full w-full object-contain"
            />
            {/* Stage 2: Assembled glowing 3D >_P emblem */}
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[78%] w-[78%] overflow-hidden rounded-[36px]"
            >
              <img
                src="/assets/brand-logo.png"
                alt="Priyanka Pandiyan 3D emblem"
                className="h-full w-full object-contain"
              />
              <span className="preloader-shimmer-sweep pointer-events-none absolute inset-0" />
            </motion.div>
          </div>
        )}
      </motion.div>

      {/* Bottom-Right Warm Coral SKIP INTRO -> Pill */}
      {!isSplitting && (
        <button
          type="button"
          onClick={triggerSplit}
          className="coral-magnetic-glow fixed bottom-7 right-6 sm:right-9 z-20 inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-coralInk hover:bg-cream transition-colors pointer-events-auto"
        >
          Skip Intro <ArrowRight size={13} aria-hidden="true" />
        </button>
      )}

      {/* Thin Animated Coral Progress Line along Bottom Edge */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 left-0 right-0 z-20 h-[2.5px] bg-cream/10 pointer-events-none"
      >
        <div
          className="h-full w-full origin-left bg-coral shadow-[0_0_14px_rgba(255,127,80,0.85)] will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
