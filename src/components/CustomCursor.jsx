import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !motion) return;

    document.body.classList.add("has-atelier-cursor");

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let rafId = 0;

    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      if (target.closest("input, textarea, select")) {
        setHidden(true);
        return;
      }
      setHidden(false);

      const cursorNode = target.closest("[data-cursor]");
      if (cursorNode) {
        setLabel(cursorNode.getAttribute("data-cursor") || "VIEW ↗");
        setExpanded(true);
        return;
      }
      if (target.closest("a, button")) {
        setLabel("VIEW ↗");
        setExpanded(true);
        return;
      }
      setExpanded(false);
    };

    const onLeave = () => {
      setVisible(false);
      setExpanded(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("has-atelier-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[120] hidden md:flex items-center justify-center rounded-full bg-amber text-velvet font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-[width,height,opacity,padding] duration-200 ease-out will-change-transform ${
        !visible || hidden ? "opacity-0" : "opacity-100"
      } ${expanded ? "h-9 px-4 min-w-[84px]" : "h-2.5 w-2.5"}`}
    >
      <span
        className={`whitespace-nowrap transition-opacity duration-150 ${
          expanded ? "opacity-100" : "opacity-0"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
