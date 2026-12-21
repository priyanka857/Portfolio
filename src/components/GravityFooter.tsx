import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin, Phone } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

interface GravityFooterProps {
  onNavigate: (href: string) => void;
}

interface MagneticCoralButtonProps {
  href: string;
  children: React.ReactNode;
}

const MagneticCoralButton: React.FC<MagneticCoralButtonProps> = ({ href, children }) => {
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
      className="h-32 w-32 md:h-36 md:w-36 rounded-full bg-coral text-forestDeep font-mono text-[11px] font-semibold uppercase tracking-[0.12em] flex flex-col items-center justify-center gap-1 shrink-0 hover:bg-cream transition-colors shadow-[0_18px_40px_rgba(255,127,80,0.35)]"
    >
      {children}
    </motion.a>
  );
};

export default function GravityFooter({ onNavigate }: GravityFooterProps) {
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "" | "ok" | "err"; msg: string }>({
    type: "",
    msg: "",
  });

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
    setStatus({ type: "", msg: "" });
    setSending(true);

    try {
      const formData = new FormData(form);
      const body = new URLSearchParams();
      formData.forEach((value, key) => {
        body.append(key, String(value));
      });

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error("Submit failed");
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
    <footer id="contact" className="relative z-10 bg-forest text-cream pt-24 pb-10">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-coral mb-3">
              04 &mdash; Contact
            </p>
            <h2 className="font-serif font-normal text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] tracking-[-0.025em] text-cream">
              Let&rsquo;s build something <em className="italic text-coral">lasting.</em>
            </h2>
          </div>

          <MagneticCoralButton href={`mailto:${IDENTITY.email}`}>
            <span>Say Hello</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </MagneticCoralButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[15.5px] leading-relaxed text-cream/85 max-w-md">
              Available for Full-Stack roles, freelance web builds, and deep
              learning collaborations from Coimbatore or remote.
            </p>

            <button
              type="button"
              onClick={handleCopy}
              className={`w-full flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left font-mono text-sm transition-colors ${
                copied
                  ? "border-coral bg-coral text-forestDeep font-semibold"
                  : "border-cream/25 bg-forestDeep/50 text-cream hover:border-coral"
              }`}
            >
              <span className="truncate">{IDENTITY.email}</span>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase shrink-0">
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} className="text-coral" aria-hidden="true" /> Copy
                  </>
                )}
              </span>
            </button>

            <div className="divide-y divide-cream/15 border-y border-cream/15 text-sm">
              <a
                href={IDENTITY.phoneHref}
                className="flex items-center justify-between py-3.5 text-cream/90 hover:text-coral transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-mono text-[13px]">
                  <Phone size={14} className="text-coral" aria-hidden="true" />
                  {IDENTITY.phone}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-cream/65">
                  Phone
                </span>
              </a>
              <div className="flex items-center justify-between py-3.5 text-cream/90">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin size={14} className="text-coral" aria-hidden="true" />
                  {IDENTITY.location}
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-cream/65">
                  Base
                </span>
              </div>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-cream/90 hover:text-coral transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3.5 text-cream/90 hover:text-coral transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Alabaster Cream Contact Form (Netlify) */}
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-alabaster text-forest p-7 md:p-9 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="sr-only">
              <label>
                Don&rsquo;t fill this out:{" "}
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="bot-name"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted mb-2"
                >
                  Name
                </label>
                <input
                  id="bot-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-hairline bg-cream/60 px-4 py-3 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="bot-email"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted mb-2"
                >
                  Email
                </label>
                <input
                  id="bot-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-hairline bg-cream/60 px-4 py-3 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bot-message"
                className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted mb-2"
              >
                Message
              </label>
              <textarea
                id="bot-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about the role or freelance project..."
                className="w-full rounded-xl border border-hairline bg-cream/60 px-4 py-3 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cream hover:bg-coral hover:text-forestDeep transition-colors disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>

              {status.msg && (
                <p
                  role="status"
                  className={`font-mono text-xs ${
                    status.type === "ok" ? "text-forest" : "text-coralDeep"
                  }`}
                >
                  {status.msg}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="mt-16 pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-cream/75">
          <span>
            &copy; {new Date().getFullYear()} {IDENTITY.name} &mdash; All rights reserved.
          </span>
          <button
            type="button"
            onClick={() => onNavigate("#hero")}
            className="inline-flex items-center gap-1.5 text-cream hover:text-coral transition-colors"
          >
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[180] flex items-center gap-2 rounded-full bg-coral px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-forestDeep shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
          >
            <Check size={14} aria-hidden="true" /> Copied {IDENTITY.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
