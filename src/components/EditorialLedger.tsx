import React from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  Database,
  GraduationCap,
  Layout,
  Wrench,
} from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  RESEARCH,
  TECH_STACK,
} from "../data/portfolioData";
import type { TechGroupKey } from "../types/portfolio";
import { CompassBadge, GeometricDivider } from "./GeometricMarks";
import ScrambleEyebrow from "./ScrambleEyebrow";

const TECH_ICONS: Record<TechGroupKey, React.FC<{ size?: number; className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

export default function EditorialLedger() {
  return (
    <div className="px-6 sm:px-9 lg:px-12 pb-16">
      <GeometricDivider className="mb-12" />

      {/* Research Spotlight */}
      <section id="research" className="mb-16">
        <ScrambleEyebrow text="03 / RESEARCH SPOTLIGHT" />

        <article className="border-beam-card relative rounded-3xl bg-forest text-cream p-7 sm:p-9 shadow-[0_24px_60px_-28px_rgba(27,46,36,0.52)]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <CompassBadge className="hidden sm:block absolute -top-6 -right-6 h-32 w-32 opacity-45" />
          </div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-coral px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk mb-4">
              <BookOpen size={12} aria-hidden="true" />
              ISBN: {RESEARCH.isbn}
            </span>

            <h2 className="font-serif font-semibold text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.08] text-cream">
              {RESEARCH.title}
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-cream/85">
              {RESEARCH.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={RESEARCH.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk hover:bg-cream transition-colors"
              >
                Launch App <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={RESEARCH.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-cream hover:border-coral hover:text-coral transition-colors"
              >
                Repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </section>

      <GeometricDivider className="mb-12" />

      {/* Kinetic Journey Timeline */}
      <section id="journey" className="space-y-10">
        <div className="velocity-skew will-change-transform">
          <ScrambleEyebrow text="04 / EXPERIENCE & EDUCATION" />
          <h2 className="font-serif font-semibold text-[clamp(2rem,3.4vw,3rem)] leading-[1.04] tracking-[-0.03em] text-forest">
            Journey &amp; <em className="italic font-normal text-coralDeep">Stack</em>
          </h2>
        </div>

        {/* Experience Card */}
        {EXPERIENCE.map((exp) => (
          <article
            key={exp.index}
            className="rounded-2xl border border-hairline bg-alabaster p-6 sm:p-7 hover:border-forest/35 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/20 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-coralInk">
                <Briefcase size={12} className="text-coralDeep" aria-hidden="true" />
                Experience
              </span>
              <span className="font-mono text-[11px] font-medium text-coralDeep">
                {exp.period}
              </span>
            </div>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-forest">
              {exp.role}
            </h3>
            <p className="mt-1 font-mono text-xs text-forestMuted">{exp.org}</p>
            <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-bodyInk">
              {exp.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}

        {/* Education + Compact Portrait */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
          <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-hairline bg-alabaster p-2">
            <img
              src={IDENTITY.aboutPhoto}
              alt="Priyanka Pandiyan in Coimbatore"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[220px] w-full rounded-xl object-cover object-[50%_35%]"
            />
          </div>
          <div className="sm:col-span-7 flex flex-col gap-4">
            {EDUCATION.map((edu) => (
              <article
                key={edu.index}
                className="flex-1 rounded-2xl border border-hairline bg-alabaster p-5 hover:border-forest/35 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted">
                    <GraduationCap size={13} className="text-coralDeep" aria-hidden="true" />
                    Education
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-coralDeep">
                    {edu.period}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-2xl text-forest">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-forestMuted">{edu.institution}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Categorized Tech Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {TECH_STACK.map((group) => {
            const Icon = TECH_ICONS[group.key];
            return (
              <article
                key={group.key}
                className="rounded-2xl border border-hairline bg-alabaster p-5 hover:border-coral/60 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-coral">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-forestMuted">
                      {group.index}
                    </span>
                    <h4 className="font-sans text-[15px] font-bold text-forest leading-tight">
                      {group.group}
                    </h4>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline bg-cream px-2.5 py-1 font-mono text-[10px] text-forest"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CREDENTIALS.map((cred) => (
            <article
              key={cred.index}
              className="rounded-2xl border border-hairline bg-alabaster p-5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-coralDeep mb-2">
                <Award size={12} aria-hidden="true" /> {cred.kind}
              </span>
              <h3 className="font-serif font-semibold text-xl text-forest leading-snug">
                {cred.title}
              </h3>
              <p className="mt-1 font-mono text-[10.5px] text-forestMuted">
                {cred.issuer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
