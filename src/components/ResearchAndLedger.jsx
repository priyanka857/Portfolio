import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  TECH_STACK,
} from "../data/portfolioData";

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "spring", stiffness: 260, damping: 30 },
};

export default function ResearchAndLedger() {
  return (
    <>
      {/* Featured Archival Research Publication */}
      <section
        id="research"
        className="mx-auto max-w-[1180px] px-6 md:px-10 py-24 md:py-32 border-b border-line"
      >
        <motion.div {...reveal}>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-klein mb-4">
            02 &mdash; Published Research
          </p>

          <article className="rounded-2xl border border-line bg-surface p-7 md:p-11 shadow-gallery">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-subtle px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone mb-5">
                  <BookOpen size={12} className="text-klein" aria-hidden="true" />
                  Archival Publication &middot; ISBN: 978-93-90084-81-4
                </div>

                <h2 className="font-serif font-normal text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] tracking-[-0.025em] text-ink">
                  DDoS Detection in IoT using{" "}
                  <em className="italic text-klein">Deep Ensemble Learning</em>
                </h2>

                <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.7] text-stone">
                  Published Deep Ensemble IoT Security Research uniting CNN
                  spatial feature extraction and LSTM sequential modeling for
                  automated network anomaly detection, paired with an interactive
                  Streamlit detection application.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="https://ddos-project-9ssg.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white hover:bg-klein transition-colors"
                  >
                    Launch Streamlit App <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/priyanka857/DDos-Project"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-stone hover:text-ink transition-colors"
                  >
                    View Repository <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <dl className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line pt-6 lg:pt-0 lg:pl-10 space-y-5 font-mono text-[11.5px]">
                <div>
                  <dt className="uppercase tracking-[0.08em] text-stone mb-1">
                    Identifier
                  </dt>
                  <dd className="text-ink font-medium">ISBN 978-93-90084-81-4</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.08em] text-stone mb-1">
                    Architecture
                  </dt>
                  <dd className="text-ink">CNN + LSTM Deep Ensemble</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.08em] text-stone mb-1">
                    Domain
                  </dt>
                  <dd className="text-ink">IoT Network Security</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.08em] text-stone mb-1">
                    Author
                  </dt>
                  <dd className="text-ink">{IDENTITY.name}</dd>
                </div>
              </dl>
            </div>
          </article>
        </motion.div>
      </section>

      {/* Experience, Education, Tech Stack & Credentials (Swiss Grid Ledger) */}
      <section
        id="experience"
        className="mx-auto max-w-[1180px] px-6 md:px-10 py-24 md:py-32 border-b border-line"
      >
        <motion.div {...reveal} className="mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-klein mb-3">
            03 &mdash; Ledger
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.06] tracking-[-0.025em] text-ink">
            Experience &amp; <em className="italic">background.</em>
          </h2>
        </motion.div>

        <div className="divide-y divide-line border-t border-line">
          {/* Experience */}
          <motion.div
            {...reveal}
            className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                Experience
              </h3>
            </div>
            <div className="lg:col-span-8 space-y-8">
              {EXPERIENCE.map((exp) => (
                <div key={exp.index}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-sans text-[19px] font-semibold tracking-[-0.02em] text-ink">
                      {exp.role}
                    </h4>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-klein">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                        aria-hidden="true"
                      />
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14.5px] text-stone">{exp.org}</p>
                  <ul className="mt-4 space-y-2 text-[15px] leading-[1.65] text-ink/90">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2.5 h-px w-3 bg-klein shrink-0"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            {...reveal}
            className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                Education
              </h3>
            </div>
            <div className="lg:col-span-8 divide-y divide-line">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.index}
                  className={`${idx === 0 ? "pb-6" : idx === EDUCATION.length - 1 ? "pt-6" : "py-6"} grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-6 items-baseline`}
                >
                  <div>
                    <h4 className="font-sans text-[16.5px] font-semibold tracking-[-0.015em] text-ink">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-[14.5px] text-stone">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-stone sm:text-right whitespace-nowrap">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Grouped Technical Stack */}
          <motion.div
            {...reveal}
            className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                Technical Stack
              </h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {TECH_STACK.map((row) => (
                <div key={row.index}>
                  <h4 className="font-sans text-[14px] font-semibold text-ink mb-3">
                    {row.group}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {row.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-stone"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Credentials */}
          <motion.div
            {...reveal}
            className="py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone">
                Credentials
              </h3>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.index}
                  className="rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(17,17,19,0.03)]"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-klein mb-2">
                    {cred.kind}
                  </span>
                  <h4 className="font-sans text-[14.5px] font-semibold leading-snug text-ink">
                    {cred.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] text-stone">{cred.issuer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
