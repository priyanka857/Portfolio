import React from "react";

interface CornerBracketsProps {
  className?: string;
  color?: string;
}

export const CornerBrackets: React.FC<CornerBracketsProps> = ({
  className = "",
  color = "var(--accent-primary)",
}) => (
  <>
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className={`pointer-events-none absolute -top-1.5 -left-1.5 h-4 w-4 ${className}`}
      fill="none"
    >
      <path d="M1 12V1H12" stroke={color} strokeWidth="2" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className={`pointer-events-none absolute -top-1.5 -right-1.5 h-4 w-4 ${className}`}
      fill="none"
    >
      <path d="M6 1H17V12" stroke={color} strokeWidth="2" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className={`pointer-events-none absolute -bottom-1.5 -left-1.5 h-4 w-4 ${className}`}
      fill="none"
    >
      <path d="M1 6V17H12" stroke={color} strokeWidth="2" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className={`pointer-events-none absolute -bottom-1.5 -right-1.5 h-4 w-4 ${className}`}
      fill="none"
    >
      <path d="M6 17H17V6" stroke={color} strokeWidth="2" />
    </svg>
  </>
);

export const GeometricDivider: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div aria-hidden="true" className={`flex items-center gap-4 ${className}`}>
    <svg viewBox="0 0 120 2" className="h-[2px] flex-1" preserveAspectRatio="none">
      <line
        x1="0"
        y1="1"
        x2="120"
        y2="1"
        style={{ stroke: "var(--hairline)" }}
        strokeWidth="1"
        className="svg-draw-line"
      />
    </svg>
    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0 svg-slow-spin" fill="none">
      <path
        d="M14 2L16.8 11.2L26 14L16.8 16.8L14 26L11.2 16.8L2 14L11.2 11.2L14 2Z"
        style={{ stroke: "var(--accent-primary)" }}
        strokeWidth="1.5"
        fill="rgba(255,127,80,0.14)"
      />
      <circle cx="14" cy="14" r="2.2" style={{ fill: "var(--text-primary)" }} />
    </svg>
    <svg viewBox="0 0 120 2" className="h-[2px] flex-1" preserveAspectRatio="none">
      <line
        x1="0"
        y1="1"
        x2="120"
        y2="1"
        style={{ stroke: "var(--hairline)" }}
        strokeWidth="1"
        className="svg-draw-line"
      />
    </svg>
  </div>
);

export const CompassBadge: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 88 88"
    className={`svg-slow-spin ${className}`}
    fill="none"
  >
    <circle cx="44" cy="44" r="40" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 4" />
    <circle cx="44" cy="44" r="26" style={{ stroke: "var(--accent-primary)" }} strokeWidth="1.2" opacity="0.7" />
    <path d="M44 10V78M10 44H78" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
    <path
      d="M44 26L48 40L62 44L48 48L44 62L40 48L26 44L40 40L44 26Z"
      style={{ fill: "var(--accent-primary)" }}
      opacity="0.88"
    />
  </svg>
);
