import React, { useEffect, useRef } from "react";

export default function GrainAndSpotlight() {
  const spotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || !motionAllowed || !spotRef.current) return;

    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.35;
    let cx = tx;
    let cy = ty;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (spotRef.current) {
        spotRef.current.style.transform = `translate3d(${cx - 320}px, ${cy - 320}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Cursor-following soft ambient molten amber spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[1] h-[640px] w-[640px] rounded-full opacity-45 will-change-transform hidden md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(255,59,0,0.09) 0%, rgba(255,59,0,0.03) 34%, transparent 68%)",
        }}
      />

      {/* 35mm animated SVG film grain overlay (opacity 0.03) */}
      <svg className="film-grain" aria-hidden="true">
        <filter id="atelier-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#atelier-grain)" />
      </svg>
    </>
  );
}
