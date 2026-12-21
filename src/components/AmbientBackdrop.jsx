import React from "react";

export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-obsidian"
    >
      {/* Subtle animated radial mesh glows in #254EDB and #4ECDC4 */}
      <div
        className="orb-luminous absolute -top-[18vh] -left-[12vw] h-[58vw] w-[58vw] max-h-[760px] max-w-[760px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,78,219,0.22) 0%, rgba(37,78,219,0.05) 52%, transparent 74%)",
        }}
      />
      <div
        className="orb-aqua absolute -bottom-[18vh] -right-[12vw] h-[54vw] w-[54vw] max-h-[720px] max-w-[720px] rounded-full blur-[115px]"
        style={{
          background:
            "radial-gradient(circle, rgba(78,205,196,0.16) 0%, rgba(78,205,196,0.04) 50%, transparent 74%)",
        }}
      />

      {/* Subtle architectural grid lines */}
      <div
        className="lux-grid-mesh absolute inset-0 opacity-65"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.85) 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0,0,0,0.85) 20%, transparent 100%)",
        }}
      />
    </div>
  );
}
