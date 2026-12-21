import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

export default function ProjectsShowcase({ lenisRef }) {
  const pinSectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [selected, setSelected] = useState(null);

  // GSAP ScrollTrigger pinned horizontal gallery (desktop >= 1024px)
  // with scroll-velocity card skew + inner image parallax + live bottom progress rail
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        const container = pinSectionRef.current;
        if (!track || !container) return;

        const cards = gsap.utils.toArray(".hscroll-card");
        const images = gsap.utils.toArray(".hscroll-img-inner");

        const skewTo = gsap.quickTo(cards, "skewX", {
          duration: 0.35,
          ease: "power3.out",
        });

        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${getScrollAmount() + 280}`,
            pin: true,
            scrub: 0.8,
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

              // Subtle scroll-velocity card skew clamped cleanly
              const vel = self.getVelocity();
              const clamped = Math.max(-4.5, Math.min(4.5, vel * -0.0022));
              skewTo(clamped);
            },
          },
        });

        // Inner image parallax across horizontal gallery travel
        images.forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -4, scale: 1.09 },
            {
              xPercent: 4,
              scale: 1.09,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: () => `+=${getScrollAmount() + 280}`,
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Reset skew smoothly when scrolling stops
        const onScrollEnd = () => skewTo(0);
        ScrollTrigger.addEventListener("scrollEnd", onScrollEnd);

        return () => {
          ScrollTrigger.removeEventListener("scrollEnd", onScrollEnd);
          tween.kill();
        };
      });

      return () => mm.revert();
    }, pinSectionRef);

    return () => ctx.revert();
  }, []);

  // Lock Lenis, trap focus target, and restore on Escape/close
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
        ref={pinSectionRef}
        className="relative z-10 border-b border-white/10 overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-between"
      >
        {/* Top pinned header */}
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 pt-20 pb-6 lg:pt-[90px] lg:pb-3 flex flex-wrap items-end justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-2">
              01 / Selected Builds
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
              Featured{" "}
              <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
          </div>
          <p className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Scroll horizontally &rarr; Click any card for case study
          </p>
        </div>

        {/* Horizontal Scroll Gallery (Desktop pinned / Mobile vertical stack) */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:w-max lg:items-center gap-10 lg:gap-10 px-6 md:px-10 lg:px-16 pb-12 lg:pb-0 lg:my-auto"
        >
          {CORE_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="hscroll-card w-full lg:w-[76vw] xl:w-[68vw] shrink-0 will-change-transform"
            >
              <SpotlightCard
                as="article"
                tabIndex={0}
                onClick={(e) => openCaseStudy(proj, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    openCaseStudy(proj, e.currentTarget);
                  }
                }}
                aria-label={`Open case study drawer for ${proj.title}`}
                data-cursor="CASE STUDY ↗"
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl p-5 md:p-6 lg:p-7 shadow-[0_28px_80px_-30px_rgba(0,0,0,0.9)] cursor-pointer overflow-hidden"
              >
                {/* Dark Titanium Browser Frame with Inner Parallax Image */}
                <div className="lg:col-span-7 relative z-10 rounded-[14px] p-[1px] bg-gradient-to-br from-white/25 via-indigo-400/20 to-cyan-300/35 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.95)]">
                  <div className="overflow-hidden rounded-[13px] bg-[#080912]">
                    <div className="flex items-center justify-between gap-3 px-3.5 h-8 bg-gradient-to-b from-[#171926] to-[#0E101A] border-b border-white/10">
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      </div>
                      <div className="flex items-center justify-center gap-1.5 min-w-0 max-w-[66%] rounded-full border border-white/10 bg-obsidian/80 px-3 py-0.5">
                        <Lock size={9} className="text-cyan-300 shrink-0" aria-hidden="true" />
                        <span className="font-mono text-[9.5px] text-muted truncate">
                          {getHostname(proj.liveUrl)}
                        </span>
                      </div>
                      <span className="font-mono text-[9.5px] text-cyan-300 shrink-0">
                        {proj.index}
                      </span>
                    </div>

                    <div className="relative aspect-[16/9] lg:max-h-[340px] xl:max-h-[400px] overflow-hidden bg-[#0A0B14]">
                      <img
                        src={proj.image}
                        alt={`${proj.title} application screenshot`}
                        width={proj.width}
                        height={proj.height}
                        loading="lazy"
                        decoding="async"
                        className="hscroll-img-inner h-full w-full object-cover object-top brightness-[0.9] contrast-[1.06] transition-[filter] duration-500 group-hover:brightness-100 will-change-transform"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(ellipse 84% 78% at 50% 48%, transparent 48%, rgba(5,5,8,0.5) 100%)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="lg:col-span-5 relative z-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                        {proj.category}
                      </span>
                      <span className="font-display text-3xl font-extrabold text-white/[0.1]">
                        {proj.index}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.05] tracking-[-0.03em] text-[#F4F5FA] group-hover:text-cyan-200 transition-colors">
                      {proj.title}
                    </h3>

                    <p className="mt-3 text-[14px] xl:text-[15px] leading-[1.65] text-muted">
                      {proj.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[10.5px] text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-4">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE ↗"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-300 hover:text-[#F4F5FA] transition-colors whitespace-nowrap"
                      >
                        Live Demo <ArrowUpRight size={13} aria-hidden="true" />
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
                      className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:text-cyan-300 transition-colors whitespace-nowrap"
                    >
                      Case Study →
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        {/* Live Bottom Progress Rail (Desktop pinned view) */}
        <div className="hidden lg:flex mx-auto w-full max-w-[1320px] px-10 pb-7 items-center gap-6 shrink-0">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#F4F5FA] tabular-nums whitespace-nowrap">
            <span className="text-cyan-300">
              {String(activeIndex).padStart(2, "0")}
            </span>{" "}
            / {String(CORE_PROJECTS.length).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-cyan-300 to-indigo-400 will-change-transform"
              style={{ transform: "scaleX(0.25)" }}
            />
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted whitespace-nowrap">
            {CORE_PROJECTS[activeIndex - 1]?.title}
          </span>
        </div>
      </section>

      {/* LAB ARCHIVE / 06 MINI EXPERIMENTS — Always opacity-100 for guaranteed visibility */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-10 py-20 md:py-24 border-b border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-2">
              Lab Archive / 06 Mini Experiments
            </p>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-[-0.03em] text-[#F4F5FA]">
              Quick Builds &amp; Web Utilities
            </h3>
          </div>
          <span className="font-mono text-[11px] text-muted">
            Hosted on Render free tier (~30s first load)
          </span>
        </div>

        <div className="space-y-3 opacity-100">
          {MINI_PROJECTS.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LAUNCH ↗"
              aria-label={`Launch ${item.title} live demo`}
              className="group opacity-100 grid grid-cols-[44px_1fr_auto] md:grid-cols-[64px_1fr_160px_120px] items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl px-5 py-4 hover:border-cyan-400/50 hover:bg-gradient-to-r hover:from-indigo-500/[0.14] hover:via-cyan-400/[0.08] hover:to-transparent hover:shadow-[0_0_28px_-10px_rgba(34,211,238,0.5)] transition-all duration-300"
            >
              <span className="font-mono text-xs text-cyan-300">{item.index}</span>
              <span className="font-display text-lg md:text-xl font-bold tracking-[-0.02em] text-[#F4F5FA] group-hover:translate-x-1.5 transition-transform duration-300">
                {item.title}
              </span>
              <span className="hidden md:inline font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {item.type}
              </span>
              <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#E4E7F2] group-hover:text-cyan-300 transition-colors">
                Launch <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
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
    </>
  );
}
