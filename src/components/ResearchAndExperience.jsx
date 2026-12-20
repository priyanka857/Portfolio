import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  TECH_STACK,
} from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export default function ResearchAndExperience() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".aurora-stagger-card", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-stagger-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".stack-stagger-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stack-stagger-grid",
          start: "top 84%",
          once: true,
        },
      });

      gsap.from(".cred-stagger-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".creds-stagger-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative z-10">
      {/* Spotlight Research Publication with Animated Gradient Border */}
      <section
        id="research"
        className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32 border-b border-white/10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
          02 / Published Research
        </p>

        <div className="animated-aurora-border rounded-[28px] p-[1.5px] shadow-[0_24px_80px_-28px_rgba(34,211,238,0.45)]">
          <SpotlightCard className="rounded-[26.5px] bg-[#080912]/95 p-7 md:p-12 overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-cyan-200 mb-6">
                  <BookOpen size={13} aria-hidden="true" />
                  ISBN: 978-93-90084-81-4
                </div>

                <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.035em] text-[#F4F5FA]">
                  DDoS Detection in IoT using{" "}
                  <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                    Deep Ensemble Learning
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-muted">
                  Published Deep Ensemble IoT Security Research uniting CNN
                  spatial feature extraction with LSTM sequential modeling for
                  automated network anomaly detection, accompanied by an
                  interactive Streamlit inference application.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://ddos-project-9ssg.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LIVE ↗"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050508]"
                  >
                    Launch Detection App <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/priyanka857/DDos-Project"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="CODE ↗"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                  >
                    View Repository <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-5 font-mono text-[11.5px]">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Publication ID
                  </span>
                  <span className="text-cyan-300 font-medium">
                    ISBN 978-93-90084-81-4
                  </span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Model Ensemble
                  </span>
                  <span className="text-[#F4F5FA]">CNN + LSTM Pipeline</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Interface
                  </span>
                  <span className="text-[#F4F5FA]">Interactive Streamlit App</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                    Author
                  </span>
                  <span className="text-[#F4F5FA]">{IDENTITY.name}</span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Experience, Education, Tech Stack & Credentials */}
      <section
        id="experience"
        className="mx-auto max-w-[1320px] px-6 md:px-10 py-24 md:py-32 border-b border-white/10"
      >
        <div className="mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-3">
            03 / Journey &amp; Stack
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[0.98] tracking-[-0.04em] text-[#F4F5FA]">
            Experience &amp;{" "}
            <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Credentials
            </span>
          </h2>
        </div>

        {/* Experience & Education Interactive Cards */}
        <div className="experience-stagger-grid grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {EXPERIENCE.map((exp) => (
            <SpotlightCard
              key={exp.index}
              className="aurora-stagger-card lg:col-span-6 rounded-3xl p-7 md:p-8"
            >
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-cyan-300">
                    <Briefcase size={13} aria-hidden="true" /> Experience
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.025em] text-[#F4F5FA]">
                  {exp.role}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {exp.org}
                </p>

                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-[#E4E7F2]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          ))}

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {EDUCATION.map((edu) => (
              <SpotlightCard
                key={edu.index}
                className="aurora-stagger-card rounded-2xl p-6"
              >
                <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-300 mb-2">
                      <GraduationCap size={13} aria-hidden="true" /> Education
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-bold text-[#F4F5FA]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                  </div>
                  <span className="font-mono text-[11px] text-cyan-300 whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Categorized Tech Stack Cards */}
        <div className="stack-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {TECH_STACK.map((group) => (
            <SpotlightCard
              key={group.index}
              className="stack-stagger-card rounded-2xl p-6"
            >
              <div className="relative z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                  {group.index}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F4F5FA] mb-4">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] text-[#E4E7F2]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Verified Credentials */}
        <div className="creds-stagger-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {CREDENTIALS.map((cred) => (
            <SpotlightCard
              key={cred.index}
              className="cred-stagger-card rounded-2xl p-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
                    <Award size={13} aria-hidden="true" /> {cred.kind}
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {cred.index}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-[#F4F5FA]">
                  {cred.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{cred.issuer}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
}
