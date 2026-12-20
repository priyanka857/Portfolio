import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Github, Lock, X } from "lucide-react";
import { CORE_PROJECTS, MINI_PROJECTS } from "../data/portfolioData";
import { playChime, playClose } from "../utils/soundEngine";

gsap.registerPlugin(ScrollTrigger);

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function StudioDeviceFrame({ project, eager = false, compact = false }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(35);

  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,59,0,0.16) 0%, rgba(242,239,233,0.08) 28%, transparent 62%)`;

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    glareX.set(nx * 100);
    glareY.set(ny * 100);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    glareX.set(50);
    glareY.set(35);
  };

  const host = getHostname(project.liveUrl);

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ perspective: 1100 }}
      className="relative group/device"
    >
      {/* Subtle ambient molten-amber edge rim glow behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[2px] rounded-[16px] opacity-35 group-hover/device:opacity-85 transition-opacity duration-500 blur-md"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 80% 100%, rgba(255,59,0,0.42), transparent 65%), radial-gradient(ellipse 65% 45% at 15% 0%, rgba(242,239,233,0.14), transparent 70%)",
        }}
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative rounded-[14px] p-[1px] will-change-transform"
        initial={false}
      >
        {/* Anodized-titanium outer metallic rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[14px]"
          style={{
            background:
              "linear-gradient(145deg, rgba(242,239,233,0.28) 0%, rgba(242,239,233,0.06) 38%, rgba(255,59,0,0.34) 76%, rgba(242,239,233,0.14) 100%)",
          }}
        />

        {/* Dark titanium inner chassis */}
        <div className="relative rounded-[13px] overflow-hidden bg-[#0A0A0E] shadow-[0_24px_64px_-20px_rgba(0,0,0,0.92)]">
          {/* Custom macOS / Browser Studio Chrome Bar */}
          <div className="flex items-center justify-between gap-3 px-3.5 h-8 bg-gradient-to-b from-[#1A1A22] to-[#111116] border-b border-white/[0.07]">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/75 group-hover/device:bg-[#FF5F57] transition-colors" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70 group-hover/device:bg-[#FEBC2E] transition-colors" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/65 group-hover/device:bg-[#28C840] transition-colors" />
            </div>

            <div className="flex items-center justify-center gap-1.5 min-w-0 max-w-[68%] px-3 py-0.5 rounded-full bg-[#09090D] border border-white/[0.06]">
              <Lock size={9} className="text-stone shrink-0" aria-hidden="true" />
              <span className="font-mono text-[9px] md:text-[10px] tracking-[0.06em] text-stone truncate">
                {host}
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-stone shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Live
            </span>
          </div>

          {/* Screen viewport */}
          <div
            className={`relative overflow-hidden bg-[#09090D] aspect-[16/9] ${
              compact ? "max-h-[300px]" : "lg:max-h-[340px] xl:max-h-[410px]"
            }`}
          >
            <img
              src={project.image}
              alt={`${project.title} application screenshot`}
              width={project.width}
              height={project.height}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full object-cover object-top brightness-[0.87] contrast-[1.06] saturate-[0.9] transition-all duration-700 ease-out group-hover/device:scale-[1.04] group-hover/device:brightness-[0.96] group-hover/device:saturate-[1.08]"
            />

            {/* Inner dark vignette to melt harsh white UI edges into dark studio bezel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 84% 78% at 50% 48%, transparent 50%, rgba(7,7,9,0.58) 100%)",
                boxShadow: "inset 0 0 32px rgba(7,7,9,0.55)",
              }}
            />

            {/* Subtle top glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.06] to-transparent"
            />

            {/* Dynamic pointer-tracked molten spotlight glare */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 opacity-0 group-hover/device:opacity-100 transition-opacity duration-300 mix-blend-screen"
            />

            {/* Chromatic hover edge shift */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover/device:opacity-100 transition-opacity duration-500 mix-blend-screen"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,59,0,0.18) 0%, transparent 38%, transparent 64%, rgba(160,196,255,0.14) 100%)",
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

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

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);
    const onKey = (e) => {
      if (e.key === "Escape") closeDrawer();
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
    playChime();
    setSelected(proj);
  };

  const closeDrawer = () => {
    playClose();
    setSelected(null);
  };

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="relative z-10 bg-velvet border-b border-hairline overflow-hidden lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
      >
        {/* Pinned Header Bar (sized to keep cards + CTAs 100% inside laptop viewports) */}
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-12 pt-20 pb-6 lg:pt-[86px] lg:pb-4 flex flex-wrap items-end justify-between gap-4 shrink-0">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-2">
              01 / Cinema Archive
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.95rem,4.2vw,3.6rem)] leading-[0.96] tracking-[-0.035em] text-bone">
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
          className="flex flex-col lg:flex-row lg:w-max lg:items-center gap-16 lg:gap-0 px-6 md:px-12 lg:px-0 pb-14 lg:pb-8 lg:my-auto"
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
              className="group relative lg:w-[82vw] xl:w-[74vw] lg:pl-14 xl:pl-16 lg:pr-10 xl:pr-12 shrink-0 flex flex-col justify-center cursor-pointer"
            >
              {/* Giant translucent parallax index */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none font-display font-extrabold text-[clamp(3.6rem,8.5vw,7.4rem)] leading-none text-bone/[0.045] group-hover:text-amber/[0.12] transition-colors duration-500 -mb-4 md:-mb-7 lg:-mb-9"
              >
                {proj.index}
              </span>

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center border-t border-hairline pt-5 lg:pt-6">
                {/* Dark Anodized-Titanium Studio Device Mockup */}
                <div className="lg:col-span-7">
                  <StudioDeviceFrame project={proj} />
                </div>

                {/* Editorial metadata */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber mb-2.5">
                      {proj.category}
                    </p>
                    <h3 className="font-display font-extrabold text-[clamp(1.55rem,2.75vw,2.45rem)] leading-[1.04] tracking-[-0.03em] text-bone">
                      {proj.title}
                    </h3>
                    <p className="mt-3 text-[14px] xl:text-[15px] leading-relaxed text-bone/75">
                      {proj.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] xl:text-[11px] uppercase tracking-[0.12em] text-stone">
                      {proj.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center gap-5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${proj.title}`}
                      data-cursor="LIVE ↗"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber hover:text-bone transition-colors whitespace-nowrap"
                    >
                      Live Demo <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={proj.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${proj.title} on GitHub`}
                      data-cursor="CODE ↗"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/80 hover:text-amber transition-colors whitespace-nowrap"
                    >
                      <Github size={13} aria-hidden="true" /> Source
                    </a>
                    <button
                      type="button"
                      onClick={(e) => openProject(proj, e.currentTarget)}
                      aria-label={`Open architecture deep-dive drawer for ${proj.title}`}
                      data-cursor="OPEN ↗"
                      className="ml-auto font-mono text-[10px] uppercase tracking-[0.16em] text-stone hover:text-bone border-b border-hairline hover:border-amber pb-0.5 transition-colors whitespace-nowrap"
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

      {/* Framer Motion AnimatePresence Architecture Deep-Dive Drawer with Spring Physics */}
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
              transition={{ duration: 0.28 }}
              onClick={closeDrawer}
              className="absolute inset-0 bg-velvet/80 backdrop-blur-sm"
            />

            {/* Slide-in Drawer */}
            <motion.aside
              initial={{ x: "100%", opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.85 }}
              transition={{ type: "spring", stiffness: 280, damping: 32, mass: 0.9 }}
              className="relative z-10 w-full max-w-[680px] h-full overflow-y-auto bg-[#0B0B0F] border-l border-hairline px-6 md:px-12 py-10 flex flex-col gap-7"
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
                  onClick={closeDrawer}
                  aria-label="Close drawer"
                  data-cursor="CLOSE"
                  className="p-2 border border-hairline text-bone hover:border-amber hover:text-amber transition-colors shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.08 }}
              >
                <StudioDeviceFrame project={selected} eager compact />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.14 }}
                className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber"
              >
                {selected.tags.map((tag) => (
                  <span key={tag}>/ {tag}</span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="divide-y divide-hairline border-y border-hairline"
              >
                <div className="py-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2.5">
                    [01] Problem Statement
                  </h4>
                  <p className="text-[15px] leading-relaxed text-bone/85">
                    {selected.deepDive.problem}
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2.5">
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

                <div className="py-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone mb-2.5">
                    [03] Engineering Outcome
                  </h4>
                  <p className="text-[15px] leading-relaxed text-bone/85">
                    {selected.deepDive.outcome}
                  </p>
                </div>
              </motion.div>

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
