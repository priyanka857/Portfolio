import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, Download, MessageSquare } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

export default function Hero({ onNavigate }) {
  const heroRef = useRef(null);
  const buildsRef = useRef(null);
  const paperRef = useRef(null);
  const cgpaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        if (buildsRef.current) buildsRef.current.textContent = "10+";
        if (paperRef.current) paperRef.current.textContent = "01";
        if (cgpaRef.current) cgpaRef.current.textContent = "8.5";
        return;
      }

      gsap.from(".lux-hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
        delay: 0.08,
      });

      gsap.from(".lux-hero-fade", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.28,
        clearProps: "transform",
      });

      gsap.from(".lux-hero-portrait", {
        x: 40,
        scale: 0.94,
        opacity: 0,
        duration: 0.92,
        ease: "power3.out",
        delay: 0.22,
        clearProps: "transform",
      });

      const stats = { builds: 0, paper: 0, cgpa: 0 };
      gsap.to(stats, {
        builds: 10,
        paper: 1,
        cgpa: 8.5,
        duration: 1.45,
        delay: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          if (buildsRef.current) buildsRef.current.textContent = `${Math.round(stats.builds)}+`;
          if (paperRef.current) paperRef.current.textContent = String(Math.round(stats.paper)).padStart(2, "0");
          if (cgpaRef.current) cgpaRef.current.textContent = stats.cgpa.toFixed(1);
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // 3D pointer tilt on portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 170, damping: 20 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 170, damping: 20 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative z-10 min-h-screen flex items-center pt-[104px] pb-16 border-b border-white/[0.07]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Studio Copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="lux-hero-fade inline-flex items-center gap-2.5 rounded-full border border-[#4ECDC4]/30 bg-[#0D1222]/75 backdrop-blur-xl px-4 py-1.5 mb-5">
            <span className="h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_#4ECDC4] animate-pulse" aria-hidden="true" />
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.08em] text-inkLight">
              {IDENTITY.status}
            </span>
          </div>

          <p className="lux-hero-fade font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.14em] text-aqua mb-5">
            {IDENTITY.roles}
          </p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[1.02] text-[clamp(2.35rem,5.2vw,4.7rem)] text-inkLight">
            <span className="block overflow-hidden pb-1 pr-3">
              <span className="lux-hero-line block">Engineering</span>
            </span>
            <span className="block overflow-hidden pb-1.5 pr-3">
              <span className="lux-hero-line block lux-gradient-text">
                Scalable Web &amp;
              </span>
            </span>
            <span className="block overflow-hidden pb-2 pr-3">
              <span className="lux-hero-line block">
                Deep Learning <span className="whitespace-nowrap">Systems.</span>
              </span>
            </span>
          </h1>

          <p className="lux-hero-fade mt-6 mx-auto lg:mx-0 max-w-[56ch] text-[15.5px] md:text-[16.5px] leading-[1.72] text-slateMuted">
            Hi, I&rsquo;m <strong className="text-inkLight font-semibold">{IDENTITY.name}</strong> &mdash;
            building responsive MERN applications, clean REST APIs, and applied
            deep learning systems while mentoring C++ learners at Cybernaut Ed Tech.
          </p>

          <div className="lux-hero-fade mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#projects");
              }}
              className="lux-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] shadow-[0_12px_32px_rgba(37,78,219,0.4)] hover:shadow-[0_16px_40px_rgba(78,205,196,0.4)] transition-shadow whitespace-nowrap"
            >
              View Projects <ArrowDownRight size={15} aria-hidden="true" />
            </a>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-panel/70 backdrop-blur-xl px-6 py-3.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-inkLight hover:border-aqua hover:text-aqua transition-colors whitespace-nowrap"
            >
              <Download size={14} aria-hidden="true" /> Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#contact");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-5 py-3.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-slateMuted hover:text-inkLight hover:border-white/30 transition-colors whitespace-nowrap"
            >
              <MessageSquare size={14} aria-hidden="true" /> Let&rsquo;s Talk
            </a>
          </div>

          {/* Count-Up Metrics */}
          <div className="lux-hero-fade mt-10 grid grid-cols-3 gap-3.5 max-w-[460px] mx-auto lg:mx-0">
            <div className="rounded-2xl border border-white/10 bg-[#0D1222]/80 backdrop-blur-xl px-4 py-3.5">
              <strong ref={buildsRef} className="block font-mono text-2xl font-semibold text-inkLight">
                10+
              </strong>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                Projects
              </span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0D1222]/80 backdrop-blur-xl px-4 py-3.5">
              <strong ref={paperRef} className="block font-mono text-2xl font-semibold text-aqua">
                01
              </strong>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                ISBN Paper
              </span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0D1222]/80 backdrop-blur-xl px-4 py-3.5">
              <strong ref={cgpaRef} className="block font-mono text-2xl font-semibold text-inkLight">
                8.5
              </strong>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slateMuted">
                BCA CGPA
              </span>
            </div>
          </div>
        </div>

        {/* Right Portrait with Luminous Blue / Aqua Rim Glow & 3D Tilt */}
        <div className="lux-hero-portrait lg:col-span-5 flex justify-center lg:justify-end">
          <div
            onPointerMove={onMove}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            style={{ perspective: 1100 }}
            className="w-full max-w-[340px] sm:max-w-[380px]"
          >
            <motion.div
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="rounded-[30px] p-[2.5px] bg-gradient-to-br from-[#254EDB] via-[#4ECDC4]/80 to-[#254EDB] shadow-[0_28px_80px_rgba(0,0,0,0.6),0_0_48px_rgba(37,78,219,0.28),0_0_48px_rgba(78,205,196,0.18)]"
            >
              <div className="overflow-hidden rounded-[27.5px] bg-panel aspect-[4/5]">
                <img
                  src={IDENTITY.portrait}
                  alt="Portrait of Priyanka Pandiyan"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </motion.div>
            <div className="mt-3 px-1 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-slateMuted">
              <span>{IDENTITY.location}</span>
              <span className="text-aqua">MCA &rsquo;27</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
