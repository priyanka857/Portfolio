import React from "react";

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-10 w-10" }) => (
  <span
    className={`brand-emblem inline-flex items-center justify-center rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
  >
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label=">_P Priyanka Pandiyan developer emblem"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="brandCream" x1="12" y1="18" x2="26" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FAF6EE" />
          <stop offset="1" stopColor="#E7DAC4" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="61" height="61" rx="16" fill="#2D493B" />
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="15"
        stroke="rgba(243,234,219,0.22)"
        strokeWidth="1.5"
      />
      {/* Brushed Warm Cream terminal chevron > */}
      <path
        d="M12.5 22L22.5 32L12.5 42"
        stroke="url(#brandCream)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Blinking Luminous Coral underscore _ */}
      <rect
        x="23.5"
        y="39"
        width="10.5"
        height="3.8"
        rx="1.9"
        fill="#FF7F50"
        className="brand-cursor-blink coral-glow-shape"
      />
      {/* Luminous Coral geometric P */}
      <path
        d="M39 42.5V21H47.2C51.5 21 54.4 23.7 54.4 27.9C54.4 32.1 51.5 34.8 47.2 34.8H39"
        stroke="#FF7F50"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="coral-glow-shape"
      />
    </svg>
  </span>
);
