import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onNavigate, scrollProgress = 0, activeSection = "home" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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
    onNavigate?.(href);
  };

  return (
    <>
      <header
        className={`lux-navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-obsidian/88 backdrop-blur-xl border-b border-[#4ECDC4]/20"
            : "bg-obsidian/55 backdrop-blur-lg border-b border-white/[0.06]"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-6 px-6 md:px-10">
          <a
            href="#home"
            onClick={(e) => handleLink(e, "#home")}
            className="flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <span className="h-9 w-9 rounded-full p-[1.5px] bg-gradient-to-tr from-luminous to-aqua shrink-0">
              <img
                src={IDENTITY.logo}
                alt="Priyanka Pandiyan logo"
                width="36"
                height="36"
                className="h-full w-full rounded-full object-contain bg-obsidian"
              />
            </span>
            <span className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-inkLight">
              {IDENTITY.shortName}
              <span className="text-aqua">.</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7 shrink-0" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className={`relative py-1 text-[13.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? "text-inkLight" : "text-slateMuted hover:text-inkLight"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 -bottom-1.5 h-1 w-1 -translate-x-1/2 rounded-full bg-aqua shadow-[0_0_8px_#4ECDC4]"
                    />
                  )}
                </a>
              );
            })}

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lux-btn-primary inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-mono text-[11.5px] font-semibold uppercase tracking-[0.08em] shadow-[0_8px_24px_rgba(37,78,219,0.35)] hover:shadow-[0_12px_30px_rgba(78,205,196,0.35)] transition-shadow whitespace-nowrap shrink-0"
            >
              Resume <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-panel/80 text-inkLight shrink-0"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>

        {/* 2px Gradient Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress})`,
            background: "linear-gradient(135deg, #254EDB 0%, #4ECDC4 100%)",
          }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-0 z-40 bg-obsidian/96 backdrop-blur-2xl pt-[96px] px-6 pb-10 lg:hidden flex flex-col justify-between"
          >
            <nav className="divide-y divide-white/10 border-y border-white/10" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className="flex items-center justify-between py-5 font-display text-3xl font-extrabold text-inkLight"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} className="text-aqua" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="lux-btn-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.12em]"
            >
              Download Resume <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
