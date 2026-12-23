import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import ScrambleEyebrow from "./ScrambleEyebrow";

interface GravityFooterProps {
  onNavigate: (href: string) => void;
}

const INQUIRY_TYPES = [
  "Full-Time SDE Role",
  "Freelance Web Project",
  "C++ Mentorship",
] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

const MagneticCoralButton: React.FC<{ href: string; children: React.ReactNode }> = ({
  href,
  children,
}) => {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 210, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 210, damping: 14, mass: 0.4 });

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      className="coral-magnetic-glow w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-coral text-coralInk font-mono text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] flex flex-col items-center justify-center gap-0.5 leading-tight text-center shrink-0 hover:bg-onSecondary shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
    >
      {children}
    </motion.a>
  );
};

function useIstClock(): string {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const update = () => setTime(fmt.format(new Date()).toUpperCase());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export default function GravityFooter({ onNavigate }: GravityFooterProps) {
  const istTime = useIstClock();
  const [inquiryType, setInquiryType] = useState<InquiryType>("Full-Time SDE Role");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg("");
    setSending(true);

    try {
      const formData = new FormData(form);
      const body = new URLSearchParams();
      formData.forEach((value, key) => body.append(key, String(value)));

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error("fail");
      form.reset();
      setSubmitted(true);
    } catch {
      setErrorMsg(`Unable to send right now. Please email ${IDENTITY.email} directly.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-forest text-onSecondary px-4 sm:px-9 lg:px-12 pt-12 pb-24 lg:pb-10 rounded-t-[28px] lg:rounded-tl-[36px] lg:rounded-tr-none overflow-x-hidden"
    >
      {/* Live IST Clock Status Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-onSecondary/20 bg-forestDeep/60 px-3 py-1.5 font-mono text-[9.5px] xs:text-[10.5px] uppercase tracking-[0.06em] text-onSecondary whitespace-nowrap max-w-full"
      >
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span>Coimbatore, India</span>
        <span className="text-onSecondary/40" aria-hidden="true">&bull;</span>
        <span className="text-coral tabular-nums">{istTime || "--:--:--"} IST</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="velocity-skew will-change-transform flex items-center justify-between gap-4 mb-7"
      >
        <div className="min-w-0">
          <ScrambleEyebrow text="05 / CONTACT" className="text-coral" />
          <h2 className="font-serif font-semibold text-[clamp(1.8rem,4vw,3.4rem)] leading-[1.04] text-onSecondary">
            Let&rsquo;s build <em className="italic font-normal text-coral">together.</em>
          </h2>
        </div>

        <MagneticCoralButton href={`mailto:${IDENTITY.email}`}>
          <span>Say<br />Hello</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </MagneticCoralButton>
      </motion.div>

      <motion.button
        type="button"
        onClick={handleCopy}
        data-cursor="COPY ⎘"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2, scale: 1.005 }}
        whileTap={{ scale: 0.99 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 sm:px-4 py-3 text-left font-mono transition-colors mb-6 ${
          copied
            ? "border-coral bg-coral text-coralInk font-semibold"
            : "border-onSecondary/25 bg-forestDeep/50 text-onSecondary hover:border-coral hover:bg-forestDeep/80"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Mail size={14} className={copied ? "text-coralInk shrink-0" : "text-coral shrink-0"} aria-hidden="true" />
          <span className="text-[10.5px] xs:text-xs sm:text-sm whitespace-nowrap">{IDENTITY.email}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase shrink-0">
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-1.5"
              >
                <Check size={14} aria-hidden="true" /> Copied
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-1.5"
              >
                <Copy size={14} className="text-coral" aria-hidden="true" /> Copy
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </motion.button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 font-mono text-xs">
        <motion.a
          href={IDENTITY.phoneHref}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="group flex items-center gap-2 rounded-xl border border-onSecondary/15 bg-forestDeep/30 px-4 py-3 text-onSecondary/90 hover:border-coral hover:bg-forestDeep/70 hover:text-coral transition-colors"
        >
          <Phone size={13} className="text-coral shrink-0 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
          {IDENTITY.phone}
        </motion.a>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 rounded-xl border border-onSecondary/15 bg-forestDeep/30 px-4 py-3 text-onSecondary/90 hover:border-onSecondary/35 transition-colors"
        >
          <MapPin size={13} className="text-coral shrink-0" aria-hidden="true" />
          {IDENTITY.location}
        </motion.div>
        <motion.a
          href={IDENTITY.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="group flex items-center justify-between rounded-xl border border-onSecondary/15 bg-forestDeep/30 px-4 py-3 text-onSecondary/90 hover:border-coral hover:bg-forestDeep/70 hover:text-coral transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <Linkedin size={13} className="text-coral transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            LinkedIn
          </span>
          <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </motion.a>
        <motion.a
          href={IDENTITY.github}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="group flex items-center justify-between rounded-xl border border-onSecondary/15 bg-forestDeep/30 px-4 py-3 text-onSecondary/90 hover:border-coral hover:bg-forestDeep/70 hover:text-coral transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <Github size={13} className="text-coral transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            GitHub
          </span>
          <ArrowUpRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </motion.a>
      </div>

      {/* Interactive Inquiry Selector & Netlify Form with Spring Confirmation */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
        className="border-beam-card rounded-2xl bg-alabaster text-bodyInk p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
      >
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              role="status"
              className="py-8 text-center space-y-4"
            >
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-coral/20 text-coralDeep">
                <CheckCircle2 size={28} aria-hidden="true" />
              </span>
              <h3 className="font-serif font-semibold text-3xl text-ink">
                Message received!
              </h3>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-forestMuted">
                Thanks for reaching out about{" "}
                <strong className="text-ink">{inquiryType}</strong>. I&rsquo;ll
                reply from {IDENTITY.email} shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-onSecondary hover:bg-coral hover:text-coralInk transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="hidden" name="inquiryType" value={inquiryType} />
              <p className="sr-only">
                <label>
                  Don&rsquo;t fill this out:{" "}
                  <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              {/* Inquiry Type Selector Pills */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted mb-2">
                  Inquiry Topic
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {INQUIRY_TYPES.map((topic) => {
                    const active = inquiryType === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setInquiryType(topic)}
                        className={`relative rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.05em] transition-colors ${
                          active
                            ? "text-coralInk font-semibold"
                            : "border border-hairline bg-cream/60 text-forestMuted hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="inquiry-pill"
                            transition={{ type: "spring", stiffness: 400, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-coral shadow-[0_0_12px_rgba(255,127,80,0.42)]"
                          />
                        )}
                        <span className="relative z-10">{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="split-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="split-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-forestMuted focus:border-coral focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-primary)_22%,transparent)] focus:outline-none transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="split-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="split-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-forestMuted focus:border-coral focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-primary)_22%,transparent)] focus:outline-none transition-shadow"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="split-msg"
                  className="block font-mono text-[10px] uppercase tracking-[0.1em] text-forestMuted mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="split-msg"
                  name="message"
                  rows={4}
                  required
                  placeholder={`Tell me about your ${inquiryType.toLowerCase()}...`}
                  className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-forestMuted focus:border-coral focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent-primary)_22%,transparent)] focus:outline-none transition-shadow resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.025 }}
                  whileTap={{ scale: 0.97 }}
                  className="coral-magnetic-glow inline-flex items-center gap-1.5 rounded-full bg-forest px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-onSecondary hover:bg-coral hover:text-coralInk transition-colors disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send Message"}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </motion.button>
                {errorMsg && (
                  <p role="status" className="font-mono text-xs text-coralDeep">
                    {errorMsg}
                  </p>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mt-8 pt-5 border-t border-onSecondary/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] text-onSecondary/75"
      >
        <span>&copy; {new Date().getFullYear()} {IDENTITY.name}</span>
        <button
          type="button"
          onClick={() => onNavigate("#top")}
          className="group inline-flex items-center gap-1 text-onSecondary hover:text-coral transition-colors"
        >
          Back to top <ArrowUp size={12} className="transition-transform duration-200 group-hover:-translate-y-1" aria-hidden="true" />
        </button>
      </motion.div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[180] flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-coralInk shadow-xl"
          >
            <Check size={14} aria-hidden="true" /> Copied {IDENTITY.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
