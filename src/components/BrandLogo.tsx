import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-11 w-11" }) => (
  <span
    className={`brand-emblem relative inline-flex items-center justify-center rounded-2xl overflow-hidden border border-forest/30 bg-[#1B3328] ring-1 ring-coral/25 shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:ring-coral/60 ${className}`}
  >
    <img
      src="/assets/brand-logo.png"
      alt=">_P Priyanka Pandiyan developer logo"
      width={512}
      height={512}
      className="h-full w-full object-cover"
    />
    {/* Subtle luminous Coral pulse indicator corner */}
    <span
      aria-hidden="true"
      className="brand-cursor-blink pointer-events-none absolute bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-coral shadow-[0_0_6px_#FF7F50]"
    />
  </span>
);
