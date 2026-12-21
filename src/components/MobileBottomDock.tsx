import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

interface MobileBottomDockProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

const ITEMS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "lab", label: "Lab", href: "#lab" },
  { id: "research", label: "Paper", href: "#research" },
  { id: "journey", label: "Bio", href: "#journey" },
  { id: "contact", label: "Talk", href: "#contact" },
] as const;

export default function MobileBottomDock({
  activeSection,
  onNavigate,
}: MobileBottomDockProps) {
  return (
    <nav
      aria-label="Mobile navigation dock"
      className="lg:hidden fixed bottom-3.5 inset-x-3 z-[120] mx-auto max-w-[460px] flex items-center justify-between gap-1 rounded-2xl border border-forest/20 bg-alabaster/92 backdrop-blur-xl p-1.5 shadow-[0_14px_38px_-12px_rgba(27,46,36,0.38)]"
    >
      {ITEMS.map((item) => {
        const active = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.href);
            }}
            className={`relative flex-1 text-center rounded-xl py-2 px-1 font-mono text-[10px] font-medium uppercase tracking-[0.04em] whitespace-nowrap transition-colors ${
              active ? "text-coralInk font-semibold" : "text-forestMuted"
            }`}
          >
            {active && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute inset-0 rounded-xl bg-coral shadow-[0_0_12px_rgba(255,127,80,0.45)] -z-10"
              />
            )}
            {item.label}
          </a>
        );
      })}
      <a
        href={IDENTITY.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Resume PDF"
        className="inline-flex items-center justify-center gap-0.5 rounded-xl bg-forest px-2.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-cream whitespace-nowrap shrink-0"
      >
        CV <ArrowUpRight size={11} className="text-coral" aria-hidden="true" />
      </a>
    </nav>
  );
}
