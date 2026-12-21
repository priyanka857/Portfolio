import { useEffect, useRef } from "react";

export default function AmbientAuras() {
  const haloRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !haloRef.current) return;

    const halo = haloRef.current;
    let rafId = 0;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.4;
    let cx = tx;
    let cy = ty;
    let active = false;

    const tick = () => {
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.1;
      cy += dy * 0.1;
      halo.style.transform = `translate3d(${(cx - 220).toFixed(1)}px, ${(cy - 220).toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        active = false;
      }
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Slow-breathing warm Coral orb (pure feathered radial gradient, zero filter blur lag) */}
      <div
        className="aura-orb-coral absolute -top-[18vh] -right-[10vw] h-[56vw] w-[56vw] max-h-[760px] max-w-[760px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 127, 80, 0.16) 0%, rgba(255, 127, 80, 0.06) 38%, rgba(255, 127, 80, 0) 70%)",
        }}
      />

      {/* Slow-breathing Deep Forest Green orb */}
      <div
        className="aura-orb-forest absolute -bottom-[18vh] left-[16vw] h-[58vw] w-[58vw] max-h-[780px] max-w-[780px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 73, 59, 0.11) 0%, rgba(45, 73, 59, 0.04) 40%, rgba(45, 73, 59, 0) 70%)",
        }}
      />

      {/* Smooth pointer-following soft Coral glow halo */}
      <div
        ref={haloRef}
        className="hidden md:block absolute top-0 left-0 h-[440px] w-[440px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 127, 80, 0.14) 0%, rgba(255, 176, 103, 0.05) 36%, rgba(255, 127, 80, 0) 68%)",
        }}
      />
    </div>
  );
}
