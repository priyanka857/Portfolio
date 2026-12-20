import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-aurora-cursor");

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target?.closest?.("[data-cursor]");
      if (target) {
        setLabel(target.getAttribute("data-cursor") || "");
        setHovered(true);
      } else {
        const interactive = e.target?.closest?.("a, button");
        setLabel("");
        setHovered(Boolean(interactive));
      }
    };

    const hide = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      document.body.classList.remove("has-aurora-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isPill = Boolean(label);

  return (
    <>
      {/* Inner crisp cyan dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: hovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 z-[220] h-2 w-2 rounded-full bg-cyan-300 pointer-events-none shadow-[0_0_12px_rgba(34,211,238,0.85)]"
      />

      {/* Magnetic outer ring that morphs into a glowing pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPill ? 1 : hovered ? 1.45 : 1,
          width: isPill ? "auto" : 34,
          height: isPill ? 32 : 34,
          paddingLeft: isPill ? 14 : 0,
          paddingRight: isPill ? 14 : 0,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className={`fixed top-0 left-0 z-[219] flex items-center justify-center rounded-full pointer-events-none whitespace-nowrap ${
          isPill
            ? "bg-gradient-to-r from-indigo-500/95 via-cyan-400/95 to-indigo-500/95 text-[#050508] shadow-[0_0_24px_rgba(34,211,238,0.5)] border border-cyan-200/60"
            : "border border-cyan-300/50 bg-indigo-500/10 backdrop-blur-[2px]"
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
