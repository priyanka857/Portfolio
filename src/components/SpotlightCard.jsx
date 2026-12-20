import React from "react";

export default function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
  onMouseMove,
  ...rest
}) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <Tag
      onMouseMove={handleMove}
      className={`spotlight-card bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-colors duration-300 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
