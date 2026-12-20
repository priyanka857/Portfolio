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
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function ProjectTiltCard({ proj, onOpen }) {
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

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="project-tilt-wrap"
      style={{ perspective: 1200 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <SpotlightCard
          as="article"
          tabIndex={0}
          onClick={(e) => onOpen(proj, e.currentTarget)}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onOpen(proj, e.currentTarget);
            }
          }}
          aria-label={`Open case study for ${proj.title}`}
          data-cursor="CASE STUDY ↗"
          className="group flex h-full flex-col rounded-3xl p-5 md:p-6 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.85)] cursor-pointer overflow-hidden"
        >
          {/* Dark Browser Chrome Frame */}
          <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#080912]">
            <div className="flex items-center justify-between gap-3 px-3.5 h-8 bg-white/[0.04] border-b border-white/10">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-300/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              </div>
              <div className="flex items-center justify-center gap-1.5 min-w-0 max-w-[68%] rounded-full border border-white/10 bg-obsidian/70 px-3 py-0.5">
                <Lock size={9} className="text-cyan-300 shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10px] text-muted truncate">
                  {getHostname(proj.liveUrl)}
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300 shrink-0">
                {proj.index}
              </span>
            </div>

            <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0B14]">
              <img
                src={proj.image}
                alt={`${proj.title} application preview`}
                width={proj.width}
                height={proj.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top brightness-[0.9] contrast-[1.06] transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-100"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 78% at 50% 48%, transparent 48%, rgba(5,5,8,0.52) 100%)",
                }}
              />
            </div>
          </div>

          {/* Card Content */}
          <div className="relative z-10 mt-6 flex flex-1 flex-col">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan-300">
              {proj.category}
            </span>

            <h3 className="mt-2 font-display text-2xl md:text-[26px] font-extrabold tracking-[-0.03em] text-[#F4F5FA] group-hover:text-cyan-200 transition-colors">
              {proj.title}
            </h3>

            <p className="mt-3 text-[14.5px] leading-[1.65] text-muted">
              {proj.summary}
            </p>

            {/* Glowing tech pills */}
            <div className="mt-5 mb-6 flex flex-wrap gap-2">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[10.5px] text-cyan-200 shadow-[0_0_16px_-8px_rgba(34,211,238,0.65)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              className="mt-auto pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-5">
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE ↗"
                  aria-label={`Open live demo for ${proj.title}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-300 hover:text-[#F4F5FA] transition-colors whitespace-nowrap"
                >
                  Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={proj.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE ↗"
                  aria-label={`View source code for ${proj.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-[#F4F5FA] transition-colors whitespace-nowrap"
                >
                  <Github size={13} aria-hidden="true" /> Source
                </a>
              </div>

              <button
                type="button"
                onClick={(e) => onOpen(proj, e.currentTarget)}
                data-cursor="CASE STUDY ↗"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                Case Study →
              </button>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </div>
  );
}

export default function ProjectsShowcase({ lenisRef }) {
  const sectionRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".project-tilt-wrap", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".mini-proj-row", {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".mini-projects-list",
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
    lenisRef?.current?.stop();

    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);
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

  const openCaseStudy = (proj, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelected(proj);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32 border-b border-white/10"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            01 / Featured Builds
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
            Interactive{" "}
            <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>
        <p className="max-w-sm text-[14.5px] leading-relaxed text-muted">
          Four full-stack &amp; AI systems built with modern web engineering.
          Click any card to open its architecture deep-dive drawer.
        </p>
      </div>

      {/* Natural Vertical Scroll 2-Column 3D-Tilt Glass Grid */}
      <div className="projects-grid grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9">
        {CORE_PROJECTS.map((proj) => (
          <ProjectTiltCard key={proj.id} proj={proj} onOpen={openCaseStudy} />
        ))}
      </div>

      {/* 6 Mini Projects — Interactive Hover-Glow Rows */}
      <div className="mt-20 md:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
            Lab Archive / 06 Mini Experiments
          </h3>
          <span className="font-mono text-[11px] text-muted">
            Hosted on Render free tier (~30s cold start)
          </span>
        </div>

        <div className="mini-projects-list space-y-2.5">
          {MINI_PROJECTS.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LAUNCH ↗"
              aria-label={`Launch ${item.title} live demo`}
              className="mini-proj-row group grid grid-cols-[44px_1fr_auto] md:grid-cols-[64px_1fr_160px_120px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-xl px-5 py-4 hover:border-cyan-400/50 hover:bg-gradient-to-r hover:from-indigo-500/[0.12] hover:via-cyan-400/[0.07] hover:to-transparent hover:shadow-[0_0_28px_-10px_rgba(34,211,238,0.45)] transition-all duration-300"
            >
              <span className="font-mono text-xs text-cyan-300">{item.index}</span>
              <span className="font-display text-lg md:text-xl font-bold tracking-[-0.02em] text-[#F4F5FA] group-hover:translate-x-1.5 transition-transform duration-300">
                {item.title}
              </span>
              <span className="hidden md:inline font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {item.type}
              </span>
              <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted group-hover:text-cyan-300 transition-colors">
                Launch <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Framer Motion Spring-Animated Case Study Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[150] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.9 }}
              className="relative z-10 w-full max-w-[680px] h-full overflow-y-auto bg-[#080912]/95 backdrop-blur-2xl border-l border-white/10 px-6 md:px-10 py-9 flex flex-col gap-7"
            >
              <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300">
                    {selected.index} &mdash; {selected.category}
                  </span>
                  <h3
                    id="case-drawer-title"
                    className="mt-2 font-display text-3xl md:text-4xl font-extrabold tracking-[-0.03em] text-[#F4F5FA]"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study drawer"
                  data-cursor="CLOSE"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F5FA] hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C16]">
                <img
                  src={selected.image}
                  alt={`${selected.title} interface`}
                  width={selected.width}
                  height={selected.height}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[10.5px] text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300 mb-2.5">
                    [01] Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-[#E8EAF5]">
                    {selected.deepDive.problem}
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300 mb-2.5">
                    [02] System Architecture
                  </h4>
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#E8EAF5]">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-cyan-300 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan-300 mb-2.5">
                    [03] Engineering Outcome
                  </h4>
                  <p className="text-[15px] leading-relaxed text-[#E8EAF5]">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE ↗"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050508]"
                >
                  Open Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE ↗"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-cyan-400/50 transition-colors"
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
