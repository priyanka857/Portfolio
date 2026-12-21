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

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      halo.style.transform = `translate3d(${cx - 180}px, ${cy - 180}px, 0)`;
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
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Slow-breathing warm Coral orb */}
      <div
        className="aura-orb-coral absolute -top-[14vh] -right-[8vw] h-[48vw] w-[48vw] max-h-[640px] max-w-[640px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 127, 80, 0.16) 0%, rgba(255, 127, 80, 0.04) 55%, transparent 75%)",
        }}
      />

      {/* Slow-breathing Deep Forest Green orb */}
      <div
        className="aura-orb-forest absolute -bottom-[16vh] left-[18vw] h-[50vw] w-[50vw] max-h-[660px] max-w-[660px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 73, 59, 0.12) 0%, rgba(45, 73, 59, 0.03) 56%, transparent 76%)",
        }}
      />

      {/* Smooth pointer-following soft Coral glow halo */}
      <div
        ref={haloRef}
        className="hidden md:block absolute top-0 left-0 h-[360px] w-[360px] rounded-full blur-[65px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 127, 80, 0.18) 0%, rgba(255, 176, 103, 0.07) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
