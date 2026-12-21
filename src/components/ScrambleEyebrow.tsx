import { useEffect, useRef, useState } from "react";

interface ScrambleEyebrowProps {
  text: string;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";

export default function ScrambleEyebrow({ text, className = "" }: ScrambleEyebrowProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [display, setDisplay] = useState(text);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const runScramble = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const totalFrames = 24;
      let frame = 0;

      const step = () => {
        frame += 1;
        const revealCount = Math.floor((frame / totalFrames) * text.length);
        let next = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === " " || ch === "/" || ch === "&" || i < revealCount) {
            next += ch;
          } else {
            next += CHARS[(i * 7 + frame * 3) % CHARS.length];
          }
        }
        setDisplay(next);
        if (frame < totalFrames) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(text);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runScramble();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [text]);

  return (
    <p
      ref={ref}
      aria-label={text}
      className={`font-mono text-[11px] uppercase tracking-[0.16em] text-coralDeep mb-2 tabular-nums ${className}`}
    >
      {display}
    </p>
  );
}
