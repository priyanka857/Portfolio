import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Github, Layers, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CORE_PROJECTS, MINI_PROJECTS } from "../data/portfolioData";
import type { Project } from "../types/portfolio";
import { CornerBrackets, GeometricDivider } from "./GeometricMarks";

gsap.registerPlugin(ScrollTrigger);

interface CinemaProjectsProps {
  onLockScroll: (locked: boolean) => void;
}

interface TiltProjectCardProps {
  project: Project;
  onOpen: (project: Project, trigger: HTMLElement | null) => void;
}

const TiltProjectCard: React.FC<TiltProjectCardProps> = ({ project, onOpen }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5.5, 5.5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      className="project-tilt-stagger"
      style={{ perspective: 1100 }}
      onPointerMove={handleMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.article
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        tabIndex={0}
        onClick={(e) => onOpen(project, e.currentTarget)}
        onKeyDown={(e) => {
          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onOpen(project, e.currentTarget);
          }
        }}
        aria-label={`Open case study drawer for ${project.title}`}
        className="group relative flex h-full flex-col rounded-2xl border border-hairline bg-alabaster p-5 md:p-6 shadow-[0_14px_40px_-24px_rgba(45,73,59,0.22)] hover:border-forest/40 transition-colors cursor-pointer"
      >
        <CornerBrackets
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          color="#FF7F50"
        />

        {/* Framed Image */}
        <div className="relative overflow-hidden rounded-xl border border-hairline bg-cream aspect-[16/9]">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-forest/92 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-cream">
            {project.index}
          </span>
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-coralDeep">
            {project.category}
          </span>
          <h3 className="mt-2 font-serif font-normal text-[clamp(1.65rem,2.4vw,2.15rem)] leading-[1.08] text-forest group-hover:text-forestDeep transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-forestMuted">
            {project.summary}
          </p>

          <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full border border-hairline bg-cream px-2.5 py-1 font-mono text-[10.5px] text-forest"
              >
                <Layers size={10} className="text-coralDeep" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>

          <div
            className="mt-auto pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-cream hover:bg-forestDeep transition-colors"
              >
                Live Demo <ArrowUpRight size={13} className="text-coral" aria-hidden="true" />
              </a>
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-cream px-3.5 py-2 font-mono text-[10.5px] text-forest hover:border-coral hover:bg-coral hover:text-forestDeep transition-colors"
              >
                <Github size={13} aria-hidden="true" /> Source
              </a>
            </div>
            <button
              type="button"
              onClick={(e) => onOpen(project, e.currentTarget)}
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-forest hover:text-coralDeep underline underline-offset-4 transition-colors"
            >
              Case Study →
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default function CinemaProjects({ onLockScroll }: CinemaProjectsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".project-tilt-stagger", {
        y: 32,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".projects-showcase-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);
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
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 py-20 md:py-28 bg-cream border-b border-hairline"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-coralDeep mb-2.5">
              01 &mdash; Selected Showcase
            </p>
            <h2 className="font-serif font-normal text-[clamp(2.35rem,4.6vw,3.65rem)] leading-[1.04] tracking-[-0.025em] text-forest">
              Featured <em className="italic text-coralDeep">projects.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-forestMuted">
            Four core builds spanning full-stack MERN architecture and deep
            learning security. Click any card for the Case Study drawer.
          </p>
        </div>

        {/* 2-Column 3D-Tilt Studio Showcase */}
        <div className="projects-showcase-grid grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {CORE_PROJECTS.map((project) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              onOpen={openProject}
            />
          ))}
        </div>

        <GeometricDivider className="my-16" />

        {/* 06 Mini Experiments — Always opacity-100 */}
        <div className="opacity-100">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest">
              Lab Archive / 06 Mini Experiments
            </h3>
            <span className="font-mono text-[11px] text-forestMuted">
              Demos run on free hosting (~30s first load)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 opacity-100">
            {MINI_PROJECTS.map((item) => (
              <a
                key={item.index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group opacity-100 flex items-center justify-between gap-4 rounded-xl border border-hairline bg-alabaster px-5 py-4 hover:border-coral hover:bg-coral/15 hover:shadow-[0_10px_28px_-14px_rgba(255,127,80,0.65)] transition-all"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-xs font-semibold text-coralDeep">
                    {item.index}
                  </span>
                  <span className="font-sans text-[15.5px] font-semibold text-forest truncate">
                    {item.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted">
                    {item.type}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-forest group-hover:text-coralDeep transition-colors">
                    Launch <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Spring-Animated Case Study Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[150] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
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
              className="relative z-10 w-full max-w-[660px] h-full overflow-y-auto bg-alabaster border-l border-hairline px-6 md:px-10 py-9 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep">
                    {selected.index} &bull; {selected.category}
                  </span>
                  <h3
                    id="case-study-drawer-title"
                    className="mt-1.5 font-serif text-3xl md:text-4xl text-forest"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study drawer"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-cream text-forest hover:bg-coral hover:text-forestDeep transition-colors"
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
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-2">
                    01 / Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-forest">
                    {selected.deepDive.problem}
                  </p>
                </div>
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-2">
                    02 / System Architecture
                  </h4>
                  <ul className="space-y-2 text-[15px] leading-relaxed text-forest">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralDeep mb-2">
                    03 / Engineering Outcome
                  </h4>
                  <p className="text-[15px] leading-relaxed text-forest">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-cream hover:bg-forestDeep transition-colors"
                >
                  Open Live Demo <ArrowUpRight size={14} className="text-coral" aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/25 bg-cream px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-forest hover:bg-coral hover:text-forestDeep transition-colors"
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
