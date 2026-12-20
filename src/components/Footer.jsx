import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

export default function Footer() {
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
      window.setTimeout(() => setCopied(false), 2200);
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
      setStatus({
        type: "ok",
        msg: "Message received — I will respond shortly.",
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
      className="mx-auto max-w-[1180px] px-6 md:px-10 pt-24 md:pt-32 pb-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Calm Editorial Closer & Direct Links */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-klein mb-3">
            04 &mdash; Contact
          </p>
          <h2 className="font-serif font-normal text-[clamp(2.3rem,4.6vw,3.5rem)] leading-[1.04] tracking-[-0.025em] text-ink">
            Let&rsquo;s build something <em className="italic">thoughtful.</em>
          </h2>
          <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.68] text-stone">
            Open to SDE and Full-Stack engineering roles, freelance web builds,
            and research collaborations from Coimbatore or remote.
          </p>

          <button
            type="button"
            onClick={handleCopy}
            aria-live="polite"
            className="mt-8 w-full flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3.5 text-left hover:border-ink/30 shadow-[0_1px_2px_rgba(17,17,19,0.03)] transition-colors"
          >
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-stone mb-0.5">
                {copied ? "Copied to clipboard" : "Direct Email"}
              </span>
              <span className="block font-mono text-[13.5px] text-ink truncate">
                {IDENTITY.email}
              </span>
            </div>
            <span
              className={`shrink-0 ${copied ? "text-emerald-700" : "text-klein"}`}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            </span>
          </button>

          <div className="mt-6 divide-y divide-line border-y border-line text-[14px]">
            <a
              href={IDENTITY.phoneHref}
              className="flex items-center justify-between py-3.5 text-ink hover:text-klein transition-colors"
            >
              <span className="font-mono text-[13px]">{IDENTITY.phone}</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone">
                Phone
              </span>
            </a>
            <div className="flex items-center justify-between py-3.5 text-ink">
              <span>{IDENTITY.location}</span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone">
                Location
              </span>
            </div>
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Priyanka Pandiyan on LinkedIn"
              className="flex items-center justify-between py-3.5 text-ink hover:text-klein transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} className="text-stone" aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Priyanka Pandiyan on GitHub"
              className="flex items-center justify-between py-3.5 text-ink hover:text-klein transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} className="text-stone" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Sleek Elevated Netlify Contact Form */}
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-line bg-surface p-6 md:p-9 shadow-gallery space-y-5"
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
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-stone mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-stone focus:border-klein focus:bg-surface focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-stone mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-stone focus:border-klein focus:bg-surface focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[11px] uppercase tracking-[0.08em] text-stone mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Tell me about the role, project, or collaboration..."
              className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-[14.5px] text-ink placeholder:text-stone focus:border-klein focus:bg-surface focus:outline-none resize-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-klein px-6 py-3 text-[13.5px] font-medium text-white shadow-[0_6px_18px_-8px_rgba(0,56,255,0.6)] hover:bg-[#002DD1] transition-colors disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Message"}
              <ArrowUpRight size={14} aria-hidden="true" />
            </motion.button>

            {status.msg && (
              <p
                role="status"
                className={`text-[13px] font-medium ${
                  status.type === "ok" ? "text-emerald-700" : "text-ink"
                }`}
              >
                {status.msg}
              </p>
            )}
          </div>
        </form>
      </div>

      {/* Archival Colophon */}
      <div className="mt-20 pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-stone">
        <span>
          &copy; {new Date().getFullYear()} {IDENTITY.name} &mdash; Gallery Daylight Edition
        </span>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-ink hover:text-klein transition-colors"
        >
          Back to top <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
