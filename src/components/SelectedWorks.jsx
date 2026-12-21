import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Lock, X } from "lucide-react";
import { CORE_PROJECTS, MINI_PROJECTS } from "../data/portfolioData";
import GlassCard from "./GlassCard";

gsap.registerPlugin(ScrollTrigger);

function getHost(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function ProjectCard3D({ proj, onOpen }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5.5, 5.5]), { stiffness: 180, damping: 22 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [5.5, -5.5]), { stiffness: 180, damping: 22 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      className="lux-project-wrap"
      style={{ perspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <GlassCard
          as="article"
          tabIndex={0}
          onClick={(e) => onOpen(proj, e.currentTarget)}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onOpen(proj, e.currentTarget);
            }
          }}
          aria-label={`Open case study drawer for ${proj.title}`}
          className="group flex h-full flex-col rounded-3xl p-5 md:p-6 cursor-pointer overflow-hidden"
        >
          {/* Dark Studio Frame */}
          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#070913]">
            <div className="flex items-center justify-between gap-3 px-3.5 h-8 bg-white/[0.04] border-b border-white/10">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-luminous/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-aqua/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              </div>
              <div className="flex items-center justify-center gap-1.5 min-w-0 max-w-[68%] rounded-full border border-white/10 bg-obsidian/80 px-3 py-0.5">
                <Lock size={9} className="text-aqua shrink-0" aria-hidden="true" />
                <span className="font-mono text-[9.5px] text-slateMuted truncate">
                  {getHost(proj.liveUrl)}
                </span>
              </div>
              <span className="font-mono text-[9.5px] text-aqua shrink-0">{proj.index}</span>
            </div>

            <div className="relative aspect-[16/9] overflow-hidden bg-panel">
              <img
                src={proj.image}
                alt={`${proj.title} screenshot`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-1 flex-col">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-aqua">
              {proj.category}
            </span>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.025em] text-inkLight group-hover:text-aqua transition-colors">
              {proj.title}
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.65] text-slateMuted">
              {proj.summary}
            </p>

            <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-aqua/25 bg-aqua/10 px-2.5 py-1 font-mono text-[10.5px] text-aqua"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4">
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-btn-primary inline-flex items-center gap-1 rounded-full px-4 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]"
                >
                  Live Demo <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={proj.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[10.5px] text-inkLight hover:border-aqua hover:text-aqua transition-colors"
                >
                  <Github size={13} aria-hidden="true" /> Source
                </a>
              </div>
              <button
                type="button"
                onClick={(e) => onOpen(proj, e.currentTarget)}
                className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-aqua hover:underline underline-offset-4"
              >
                Case Study →
              </button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

export default function SelectedWorks({ lenisRef }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".lux-project-wrap", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".lux-projects-grid", start: "top 84%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    lenisRef?.current?.stop();
    const timer = window.setTimeout(() => closeRef.current?.focus(), 70);
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      lenisRef?.current?.start();
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus?.();
    };
  }, [selected, lenisRef]);

  const openProject = (proj, trigger) => {
    lastTriggerRef.current = trigger || document.activeElement;
    setSelected(proj);
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="relative z-10 py-24 md:py-28 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua mb-3">
              Selected Works
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.3rem)] leading-[1.06] tracking-[-0.03em] text-inkLight">
              Featured <span className="lux-gradient-text">projects</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slateMuted">
            Four core builds with live demos, open source repositories, and
            architecture deep-dive drawers.
          </p>
        </div>

        {/* 2-Column 3D-Tilt Glass Grid */}
        <div className="lux-projects-grid grid grid-cols-1 lg:grid-cols-2 gap-7">
          {CORE_PROJECTS.map((proj) => (
            <ProjectCard3D key={proj.id} proj={proj} onOpen={openProject} />
          ))}
        </div>

        {/* 6-Row Interactive Mini Projects Index */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua">
              Mini Projects / 06 Builds
            </h3>
            <span className="font-mono text-[11px] text-slateMuted">
              Demos run on free hosting (~30s first load)
            </span>
          </div>

          <div className="space-y-2.5">
            {MINI_PROJECTS.map((item) => (
              <a
                key={item.index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[64px_1fr_140px_110px] items-center gap-4 rounded-2xl border border-white/10 bg-[#0D1222]/80 backdrop-blur-xl px-5 py-4 hover:border-[#4ECDC4]/50 hover:shadow-[0_0_24px_-8px_rgba(78,205,196,0.45)] transition-all"
              >
                <span className="font-mono text-xs text-aqua">{item.index}</span>
                <span className="font-display text-lg font-bold text-inkLight group-hover:translate-x-1 transition-transform">
                  {item.title}
                </span>
                <span className="hidden md:inline font-mono text-[10.5px] uppercase tracking-[0.12em] text-slateMuted">
                  {item.type}
                </span>
                <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-slateMuted group-hover:text-aqua transition-colors">
                  Launch <ArrowUpRight size={13} aria-hidden="true" />
                </span>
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
            aria-labelledby="lux-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.9 }}
              className="relative z-10 w-full max-w-[660px] h-full overflow-y-auto bg-[#0B0F1E]/95 backdrop-blur-2xl border-l border-white/10 px-6 md:px-10 py-9 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-aqua">
                    {selected.index} &bull; {selected.category}
                  </span>
                  <h3
                    id="lux-drawer-title"
                    className="mt-1.5 font-display text-3xl font-extrabold text-inkLight"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study drawer"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-inkLight hover:border-aqua hover:text-aqua transition-colors"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 aspect-[16/9]">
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
                    className="rounded-full border border-aqua/25 bg-aqua/10 px-3 py-1 font-mono text-[10.5px] text-aqua"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-aqua mb-2">
                    01 / Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-slateMuted">
                    {selected.deepDive.problem}
                  </p>
                </div>
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-aqua mb-2">
                    02 / System Architecture
                  </h4>
                  <ul className="space-y-2 text-[15px] leading-relaxed text-slateMuted">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-aqua shrink-0" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-aqua mb-2">
                    03 / Engineering Outcome
                  </h4>
                  <p className="text-[15px] leading-relaxed text-slateMuted">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-btn-primary inline-flex items-center gap-1.5 rounded-full px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  Open Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-inkLight hover:border-aqua hover:text-aqua transition-colors"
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
