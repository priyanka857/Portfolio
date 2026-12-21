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
import { CompassBadge, CornerBrackets } from "./GeometricMarks";

const TECH_ICONS: Record<TechGroupKey, React.FC<{ size?: number; className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

export default function EditorialLedger() {
  return (
    <div className="relative z-10 bg-cream">
      {/* Deep Forest Green & Coral Research Spotlight */}
      <section
        id="research"
        className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-24"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-coralDeep mb-3">
          02 &mdash; Research Spotlight
        </p>

        <article className="relative overflow-hidden rounded-3xl bg-forest text-cream p-7 md:p-12 shadow-[0_28px_70px_-30px_rgba(27,46,36,0.5)]">
          <CompassBadge className="pointer-events-none hidden md:block absolute -top-6 -right-6 h-36 w-36 opacity-50" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-coral px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-forestDeep mb-5">
                <BookOpen size={13} aria-hidden="true" />
                ISBN: {RESEARCH.isbn}
              </div>

              <h2 className="font-serif font-normal text-[clamp(2rem,3.8vw,3.15rem)] leading-[1.08] text-cream">
                {RESEARCH.title}
              </h2>

              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-cream/85">
                {RESEARCH.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={RESEARCH.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-forestDeep hover:bg-cream transition-colors"
                >
                  Launch Detection App <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={RESEARCH.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/30 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-cream hover:border-coral hover:text-coral transition-colors"
                >
                  View Repository <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-cream/20 pt-6 lg:pt-0 lg:pl-10 space-y-5 font-mono text-xs">
              <div>
                <dt className="uppercase tracking-[0.1em] text-cream/65 mb-1">Identifier</dt>
                <dd className="text-coral font-semibold">ISBN {RESEARCH.isbn}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.1em] text-cream/65 mb-1">Model</dt>
                <dd className="text-cream">{RESEARCH.ensemble}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.1em] text-cream/65 mb-1">Domain</dt>
                <dd className="text-cream">{RESEARCH.domain}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-[0.1em] text-cream/65 mb-1">Author</dt>
                <dd className="text-cream">{IDENTITY.name}</dd>
              </div>
            </dl>
          </div>
        </article>
      </section>

      {/* Experience, Education, About & Tech Stack */}
      <section
        id="experience"
        className="border-t border-hairline bg-alabaster/65 py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-coralDeep mb-2.5">
              03 &mdash; Experience &amp; Education
            </p>
            <h2 className="font-serif font-normal text-[clamp(2.35rem,4.6vw,3.65rem)] leading-[1.04] text-forest">
              Teaching, study &amp; <em className="italic text-coralDeep">craft.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            {/* Editorial About Portrait */}
            <div className="lg:col-span-4">
              <div className="relative max-w-[340px] rounded-2xl border border-hairline bg-alabaster p-3">
                <CornerBrackets color="#2D493B" />
                <div className="overflow-hidden rounded-xl aspect-[4/5] bg-cream">
                  <img
                    src={IDENTITY.aboutPhoto}
                    alt="Priyanka Pandiyan portrait in Coimbatore"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_35%]"
                  />
                </div>
                <p className="mt-3 px-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted">
                  Fig. 02 &mdash; {IDENTITY.location}
                </p>
              </div>
            </div>

            {/* Experience & Education Cards */}
            <div className="lg:col-span-8 space-y-6">
              {EXPERIENCE.map((exp) => (
                <article
                  key={exp.index}
                  className="rounded-2xl border border-hairline bg-alabaster p-7 md:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-coral/20 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-forestDeep">
                      <Briefcase size={12} className="text-coralDeep" aria-hidden="true" />
                      Experience
                    </span>
                    <span className="font-mono text-[11px] text-coralDeep font-medium">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl text-forest">{exp.role}</h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-forestMuted">
                    {exp.org}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-forest">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-coral shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {EDUCATION.map((edu) => (
                  <article
                    key={edu.index}
                    className="rounded-2xl border border-hairline bg-alabaster p-6"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted">
                        <GraduationCap size={13} className="text-coralDeep" aria-hidden="true" />
                        Education
                      </span>
                      <span className="font-mono text-[10.5px] text-coralDeep font-medium">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-forest">{edu.degree}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forestMuted">
                      {edu.institution}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Grouped Tech Stack with Icons */}
          <div className="mb-14">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-forestMuted mb-5">
              Grouped Technical Stack
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECH_STACK.map((group) => {
                const Icon = TECH_ICONS[group.key];
                return (
                  <article
                    key={group.key}
                    className="rounded-2xl border border-hairline bg-alabaster p-6 hover:border-forest/35 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-coral">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10.5px] text-forestMuted">
                        {group.index}
                      </span>
                    </div>
                    <h4 className="font-sans text-[16px] font-bold text-forest mb-3">
                      {group.group}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-hairline bg-cream px-2.5 py-1 font-mono text-[10.5px] text-forest"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CREDENTIALS.map((cred) => (
              <article
                key={cred.index}
                className="rounded-2xl border border-hairline bg-cream p-6"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-coralDeep mb-3">
                  <Award size={13} aria-hidden="true" /> {cred.kind}
                </span>
                <h3 className="font-serif text-2xl text-forest leading-snug">
                  {cred.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-forestMuted">
                  {cred.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-forestMuted">
                  {cred.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
