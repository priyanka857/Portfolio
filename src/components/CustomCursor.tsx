import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-coral-cursor");

    let lastLabel = "";
    let lastHovered = false;
    let lastVisible = false;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!lastVisible) {
        lastVisible = true;
        setVisible(true);
      }

      const target = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      if (target) {
        const nextLabel = target.getAttribute("data-cursor") || "";
        if (nextLabel !== lastLabel) {
          lastLabel = nextLabel;
          setLabel(nextLabel);
        }
        if (!lastHovered) {
          lastHovered = true;
          setHovered(true);
        }
      } else {
        const interactive = Boolean((e.target as HTMLElement | null)?.closest?.("a, button"));
        if (lastLabel !== "") {
          lastLabel = "";
          setLabel("");
        }
        if (interactive !== lastHovered) {
          lastHovered = interactive;
          setHovered(interactive);
        }
      }
    };

    const hide = () => {
      lastVisible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      document.body.classList.remove("has-coral-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;
  const isPill = Boolean(label);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: rawX, y: rawY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && !isPill ? 1 : 0, scale: hovered ? 0.45 : 1 }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 z-[260] h-2 w-2 rounded-full bg-coral pointer-events-none shadow-[0_0_12px_rgba(255,127,80,0.85)]"
      />
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPill ? 1 : hovered ? 1.45 : 1,
          width: isPill ? "auto" : 32,
          height: isPill ? 30 : 32,
          paddingLeft: isPill ? 13 : 0,
          paddingRight: isPill ? 13 : 0,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={`fixed top-0 left-0 z-[259] flex items-center justify-center rounded-full pointer-events-none whitespace-nowrap ${
          isPill
            ? "bg-coral text-coralInk shadow-[0_0_24px_rgba(255,127,80,0.65)] border border-forestDeep/10"
            : "border border-coral/70 bg-coral/10 shadow-[0_0_16px_rgba(255,127,80,0.28)]"
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
