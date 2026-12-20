import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import { isSoundEnabled, subscribeSound, toggleSound } from "../utils/soundEngine";

const NAV_LINKS = [
  { num: "01", label: "Work", href: "#work" },
  { num: "02", label: "Ledger", href: "#ledger" },
  { num: "03", label: "Research", href: "#research" },
  { num: "04", label: "Contact", href: "#contact" },
];

const EQ_BARS = [
  { delay: "0s", duration: "0.78s", rest: "28%" },
  { delay: "0.18s", duration: "0.62s", rest: "46%" },
  { delay: "0.32s", duration: "0.86s", rest: "34%" },
  { delay: "0.12s", duration: "0.7s", rest: "22%" },
];

function SoundToggleButton({ sfxOn, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={sfxOn}
      aria-label={
        sfxOn ? "Mute tactile interface sound effects" : "Enable tactile interface sound effects"
      }
      data-cursor={sfxOn ? "MUTE" : "SFX"}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors ${
        sfxOn
          ? "border-amber text-bone bg-amber/10"
          : "border-hairline text-stone hover:border-bone/40 hover:text-bone bg-velvet/50"
      } ${className}`}
    >
      <span className="inline-flex items-end gap-[2px] h-3 w-[14px]" aria-hidden="true">
        {EQ_BARS.map((bar, i) => (
          <span
            key={i}
            className={`w-[2px] rounded-full transition-colors ${
              sfxOn ? "bg-amber eq-bar-active" : "bg-stone"
            }`}
            style={{
              height: bar.rest,
              animationDelay: bar.delay,
              animationDuration: bar.duration,
            }}
          />
        ))}
      </span>
      <span>SFX</span>
    </button>
  );
}

export default function Navbar({ onNavigate, scrollProgress }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(() => isSoundEnabled());

  useEffect(() => {
    return subscribeSound(setSfxOn);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleLink = (e, href) => {
    e.preventDefault();
    setOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleSfx = () => {
    toggleSound();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-velvet/85 backdrop-blur-md border-b border-hairline"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-6 md:px-12">
          <a
            href="#hero"
            onClick={(e) => handleLink(e, "#hero")}
            aria-label="Priyanka Pandiyan — back to top"
            data-cursor="TOP ↑"
            className="flex items-center gap-3 shrink-0 whitespace-nowrap group"
          >
            <img
              src={IDENTITY.logo}
              alt="Priyanka Pandiyan logo"
              width="32"
              height="32"
              decoding="async"
              className="h-8 w-8 rounded-full border border-hairline object-contain bg-velvet shrink-0"
            />
            <span className="font-display text-sm font-extrabold tracking-[0.08em] text-bone whitespace-nowrap">
              {IDENTITY.shortName}
              <span className="text-amber">.</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 xl:gap-10 shrink-0" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone hover:text-bone transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-amber transition-colors">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}

            <SoundToggleButton sfxOn={sfxOn} onToggle={handleToggleSfx} />

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Priyanka Pandiyan's resume PDF in a new tab"
              data-cursor="PDF ↗"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone border-b border-amber pb-0.5 hover:text-amber transition-colors whitespace-nowrap shrink-0"
            >
              Resume ↗
            </a>
          </nav>

          <div className="flex items-center gap-3 lg:hidden shrink-0">
            <SoundToggleButton sfxOn={sfxOn} onToggle={handleToggleSfx} />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2 text-bone shrink-0"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Hairline molten-amber scroll progress indicator */}
        <div
          aria-hidden="true"
          className="h-[1px] w-full bg-amber origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-velvet pt-[96px] px-6 lg:hidden flex flex-col justify-between pb-10"
          >
            <div className="divide-y divide-hairline border-y border-hairline">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="flex items-baseline justify-between py-6"
                >
                  <span className="font-display text-4xl font-extrabold text-bone">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-amber">{item.num}</span>
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone border-b border-amber pb-1 whitespace-nowrap"
              >
                Download Resume ↗
              </a>
              <span className="whitespace-nowrap">{IDENTITY.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
