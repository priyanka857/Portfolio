import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import { BrandLogo } from "./BrandLogo";
import MagneticCta from "./MagneticCta";
import ThemeSwitcher from "./ThemeSwitcher";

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

const STATS = [
  { value: "10+", label: "Deployed Builds", border: "border-ink", color: "text-ink" },
  { value: "01", label: "ISBN Research", border: "border-coral", color: "text-coralDeep" },
  { value: "8.5", label: "BCA CGPA", border: "border-hairline", color: "text-ink" },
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
    <aside className="relative lg:w-[44%] xl:w-[40%] lg:sticky lg:top-0 lg:h-screen bg-cream/85 md:bg-cream/55 backdrop-blur-[2px] editorial-dot-bg border-b lg:border-b-0 lg:border-r border-hairline px-3.5 sm:px-8 lg:px-7 xl:px-10 pt-3.5 sm:pt-5 pb-6 lg:py-0 overflow-hidden">
      {/* Giant semi-transparent display watermark typography */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-serif italic font-bold text-[clamp(4.6rem,11vw,9.2rem)] leading-none tracking-[-0.04em] absolute -top-2 -left-4 opacity-[0.06] whitespace-nowrap"
        style={{ color: "var(--accent-secondary)" }}
      >
        PRIYANKA
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-serif font-bold text-[clamp(5.2rem,12vw,10rem)] leading-none tracking-[-0.05em] absolute bottom-14 -right-6 opacity-[0.09] whitespace-nowrap"
        style={{ color: "var(--accent-primary)" }}
      >
        2027
      </span>
      {/* Subtle sunlit Coral ambient corner wash (pure gradient, zero blur repaint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--aura-a) 0%, var(--aura-a-mid) 45%, transparent 70%)",
        }}
      />

      {/* Balanced editorial measure container */}
      <div className="relative z-10 max-w-xl mx-auto w-full h-full flex flex-col justify-between lg:py-6 xl:py-8">
        {/* Top Brand Logo + Inline ThemeSwitcher (< lg) + Single Merged Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center justify-between w-full lg:w-auto gap-2 min-h-[2.25rem]">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("#top");
              }}
              className="group inline-flex items-center gap-2 shrink-0"
            >
              <BrandLogo className="h-9 w-9 sm:h-11 sm:w-11" />
              <span className="hidden xs:inline font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                ED. 2027
              </span>
            </a>
            <ThemeSwitcher className="static lg:hidden" />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster/90 backdrop-blur-sm px-2.5 sm:px-3 py-1.5">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
            </span>
            <span className="font-mono text-[8.5px] xs:text-[9px] sm:text-[10px] uppercase tracking-[0.04em] text-ink whitespace-nowrap">
              Available for Roles &amp; Freelance &bull; Coimbatore
            </span>
          </div>
        </div>

        {/* Center Stage:
            - < 640px (mobile): stacked headline + full-width grid-[auto_1fr] portrait/stats
            - 640px–1023px (tablet): 2-col [headline | portrait] + full-width 3-col stat strip below
            - >= 1024px (laptop/desktop): stacked headline + full-width grid-[auto_1fr] portrait/stats */}
        <div className="my-5 lg:my-auto grid grid-cols-1 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 gap-5 lg:flex lg:flex-col lg:items-stretch lg:gap-5">
          <div className="min-w-0">
            <h1 className="font-serif font-semibold tracking-[-0.03em] leading-[0.98] text-[clamp(2.25rem,4.2vw,3.95rem)] text-ink">
              {IDENTITY.name}
            </h1>

            {/* Reliable Italic Coral Role Switcher */}
            <div className="block min-h-[1.75rem] mt-1 sm:mt-2 sm:min-h-[2.25rem]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={CYCLING_ROLES[roleIdx]}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-serif italic font-medium text-[clamp(1.15rem,2.1vw,1.75rem)] text-coralDeep leading-snug"
                >
                  {CYCLING_ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="mt-2 max-w-[46ch] text-[13.5px] sm:text-[14px] leading-[1.6] text-bodyInk/85">
              MCA student (2025&ndash;2027), C++ Tutor at Cybernaut Ed Tech, and
              ISBN-published Deep Learning researcher engineering resilient web
              products from Coimbatore.
            </p>
          </div>

          {/* Portrait + Vertical Divided Stats (< sm & lg+) / Centered Portrait only on sm–md */}
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            style={{ perspective: 900 }}
            className="grid grid-cols-[auto_1fr] sm:flex lg:grid lg:grid-cols-[auto_1fr] items-center gap-4 sm:gap-0 lg:gap-5 w-full sm:w-auto lg:w-full"
          >
            <motion.div
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-56 lg:h-56 xl:w-64 xl:h-64 shrink-0"
            >
              {/* Outer subtle Coral ring */}
              <div
                aria-hidden="true"
                className="liquid-morph-frame absolute -inset-2.5 bg-coral/30 border-2 border-coral/70 shadow-[0_0_32px_color-mix(in_srgb,var(--accent-primary)_35%,transparent)]"
              />
              <div className="liquid-morph-frame relative h-full w-full overflow-hidden border-2 border-forest bg-alabaster shadow-[0_22px_48px_-20px_rgba(45,73,59,0.4)]">
                <img
                  src={IDENTITY.portrait}
                  alt="Portrait of Priyanka Pandiyan"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top scale-[1.18] origin-top"
                />
              </div>
            </motion.div>

            {/* Vertical full-width stats with subtle dividers (< sm & lg+) */}
            <div className="flex sm:hidden lg:flex flex-col justify-center w-full font-mono text-[10.5px] xl:text-[11px]">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-3 py-2 border-b border-hairline last:border-b-0"
                >
                  <strong className={`font-serif text-xl xl:text-2xl font-semibold leading-none ${stat.color}`}>
                    {stat.value}
                  </strong>
                  <span className="text-forestMuted text-right">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet-only (640px–1023px) full-width 3-column horizontal stat strip */}
          <div className="hidden sm:grid lg:hidden col-span-full grid-cols-3 gap-4 border-t border-hairline pt-4 font-mono text-[11px]">
            {STATS.map((stat) => (
              <div key={stat.label} className={`border-l-2 ${stat.border} pl-3`}>
                <strong className={`block font-serif text-2xl font-semibold leading-none ${stat.color}`}>
                  {stat.value}
                </strong>
                <span className="mt-1 block text-forestMuted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop-only Single-Line Spring Dock + Stream Progress Hairline */}
        <div className="hidden lg:block lg:space-y-3">
          <nav
            aria-label="Quick stage dock"
            onPointerLeave={() => setHoveredDockIdx(null)}
            className="hidden lg:flex items-center justify-between gap-1 px-2 py-1.5 w-full rounded-2xl border border-hairline bg-alabaster/95 backdrop-blur-md shadow-[0_14px_34px_-16px_rgba(45,73,59,0.28)]"
          >
            {DOCK_LINKS.map((item, idx) => {
              const isActive = activeSection === item.id;
              const distance = hoveredDockIdx === null ? 99 : Math.abs(hoveredDockIdx - idx);
              const scale = distance === 0 ? 1.1 : distance === 1 ? 1.04 : 1;
              const liftY = distance === 0 ? -2.5 : distance === 1 ? -1 : 0;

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
                  className={`relative rounded-xl px-2 py-1 font-mono text-[9.5px] xl:text-[11px] font-medium uppercase tracking-[0.04em] whitespace-nowrap shrink-0 ${
                    isActive ? "text-coralInk font-semibold" : "text-forestMuted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="apple-dock-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-coral shadow-[0_0_16px_rgba(255,127,80,0.45)] -z-10"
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
              className="inline-flex items-center gap-0.5 rounded-xl bg-forest px-2 py-1 font-mono text-[9.5px] xl:text-[11px] font-semibold uppercase tracking-[0.04em] text-onSecondary hover:bg-coral hover:text-coralInk whitespace-nowrap shrink-0"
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
      </div>
    </aside>
  );
}
