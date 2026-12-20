import React from "react";
import { motion } from "framer-motion";
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  IDENTITY,
  TECH_STACK,
} from "../data/portfolioData";

const revealProps = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
};

export default function EditorialLedger() {
  return (
    <div id="ledger" className="relative z-10 bg-velvet">
      {/* Open Editorial Bio Interlude (with mainabout.jpg) */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-12 py-24 md:py-32 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div {...revealProps} className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6">
              02 / Editorial Profile
            </p>
            <div className="chromatic-img-wrap aspect-[4/5] max-w-[340px] bg-[#0E0E12]">
              <img
                src={IDENTITY.aboutPhoto}
                alt="Priyanka Pandiyan portrait in Coimbatore"
                width="1884"
                height="4096"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_40%]"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
              FIG. 02 &mdash; {IDENTITY.location}
            </p>
          </motion.div>

          <motion.div {...revealProps} className="lg:col-span-8">
            <h2 className="font-display font-extrabold text-[clamp(1.9rem,3.9vw,3.4rem)] leading-[1.08] tracking-[-0.03em] text-bone">
              Turning ideas into{" "}
              <em className="font-serif italic font-normal text-amber">
                usable software
              </em>
              , from clean interfaces to{" "}
              <em className="font-serif italic font-normal text-bone/85">
                REST APIs
              </em>{" "}
              and deep learning workflows.
            </h2>
            <p className="mt-8 max-w-2xl text-[16px] leading-[1.8] text-bone/75">
              I'm Priyanka Pandiyan, an MCA student (2025&ndash;2027) and Full
              Stack Developer based in Coimbatore. Alongside shipping MERN
              applications across frontend UI, backend APIs, database modeling,
              and cloud deployment, I teach C++ to school and college students
              &mdash; keeping fundamentals, OOP, and debugging razor sharp.
            </p>

            {/* Open Hairline Experience Rows */}
            <div className="mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6">
                Experience
              </p>
              <div className="border-t border-hairline divide-y divide-hairline">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.index} className="py-8">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-[-0.025em] text-bone">
                          {exp.role}
                        </h3>
                        <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-stone">
                          {exp.org}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-6 space-y-2.5 text-[15px] leading-relaxed text-bone/75">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="mt-2.5 h-px w-4 bg-amber shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Hairline Education Rows */}
            <div className="mt-14">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6">
                Education
              </p>
              <div className="border-t border-hairline divide-y divide-hairline">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.index}
                    className="group py-6 grid grid-cols-1 md:grid-cols-[56px_1fr_auto] gap-2 md:gap-6 items-baseline"
                  >
                    <span className="font-mono text-xs text-amber">{edu.index}</span>
                    <div>
                      <h3 className="font-display font-bold text-lg md:text-xl text-bone">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-stone">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone md:text-right">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grouped Tech Stack Hairline Ledger (Zero Boxes) */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-12 py-24 md:py-32 border-b border-hairline">
        <motion.div {...revealProps} className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-3">
              Capability Index
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.8rem)] leading-[0.98] tracking-[-0.035em] text-bone">
              Technical{" "}
              <em className="font-serif italic font-normal text-amber">Stack</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-stone leading-relaxed">
            Production tooling across languages, frontend interfaces, backend
            APIs, relational &amp; NoSQL databases, and cloud deployment.
          </p>
        </motion.div>

        <div className="border-t border-hairline divide-y divide-hairline">
          {TECH_STACK.map((row) => (
            <motion.div
              key={row.index}
              {...revealProps}
              className="group py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-baseline hover:bg-bone/[0.015] transition-colors px-1 md:px-3"
            >
              <div className="lg:col-span-4 flex items-baseline gap-5">
                <span className="font-mono text-xs text-amber">{row.index}</span>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.025em] text-bone group-hover:text-amber transition-colors">
                  {row.group}
                </h3>
              </div>
              <div className="lg:col-span-8 flex flex-wrap gap-x-6 gap-y-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-bone/75">
                {row.items.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-6">
                    <span className="hover:text-amber transition-colors">{tech}</span>
                    {idx < row.items.length - 1 && (
                      <span className="text-hairline" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Research Spotlight & Credentials (Hairline Editorial) */}
      <section
        id="research"
        className="mx-auto max-w-[1440px] px-6 md:px-12 py-24 md:py-32 border-b border-hairline"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Spotlight Research */}
          <motion.div {...revealProps} className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-5">
              03 / Featured Publication
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.4rem)] leading-[1.04] tracking-[-0.03em] text-bone">
              DDoS Detection in IoT using{" "}
              <em className="font-serif italic font-normal text-amber">
                Deep Ensemble Learning
              </em>
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.8] text-bone/75">
              Published Deep Ensemble IoT Security Research uniting CNN and LSTM
              architectures for automated network anomaly detection, accompanied
              by a live interactive Streamlit application.
            </p>
            <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap items-center gap-8 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="text-amber">ISBN: 978-93-90084-81-4</span>
              <a
                href="https://ddos-project-9ssg.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LIVE ↗"
                className="text-bone border-b border-amber pb-0.5 hover:text-amber transition-colors"
              >
                Launch Detection App ↗
              </a>
            </div>
          </motion.div>

          {/* Hairline Credentials List */}
          <motion.div {...revealProps} className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone mb-5">
              Verified Credentials
            </p>
            <div className="border-t border-hairline divide-y divide-hairline">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.index}
                  className="py-6 flex items-start gap-5 group"
                >
                  <span className="font-mono text-xs text-amber pt-1">
                    {cred.index}
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-1.5">
                      {cred.kind}
                    </span>
                    <h3 className="font-display font-bold text-xl leading-snug text-bone group-hover:text-amber transition-colors">
                      {cred.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone">{cred.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
