import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin, Phone } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import ScrambleEyebrow from "./ScrambleEyebrow";

interface GravityFooterProps {
  onNavigate: (href: string) => void;
}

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
      className="coral-magnetic-glow h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-coral text-coralInk font-mono text-[11px] font-semibold uppercase tracking-[0.1em] flex flex-col items-center justify-center gap-1 shrink-0 hover:bg-cream shadow-[0_14px_36px_rgba(255,127,80,0.35)]"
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
      formData.forEach((value, key) => body.append(key, String(value)));

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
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
    <footer
      id="contact"
      className="bg-forest text-cream px-6 sm:px-9 lg:px-12 pt-16 pb-10 rounded-t-[28px] lg:rounded-tl-[36px] lg:rounded-tr-none"
    >
      <div className="velocity-skew will-change-transform flex flex-wrap items-end justify-between gap-6 mb-10">
        <div>
          <ScrambleEyebrow text="05 / CONTACT" className="text-coral" />
          <h2 className="font-serif font-semibold text-[clamp(2.2rem,4vw,3.4rem)] leading-[1] text-cream">
            Let&rsquo;s build <em className="italic font-normal text-coral">together.</em>
          </h2>
        </div>

        <MagneticCoralButton href={`mailto:${IDENTITY.email}`}>
          <span>Say Hello</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </MagneticCoralButton>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        data-cursor="COPY ⎘"
        className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left font-mono text-xs sm:text-sm transition-colors mb-6 ${
          copied
            ? "border-coral bg-coral text-coralInk font-semibold"
            : "border-cream/25 bg-forestDeep/50 text-cream hover:border-coral"
        }`}
      >
        <span className="truncate">{IDENTITY.email}</span>
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase shrink-0">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 font-mono text-xs">
        <a
          href={IDENTITY.phoneHref}
          className="flex items-center gap-2 rounded-xl border border-cream/15 px-4 py-3 text-cream/90 hover:border-coral hover:text-coral transition-colors"
        >
          <Phone size={13} className="text-coral shrink-0" aria-hidden="true" />
          {IDENTITY.phone}
        </a>
        <div className="flex items-center gap-2 rounded-xl border border-cream/15 px-4 py-3 text-cream/90">
          <MapPin size={13} className="text-coral shrink-0" aria-hidden="true" />
          {IDENTITY.location}
        </div>
        <a
          href={IDENTITY.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-cream/15 px-4 py-3 text-cream/90 hover:border-coral hover:text-coral transition-colors"
        >
          LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        <a
          href={IDENTITY.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-cream/15 px-4 py-3 text-cream/90 hover:border-coral hover:text-coral transition-colors"
        >
          GitHub <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {/* Netlify Form */}
      <form
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="rounded-2xl bg-alabaster text-bodyInk p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="sr-only">
          <label>
            Don&rsquo;t fill this out:{" "}
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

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
              className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none"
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
              className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none"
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
            placeholder="Tell me about the role or freelance project..."
            className="w-full rounded-xl border border-hairline bg-cream/60 px-3.5 py-2.5 text-sm text-forest placeholder:text-forestMuted focus:border-coral focus:outline-none resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-cream hover:bg-coral hover:text-coralInk transition-colors disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send Message"}
            <ArrowUpRight size={13} aria-hidden="true" />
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

      <div className="mt-10 pt-5 border-t border-cream/15 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] text-cream/70">
        <span>&copy; {new Date().getFullYear()} {IDENTITY.name}</span>
        <button
          type="button"
          onClick={() => onNavigate("#top")}
          className="inline-flex items-center gap-1 text-cream hover:text-coral transition-colors"
        >
          Back to top <ArrowUp size={12} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[180] flex items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-coralInk shadow-xl"
          >
            <Check size={14} aria-hidden="true" /> Copied {IDENTITY.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
