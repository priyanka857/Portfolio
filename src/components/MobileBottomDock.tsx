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
  { id: "research", label: "Research", href: "#research" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export default function MobileBottomDock({
  activeSection,
  onNavigate,
}: MobileBottomDockProps) {
  return (
    <nav
      aria-label="Mobile navigation dock"
      className="lg:hidden fixed bottom-3 inset-x-0 z-[120] mx-auto w-[95vw] max-w-md flex items-center justify-between gap-0.5 isolate rounded-2xl border border-forest/20 bg-alabaster/95 backdrop-blur-xl px-1.5 py-1.5 shadow-[0_14px_38px_-12px_rgba(27,46,36,0.38)]"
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
            className={`relative shrink-0 rounded-xl px-1.5 xs:px-2 py-1 font-mono text-[9px] xs:text-[10px] font-medium uppercase tracking-tight whitespace-nowrap transition-colors ${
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
        className="inline-flex shrink-0 items-center justify-center gap-0.5 rounded-xl bg-forest px-1.5 xs:px-2 py-1 font-mono text-[9px] xs:text-[10px] font-semibold uppercase tracking-tight text-onSecondary whitespace-nowrap hover:bg-coral hover:text-coralInk transition-colors"
      >
        Resume <ArrowUpRight size={10} className="text-coral shrink-0" aria-hidden="true" />
      </a>
    </nav>
  );
}
