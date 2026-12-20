import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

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

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#FBFBF9]/85 border-b border-[#E6E4DF]">
        <div className="mx-auto flex h-[64px] max-w-[1180px] items-center justify-between gap-6 px-6 md:px-10">
          <a
            href="#top"
            className="font-sans text-[15px] font-semibold tracking-[-0.02em] text-ink whitespace-nowrap shrink-0 hover:text-klein transition-colors"
          >
            {IDENTITY.name}
          </a>

          <nav
            className="hidden md:flex items-center gap-7 lg:gap-8 shrink-0"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-stone hover:text-ink transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Priyanka Pandiyan resume PDF in a new tab"
              className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-white hover:bg-klein transition-colors whitespace-nowrap shrink-0"
            >
              Resume <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink shrink-0"
          >
            {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            className="fixed inset-x-0 top-[64px] bottom-0 z-40 bg-paper px-6 py-8 md:hidden flex flex-col justify-between"
          >
            <nav className="divide-y divide-line border-y border-line" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-serif text-3xl text-ink hover:text-klein transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} className="text-stone" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-3.5 text-sm font-medium text-white hover:bg-klein transition-colors"
              >
                Resume <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="text-center font-mono text-[11px] text-stone">
                {IDENTITY.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
