import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, BookOpen } from "lucide-react";
import { CREDENTIALS } from "../data/portfolioData";
import GlassCard from "./GlassCard";

gsap.registerPlugin(ScrollTrigger);

export default function ProofOfWork() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".proof-cred-card", {
        y: 30,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: ".proof-cred-grid", start: "top 86%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="research"
      ref={ref}
      className="relative z-10 py-24 md:py-28 bg-[#0B0F1E]/55 border-b border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua mb-3">
            Proof of Work
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-inkLight">
            Research &amp; <span className="lux-gradient-text">Credentials</span>
          </h2>
        </div>

        {/* Featured Gradient-Bordered ISBN Research Spotlight Card */}
        <div className="lux-animated-border rounded-[26px] p-[1.5px] mb-8 shadow-[0_24px_70px_rgba(37,78,219,0.22)]">
          <GlassCard className="rounded-[24.5px] bg-[#0B0F1E]/95 border-0 p-7 md:p-11">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full lux-btn-primary px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] mb-5">
                  <BookOpen size={13} aria-hidden="true" />
                  ISBN: 978-93-90084-81-4
                </span>
                <h3 className="font-display text-[clamp(1.65rem,3vw,2.45rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-inkLight">
                  DDoS Detection in IoT using Deep Ensemble Learning
                </h3>
                <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.72] text-slateMuted">
                  Published Deep Ensemble IoT Security Research proposing an
                  optimized CNN + LSTM deep ensemble architecture for accurate
                  IoT DDoS attack detection, paired with an interactive
                  Streamlit application.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href="https://ddos-project-9ssg.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  Launch Detection App <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* 3-Column Bento Credentials */}
        <div className="proof-cred-grid grid grid-cols-1 md:grid-cols-3 gap-5">
          {CREDENTIALS.map((cred) => (
            <GlassCard key={cred.index} className="proof-cred-card rounded-2xl p-7">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-aqua/25 bg-aqua/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-aqua mb-4">
                  <Award size={12} aria-hidden="true" /> {cred.kind}
                </span>
                <h3 className="font-display text-xl font-extrabold text-inkLight">
                  {cred.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-aqua/90">{cred.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-slateMuted">
                  {cred.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
