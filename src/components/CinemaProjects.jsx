import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, X } from "lucide-react";
import { CORE_PROJECTS } from "../data/portfolioData";
import LiquidImagePlane from "./LiquidImagePlane";

gsap.registerPlugin(ScrollTrigger);

export default function CinemaProjects({ lenisRef }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        const container = sectionRef.current;
        if (!track || !container) return;

        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${getScrollAmount() + 260}`,
            pin: true,
            scrub: 0.78,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${Math.max(p, 0.04)})`;
              }
              const idx = Math.min(
                CORE_PROJECTS.length,
                Math.max(1, Math.round(p * (CORE_PROJECTS.length - 1)) + 1)
              );
              setActiveIndex((prev) => (prev !== idx ? idx : prev));
            },
          },
        });

        // Giant parallax index numerals sliding subtly behind each artwork plane
        gsap.utils.toArray(".parallax-idx-num").forEach((num) => {
          gsap.fromTo(
            num,
            { xPercent: -10 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: () => `+=${getScrollAmount() + 260}`,
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      return () => mm.revert();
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
    <>
      <section
        id="work"
        ref={sectionRef}
        className="relative z-10 border-b border-white/10 overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-between"
      >
        {/* Section Header */}
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 pt-20 pb-6 lg:pt-[88px] lg:pb-2 flex flex-wrap items-end justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 mb-2">
              01 / WebGL Gallery
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
              Selected{" "}
              <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                Works
              </span>
            </h2>
          </div>
          <p className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Hover artwork for liquid GLSL ripple &bull; Click for Case Study
          </p>
        </div>

        {/* Horizontal Progression Track (Desktop pinned / Mobile stack) */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:w-max lg:items-center gap-14 lg:gap-16 px-6 md:px-10 lg:px-16 pb-14 lg:pb-0 lg:my-auto"
        >
          {CORE_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              tabIndex={0}
              onClick={(e) => openCaseStudy(proj, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  openCaseStudy(proj, e.currentTarget);
                }
              }}
              aria-label={`Open case study for ${proj.title}`}
              data-cursor="CASE STUDY ↗"
              className="group relative w-full lg:w-[78vw] xl:w-[70vw] shrink-0 cursor-pointer"
            >
              {/* Giant parallax numeral */}
              <span
                aria-hidden="true"
                className="parallax-idx-num pointer-events-none select-none block font-display font-extrabold text-[clamp(4.2rem,10.5vw,9.5rem)] leading-[0.82] tracking-[-0.06em] text-white/[0.05] group-hover:text-sky-400/[0.14] transition-colors duration-500 -mb-5 lg:-mb-9"
              >
                {proj.index}
              </span>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center border-t border-white/10 pt-6">
                {/* Frameless Custom GLSL Liquid-Distortion Plane (NO fake browser frame) */}
                <div className="lg:col-span-7">
                  <LiquidImagePlane
                    src={proj.image}
                    alt={`${proj.title} application showcase`}
                    width={proj.width}
                    height={proj.height}
                    className="aspect-[16/9] lg:max-h-[380px] xl:max-h-[430px] w-full rounded-sm border border-white/10 group-hover:border-sky-400/50 transition-colors duration-500"
                  />
                </div>

                {/* Editorial Info */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky-400 mb-3">
                      {proj.category}
                    </p>
                    <h3 className="font-display font-extrabold text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.03] tracking-[-0.03em] text-[#F4F5FA] group-hover:text-sky-200 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-3.5 text-[14.5px] xl:text-[15px] leading-[1.68] text-muted">
                      {proj.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[10.5px] text-sky-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-5">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE ↗"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-sky-400 hover:text-[#F4F5FA] transition-colors whitespace-nowrap"
                      >
                        Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <a
                        href={proj.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CODE ↗"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-[#F4F5FA] transition-colors whitespace-nowrap"
                      >
                        <Github size={13} aria-hidden="true" /> Source
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => openCaseStudy(proj, e.currentTarget)}
                      data-cursor="CASE STUDY ↗"
                      className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:text-sky-400 transition-colors whitespace-nowrap"
                    >
                      Case Study →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Live Bottom Laser Progress Rail */}
        <div className="hidden lg:flex mx-auto w-full max-w-[1320px] px-10 pb-7 items-center gap-6 shrink-0">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#F4F5FA] tabular-nums whitespace-nowrap">
            <span className="text-sky-400">
              {String(activeIndex).padStart(2, "0")}
            </span>{" "}
            / {String(CORE_PROJECTS.length).padStart(2, "0")}
          </span>
          <div className="relative h-[1.5px] flex-1 bg-white/10 overflow-hidden">
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.85)] will-change-transform"
              style={{ transform: "scaleX(0.25)" }}
            />
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted whitespace-nowrap">
            {CORE_PROJECTS[activeIndex - 1]?.title}
          </span>
        </div>
      </section>

      {/* Spring-Animated Case Study Drawer */}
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
              className="absolute inset-0 bg-[#040406]/82 backdrop-blur-md"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.9 }}
              className="relative z-10 w-full max-w-[680px] h-full overflow-y-auto bg-[#07080F]/96 backdrop-blur-2xl border-l border-white/10 px-6 md:px-10 py-9 flex flex-col gap-7"
            >
              <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky-400">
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
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F4F5FA] hover:border-sky-400/60 hover:text-sky-300 transition-colors"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden border border-white/10 bg-[#0A0B14]">
                <img
                  src={selected.image}
                  alt={`${selected.title} screenshot`}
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
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[10.5px] text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky-400 mb-2.5">
                    [01] Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-[#E8EAF5]">
                    {selected.deepDive.problem}
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky-400 mb-2.5">
                    [02] System Architecture
                  </h4>
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#E8EAF5]">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky-400 mb-2.5">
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
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#040406]"
                >
                  Open Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE ↗"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-sky-400/50 transition-colors"
                >
                  <Github size={14} aria-hidden="true" /> View Source
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
