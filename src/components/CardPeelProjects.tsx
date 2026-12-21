import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Layers, X } from "lucide-react";
import { CORE_PROJECTS } from "../data/portfolioData";
import type { Project } from "../types/portfolio";
import { CornerBrackets } from "./GeometricMarks";
import ScrambleEyebrow from "./ScrambleEyebrow";
import MagneticCta from "./MagneticCta";

gsap.registerPlugin(ScrollTrigger);

interface CardPeelProjectsProps {
  onLockScroll: (locked: boolean) => void;
}

export default function CardPeelProjects({ onLockScroll }: CardPeelProjectsProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);

  // GSAP ScrollTrigger 3D Physical Card-Peel Deck stacking effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".peel-card");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;

          gsap.to(card, {
            scale: 0.92 + i * 0.015,
            rotateX: 4,
            filter: "brightness(0.92)",
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top 82%",
              end: "top 24%",
              scrub: 0.6,
            },
          });
        });
      });
      return () => mm.revert();
    }, deckRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    onLockScroll(true);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 70);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      onLockScroll(false);
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus?.();
    };
  }, [selected, onLockScroll]);

  const openProject = (proj: Project, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelected(proj);
  };

  return (
    <section id="work" className="px-6 sm:px-9 lg:px-12 pt-16 pb-16">
      <div className="mb-10">
        <ScrambleEyebrow text="01 / SELECTED DECK" />
        <h2 className="font-serif font-semibold text-[clamp(2.2rem,3.8vw,3.35rem)] leading-[1.02] tracking-[-0.03em] text-forest">
          Physical <em className="italic font-normal text-coralDeep">Card-Peel</em> Works
        </h2>
        <p className="mt-2.5 max-w-[52ch] text-[14.5px] leading-relaxed text-forestMuted">
          Scroll to peel through the 04 core builds. Click any card to inspect
          its architecture in the spring Case Study drawer.
        </p>
      </div>

      {/* 3D Physical Stacking Deck */}
      <div
        ref={deckRef}
        className="relative flex flex-col gap-7 lg:gap-10 pb-8"
        style={{ perspective: "1400px" }}
      >
        {CORE_PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            tabIndex={0}
            onClick={(e) => openProject(project, e.currentTarget)}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                openProject(project, e.currentTarget);
              }
            }}
            aria-label={`Open case study drawer for ${project.title}`}
            style={{
              top: `${28 + idx * 18}px`,
              zIndex: idx + 1,
              transformOrigin: "center top",
            }}
            className="peel-card border-beam-card group lg:sticky relative rounded-3xl border border-hairline bg-alabaster p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(45,73,59,0.28)] hover:border-coral transition-colors cursor-pointer will-change-transform"
          >
            <CornerBrackets
              color={idx % 2 === 0 ? "#FF7F50" : "#2D493B"}
              className="opacity-70 group-hover:opacity-100 transition-opacity"
            />

            {/* Card Top Bar */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep font-semibold">
                <span className="rounded-md bg-forest px-2 py-0.5 text-cream">
                  {project.index}
                </span>
                {project.category}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-forestMuted">
                Tap for Deep-Dive ↗
              </span>
            </div>

            {/* Artwork with inner specular light-reflection sweep */}
            <div className="specular-img-wrap overflow-hidden rounded-2xl border border-hairline bg-cream aspect-[16/9]">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            {/* Details */}
            <div className="mt-5">
              <h3 className="font-serif font-semibold text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.08] text-forest">
                {project.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.62] text-forestMuted">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-cream px-2.5 py-1 font-mono text-[10px] text-forest"
                  >
                    <Layers size={10} className="text-coralDeep" aria-hidden="true" />
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-3">
                  <MagneticCta
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk hover:bg-forest hover:text-cream"
                  >
                    Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                  </MagneticCta>
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-cream px-3.5 py-2 font-mono text-[10.5px] text-forest hover:bg-coral hover:text-coralInk hover:border-coral transition-colors"
                  >
                    <Github size={13} aria-hidden="true" /> Source
                  </a>
                </div>
                <button
                  type="button"
                  onClick={(e) => openProject(project, e.currentTarget)}
                  className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-forest hover:text-coralDeep underline underline-offset-4 transition-colors"
                >
                  Case Study →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Framer Motion Spring Case Study Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[150] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="peel-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-forestDeep/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.9 }}
              className="relative z-10 w-full max-w-[640px] h-full overflow-y-auto bg-alabaster border-l border-hairline px-6 sm:px-9 py-9 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep">
                    {selected.index} &bull; {selected.category}
                  </span>
                  <h3
                    id="peel-drawer-title"
                    className="mt-1.5 font-serif font-semibold text-3xl text-forest"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study drawer"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-cream text-forest hover:bg-coral hover:text-coralInk transition-colors"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-hairline aspect-[16/9] bg-cream">
                <img
                  src={selected.image}
                  alt={`${selected.title} screenshot`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-hairline bg-cream px-3 py-1 font-mono text-[10.5px] text-forest"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="divide-y divide-hairline border-y border-hairline">
                <div className="py-4">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-1.5">
                    01 / Problem
                  </h4>
                  <p className="text-[14.5px] leading-relaxed text-bodyInk">
                    {selected.deepDive.problem}
                  </p>
                </div>
                <div className="py-4">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-1.5">
                    02 / Architecture
                  </h4>
                  <ul className="space-y-2 text-[14.5px] leading-relaxed text-bodyInk">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="py-4">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-1.5">
                    03 / Outcome
                  </h4>
                  <p className="text-[14.5px] leading-relaxed text-bodyInk">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-cream hover:bg-forestDeep transition-colors"
                >
                  Open Live Demo <ArrowUpRight size={14} className="text-coral" aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/25 bg-cream px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-forest hover:bg-coral hover:text-coralInk transition-colors"
                >
                  <Github size={14} aria-hidden="true" /> View Source
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
