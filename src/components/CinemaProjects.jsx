import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, X } from "lucide-react";
import { CORE_PROJECTS, MINI_PROJECTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function CinemaProjects({ lenisRef }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [selected, setSelected] = useState(null);

  // Horizontal pinned widescreen cinema gallery on desktop (>= 1024px)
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
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Lock Lenis, focus drawer close button, and restore focus on Escape/close
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    lenisRef?.current?.stop();

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      lenisRef?.current?.start();
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus?.();
    };
  }, [selected, lenisRef]);

  const openProject = (proj, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelected(proj);
  };

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="relative z-10 bg-velvet border-b border-hairline overflow-hidden"
      >
        {/* Pinned Header Bar */}
        <div className="mx-auto max-w-[1440px] px-6 md:px-12 pt-20 pb-8 lg:pt-24 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-3">
              01 / Cinema Archive
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.1rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.035em] text-bone">
              Selected{" "}
              <em className="font-serif italic font-normal text-amber">Works</em>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone hidden lg:block">
            Keep scrolling &rarr; 04 Case Studies
          </p>
        </div>

        {/* Horizontal Cinema Track (Desktop pinned / Mobile vertical stack) */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:w-max lg:items-center gap-16 lg:gap-0 px-6 md:px-12 lg:px-0 pb-16 lg:pb-20"
        >
          {CORE_PROJECTS.map((proj) => (
            <article
              key={proj.id}
              onClick={(e) => openProject(proj, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  openProject(proj, e.currentTarget);
                }
              }}
              tabIndex={0}
              aria-label={`Open architecture deep-dive for ${proj.title}`}
              data-cursor="CASE ↗"
              className="group relative lg:w-[82vw] xl:w-[74vw] lg:pl-16 lg:pr-12 shrink-0 flex flex-col justify-center cursor-pointer"
            >
              {/* Giant translucent parallax index */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-display font-extrabold text-[clamp(5rem,14vw,13rem)] leading-none text-bone/[0.045] group-hover:text-amber/[0.11] transition-colors duration-500 -mb-6 md:-mb-12 lg:-mb-16"
              >
                {proj.index}
              </span>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-t border-hairline pt-8">
                {/* Widescreen image */}
                <div className="lg:col-span-7 overflow-hidden bg-[#0E0E12] aspect-[16/9]">
                  <img
                    src={proj.image}
                    alt={`${proj.title} application screenshot`}
                    width={proj.width}
                    height={proj.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Editorial metadata */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber mb-3">
                      {proj.category}
                    </p>
                    <h3 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.04] tracking-[-0.03em] text-bone">
                      {proj.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-bone/75">
                      {proj.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                      {proj.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center gap-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${proj.title}`}
                      data-cursor="LIVE ↗"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber hover:text-bone transition-colors"
                    >
                      Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={proj.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${proj.title} on GitHub`}
                      data-cursor="CODE ↗"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/80 hover:text-amber transition-colors"
                    >
                      <Github size={13} aria-hidden="true" /> Source
                    </a>
                    <button
                      type="button"
                      onClick={(e) => openProject(proj, e.currentTarget)}
                      aria-label={`Open architecture deep-dive drawer for ${proj.title}`}
                      data-cursor="OPEN ↗"
                      className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-stone hover:text-bone border-b border-hairline hover:border-amber pb-0.5 transition-colors"
                    >
                      Deep-Dive →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Open Hairline Archive for 6 Mini Projects */}
      <section className="relative z-10 bg-velvet border-b border-hairline py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
              Archive / 06 Mini Experiments
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              Hosted on Render (first load ~30s)
            </span>
          </div>

          <div className="border-t border-hairline divide-y divide-hairline">
            {MINI_PROJECTS.map((item) => (
              <a
                key={item.index}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Launch ${item.title} live demo`}
                data-cursor="LAUNCH ↗"
                className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[80px_1fr_180px_120px] items-center gap-4 py-6 transition-colors hover:bg-bone/[0.02] px-1 md:px-3"
              >
                <span className="font-mono text-xs text-amber">{item.index}</span>
                <span className="font-display font-bold text-xl md:text-3xl tracking-[-0.025em] text-bone group-hover:translate-x-2 transition-transform duration-300">
                  {item.title}
                </span>
                <span className="hidden md:inline font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
                  {item.type}
                </span>
                <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-stone group-hover:text-amber transition-colors">
                  Launch <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Framer Motion AnimatePresence Architecture Deep-Dive Drawer */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[150] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-velvet/80 backdrop-blur-sm"
            />

            {/* Slide-in Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[680px] h-full overflow-y-auto bg-[#0B0B0F] border-l border-hairline px-6 md:px-12 py-10 flex flex-col gap-8"
            >
              <div className="flex items-start justify-between gap-6 border-b border-hairline pb-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
                    {selected.index} &mdash; {selected.category}
                  </span>
                  <h3
                    id="drawer-title"
                    className="mt-2 font-display font-extrabold text-3xl md:text-4xl tracking-[-0.03em] text-bone"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close drawer"
                  data-cursor="CLOSE"
                  className="p-2 border border-hairline text-bone hover:border-amber hover:text-amber transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="aspect-[16/9] overflow-hidden bg-velvet border border-hairline">
                <img
                  src={selected.image}
                  alt={`${selected.title} screenshot`}
                  width={selected.width}
                  height={selected.height}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                {selected.tags.map((tag) => (
                  <span key={tag}>/ {tag}</span>
                ))}
              </div>

              <div className="divide-y divide-hairline border-y border-hairline">
                <div className="py-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-3">
                    [01] Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-bone/85">
                    {selected.deepDive.problem}
                  </p>
                </div>

                <div className="py-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-3">
                    [02] System Architecture
                  </h4>
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-bone/85">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-amber shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-6">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-3">
                    [03] Engineering Outcome
                  </h4>
                  <p className="text-[15px] leading-relaxed text-bone/85">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2 mt-auto">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE ↗"
                  className="inline-flex items-center gap-2 bg-amber text-velvet px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-bone transition-colors"
                >
                  Open Live Demo <ArrowUpRight size={14} />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CODE ↗"
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-bone border-b border-bone/40 hover:border-amber hover:text-amber pb-1 transition-colors"
                >
                  <Github size={14} /> View Source
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
