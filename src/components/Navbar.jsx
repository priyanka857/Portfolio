import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const NAV_LINKS = [
  { num: "01", label: "Work", href: "#work" },
  { num: "02", label: "Research", href: "#research" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "Contact", href: "#contact" },
];

export default function Navbar({ onNavigate, scrollProgress = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-obsidian/80 backdrop-blur-xl border-b border-white/10"
            : "bg-obsidian/30 backdrop-blur-md border-b border-white/[0.05]"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-6 px-6 md:px-10">
          <a
            href="#hero"
            onClick={(e) => handleLink(e, "#hero")}
            aria-label="Priyanka Pandiyan — back to top"
            data-cursor="TOP ↑"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full p-[1.5px] bg-gradient-to-tr from-indigo-500 to-cyan-400">
              <img
                src={IDENTITY.logo}
                alt="Priyanka Pandiyan logo"
                width="32"
                height="32"
                decoding="async"
                className="h-full w-full rounded-full object-contain bg-obsidian"
              />
            </span>
            <span className="font-display text-sm font-extrabold tracking-[0.08em] text-[#F4F5FA]">
              {IDENTITY.shortName}
              <span className="text-cyan-300">.</span>
            </span>
          </a>

          <nav
            className="hidden lg:flex items-center gap-8 shrink-0"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-[#F4F5FA] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-cyan-300">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Priyanka Pandiyan resume PDF in a new tab"
              data-cursor="PDF ↗"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#050508] shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] hover:shadow-[0_0_32px_-4px_rgba(99,102,241,0.75)] transition-shadow whitespace-nowrap shrink-0"
            >
              Resume <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F4F5FA] shrink-0"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>

        {/* Hairline Electric Indigo -> Cyan Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-indigo-500 via-cyan-300 to-indigo-400 will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-2xl pt-[96px] px-6 pb-10 lg:hidden flex flex-col justify-between"
          >
            <nav className="divide-y divide-white/10 border-y border-white/10" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="flex items-baseline justify-between py-6"
                >
                  <span className="font-display text-3xl font-extrabold text-[#F4F5FA]">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-cyan-300">{item.num}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#050508]"
              >
                Download Resume <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {IDENTITY.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
