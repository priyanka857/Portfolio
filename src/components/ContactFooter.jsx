import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin, Phone } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import GlassCard from "./GlassCard";

export default function ContactFooter({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleCopy = async () => {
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
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ type: "", msg: "" });
    setSending(true);

    try {
      const data = new FormData(form);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error("fail");
      form.reset();
      setStatus({ type: "ok", msg: "Message received — I will respond shortly." });
    } catch {
      setStatus({
        type: "err",
        msg: `Unable to send right now. Please email ${IDENTITY.email} directly.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer id="contact" className="relative z-10 pt-24 pb-10">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua mb-3">
                Contact
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-inkLight">
                Let&rsquo;s build something{" "}
                <span className="lux-gradient-text">useful.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slateMuted">
                Available for Full-Stack roles, freelance web development, and
                deep-learning collaborations from Coimbatore or remote.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={`w-full flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left font-mono text-sm backdrop-blur-xl transition-all ${
                copied
                  ? "border-aqua bg-aqua/10 text-aqua"
                  : "border-white/10 bg-[#0D1222]/80 text-inkLight hover:border-aqua/50"
              }`}
            >
              <span className="truncate">{IDENTITY.email}</span>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase shrink-0 text-aqua">
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" /> Copy
                  </>
                )}
              </span>
            </button>

            <div className="divide-y divide-white/10 border-y border-white/10 text-sm">
              <a
                href={IDENTITY.phoneHref}
                className="flex items-center justify-between py-3.5 text-slateMuted hover:text-inkLight transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-mono text-[13px]">
                  <Phone size={14} className="text-aqua" aria-hidden="true" />
                  {IDENTITY.phone}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em]">Phone</span>
              </a>
              <div className="flex items-center justify-between py-3.5 text-slateMuted">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin size={14} className="text-aqua" aria-hidden="true" />
                  {IDENTITY.location}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em]">Base</span>
              </div>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-slateMuted hover:text-aqua transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-slateMuted hover:text-aqua transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Frosted Glass Contact Form */}
          <GlassCard
            as="form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl p-7 md:p-9 space-y-5"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="sr-only">
              <label>
                Don&rsquo;t fill this out:{" "}
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="lux-name"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-slateMuted mb-2"
                >
                  Name
                </label>
                <input
                  id="lux-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-obsidian/75 px-4 py-3 text-sm text-inkLight placeholder:text-slateMuted focus:border-aqua focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="lux-email"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-slateMuted mb-2"
                >
                  Email
                </label>
                <input
                  id="lux-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-obsidian/75 px-4 py-3 text-sm text-inkLight placeholder:text-slateMuted focus:border-aqua focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="relative z-10">
              <label
                htmlFor="lux-message"
                className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-slateMuted mb-2"
              >
                Message
              </label>
              <textarea
                id="lux-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or freelance project..."
                className="w-full rounded-xl border border-white/10 bg-obsidian/75 px-4 py-3 text-sm text-inkLight placeholder:text-slateMuted focus:border-aqua focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="lux-btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] shadow-[0_12px_32px_rgba(37,78,219,0.4)] hover:shadow-[0_16px_38px_rgba(78,205,196,0.38)] transition-shadow disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>

              {status.msg && (
                <p
                  role="status"
                  className={`font-mono text-[11.5px] ${
                    status.type === "ok" ? "text-aqua" : "text-inkLight"
                  }`}
                >
                  {status.msg}
                </p>
              )}
            </div>
          </GlassCard>
        </div>

        <div className="mt-20 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-slateMuted">
          <span>
            &copy; {new Date().getFullYear()} {IDENTITY.name}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={() => onNavigate?.("#home")}
            className="inline-flex items-center gap-1.5 text-inkLight hover:text-aqua transition-colors"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Copied Toast Alert */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className="lux-btn-primary fixed bottom-6 left-1/2 -translate-x-1/2 z-[180] flex items-center gap-2 rounded-full px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] shadow-[0_14px_40px_rgba(0,0,0,0.6)]"
          >
            <Check size={14} aria-hidden="true" /> Copied {IDENTITY.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
