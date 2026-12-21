import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-11 w-11" }) => (
  <span
    aria-label=">_P Priyanka Pandiyan developer logo"
    role="img"
    className={`brand-emblem relative inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
  >
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Deep Forest Green rounded badge matching Preloader.tsx */}
      <rect
        x="4"
        y="4"
        width="112"
        height="112"
        rx="28"
        fill="#2D493B"
        stroke="rgba(243,234,219,0.22)"
        strokeWidth="2.5"
      />
      {/* Warm Cream terminal chevron > */}
      <path
        d="M24 38L44 60L24 82"
        stroke="#F3EADB"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Glowing Coral underscore _ */}
      <path
        d="M46 82H64"
        stroke="#FF7F50"
        strokeWidth="8.5"
        strokeLinecap="round"
        className="coral-glow-shape brand-cursor-blink"
      />
      {/* Glowing Coral geometric P */}
      <path
        d="M72 82V38H88C96 38 101 43 101 51C101 59 96 64 88 64H72"
        stroke="#FF7F50"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="coral-glow-shape"
      />
    </svg>
  </span>
);
