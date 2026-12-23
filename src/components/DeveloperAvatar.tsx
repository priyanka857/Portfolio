import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function DeveloperAvatar() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.4, once: true });
  const [waveKey, setWaveKey] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Trigger lively wave sway + speech bubble when scrolled into view
  useEffect(() => {
    if (!inView) return;
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  }, [inView]);

  const replayWave = () => {
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  };

  // Smooth global cursor-tracking 3D look & head-turn
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const sheenX = useTransform(sx, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(sy, [-0.5, 0.5], [15, 85]);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 245, 232, 0.34) 0%, rgba(255, 127, 80, 0.14) 28%, transparent 62%)`;

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - cx) / Math.max(window.innerWidth * 0.65, 1)));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - cy) / Math.max(window.innerHeight * 0.65, 1)));
      mx.set(nx);
      my.set(ny);
    };

    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  return (
    <div
      ref={cardRef}
      onClick={replayWave}
      role="button"
      tabIndex={0}
      aria-label="Priyanka sticker avatar — click to replay wave"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          replayWave();
        }
      }}
      style={{ perspective: "900px" }}
      className="group relative w-full h-full min-h-[280px] max-h-[360px] rounded-2xl overflow-visible select-none cursor-pointer"
    >
      {/* Floating high-contrast speech pill synced with wave */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={`bubble-${waveKey}`}
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
            className="absolute -top-3.5 left-3 sm:left-4 z-30 inline-flex items-center gap-1.5 rounded-full border-2 border-[#FF7F50] bg-[#1B3026]/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#F3EADB] shadow-[0_10px_26px_-8px_rgba(0,0,0,0.45)] whitespace-nowrap"
          >
            <span>Hii!</span>
            <motion.span
              key={`hand-${waveKey}`}
              aria-hidden="true"
              className="inline-block origin-[70%_70%] text-base leading-none"
              animate={
                waveKey > 0
                  ? { rotate: [0, 22, -12, 20, -8, 0] }
                  : { rotate: 0 }
              }
              transition={{ duration: 1.15, ease: "easeInOut" }}
            >
              👋
            </motion.span>
            <span>Welcome!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Cursor-Tracking + Scroll-Triggered Sway Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          x: shiftX,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full min-h-[280px] max-h-[360px] rounded-2xl overflow-hidden border border-[var(--accent-primary)]/40 bg-forestDeep shadow-[0_22px_48px_-20px_rgba(0,0,0,0.45)] will-change-transform"
      >
        <motion.div
          key={`sway-${waveKey}`}
          initial={{ rotate: 0, y: 0 }}
          animate={
            waveKey > 0
              ? { rotate: [0, -6, 7, -5, 4, 0], y: [0, -8, 0] }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: 1.15, ease: "easeInOut" }}
          className="w-full h-full origin-bottom"
        >
          <img
            src="/assets/priyanka-sticker.png"
            alt="Priyanka Pandiyan 3D sticker avatar"
            loading="lazy"
            decoding="async"
            className="w-full h-full min-h-[280px] max-h-[360px] object-cover object-top rounded-2xl"
          />
        </motion.div>

        {/* Dynamic cursor-reactive specular light sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 opacity-85 mix-blend-soft-light"
        />

        {/* Replay hint pill */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            replayWave();
          }}
          className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-[#FF7F50]/60 bg-[#1B3026]/90 backdrop-blur-sm px-2.5 py-1 font-mono text-[9.5px] font-medium text-[#F3EADB] hover:border-[#FF7F50] hover:bg-[#FF7F50] hover:text-[#1A2B22] transition-colors"
        >
          👋 Wave Again
        </button>
      </motion.div>
    </div>
  );
}
