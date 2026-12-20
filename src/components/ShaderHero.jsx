import React, { Suspense, lazy, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { IDENTITY } from "../data/portfolioData";

// Lazy-load Three.js WebGL shader ONLY on desktop idle (never blocks mobile LCP)
const SilkShaderCanvas = lazy(() => import("./SilkShaderCanvas"));

export default function ShaderHero({ ready, velocityRef, onNavigate }) {
  const [mountShader, setMountShader] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced) return;

    let idleId;
    let timeoutId;

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => setMountShader(true), { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(() => setMountShader(true), 250);
    }

    return () => {
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  // 3D mouse-tilt parallax for editorial portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const lineVariants = {
    hidden: { y: "110%", opacity: 0 },
    visible: (i) => ({
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.95,
        delay: 0.08 + i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-[104px] pb-10 md:pb-14 border-b border-hairline"
    >
      {/* Lightweight CSS ambient silk backdrop (instant on mobile & pre-WebGL desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 72% 38%, rgba(255,59,0,0.16), transparent 62%), radial-gradient(ellipse 65% 60% at 24% 62%, rgba(242,239,233,0.06), transparent 60%), linear-gradient(180deg, #070709 0%, #0D0B0C 52%, #070709 100%)",
        }}
      />

      {/* Full Three.js GLSL wave shader — desktop (>=768px) idle-deferred only */}
      {mountShader && (
        <Suspense fallback={null}>
          <SilkShaderCanvas velocityRef={velocityRef} />
        </Suspense>
      )}

      {/* Top status bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 flex flex-wrap items-center justify-between gap-4">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-velvet/60 backdrop-blur-sm px-4 py-1.5 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-bone"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
          {IDENTITY.status}
        </motion.span>

        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone hidden sm:inline">
          11.0168° N / 76.9558° E &mdash; {IDENTITY.edition}
        </span>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 my-auto py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Display Typography (8 cols) */}
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6"
          >
            Priyanka Pandiyan &mdash; MCA Student (2025&ndash;2027)
          </motion.p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-[clamp(2.6rem,6.6vw,6.2rem)] text-bone">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                custom={0}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                Engineering
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                custom={1}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                <em className="font-serif italic font-normal text-amber tracking-[-0.01em] pr-2 md:pr-4">
                  Scalable
                </em>
                Web &amp;
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                custom={2}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                <em className="font-serif italic font-normal text-bone/90 tracking-[-0.01em] pr-2 md:pr-4">
                  Deep Learning
                </em>
                Systems.
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-bone/75">
              Full-stack MERN developer, C++ tutor, and published IoT security
              researcher turning complex ideas into fast, tactile web
              experiences.
            </p>

            <div className="flex items-center gap-6 shrink-0">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("#work");
                }}
                data-cursor="SCROLL ↓"
                className="font-mono text-[11px] uppercase tracking-[0.16em] bg-amber text-velvet px-6 py-3.5 font-semibold hover:bg-bone transition-colors"
              >
                Selected Work ↗
              </a>
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF ↗"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone border-b border-bone/40 hover:border-amber hover:text-amber pb-1 transition-colors"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Unboxed Editorial Portrait with 3D Mouse-Tilt Parallax (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col items-start lg:items-end"
        >
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
            style={{ perspective: 1000 }}
            className="w-full max-w-[330px]"
            data-cursor="HI ✦"
          >
            <motion.figure
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="w-full"
            >
              <div className="chromatic-img-wrap aspect-[4/5] w-full bg-velvet/80 border-b border-hairline">
                <img
                  src={IDENTITY.portrait}
                  alt="Portrait of Priyanka Pandiyan, Full-Stack MERN & Deep Learning Engineer"
                  width="720"
                  height="900"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-[1.08] hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                <span>FIG. 01 &mdash; PORTRAIT</span>
                <span className="text-amber">COIMBATORE</span>
              </figcaption>
            </motion.figure>
          </div>
        </motion.div>
      </div>

      {/* Bottom hairline metrics strip (open typography, zero boxes) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
        <div className="flex flex-wrap items-center gap-8 md:gap-12">
          <span>
            <strong className="text-bone font-semibold">10</strong> Shipped Builds
          </span>
          <span>
            <strong className="text-bone font-semibold">01</strong> ISBN Publication
          </span>
          <span>
            <strong className="text-amber font-semibold">8.5</strong> BCA CGPA
          </span>
        </div>
        <span className="hidden sm:inline text-bone/70">Scroll to explore ↓</span>
      </div>
    </section>
  );
}
