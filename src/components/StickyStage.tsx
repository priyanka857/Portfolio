import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import { BrandLogo } from "./BrandLogo";
import MagneticCta from "./MagneticCta";

interface StickyStageProps {
  activeSection: string;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onNavigate: (href: string) => void;
}

const CYCLING_ROLES = [
  "MERN Stack Developer",
  "Full-Stack Engineer",
  "C++ Tutor",
  "Freelancer",
] as const;

const DOCK_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "lab", label: "Lab", href: "#lab" },
  { id: "research", label: "Research", href: "#research" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export default function StickyStage({
  activeSection,
  progressBarRef,
  onNavigate,
}: StickyStageProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [hoveredDockIdx, setHoveredDockIdx] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  // Pointer-tracked 3D tilt on organic liquid-morphing portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 160, damping: 20 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 160, damping: 20 });

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <aside className="relative lg:w-[44%] xl:w-[40%] lg:sticky lg:top-0 lg:h-screen bg-cream editorial-dot-bg border-b lg:border-b-0 lg:border-r border-hairline flex flex-col justify-between px-4 sm:px-8 lg:px-7 xl:px-10 py-5 overflow-hidden">
      {/* Subtle sunlit Coral ambient corner wash (pure gradient, zero blur repaint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 127, 80, 0.22) 0%, rgba(255, 127, 80, 0.05) 45%, rgba(255, 127, 80, 0) 70%)",
        }}
      />

      {/* Top Brand Logo + Live Coral Status Pill */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("#top");
          }}
          className="group inline-flex items-center gap-2.5"
        >
          <BrandLogo className="h-11 w-11" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
            ED. 2027
          </span>
        </a>

        <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-alabaster/90 backdrop-blur-sm px-3.5 py-1.5">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
          </span>
          <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.06em] text-forest">
            Available &bull; Coimbatore, IN
          </span>
        </div>
      </div>

      {/* Center Stage: Fraunces Kinetic Headline + Liquid-Morphing Portrait */}
      <div className="relative z-10 my-5 lg:my-auto grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-6 lg:flex lg:flex-col lg:items-stretch lg:gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-forestMuted mb-1.5">
            Available for Full-Stack Roles &amp; Freelance
          </p>
          <h1 className="font-serif font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.35rem,4vw,3.95rem)] text-forest">
            {IDENTITY.name}
          </h1>

          {/* Smooth Italic Coral Role Switcher */}
          <div className="mt-2 h-9 sm:h-10 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={CYCLING_ROLES[roleIdx]}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif italic font-medium text-[clamp(1.25rem,2.1vw,1.8rem)] text-coralDeep leading-tight"
              >
                {CYCLING_ROLES[roleIdx]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-2.5 max-w-[44ch] text-[14px] leading-[1.6] text-bodyInk/85">
            MCA student (2025&ndash;2027), C++ Tutor at Cybernaut Ed Tech, and
            ISBN-published Deep Learning researcher engineering resilient web
            products from Coimbatore.
          </p>
        </div>

        {/* Organic Liquid-Morphing SVG Clip-Path Portrait */}
        <div
          onPointerMove={handlePortraitMove}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{ perspective: 900 }}
          className="relative flex flex-row sm:flex-col lg:flex-row items-center sm:items-start lg:items-center gap-4 sm:gap-4 lg:gap-5"
        >
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
            className="relative h-28 w-28 sm:h-32 sm:w-32 lg:h-28 lg:w-28 xl:h-36 xl:w-36 shrink-0"
          >
            {/* Outer subtle Coral ring */}
            <div
              aria-hidden="true"
              className="liquid-morph-frame absolute -inset-2 bg-coral/25 border border-coral/60"
            />
            <div className="liquid-morph-frame relative h-full w-full overflow-hidden border-2 border-forest bg-alabaster shadow-[0_22px_48px_-20px_rgba(45,73,59,0.4)]">
              <img
                src={IDENTITY.portrait}
                alt="Portrait of Priyanka Pandiyan"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Compact vertical stats */}
          <div className="space-y-3 font-mono text-[11px]">
            <div className="border-l-2 border-forest pl-3">
              <strong className="block font-serif text-2xl font-semibold text-forest leading-none">
                10+
              </strong>
              <span className="text-forestMuted">Deployed Builds</span>
            </div>
            <div className="border-l-2 border-coral pl-3">
              <strong className="block font-serif text-2xl font-semibold text-coralDeep leading-none">
                01
              </strong>
              <span className="text-forestMuted">ISBN Research</span>
            </div>
            <div className="border-l-2 border-forest/35 pl-3">
              <strong className="block font-serif text-2xl font-semibold text-forest leading-none">
                8.5
              </strong>
              <span className="text-forestMuted">BCA CGPA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Apple-Style Spring Magnifying Dock + Stream Progress Hairline */}
      <div className="relative z-10 mt-4 lg:mt-0 lg:space-y-3">
        <nav
          aria-label="Quick stage dock"
          onPointerLeave={() => setHoveredDockIdx(null)}
          className="hidden lg:flex flex-wrap items-center gap-1.5 rounded-2xl border border-hairline bg-alabaster/95 backdrop-blur-md p-1.5 shadow-[0_14px_34px_-16px_rgba(45,73,59,0.28)]"
        >
          {DOCK_LINKS.map((item, idx) => {
            const isActive = activeSection === item.id;
            const distance = hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx);
            const scale = distance === 0 ? 1.14 : distance === 1 ? 1.05 : 1;
            const liftY = distance === 0 ? -3 : distance === 1 ? -1.5 : 0;

            return (
              <motion.a
                key={item.id}
                href={item.href}
                onPointerEnter={() => setHoveredDockIdx(idx)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                animate={{ scale, y: liftY }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
                className={`relative rounded-xl px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.04em] whitespace-nowrap shrink-0 ${
                  isActive ? "text-coralInk font-semibold" : "text-forestMuted hover:text-forest"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="apple-dock-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-coral shadow-[0_0_18px_rgba(255,127,80,0.48)] -z-10"
                  />
                )}
                {item.label}
              </motion.a>
            );
          })}
          <MagneticCta
            href={IDENTITY.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1 rounded-xl bg-forest px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-cream hover:bg-coral hover:text-coralInk whitespace-nowrap shrink-0"
          >
            Resume <ArrowUpRight size={11} aria-hidden="true" />
          </MagneticCta>
        </nav>

        <div
          aria-hidden="true"
          className="h-[2px] w-full overflow-hidden rounded-full bg-forest/10"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-coral will-change-transform"
            style={{ transform: "scaleX(0.03)" }}
          />
        </div>
      </div>
    </aside>
  );
}
