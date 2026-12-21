import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCE, IDENTITY } from "../data/portfolioData";
import GlassCard from "./GlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function AboutJourney() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".about-slide-left", {
        x: -44,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
      });
      gsap.from(".about-slide-right", {
        x: 44,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
      });
      gsap.from(".journey-bento-card", {
        y: 32,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".journey-bento-grid", start: "top 84%", once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 py-24 md:py-28 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait */}
          <div className="about-slide-left lg:col-span-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-[360px] rounded-[28px] p-[2px] bg-gradient-to-br from-aqua/50 via-white/10 to-luminous/60 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="overflow-hidden rounded-[26px] aspect-[4/5] bg-panel">
                <img
                  src={IDENTITY.aboutPhoto}
                  alt="Priyanka Pandiyan portrait"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_35%] hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="about-slide-right lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua mb-3">
              About Me
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.95rem,3.8vw,3.15rem)] leading-[1.08] tracking-[-0.03em] text-inkLight">
              MCA student (<span className="lux-gradient-text">2025&ndash;2027</span>)
              &amp; Full Stack Developer crafting reliable products.
            </h2>
            <p className="mt-5 text-[15.5px] md:text-[16.5px] leading-[1.78] text-slateMuted">
              I&rsquo;m {IDENTITY.name}, an MCA student (2025&ndash;2027), MERN
              Stack Developer, and C++ Tutor based in Coimbatore. I work across
              frontend UI, backend REST APIs, MongoDB schemas, authentication,
              and deployment &mdash; turning real-world ideas into clean,
              maintainable web applications.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Responsive UI Engineering",
                "Node & Express REST APIs",
                "MongoDB & MySQL Modeling",
                "Deployment-Ready Builds",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#0D1222]/75 px-4 py-3 text-sm font-medium text-inkLight"
                >
                  <CheckCircle2 size={16} className="text-aqua shrink-0" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience & Education Bento Timeline */}
        <div className="journey-bento-grid mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {EXPERIENCE.map((exp) => (
            <GlassCard
              key={exp.role}
              className="journey-bento-card lg:col-span-6 rounded-3xl p-7 md:p-8"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-aqua">
                    <Briefcase size={12} aria-hidden="true" /> Experience
                  </span>
                  <span className="font-mono text-[11px] text-aqua">{exp.period}</span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-inkLight">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-slateMuted">{exp.org}</p>

                <ul className="mt-5 space-y-2.5 text-[14.5px] leading-relaxed text-slateMuted">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-aqua shrink-0" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          ))}

          <GlassCard className="journey-bento-card lg:col-span-6 rounded-3xl p-7 md:p-8">
            <div className="relative z-10">
              <div className="mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-luminous/40 bg-luminous/15 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-inkLight">
                  <GraduationCap size={13} className="text-aqua" aria-hidden="true" /> Education
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {EDUCATION.map((edu, i) => (
                  <div key={edu.degree} className={i === 0 ? "pb-5" : "pt-5"}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-extrabold text-inkLight">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-[11px] text-aqua">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slateMuted">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
