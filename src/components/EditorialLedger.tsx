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
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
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
    <div className="px-4 sm:px-9 lg:px-12 pb-12 overflow-x-hidden">
      <GeometricDivider className="mb-8" />

      {/* Deep Forest Green & Coral Research Spotlight with Expandable Metric Pills */}
      <section id="research" className="mb-10">
        <ScrambleEyebrow text="03 / RESEARCH SPOTLIGHT" />

        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="border-beam-card relative rounded-3xl bg-forest text-onSecondary p-6 sm:p-9 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <CompassBadge className="hidden sm:block absolute -top-6 -right-6 h-32 w-32 opacity-45" />
          </div>

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1 font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk">
                <BookOpen size={12} aria-hidden="true" />
                Published Paper
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-onSecondary/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-onSecondary/90">
                <ShieldCheck size={12} className="text-coral" aria-hidden="true" />
                IoT Security
              </span>
            </div>

            <h2 className="font-serif font-semibold text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.08] text-onSecondary">
              {RESEARCH.title}
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.7] text-onSecondary/85">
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
                        : "border border-onSecondary/25 bg-forestDeep/50 text-onSecondary hover:border-coral"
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
                  className="mt-3 rounded-xl border border-onSecondary/15 bg-forestDeep/70 px-4 py-3 text-[13.5px] leading-relaxed text-onSecondary/90"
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
                className="coral-magnetic-glow inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-coralInk hover:bg-onSecondary transition-colors"
              >
                Launch App <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={RESEARCH.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-onSecondary/30 px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-onSecondary hover:border-coral hover:text-coral transition-colors"
              >
                Repository <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.article>
      </section>

      <GeometricDivider className="mb-8" />

      {/* Experience, Education & Filterable Tech Stack */}
      <section id="journey" className="space-y-7">
        <div className="velocity-skew will-change-transform">
          <ScrambleEyebrow text="04 / EXPERIENCE & EDUCATION" />
          <h2 className="font-serif font-semibold text-[clamp(1.95rem,3.4vw,3rem)] leading-[1.04] tracking-[-0.03em] text-ink">
            Journey &amp; <em className="italic font-normal text-coralDeep">Stack</em>
          </h2>
        </div>

        {/* Bold Color-Blocked Experience Card */}
        {EXPERIENCE.map((exp, expIdx) => (
          <motion.article
            key={exp.index}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: expIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="border-beam-card group relative rounded-2xl border border-coral/35 bg-forestDeep text-onSecondary p-5 sm:p-7 shadow-[0_18px_42px_-20px_rgba(0,0,0,0.45)] hover:border-coral transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-coralInk">
                <Briefcase size={12} className="transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                Experience
              </span>
              <span className="font-mono text-[11px] font-medium text-coral">
                {exp.period}
              </span>
            </div>
            <h3 className="font-serif font-semibold text-2xl sm:text-3xl text-onSecondary transition-colors">
              {exp.role}
            </h3>
            <p className="mt-1 font-mono text-xs text-onSecondary/75">{exp.org}</p>
            <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-onSecondary/90">
              {exp.bullets.map((b, bIdx) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: 0.12 + bIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-2.5"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral shrink-0 shadow-[0_0_8px_color-mix(in_srgb,var(--accent-primary)_75%,transparent)]" aria-hidden="true" />
                  <span>{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.article>
        ))}

        {/* Education + Career & Academic Milestones Card */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
          <motion.article
            initial={{ opacity: 0, x: -22, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="sm:col-span-5 border-beam-card relative rounded-2xl border border-coral/30 bg-forestDeep text-onSecondary p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_16px_38px_-18px_rgba(0,0,0,0.45)] hover:border-coral transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/15 border border-coral/35 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-coral">
                <Sparkles size={11} aria-hidden="true" /> Milestones
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-onSecondary/55">
                2022–2027
              </span>
            </div>

            <div className="space-y-3.5">
              {[
                {
                  icon: Code2,
                  title: "C++ Mentorship",
                  detail: "Active Tutor at Cybernaut Ed Tech, Karur (March 2026 – Present)",
                },
                {
                  icon: BookOpen,
                  title: "Postgraduate Focus",
                  detail: "MCA (2025–2027) • Deep Learning & Scalable Web Systems",
                },
                {
                  icon: Award,
                  title: "Undergraduate Honors",
                  detail: "BCA • 8.5 / 10 CGPA (Madurai Kamaraj University)",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex items-start gap-3 rounded-xl border border-onSecondary/10 bg-forest/35 p-3 hover:border-coral/50 hover:bg-forest/60 transition-colors"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coral text-coralInk shadow-[0_0_12px_color-mix(in_srgb,var(--accent-primary)_35%,transparent)] group-hover:scale-105 transition-transform">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-coral">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[12.5px] leading-snug text-onSecondary/90">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.article>
          <div className="sm:col-span-7 flex flex-col gap-4">
            {EDUCATION.map((edu, eduIdx) => {
              const isAccentCard = eduIdx === 0;
              return (
                <motion.article
                  key={edu.index}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.52, delay: eduIdx * 0.11, ease: [0.22, 1, 0.36, 1] }}
                  className={`border-beam-card group relative overflow-hidden rounded-2xl border p-5 flex flex-col justify-center shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)] transition-colors ${
                    isAccentCard
                      ? "bg-coral text-coralInk border-coral"
                      : "bg-forest text-onSecondary border-hairline"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
                        isAccentCard
                          ? "bg-forest text-onSecondary"
                          : "bg-coral text-coralInk"
                      }`}
                    >
                      <GraduationCap size={12} aria-hidden="true" />
                      Education
                    </span>
                    <span
                      className={`font-mono text-[10.5px] font-semibold ${
                        isAccentCard ? "text-coralInk" : "text-coral"
                      }`}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <h3
                    className={`font-serif font-semibold text-2xl ${
                      isAccentCard ? "text-coralInk" : "text-onSecondary"
                    }`}
                  >
                    {edu.degree}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      isAccentCard ? "text-coralInk/85" : "text-onSecondary/80"
                    }`}
                  >
                    {edu.institution}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Interactive Filterable Tech Stack with Framer Motion layoutId Pill */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="border-beam-card rounded-3xl border border-hairline bg-alabaster p-5 sm:p-7 shadow-[0_14px_38px_-24px_rgba(45,73,59,0.25)] hover:border-coral/50 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2">
              <Wrench size={15} className="text-coralDeep" aria-hidden="true" />
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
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
                    active ? "text-coralInk font-semibold" : "text-forestMuted hover:text-ink"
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
                    <span className="font-mono text-[11px] font-medium text-ink truncate">
                      {skill.name}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Bold 3-Color Credentials Trio */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CREDENTIALS.map((cred, credIdx) => {
            const cardTone =
              credIdx === 0
                ? "bg-forest text-onSecondary border-hairline"
                : credIdx === 1
                ? "bg-coral text-coralInk border-coral"
                : "bg-alabaster text-ink border-2 border-hairline hover:border-coral";
            const badgeTone =
              credIdx === 0
                ? "bg-coral text-coralInk"
                : credIdx === 1
                ? "bg-forest text-onSecondary"
                : "bg-coral/20 text-coralDeep group-hover:bg-coral group-hover:text-coralInk";
            const subTone =
              credIdx === 0
                ? "text-onSecondary/80"
                : credIdx === 1
                ? "text-coralInk/80"
                : "text-forestMuted";

            return (
              <motion.article
                key={cred.index}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: credIdx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`border-beam-card group relative overflow-hidden rounded-2xl border p-5 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)] transition-colors ${cardTone}`}
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] mb-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${badgeTone}`}
                  >
                    <Award size={12} aria-hidden="true" />
                  </span>
                  {cred.kind}
                </span>
                <h3 className="font-serif font-semibold text-xl leading-snug">
                  {cred.title}
                </h3>
                <p className={`mt-1 font-mono text-[10.5px] ${subTone}`}>
                  {cred.issuer}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
