import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function DeveloperAvatar() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.45, once: true });
  const [waveKey, setWaveKey] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Trigger wave + speech bubble on scroll into view
  useEffect(() => {
    if (!inView) return;
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  }, [inView]);

  const replayWave = () => {
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  };

  // Pointer-tracking parallax for head/eyes & floating >_P glass badge
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });

  const eyeX = useTransform(sx, [-0.5, 0.5], [-2.4, 2.4]);
  const eyeY = useTransform(sy, [-0.5, 0.5], [-1.8, 1.8]);
  const headX = useTransform(sx, [-0.5, 0.5], [-3, 3]);
  const headY = useTransform(sy, [-0.5, 0.5], [-2, 2]);
  const badgeX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const badgeY = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={replayWave}
      role="button"
      tabIndex={0}
      aria-label="Interactive developer illustration — click to wave again"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          replayWave();
        }
      }}
      className="group relative w-full h-full min-h-[250px] max-h-[320px] rounded-2xl overflow-hidden border border-[var(--accent-primary)]/30 bg-forestDeep select-none cursor-pointer flex items-center justify-center shadow-[0_16px_38px_-18px_rgba(0,0,0,0.45)]"
    >
      {/* Ambient theme glow behind character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 52% 44%, color-mix(in srgb, var(--accent-primary) 24%, transparent) 0%, color-mix(in srgb, var(--accent-secondary) 32%, transparent) 42%, transparent 72%)",
        }}
      />

      {/* Subtle dot pattern backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--on-secondary) 35%, transparent) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Floating speech bubble pill */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={`bubble-${waveKey}`}
            initial={{ opacity: 0, y: 10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.08 }}
            className="absolute top-3 left-3 sm:left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/45 bg-alabaster/95 px-3 py-1 font-mono text-[10px] font-medium text-ink shadow-md whitespace-nowrap"
          >
            <span>Hii! 👋 Welcome to my workspace</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating >_P glass badge with subtle parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: badgeX, y: badgeY }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-14 left-3.5 sm:left-5 z-10 rounded-xl border border-onSecondary/25 bg-forest/75 backdrop-blur-md px-2.5 py-1.5 shadow-[0_8px_22px_-8px_rgba(0,0,0,0.45)]"
      >
        <span className="font-mono text-[11px] font-semibold tracking-wider text-onSecondary">
          &gt;<span className="text-coral brand-cursor-blink">_</span>
          <span className="text-coral">P</span>
        </span>
      </motion.div>

      {/* Stylized South Indian Female Developer & Desk SVG Scene */}
      <svg
        viewBox="0 0 360 300"
        fill="none"
        className="relative z-10 w-full h-full max-w-[360px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="laptopMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6E4E9" />
            <stop offset="50%" stopColor="#B8B6C0" />
            <stop offset="100%" stopColor="#8E8B98" />
          </linearGradient>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1B1922" />
            <stop offset="100%" stopColor="#2A2431" />
          </linearGradient>
          <radialGradient id="haloDisc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient halo disc */}
        <circle cx="180" cy="148" r="108" fill="url(#haloDisc)" />

        {/* Subtle decorative sparkle stars */}
        <motion.path
          d="M294 64L297 72L305 75L297 78L294 86L291 78L283 75L291 72Z"
          style={{ fill: "var(--accent-primary)" }}
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="272" cy="108" r="3" style={{ fill: "var(--on-secondary)" }} opacity="0.55" />

        {/* Back chair curve */}
        <rect
          x="120"
          y="132"
          width="120"
          height="112"
          rx="48"
          style={{ fill: "var(--accent-secondary)" }}
          opacity="0.45"
        />

        {/* Low ponytail resting behind shoulder */}
        <path
          d="M148 128 C126 138 118 164 128 190 C134 205 148 202 152 192 C143 176 146 154 156 142 Z"
          fill="#1B161E"
        />
        {/* Ponytail hair tie */}
        <ellipse
          cx="144"
          cy="144"
          rx="7"
          ry="4.5"
          transform="rotate(-24 144 144)"
          style={{ fill: "var(--accent-primary)" }}
        />

        {/* Torso — Forest-green overshirt over cream tee */}
        {/* Inner cream tee */}
        <path
          d="M152 162 L208 162 L214 236 L146 236 Z"
          style={{ fill: "var(--on-secondary)" }}
        />
        {/* Overshirt left panel */}
        <path
          d="M152 162 C132 166 118 182 114 218 L112 242 L156 242 L158 176 Z"
          style={{ fill: "var(--accent-secondary)" }}
        />
        {/* Overshirt right panel */}
        <path
          d="M208 162 C228 166 242 182 246 218 L248 242 L204 242 L202 176 Z"
          style={{ fill: "var(--accent-secondary)" }}
        />
        {/* Collar folds */}
        <path
          d="M158 161 L166 184 L152 182 Z"
          style={{ fill: "var(--on-secondary)" }}
          opacity="0.18"
        />
        <path
          d="M202 161 L194 184 L208 182 Z"
          style={{ fill: "var(--on-secondary)" }}
          opacity="0.18"
        />

        {/* Left arm resting casually near keyboard */}
        <path
          d="M118 188 C108 206 108 228 124 236 L142 224 C132 214 132 200 138 190 Z"
          style={{ fill: "var(--accent-secondary)" }}
        />
        <ellipse cx="136" cy="231" rx="11" ry="8" fill="#C98E68" />

        {/* Right arm — scroll-triggered & replayable wave! */}
        <motion.g
          key={`wave-${waveKey}`}
          style={{ transformOrigin: "234px 176px" }}
          initial={{ rotate: 0 }}
          animate={
            waveKey > 0
              ? { rotate: [0, -18, 12, -14, 0] }
              : { rotate: 0 }
          }
          transition={{
            duration: 1.25,
            ease: "easeInOut",
            times: [0, 0.24, 0.5, 0.76, 1],
          }}
        >
          {/* Upper sleeve raised out to the side */}
          <path
            d="M226 170 C248 168 264 156 270 132 L288 136 C284 166 264 190 232 194 Z"
            style={{ fill: "var(--accent-secondary)" }}
          />
          {/* Forearm cuff */}
          <path
            d="M268 133 L290 137 L292 126 L270 122 Z"
            style={{ fill: "var(--on-secondary)" }}
            opacity="0.88"
          />
          {/* Hand / palm waving */}
          <g transform="translate(274, 102) rotate(10)">
            <ellipse cx="10" cy="14" rx="9" ry="11" fill="#C98E68" />
            <rect x="2" y="-1" width="4" height="12" rx="2" fill="#C98E68" />
            <rect x="7.5" y="-4" width="4" height="14" rx="2" fill="#C98E68" />
            <rect x="13" y="-2" width="4" height="13" rx="2" fill="#C98E68" />
            <rect x="18" y="4" width="3.5" height="9" rx="1.75" fill="#C98E68" transform="rotate(24 18 4)" />
          </g>
        </motion.g>

        {/* Neck */}
        <rect x="169" y="140" width="22" height="28" rx="10" fill="#BA805B" />
        <ellipse cx="180" cy="145" rx="11" ry="6" fill="#A66B47" opacity="0.55" />

        {/* Head with subtle mouse-tracking parallax */}
        <motion.g style={{ x: headX, y: headY }}>
          {/* Hair back cap */}
          <path
            d="M142 118 C140 80 162 66 180 66 C198 66 220 80 218 118 C218 138 206 146 206 146 L154 146 C154 146 142 138 142 118 Z"
            fill="#1B161E"
          />

          {/* Ears + small gold/accent earrings */}
          <circle cx="144" cy="116" r="7.5" fill="#C28660" />
          <circle cx="216" cy="116" r="7.5" fill="#C28660" />
          <circle cx="144" cy="122" r="2.6" style={{ fill: "var(--accent-primary)" }} />
          <circle cx="216" cy="122" r="2.6" style={{ fill: "var(--accent-primary)" }} />

          {/* Face oval */}
          <ellipse cx="180" cy="116" rx="33" ry="37" fill="#C98E68" />

          {/* Swept side-part dark hair bangs */}
          <path
            d="M147 109 C150 86 168 74 186 76 C203 78 214 92 214 112 C202 96 190 92 174 96 C162 99 154 106 147 109 Z"
            fill="#1F1921"
          />
          {/* Subtle glossy hair arc */}
          <path
            d="M164 82 C176 76 190 77 198 84"
            stroke="#3C3142"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Eyebrows */}
          <path d="M160 105 Q167 101 173 105" stroke="#1F1921" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M187 105 Q193 101 200 105" stroke="#1F1921" strokeWidth="2.4" strokeLinecap="round" />

          {/* Expressive eyes with subtle pointer tracking */}
          <motion.g style={{ x: eyeX, y: eyeY }}>
            {/* Left eye */}
            <ellipse cx="167" cy="115" rx="4.6" ry="5" fill="#1F1921" />
            <circle cx="168.5" cy="113.2" r="1.6" fill="#FFFFFF" />
            {/* Right eye */}
            <ellipse cx="193" cy="115" rx="4.6" ry="5" fill="#1F1921" />
            <circle cx="194.5" cy="113.2" r="1.6" fill="#FFFFFF" />
          </motion.g>

          {/* Subtle tiny bindi accent */}
          <circle cx="180" cy="106" r="1.7" style={{ fill: "var(--accent-primary)" }} />

          {/* Soft cheek blush */}
          <ellipse cx="158" cy="126" rx="5.5" ry="3" fill="#E67A6E" opacity="0.32" />
          <ellipse cx="202" cy="126" rx="5.5" ry="3" fill="#E67A6E" opacity="0.32" />

          {/* Gentle nose & warm smile */}
          <path d="M180 119 Q182 125 178.5 127" stroke="#A66B47" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M170 133 Q180 142 190 133"
            stroke="#733928"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Sleek Studio Desk surface */}
        <rect x="26" y="236" width="308" height="10" rx="5" fill="#3B313C" />
        <rect
          x="36"
          y="246"
          width="288"
          height="54"
          fill="#261F28"
          opacity="0.7"
        />
        {/* Accent desk edge highlight */}
        <line
          x1="36"
          y1="236"
          x2="324"
          y2="236"
          style={{ stroke: "var(--accent-primary)" }}
          strokeWidth="1.5"
          opacity="0.65"
        />

        {/* Warm coffee mug on desk right */}
        <g transform="translate(274, 208)">
          {/* Rising steam wisps */}
          <motion.path
            d="M7 -4 Q11 -11 7 -17"
            stroke="var(--on-secondary)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
            animate={{ y: [0, -4, 0], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M14 -2 Q18 -9 14 -15"
            stroke="var(--on-secondary)"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.35"
            animate={{ y: [0, -4, 0], opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 2.6, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d="M22 8 C28 8 28 20 22 20"
            style={{ stroke: "var(--on-secondary)" }}
            strokeWidth="3"
            fill="none"
          />
          <rect x="0" y="0" width="23" height="28" rx="4" style={{ fill: "var(--on-secondary)" }} />
          <rect x="3" y="10" width="17" height="6" rx="2" style={{ fill: "var(--accent-primary)" }} opacity="0.8" />
        </g>

        {/* Open brushed-aluminum laptop (centered foreground) */}
        <g>
          {/* Laptop glow cast on desk */}
          <ellipse
            cx="180"
            cy="238"
            rx="72"
            ry="6"
            style={{ fill: "var(--accent-primary)" }}
            opacity="0.22"
          />
          {/* Lid exterior frame */}
          <rect x="116" y="166" width="128" height="72" rx="8" fill="url(#laptopMetal)" />
          {/* Inner glowing screen */}
          <rect x="122" y="172" width="116" height="58" rx="4" fill="url(#screenGlow)" />
          {/* Window dots */}
          <circle cx="131" cy="180" r="2.2" style={{ fill: "var(--accent-primary)" }} />
          <circle cx="139" cy="180" r="2.2" style={{ fill: "var(--on-secondary)" }} opacity="0.55" />
          <circle cx="147" cy="180" r="2.2" style={{ fill: "var(--on-secondary)" }} opacity="0.3" />

          {/* Glowing Coral/Gold code lines */}
          <rect x="131" y="191" width="38" height="3.2" rx="1.6" style={{ fill: "var(--accent-primary)" }} />
          <rect x="174" y="191" width="24" height="3.2" rx="1.6" style={{ fill: "var(--on-secondary)" }} opacity="0.45" />
          <rect x="138" y="200" width="52" height="3.2" rx="1.6" style={{ fill: "var(--on-secondary)" }} opacity="0.55" />
          <rect x="138" y="209" width="28" height="3.2" rx="1.6" style={{ fill: "var(--accent-primary)" }} opacity="0.85" />
          <rect x="170" y="209" width="40" height="3.2" rx="1.6" style={{ fill: "var(--on-secondary)" }} opacity="0.35" />

          {/* Gently pulsing typing indicator dots on laptop screen */}
          {[0, 1, 2].map((dotIdx) => (
            <motion.circle
              key={dotIdx}
              cx={134 + dotIdx * 9}
              cy={221}
              r="2.2"
              style={{ fill: "var(--accent-primary)" }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: dotIdx * 0.22,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Aluminum base lip */}
          <path d="M104 236 H256 L248 244 H112 Z" fill="url(#laptopMetal)" />
        </g>
      </svg>

      {/* Subtle replay trigger badge */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          replayWave();
        }}
        className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-onSecondary/20 bg-forestDeep/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[9.5px] font-medium text-onSecondary/90 hover:border-coral hover:text-coral transition-colors"
      >
        👋 Wave Again
      </button>
    </div>
  );
}
