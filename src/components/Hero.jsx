import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Check, Copy } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const SPRING = { type: "spring", stiffness: 260, damping: 28, mass: 0.9 };

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(IDENTITY.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = IDENTITY.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1180px] px-6 md:px-10 pt-28 md:pt-36 pb-20 md:pb-28 border-b border-line"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        {/* Editorial Copy (8 cols) */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.02 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 shadow-[0_1px_2px_rgba(17,17,19,0.03)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.02em] text-stone">
              {IDENTITY.status}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            className="mt-7 font-serif font-normal text-[clamp(2.65rem,5.8vw,4.95rem)] leading-[1.03] tracking-[-0.025em] text-ink"
          >
            <span className="block font-sans text-[14px] md:text-[15px] font-medium tracking-[-0.01em] text-stone mb-4">
              {IDENTITY.name} &mdash; MCA Student (2025&ndash;2027)
            </span>
            Designing and engineering{" "}
            <em className="italic text-klein">scalable web</em> &amp;{" "}
            <em className="italic">deep learning</em> systems.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.14 }}
            className="mt-7 max-w-[54ch] text-[16px] md:text-[17px] leading-[1.68] text-stone"
          >
            Full-stack MERN developer, C++ tutor, and published IoT security
            researcher crafting calm, durable interfaces, clean REST APIs, and
            applied deep learning tools.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING, delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#work"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-2 rounded-full bg-klein px-6 py-3 text-[14px] font-medium text-white shadow-[0_6px_18px_-8px_rgba(0,56,255,0.65)] hover:bg-[#002DD1] transition-colors"
            >
              Explore Selected Work
              <ArrowDownRight size={15} aria-hidden="true" />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-[14px] font-medium transition-colors ${
                copied
                  ? "border-emerald-600/40 bg-emerald-50 text-emerald-800"
                  : "border-line bg-surface text-ink hover:border-ink/35"
              }`}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check size={15} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-stone" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Quiet Swiss Metrics Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-12 pt-6 border-t border-line flex flex-wrap items-center gap-x-10 gap-y-4"
          >
            <div>
              <span className="block font-sans text-xl font-semibold tracking-[-0.02em] text-ink">
                10
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-stone">
                Shipped Builds
              </span>
            </div>
            <div>
              <span className="block font-sans text-xl font-semibold tracking-[-0.02em] text-ink">
                01
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-stone">
                ISBN Publication
              </span>
            </div>
            <div>
              <span className="block font-sans text-xl font-semibold tracking-[-0.02em] text-klein">
                8.5
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-stone">
                BCA CGPA
              </span>
            </div>
          </motion.div>
        </div>

        {/* Clean Archival Portrait Frame (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...SPRING, delay: 0.12 }}
          className="lg:col-span-4 flex flex-col items-start lg:items-end"
        >
          <motion.figure
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="w-full max-w-[320px] rounded-2xl border border-line bg-surface p-2.5 shadow-gallery hover:shadow-gallery-lg transition-shadow duration-300"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-subtle">
              <img
                src={IDENTITY.portrait}
                alt="Portrait of Priyanka Pandiyan, Product Design Engineer and Full-Stack Developer"
                width="720"
                height="900"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 px-1 pb-0.5 flex items-center justify-between font-mono text-[10.5px] text-stone">
              <span>Fig. 01 &mdash; Portrait</span>
              <span>Coimbatore, IN</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      </div>
    </section>
  );
}
