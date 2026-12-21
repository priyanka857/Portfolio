import React, { Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownRight, Send } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const HeroGlassScene = React.lazy(() => import("./HeroGlassScene"));

export default function ShaderHero({ ready, velocityRef, onNavigate }) {
  const heroRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const countBuildsRef = useRef(null);
  const countPubRef = useRef(null);
  const countCgpaRef = useRef(null);
  const [mount3D, setMount3D] = useState(false);

  // Lazy-mount R3F 3D Canvas on desktop (>= 768px) after idle so mobile & initial paint stay instant
  useEffect(() => {
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idleId;
    let timerId;
    const enable = () => setMount3D(true);

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(enable, { timeout: 600 });
    } else {
      timerId = window.setTimeout(enable, 180);
    }

    return () => {
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  // Track pointer for smooth 3D sculpture reaction
  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // GSAP masked headline reveal & count-up metrics once preloader finishes
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        if (countBuildsRef.current) countBuildsRef.current.textContent = "10+";
        if (countPubRef.current) countPubRef.current.textContent = "01";
        if (countCgpaRef.current) countCgpaRef.current.textContent = "8.5";
        return;
      }

      gsap.fromTo(
        ".hero-line",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".hero-fade",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      const counters = { builds: 0, pub: 0, cgpa: 0 };
      gsap.to(counters, {
        builds: 10,
        pub: 1,
        cgpa: 8.5,
        duration: 1.4,
        delay: 0.3,
        ease: "power2.out",
        onUpdate: () => {
          if (countBuildsRef.current) {
            countBuildsRef.current.textContent = `${Math.round(counters.builds)}+`;
          }
          if (countPubRef.current) {
            countPubRef.current.textContent = String(Math.round(counters.pub)).padStart(2, "0");
          }
          if (countCgpaRef.current) {
            countCgpaRef.current.textContent = counters.cgpa.toFixed(1);
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-screen flex flex-col justify-between overflow-hidden pt-[96px] pb-10 border-b border-white/10"
    >
      {/* Mobile / Fallback lightweight ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 48%, rgba(99,102,241,0.22) 0%, rgba(34,211,238,0.12) 42%, transparent 72%)",
        }}
      />

      {/* Centered Live React Three Fiber 3D Liquid-Glass Sculpture (Desktop >= 768px) */}
      {mount3D && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-0 hidden md:block pointer-events-none"
        >
          <Suspense fallback={null}>
            <HeroGlassScene pointerRef={pointerRef} velocityRef={velocityRef} />
          </Suspense>
        </div>
      )}

      {/* Subtle radial readability scrim behind centered typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 58% 58% at 50% 50%, rgba(5,5,8,0.52) 0%, rgba(5,5,8,0.14) 65%, transparent 100%)",
        }}
      />

      {/* Top centered availability status pill */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 flex justify-center">
        <div className="hero-fade inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-obsidian/65 backdrop-blur-xl px-4 py-1.5 shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)]">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-65" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#F4F5FA] text-center">
            {IDENTITY.status}
          </span>
        </div>
      </div>

      {/* Centered Spatial Kinetic Typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-6 md:px-10 my-auto py-8 text-center">
        <p className="hero-fade font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.18em] text-cyan-300 mb-5">
          Priyanka Pandiyan &mdash; MERN Stack &bull; Full-Stack &bull; C++ Tutor &bull; Freelancer
        </p>

        <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[clamp(2.35rem,6vw,5.45rem)] text-[#F4F5FA]">
          <span className="block overflow-hidden pb-1.5 px-2">
            <span className="hero-line block">
              Building Scalable{" "}
              <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                MERN Apps
              </span>
            </span>
          </span>
          <span className="block overflow-hidden pb-2 px-2">
            <span className="hero-line block">
              &amp; Intelligent Web{" "}
              <span className="whitespace-nowrap">Systems.</span>
            </span>
          </span>
        </h1>

        <p className="hero-fade mx-auto mt-6 max-w-[66ch] text-[15px] md:text-[16.5px] leading-[1.7] text-[#E4E7F2]/85">
          MCA student (2025&ndash;2027), Full-Stack &amp; Freelance Web
          Developer, C++ Tutor at Cybernaut Ed Tech, and ISBN-published Deep
          Learning researcher turning complex ideas into fast, production-ready
          products.
        </p>

        {/* Hero Metadata Bar with Circular Avatar Badge + Two CTAs */}
        <div className="hero-fade mt-9 flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#work");
              }}
              data-cursor="EXPLORE ↗"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 aurora-gradient-text px-7 py-3.5 font-mono text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#050508] shadow-[0_0_32px_-6px_rgba(34,211,238,0.55)] hover:shadow-[0_0_40px_-2px_rgba(99,102,241,0.8)] transition-shadow whitespace-nowrap"
            >
              Explore Selected Work <ArrowDownRight size={15} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#contact");
              }}
              data-cursor="HIRE ↗"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/65 backdrop-blur-xl px-7 py-3.5 font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-cyan-400/50 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <Send size={13} aria-hidden="true" /> Hire for Freelance
            </a>
          </div>

          {/* Compact Circular Avatar Badge (no white box) */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-obsidian/60 backdrop-blur-xl pl-1.5 pr-4 py-1.5">
            <span className="h-9 w-9 overflow-hidden rounded-full ring-1 ring-cyan-300/50 bg-[#0D0F1B] shrink-0">
              <img
                src={IDENTITY.portrait}
                alt="Priyanka Pandiyan"
                width="720"
                height="900"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top brightness-[0.95] contrast-[1.05]"
              />
            </span>
            <div className="text-left leading-tight">
              <span className="block text-[12.5px] font-semibold text-[#F4F5FA]">
                {IDENTITY.name}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                Coimbatore &bull; Open to Work
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-8 md:gap-14">
          <div className="flex items-baseline gap-2.5">
            <span
              ref={countBuildsRef}
              className="font-display text-2xl md:text-3xl font-extrabold aurora-gradient-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent"
            >
              10+
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              Shipped Builds
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span
              ref={countPubRef}
              className="font-display text-2xl md:text-3xl font-extrabold text-[#F4F5FA]"
            >
              01
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              ISBN Paper
            </span>
          </div>
          <div className="flex items-baseline gap-2.5">
            <span
              ref={countCgpaRef}
              className="font-display text-2xl md:text-3xl font-extrabold text-cyan-300"
            >
              8.5
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
              BCA CGPA
            </span>
          </div>
        </div>

        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Scroll to explore ↓
        </span>
      </div>
    </section>
  );
}
