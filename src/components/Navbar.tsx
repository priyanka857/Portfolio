import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

interface NavbarProps {
  onNavigate: (href: string) => void;
  scrollProgress: number;
  activeSection: string;
}

const NAV_LINKS: readonly { label: string; href: string }[] = [
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onNavigate, scrollProgress, activeSection }: NavbarProps) {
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/92 backdrop-blur-md border-b border-hairline"
            : "bg-cream/75 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-6 md:px-10">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span className="h-8 w-8 rounded-full border border-hairline bg-alabaster overflow-hidden shrink-0">
              <img
                src={IDENTITY.logo}
                alt="Priyanka Pandiyan logo"
                width={32}
                height={32}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-sans text-[15px] font-bold tracking-[-0.02em] text-forest">
              {IDENTITY.name}
              <span className="text-coral">.</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 shrink-0" aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? "text-forest" : "text-forestMuted hover:text-forest"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-coral"
                    />
                  )}
                </a>
              );
            })}

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-cream hover:bg-forestDeep transition-colors whitespace-nowrap shrink-0"
            >
              Resume <ArrowUpRight size={13} className="text-coral" aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-alabaster text-forest shrink-0"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>

        {/* Hairline Coral Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-coral origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-0 z-40 bg-cream pt-[96px] px-6 pb-10 lg:hidden flex flex-col justify-between"
          >
            <nav className="divide-y divide-hairline border-y border-hairline" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className="flex items-center justify-between py-5 font-serif text-4xl text-forest"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={20} className="text-coral" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-cream"
            >
              Download Resume <ArrowUpRight size={15} className="text-coral" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
