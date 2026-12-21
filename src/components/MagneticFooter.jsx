import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

function MagneticButton({ children, href, className = "", dataCursor, ariaLabel }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 14, mass: 0.4 });

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy }}
      data-cursor={dataCursor}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export default function MagneticFooter({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleCopy = async () => {
    setCopyError(false);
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
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) throw new Error("copy failed");
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 3000);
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
      setStatus({
        type: "ok",
        msg: "Message received — I'll get back to you soon.",
      });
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
    <footer
      id="contact"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-24 pb-10 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 my-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-5">
          04 / Contact
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <h2 className="font-display font-extrabold text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.92] tracking-[-0.045em] text-[#F4F5FA]">
            Let&rsquo;s build
            <br />
            something{" "}
            <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              extraordinary.
            </span>
          </h2>

          <MagneticButton
            href={`mailto:${IDENTITY.email}`}
            ariaLabel={`Email ${IDENTITY.email}`}
            dataCursor="MAIL ↗"
            className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-gradient-to-tr from-indigo-500 via-cyan-400 to-indigo-500 aurora-gradient-text text-[#050508] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] flex flex-col items-center justify-center gap-1 shrink-0 shadow-[0_0_48px_-10px_rgba(34,211,238,0.6)]"
          >
            <span>Say Hello</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Direct Coordinates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-200">
                Full-Time SDE / Full-Stack Roles
              </span>
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-200">
                Freelance Web Development
              </span>
            </div>

            <p className="text-[15.5px] leading-relaxed text-muted max-w-md">
              Available for <strong className="text-[#F4F5FA] font-medium">Full-Time SDE / Full-Stack Roles</strong>{" "}
              and <strong className="text-[#F4F5FA] font-medium">Freelance Web Development</strong>{" "}
              (MERN web apps, responsive business sites, dashboards, and REST APIs)
              from Coimbatore or remote.
            </p>

            <SpotlightCard
              as="button"
              type="button"
              onClick={handleCopy}
              data-cursor="COPY ⎘"
              className="w-full flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left"
            >
              <div className="relative z-10 min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300 mb-1">
                  One-click copy email
                </span>
                <span className="block font-mono text-sm md:text-[15px] text-[#F4F5FA] truncate">
                  {IDENTITY.email}
                </span>
              </div>
              <span className="relative z-10 shrink-0 text-cyan-300">
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              </span>
            </SpotlightCard>

            <div className="divide-y divide-white/10 border-y border-white/10 font-mono text-xs uppercase tracking-[0.12em]">
              <a
                href={IDENTITY.phoneHref}
                className="flex items-center justify-between py-4 text-[#E4E7F2] hover:text-cyan-300 transition-colors"
              >
                <span>{IDENTITY.phone}</span>
                <span className="text-muted">Phone</span>
              </a>
              <div className="flex items-center justify-between py-4 text-[#E4E7F2]">
                <span>{IDENTITY.location}</span>
                <span className="text-muted">Base</span>
              </div>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LINK ↗"
                aria-label="Priyanka Pandiyan on LinkedIn"
                className="flex items-center justify-between py-4 text-[#E4E7F2] hover:text-cyan-300 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE ↗"
                aria-label="Priyanka Pandiyan on GitHub"
                className="flex items-center justify-between py-4 text-[#E4E7F2] hover:text-cyan-300 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Sleek Glassmorphic Contact Form (Netlify Forms) */}
          <SpotlightCard
            as="form"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl p-7 md:p-10 space-y-6"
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
                  htmlFor="aurora-name"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted mb-2"
                >
                  Name
                </label>
                <input
                  id="aurora-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-[#F4F5FA] placeholder:text-muted focus:border-cyan-400/60 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="aurora-email"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted mb-2"
                >
                  Email
                </label>
                <input
                  id="aurora-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-[#F4F5FA] placeholder:text-muted focus:border-cyan-400/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="relative z-10">
              <label
                htmlFor="aurora-message"
                className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted mb-2"
              >
                Message
              </label>
              <textarea
                id="aurora-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or project..."
                className="w-full rounded-xl border border-white/10 bg-obsidian/60 px-4 py-3 text-sm text-[#F4F5FA] placeholder:text-muted focus:border-cyan-400/60 focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={sending}
                data-cursor="SEND ↗"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#050508] shadow-[0_0_28px_-6px_rgba(34,211,238,0.5)] hover:shadow-[0_0_36px_-4px_rgba(99,102,241,0.75)] transition-shadow disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>

              {status.msg && (
                <p
                  role="status"
                  className={`font-mono text-[11.5px] ${
                    status.type === "ok" ? "text-cyan-300" : "text-[#F4F5FA]"
                  }`}
                >
                  {status.msg}
                </p>
              )}
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 mt-20 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
        <span>
          &copy; {new Date().getFullYear()} {IDENTITY.name} &mdash; All Rights Reserved
        </span>
        <button
          type="button"
          onClick={() => onNavigate?.("#hero")}
          data-cursor="TOP ↑"
          aria-label="Scroll back to top"
          className="inline-flex items-center gap-1.5 text-[#F4F5FA] hover:text-cyan-300 transition-colors"
        >
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>

      {/* Animated Toast Alert */}
      <AnimatePresence>
        {(copied || copyError) && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[180] flex items-center gap-2.5 rounded-full px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] shadow-[0_12px_36px_rgba(0,0,0,0.65)] ${
              copyError
                ? "bg-white text-[#050508]"
                : "bg-gradient-to-r from-indigo-500 to-cyan-400 text-[#050508]"
            }`}
          >
            {copyError ? (
              <span>Copy blocked &mdash; {IDENTITY.email}</span>
            ) : (
              <>
                <Check size={14} aria-hidden="true" />
                Copied! {IDENTITY.email}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
