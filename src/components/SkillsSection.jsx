import React from "react";
import { MARQUEE_ROW_1, MARQUEE_ROW_2, TECH_STACK } from "../data/portfolioData";
import GlassCard from "./GlassCard";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 md:py-28 bg-[#0B0F1E]/55 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua mb-3">
            Tech Stack
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-inkLight">
            Tools I use to <span className="lux-gradient-text">build &amp; ship</span>
          </h2>
        </div>

        {/* Dual-Direction Velocity Marquee */}
        <div className="space-y-3.5 mb-14" aria-label="Technology marquee">
          <div
            className="marquee-row overflow-hidden py-1"
            style={{
              maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
            }}
          >
            <div className="marquee-track-left flex w-max gap-3">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((skill, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="rounded-full border border-white/10 bg-[#0D1222]/85 px-5 py-2.5 font-mono text-xs text-inkLight hover:border-aqua hover:text-aqua hover:scale-105 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div
            className="marquee-row overflow-hidden py-1"
            style={{
              maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
              WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)",
            }}
          >
            <div className="marquee-track-right flex w-max gap-3">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((skill, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="rounded-full border border-white/10 bg-[#0D1222]/85 px-5 py-2.5 font-mono text-xs text-inkLight hover:border-aqua hover:text-aqua hover:scale-105 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Categorized Tech Stack Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TECH_STACK.map((group) => (
            <GlassCard key={group.index} className="rounded-2xl p-6">
              <div className="relative z-10">
                <span className="font-mono text-[10.5px] text-aqua">{group.index}</span>
                <h3 className="mt-1 font-display text-xl font-extrabold text-inkLight mb-4">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-aqua/20 bg-aqua/10 px-2.5 py-1 font-mono text-[10.5px] text-aqua"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
