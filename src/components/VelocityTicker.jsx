import React, { useEffect, useRef } from "react";
import { TICKER_ITEMS } from "../data/portfolioData";

export default function VelocityTicker({ velocityRef }) {
  const trackRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let offset = 0;
    let currentSkew = 0;
    let dir = -1;
    let rafId = 0;

    const tick = () => {
      const vel = velocityRef?.current || 0;
      if (Math.abs(vel) > 0.6) {
        dir = vel > 0 ? -1 : 1;
      }

      const speed = 0.045 + Math.min(Math.abs(vel) * 0.015, 0.35);
      offset += speed * dir;

      if (offset <= -50) offset += 50;
      if (offset >= 0) offset -= 50;

      const targetSkew = Math.max(-10, Math.min(10, vel * 0.22));
      currentSkew += (targetSkew - currentSkew) * 0.1;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${offset}%, 0, 0)`;
      }
      if (wrapRef.current) {
        wrapRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [velocityRef]);

  const row = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-b border-hairline py-6 md:py-8 bg-velvet"
    >
      <div ref={wrapRef} className="will-change-transform">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-10 md:gap-14 will-change-transform"
        >
          {row.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 md:gap-14 whitespace-nowrap"
            >
              <span
                className={
                  i % 2 === 1
                    ? "font-serif italic text-3xl md:text-5xl text-amber"
                    : "font-display font-extrabold text-2xl md:text-4xl tracking-[-0.03em] text-bone"
                }
              >
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
