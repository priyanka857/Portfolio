import React, { useEffect, useRef } from "react";

export default function AuroraBackdrop() {
  const glowRef = useRef(null);

  // Subtle interactive grid spotlight following the pointer (no React re-renders)
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const el = glowRef.current;
    if (!el) return;

    let rafId = 0;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.35;
    let cx = tx;
    let cy = ty;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.background = `radial-gradient(560px circle at ${cx}px ${cy}px, rgba(99, 102, 241, 0.13), rgba(34, 211, 238, 0.07) 36%, transparent 68%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-obsidian"
    >
      {/* Floating ambient Electric Indigo & Cyan aurora orbs */}
      <div
        className="aurora-orb-a absolute -top-[18vh] -left-[12vw] h-[62vw] w-[62vw] max-h-[760px] max-w-[760px] rounded-full opacity-30 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.72) 0%, rgba(99,102,241,0.12) 48%, transparent 72%)",
        }}
      />
      <div
        className="aurora-orb-b absolute top-[18vh] -right-[16vw] h-[56vw] w-[56vw] max-h-[700px] max-w-[700px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.68) 0%, rgba(34,211,238,0.1) 50%, transparent 74%)",
        }}
      />
      <div
        className="aurora-orb-c absolute -bottom-[22vh] left-[22vw] h-[52vw] w-[52vw] max-h-[640px] max-w-[640px] rounded-full opacity-20 blur-[125px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.62) 0%, rgba(34,211,238,0.18) 46%, transparent 72%)",
        }}
      />

      {/* Subtle architectural grid mesh */}
      <div
        className="aurora-grid-mesh absolute inset-0 opacity-70"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.85) 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.85) 20%, transparent 100%)",
        }}
      />

      {/* Pointer-tracked interactive ambient glow */}
      <div ref={glowRef} className="absolute inset-0 hidden md:block" />
    </div>
  );
}
