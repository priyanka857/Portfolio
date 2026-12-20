import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Lock, X } from "lucide-react";
import { CORE_PROJECTS, MINI_PROJECTS } from "../data/portfolioData";

const SHEET_SPRING = { type: "spring", stiffness: 310, damping: 34, mass: 0.9 };

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function BrowserFrame({ project, eager = false, layoutId }) {
  const host = getHostname(project.liveUrl);

  return (
    <motion.div
      layoutId={layoutId}
      transition={SHEET_SPRING}
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      {/* Clean daylight browser chrome bar */}
      <div className="flex items-center justify-between gap-3 px-3.5 h-8 bg-[#F6F5F1] border-b border-line">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#DAD7D0]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DAD7D0]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DAD7D0]" />
        </div>

        <div className="flex items-center justify-center gap-1.5 min-w-0 max-w-[70%] rounded-md bg-surface border border-line px-2.5 py-0.5">
          <Lock size={9} className="text-stone shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] text-stone truncate">
            {host}
          </span>
        </div>

        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* Crisp screenshot viewport */}
      <div className="relative aspect-[16/9] overflow-hidden bg-subtle">
        <img
          src={project.image}
          alt={`${project.title} web application interface`}
          width={project.width}
          height={project.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
    </motion.div>
  );
}

export default function SelectedWorks() {
  const [selected, setSelected] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus?.();
    };
  }, [selected]);

  const openCaseStudy = (proj, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setSelected(proj);
  };

  return (
    <section
      id="work"
      className="mx-auto max-w-[1180px] px-6 md:px-10 py-24 md:py-32 border-b border-line"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-12 md:mb-14">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-klein mb-3">
            01 &mdash; Selected Work
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] text-ink">
            Systems &amp; <em className="italic">applications.</em>
          </h2>
        </div>
        <p className="max-w-xs text-[14px] leading-relaxed text-stone">
          Four core builds spanning deep-learning security and full-stack MERN
          architecture. Select any card for details.
        </p>
      </div>

      {/* Natural 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
        {CORE_PROJECTS.map((proj) => (
          <motion.article
            key={proj.id}
            layoutId={`project-card-${proj.id}`}
            transition={SHEET_SPRING}
            onClick={(e) => openCaseStudy(proj, e.currentTarget)}
            onKeyDown={(e) => {
              if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                openCaseStudy(proj, e.currentTarget);
              }
            }}
            tabIndex={0}
            aria-label={`Read case study for ${proj.title}`}
            whileHover={{ y: -4 }}
            className="group flex flex-col rounded-2xl border border-line bg-surface p-4 md:p-5 shadow-gallery hover:shadow-gallery-lg hover:border-ink/20 transition-[border-color,box-shadow] duration-300 cursor-pointer"
          >
            <BrowserFrame project={proj} layoutId={`project-media-${proj.id}`} />

            <div className="mt-5 flex flex-1 flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone">
                  {proj.index} &middot; {proj.category}
                </span>
              </div>

              <motion.h3
                layoutId={`project-title-${proj.id}`}
                transition={SHEET_SPRING}
                className="mt-2 font-sans text-[20px] font-semibold tracking-[-0.02em] text-ink group-hover:text-klein transition-colors"
              >
                {proj.title}
              </motion.h3>

              <p className="mt-2 text-[14.5px] leading-[1.6] text-stone">
                {proj.summary}
              </p>

              {/* Refined Tech Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-subtle px-2.5 py-1 font-mono text-[10.5px] text-stone"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Card Footer Links */}
              <div
                className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-4">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live demo for ${proj.title}`}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:text-klein transition-colors"
                  >
                    Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={proj.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source code for ${proj.title} on GitHub`}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-stone hover:text-ink transition-colors"
                  >
                    <Github size={13} aria-hidden="true" /> Source
                  </a>
                </div>

                <button
                  type="button"
                  onClick={(e) => openCaseStudy(proj, e.currentTarget)}
                  className="text-[12.5px] font-medium text-klein hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Case study →
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Quiet Hairline Index for 6 Mini Experiments */}
      <div className="mt-20 md:mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
            Index / 06 Mini Experiments
          </h3>
          <span className="font-mono text-[11px] text-stone">
            Free-tier Render hosting (initial load ~30s)
          </span>
        </div>

        <div className="border-t border-line divide-y divide-line">
          {MINI_PROJECTS.map((item) => (
            <a
              key={item.index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} live demo`}
              className="group grid grid-cols-[36px_1fr_auto] sm:grid-cols-[48px_1fr_140px_100px] items-center gap-3 py-4 px-2 -mx-2 rounded-lg hover:bg-surface transition-colors"
            >
              <span className="font-mono text-[11px] text-stone">
                {item.index}
              </span>
              <span className="font-sans text-[15px] font-medium text-ink group-hover:text-klein transition-colors">
                {item.title}
              </span>
              <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.06em] text-stone">
                {item.type}
              </span>
              <span className="inline-flex items-center justify-end gap-1 text-[13px] font-medium text-stone group-hover:text-klein transition-colors">
                Visit{" "}
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Shared-Element Case Study Sheet */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-[#111113]/35 backdrop-blur-sm"
            />

            {/* Expanded White Gallery Sheet */}
            <motion.div
              layoutId={`project-card-${selected.id}`}
              transition={SHEET_SPRING}
              className="relative z-10 w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-surface p-6 md:p-8 shadow-gallery-lg"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-klein">
                    {selected.index} &middot; {selected.category}
                  </span>
                  <motion.h3
                    id="case-study-title"
                    layoutId={`project-title-${selected.id}`}
                    transition={SHEET_SPRING}
                    className="mt-1.5 font-serif font-normal text-3xl md:text-4xl tracking-[-0.02em] text-ink"
                  >
                    {selected.title}
                  </motion.h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study sheet"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-ink/40 transition-colors"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <BrowserFrame
                project={selected}
                eager
                layoutId={`project-media-${selected.id}`}
              />

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-subtle px-2.5 py-1 font-mono text-[10.5px] text-stone"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.08 }}
                className="mt-7 divide-y divide-line border-y border-line"
              >
                <div className="py-5 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone pt-0.5">
                    01 / Problem
                  </h4>
                  <p className="text-[15px] leading-[1.65] text-ink">
                    {selected.deepDive.problem}
                  </p>
                </div>

                <div className="py-5 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone pt-0.5">
                    02 / Architecture
                  </h4>
                  <ul className="space-y-2 text-[15px] leading-[1.65] text-ink">
                    {selected.deepDive.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-klein shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="py-5 grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-stone pt-0.5">
                    03 / Outcome
                  </h4>
                  <p className="text-[15px] leading-[1.65] text-ink">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </motion.div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-klein px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#002DD1] transition-colors"
                >
                  Open Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[13.5px] font-medium text-ink hover:border-ink/35 transition-colors"
                >
                  <Github size={14} aria-hidden="true" /> View Source
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
