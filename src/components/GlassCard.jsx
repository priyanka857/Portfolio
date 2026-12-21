import React from "react";

export default function GlassCard({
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
      className={`lux-spotlight bg-[#0D1222]/80 backdrop-blur-xl border border-white/10 hover:border-[#4ECDC4]/50 transition-colors duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.35)] ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
