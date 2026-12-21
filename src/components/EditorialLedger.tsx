import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Braces,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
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

type FilterKey = "all" | TechGroupKey;

const FILTER_TABS: readonly { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "languages", label: "Languages" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend & DB" },
  { key: "tools", label: "Tools & Cloud" },
];

const SKILL_ICON_MAP: Record<string, React.FC<{ size?: number; className?: string }>> = {
  C: Terminal,
  "C++": Cpu,
  Java: Code2,
  Python: FileCode2,
  JavaScript: Braces,
  TypeScript: FileCode2,
  PHP: Server,
  SQL: Database,
  "React.js": Layers,
  HTML5: Layout,
  CSS3: Palette,
  Tailwind: Palette,
  "Node.js": Server,
  "Express.js": Server,
  "REST APIs": Globe,
  MongoDB: Database,
  MySQL: Database,
  Git: GitBranch,
  GitHub: Code2,
  Netlify: Cloud,
  Render: Cloud,
};

interface ResearchPill {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}

const RESEARCH_PILLS: readonly ResearchPill[] = [
  {
    id: "hybrid",
    label: "CNN + LSTM Hybrid",
    detail:
      "Combines convolutional spatial feature extraction with recurrent LSTM sequential analysis to spot anomalous IoT traffic patterns.",
  },
  {
    id: "isbn",
    label: `ISBN: ${RESEARCH.isbn}`,
    detail:
      "Formally published IoT security research paper carrying permanent identifier ISBN 978-93-90084-81-4.",
  },
  {
    id: "streamlit",
    label: "Streamlit Live App",
    detail:
      "Deployed interactive web interface allowing visual testing and inspection of the DDoS detection workflow on Render.",
  },
];

export default function EditorialLedger() {
  const [techFilter, setTechFilter] = useState<FilterKey>("all");
  const [activePill, setActivePill] = useState<string | null>("hybrid");

  const visibleSkills = TECH_STACK.flatMap((group) =>
    techFilter === "all" || group.key === techFilter
      ? group.items.map((name) => ({ name, group: group.group, key: `${group.key}-${name}` }))
      : []
  );

  const selectedPillInfo = RESEARCH_PILLS.find((p) => p.id === activePill);

  return (
    <div className="px-4 sm:px-9 lg:px-12 pb-16 overflow-x-hidden">
      <GeometricDivider className="mb-12" />

      {/* Deep Forest Green & Coral Research Spotlight with Expandable Metric Pills */}
      <section id="research" className="mb-16">
        <ScrambleEyebrow text="03 / RESEARCH SPOTLIGHT" />

        <article className="border-beam-card relative rounded-3xl bg-forest text-cream p-6 sm:p-9 shadow-[0_24px_60px_-28px_rgba(27,46,36,0.52)]">
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <CompassBadge className="hidden sm:block absolute -top-6 -right-6 h-32 w-32 opacity-45" />
          </div>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk">
                <BookOpen size={12} aria-hidden="true" />
                Published Paper
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-cream/90">
                <ShieldCheck size={12} className="text-coral" aria-hidden="true" />
                IoT Security
              </span>
            </div>

            <h2 className="font-serif font-semibold text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.08] text-cream">
              {RESEARCH.title}
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.7] text-cream/85">
              {RESEARCH.summary}
            </p>

            {/* Interactive Expandable Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {RESEARCH_PILLS.map((pill) => {
                const open = activePill === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setActivePill(open ? null : pill.id)}
                    aria-expanded={open}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[10.5px] transition-colors ${
                      open
                        ? "bg-coral text-coralInk font-semibold shadow-[0_0_18px_rgba(255,127,80,0.45)]"
                        : "border border-cream/25 bg-forestDeep/50 text-cream hover:border-coral"
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedPillInfo && (
                <motion.div
                  key={selectedPillInfo.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 rounded-xl border border-cream/15 bg-forestDeep/70 px-4 py-3 text-[13.5px] leading-relaxed text-cream/90"
                >
                  {selectedPillInfo.detail}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={RESEARCH.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="coral-magnetic-glow inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk hover:bg-cream transition-colors"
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

      {/* Experience, Education & Filterable Tech Stack */}
      <section id="journey" className="space-y-10">
        <div className="velocity-skew will-change-transform">
          <ScrambleEyebrow text="04 / EXPERIENCE & EDUCATION" />
          <h2 className="font-serif font-semibold text-[clamp(1.95rem,3.4vw,3rem)] leading-[1.04] tracking-[-0.03em] text-forest">
            Journey &amp; <em className="italic font-normal text-coralDeep">Stack</em>
          </h2>
        </div>

        {/* Experience Card */}
        {EXPERIENCE.map((exp) => (
          <article
            key={exp.index}
            className="rounded-2xl border border-hairline bg-alabaster p-5 sm:p-7 hover:border-forest/35 transition-colors"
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

        {/* Interactive Filterable Tech Stack with Framer Motion layoutId Pill */}
        <div className="rounded-3xl border border-hairline bg-alabaster p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <Wrench size={15} className="text-coralDeep" aria-hidden="true" />
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                Interactive Tech Stack
              </h3>
            </div>
            <span className="font-mono text-[10.5px] text-forestMuted">
              {visibleSkills.length} technologies
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-cream/70 p-1.5 mb-5"
          >
            {FILTER_TABS.map((tab) => {
              const active = techFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTechFilter(tab.key)}
                  className={`relative rounded-xl px-3 py-1.5 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.06em] transition-colors whitespace-nowrap ${
                    active ? "text-coralInk font-semibold" : "text-forestMuted hover:text-forest"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-coral shadow-[0_0_14px_rgba(255,127,80,0.42)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((skill) => {
                const Icon = SKILL_ICON_MAP[skill.name] || Code2;
                return (
                  <motion.div
                    layout
                    key={skill.key}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 360, damping: 26 }}
                    className="group flex items-center gap-2.5 rounded-xl border border-hairline bg-cream/75 px-3 py-2.5 hover:border-coral hover:bg-cream hover:shadow-[0_0_16px_rgba(255,127,80,0.28)] transition-colors"
                  >
                    <Icon
                      size={14}
                      className="text-coralDeep shrink-0 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-medium text-forest truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Credentials */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CREDENTIALS.map((cred) => (
            <article
              key={cred.index}
              className="rounded-2xl border border-hairline bg-alabaster p-5 hover:border-coral/60 transition-colors"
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
