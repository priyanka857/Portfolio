import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

function MagneticButton({ children, className = "", onClick, href, dataCursor, ariaLabel }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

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

  const shared = {
    ref,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    style: { x: sx, y: sy },
    "data-cursor": dataCursor,
    "aria-label": ariaLabel,
    className,
  };

  if (href) {
    return (
      <motion.a href={href} {...shared}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type="button" onClick={onClick} {...shared}>
      {children}
    </motion.button>
  );
}

export default function GravityFooter({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [sending, setSending] = useState(false);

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
        msg: "Message received — I'll respond shortly.",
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
      className="relative z-10 min-h-screen flex flex-col justify-between bg-velvet pt-24 pb-10 overflow-hidden"
    >
      {/* Subtle molten-amber ambient backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full opacity-25 blur-[110px]"
        style={{ background: "radial-gradient(circle, #FF3B00 0%, transparent 65%)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 my-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6">
          04 / Contact
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <h2 className="font-display font-extrabold text-[clamp(2.8rem,8.4vw,7.4rem)] leading-[0.9] tracking-[-0.045em] text-bone">
            Let's engineer
            <br />
            <em className="font-serif italic font-normal text-amber tracking-[-0.02em]">
              something
            </em>{" "}
            iconic.
          </h2>

          <MagneticButton
            href={`mailto:${IDENTITY.email}`}
            ariaLabel={`Send email to ${IDENTITY.email}`}
            dataCursor="MAIL ↗"
            className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-amber text-velvet font-mono text-[11px] font-semibold uppercase tracking-[0.14em] flex flex-col items-center justify-center gap-1 shrink-0 hover:bg-bone transition-colors"
          >
            <span>Say Hello</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Direct coordinates + Copy Email */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-[15px] leading-relaxed text-bone/75 max-w-md">
              Available for SDE / Full-Stack engineering roles, freelance web
              builds, and research collaborations from Coimbatore or remote.
            </p>

            <button
              type="button"
              onClick={handleCopy}
              data-cursor="COPY ⎘"
              className="group w-full flex items-center justify-between gap-4 border-b border-bone/25 hover:border-amber py-4 text-left transition-colors"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-1">
                  Click to copy email
                </span>
                <span className="font-mono text-sm md:text-base text-bone group-hover:text-amber transition-colors break-all">
                  {IDENTITY.email}
                </span>
              </div>
              <span className="shrink-0 text-amber">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </span>
            </button>

            <div className="divide-y divide-hairline border-b border-hairline font-mono text-xs uppercase tracking-[0.14em]">
              <a
                href={IDENTITY.phoneHref}
                className="flex items-center justify-between py-4 text-bone/80 hover:text-amber transition-colors"
              >
                <span>{IDENTITY.phone}</span>
                <span className="text-stone">Phone</span>
              </a>
              <div className="flex items-center justify-between py-4 text-bone/80">
                <span>{IDENTITY.location}</span>
                <span className="text-stone">Base</span>
              </div>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Priyanka Pandiyan on LinkedIn"
                className="flex items-center justify-between py-4 text-bone/80 hover:text-amber transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Priyanka Pandiyan on GitHub"
                className="flex items-center justify-between py-4 text-bone/80 hover:text-amber transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Minimal Glass Contact Form (Netlify Forms ready) */}
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-bone/[0.03] backdrop-blur-xl border border-hairline p-7 md:p-10 space-y-6"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="sr-only">
              <label>
                Don't fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-bone/20 focus:border-amber py-3 text-sm text-bone placeholder:text-stone/60 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full bg-transparent border-b border-bone/20 focus:border-amber py-3 text-sm text-bone placeholder:text-stone/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block font-mono text-[10px] uppercase tracking-[0.18em] text-stone mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or project..."
                className="w-full bg-transparent border-b border-bone/20 focus:border-amber py-3 text-sm text-bone placeholder:text-stone/60 focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={sending}
                data-cursor="SEND ↗"
                className="inline-flex items-center gap-2 bg-amber text-velvet px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-bone transition-colors disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"} <ArrowUpRight size={14} />
              </button>

              {status.msg && (
                <p
                  role="status"
                  className={`font-mono text-[11px] ${
                    status.type === "ok" ? "text-amber" : "text-bone/80"
                  }`}
                >
                  {status.msg}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Legal Line */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 mt-20 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
        <span>&copy; {new Date().getFullYear()} {IDENTITY.name} &mdash; All Rights Reserved</span>
        <button
          type="button"
          onClick={() => onNavigate?.("#hero")}
          aria-label="Scroll back to top"
          data-cursor="TOP ↑"
          className="inline-flex items-center gap-1.5 text-bone hover:text-amber transition-colors"
        >
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>

      {/* Copied / Error Toast Alert */}
      <AnimatePresence>
        {(copied || copyError) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            role="status"
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[160] flex items-center gap-2.5 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
              copyError ? "bg-bone text-velvet" : "bg-amber text-velvet"
            }`}
          >
            {copyError ? (
              <span>Copy blocked &mdash; {IDENTITY.email}</span>
            ) : (
              <>
                <Check size={14} />
                Copied! {IDENTITY.email}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
