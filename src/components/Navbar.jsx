import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const NAV_LINKS = [
  { num: "01", label: "Work", href: "#work" },
  { num: "02", label: "Ledger", href: "#ledger" },
  { num: "03", label: "Research", href: "#research" },
  { num: "04", label: "Contact", href: "#contact" },
];

export default function Navbar({ onNavigate, scrollProgress }) {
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
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-velvet/85 backdrop-blur-md border-b border-hairline"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12">
          <a
            href="#hero"
            onClick={(e) => handleLink(e, "#hero")}
            aria-label="Priyanka Pandiyan — back to top"
            data-cursor="TOP ↑"
            className="flex items-center gap-3 group"
          >
            <img
              src={IDENTITY.logo}
              alt="Priyanka Pandiyan logo"
              width="32"
              height="32"
              decoding="async"
              className="h-8 w-8 rounded-full border border-hairline object-contain bg-velvet"
            />
            <span className="font-display text-sm font-extrabold tracking-[0.08em] text-bone">
              {IDENTITY.shortName}
              <span className="text-amber">.</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-stone hover:text-bone transition-colors"
              >
                <span className="text-amber/80 group-hover:text-amber transition-colors">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Priyanka Pandiyan's resume PDF in a new tab"
              data-cursor="PDF ↗"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone border-b border-amber pb-0.5 hover:text-amber transition-colors"
            >
              Resume ↗
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden p-2 text-bone"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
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
            className="fixed inset-0 z-40 bg-velvet pt-[96px] px-6 md:hidden flex flex-col justify-between pb-10"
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
                className="text-bone border-b border-amber pb-1"
              >
                Download Resume ↗
              </a>
              <span>{IDENTITY.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
