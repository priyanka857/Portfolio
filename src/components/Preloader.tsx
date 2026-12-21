import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete?: () => void;
}

const PORTAL_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const SAFETY_TIMEOUT_MS = 3200;
const FALLBACK_ZOOM_MS = 1750;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"intro" | "portal" | "done">("intro");
  const [videoFailed, setVideoFailed] = useState(false);
  const triggeredRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const triggerPortalZoom = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setPhase("portal");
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
    const fallbackTimer = window.setTimeout(
      triggerPortalZoom,
      videoFailed ? FALLBACK_ZOOM_MS : SAFETY_TIMEOUT_MS
    );

    return () => {
      window.clearTimeout(fallbackTimer);
      document.body.style.overflow = "";
    };
  }, [triggerPortalZoom, videoFailed]);

  if (phase === "done") return null;

  const isZooming = phase === "portal";

  const vignetteMask: React.CSSProperties = {
    maskImage: "radial-gradient(circle, black 62%, transparent 95%)",
    WebkitMaskImage: "radial-gradient(circle, black 62%, transparent 95%)",
  };

  return (
    <motion.div
      aria-label="Opening cinema sequence"
      initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      animate={
        isZooming
          ? {
              opacity: 0,
              scale: 12,
              filter: "blur(16px)",
            }
          : {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }
      }
      transition={{ duration: 0.75, ease: PORTAL_EASE }}
      className={`fixed inset-0 z-[300] flex items-center justify-center bg-[#1B3026] will-change-transform ${
        isZooming ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Subtle Coral ambient core glow behind emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[min(68vw,420px)] w-[min(68vw,420px)] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(255,127,80,0.82) 0%, rgba(255,176,103,0.2) 50%, transparent 74%)",
        }}
      />

      {!videoFailed ? (
        <video
          src="/assets/logo-intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={triggerPortalZoom}
          onError={() => setVideoFailed(true)}
          style={vignetteMask}
          className="relative h-[min(76vw,460px)] w-[min(76vw,460px)] object-contain mix-blend-lighten"
        />
      ) : (
        <div
          style={vignetteMask}
          className="relative flex h-[min(72vw,380px)] w-[min(72vw,380px)] items-center justify-center"
        >
          <motion.img
            src="/assets/logo-shards.png"
            alt=""
            initial={{ scale: 1.24, rotate: -6, opacity: 0.95 }}
            animate={{ scale: 0.88, rotate: 0, opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute h-full w-full object-contain"
          />
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
  );
}
