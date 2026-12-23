import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export default function DeveloperAvatar() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { amount: 0.4, once: true });
  const [waveKey, setWaveKey] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [blinking, setBlinking] = useState(false);

  // Trigger wave + speech bubble on scroll into view
  useEffect(() => {
    if (!inView) return;
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  }, [inView]);

  // Natural periodic eye blink every ~3.5 seconds
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let timer = 0;
    const scheduleBlink = () => {
      timer = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 150);
      }, 3400 + Math.random() * 900);
    };
    scheduleBlink();
    return () => window.clearTimeout(timer);
  }, []);

  const replayWave = () => {
    setWaveKey((k) => k + 1);
    setShowBubble(true);
  };

  // Smooth global cursor tracking for eye pupils & head tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 20 });
  const sy = useSpring(my, { stiffness: 170, damping: 20 });

  const pupilX = useTransform(sx, [-0.5, 0.5], [-3.2, 3.2]);
  const pupilY = useTransform(sy, [-0.5, 0.5], [-2.2, 2.2]);
  const headTilt = useTransform(sx, [-0.5, 0.5], [-5, 5]);
  const headShiftX = useTransform(sx, [-0.5, 0.5], [-2, 2]);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const onMove = (e: MouseEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.34;
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - cx) / Math.max(window.innerWidth * 0.55, 1)));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - cy) / Math.max(window.innerHeight * 0.55, 1)));
      mx.set(nx);
      my.set(ny);
    };

    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mx, my]);

  return (
    <div
      ref={cardRef}
      onClick={replayWave}
      onMouseEnter={replayWave}
      role="button"
      tabIndex={0}
      aria-label="Interactive Priyanka avatar — click or hover to wave"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          replayWave();
        }
      }}
      className="group relative w-full h-full min-h-[300px] max-h-[380px] rounded-2xl overflow-hidden border border-[#FF7F50]/35 bg-[#1B3026] select-none cursor-pointer flex items-center justify-center shadow-[0_20px_48px_-20px_rgba(0,0,0,0.45)]"
    >
      {/* Lush studio glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(255, 127, 80, 0.2) 0%, rgba(45, 73, 59, 0.55) 45%, #16261E 100%)",
        }}
      />

      {/* Soft bokeh floral dots matching cozy outdoor garden vibe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-6 h-10 w-10 rounded-full blur-md opacity-45"
        style={{ background: "#E888A8" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-5 h-8 w-8 rounded-full blur-md opacity-40"
        style={{ background: "#E888A8" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-5 h-16 w-16 rounded-full blur-xl opacity-25"
        style={{ background: "#F3BF4C" }}
      />

      {/* Floating high-contrast speech pill */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            key={`bubble-${waveKey}`}
            initial={{ opacity: 0, y: 10, scale: 0.86 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="absolute top-3 left-3 right-3 mx-auto w-fit z-20 inline-flex items-center gap-1.5 rounded-full border border-[#FF7F50] bg-[#1B3026]/95 px-3 py-1.5 font-mono text-[10px] font-semibold text-[#F3EADB] shadow-[0_8px_22px_-6px_rgba(0,0,0,0.45)] whitespace-nowrap"
          >
            <span>Hii!</span>
            <motion.span
              key={`emoji-${waveKey}`}
              aria-hidden="true"
              className="inline-block origin-[70%_70%] text-sm leading-none"
              animate={waveKey > 0 ? { rotate: [0, 22, -12, 20, -8, 0] } : { rotate: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            >
              👋
            </motion.span>
            <span>Welcome to my workspace</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pure Vector Pixar-Cute Sticker Character */}
      <svg
        viewBox="0 0 320 350"
        fill="none"
        className="relative z-10 w-full h-full max-w-[320px] pt-7"
        aria-hidden="true"
      >
        <defs>
          {/* Crisp white sticker die-cut outline + soft drop shadow */}
          <filter id="stickerOutline" x="-16%" y="-10%" width="132%" height="122%">
            <feMorphology in="SourceAlpha" result="expanded" operator="dilate" radius="4.5" />
            <feFlood floodColor="#FFFFFF" result="white" />
            <feComposite in="white" in2="expanded" operator="in" result="outline" />
            <feDropShadow in="outline" dx="0" dy="6" stdDeviation="6" floodColor="#0A140F" floodOpacity="0.45" result="shadowed" />
            <feMerge>
              <feMergeNode in="shadowed" />
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="pinkKnit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F09AB8" />
            <stop offset="100%" stopColor="#D97395" />
          </linearGradient>

          <linearGradient id="charcoalPants" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2A2D36" />
            <stop offset="100%" stopColor="#181A20" />
          </linearGradient>

          <radialGradient id="skinShade" cx="50%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#D49674" />
            <stop offset="70%" stopColor="#C68663" />
            <stop offset="100%" stopColor="#B37250" />
          </radialGradient>

          <clipPath id="leftIrisClip">
            <ellipse cx="145" cy="108" rx="10.5" ry="11.5" />
          </clipPath>
          <clipPath id="rightIrisClip">
            <ellipse cx="183" cy="106" rx="10.5" ry="11.5" />
          </clipPath>
        </defs>

        {/* Floating hand-drawn white hearts & sparkles */}
        <motion.path
          d="M52 132 C46 123 33 128 38 140 C42 148 52 154 52 154 C52 154 62 148 66 140 C71 128 58 123 52 132 Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.9"
          animate={{ y: [0, -5, 0], rotate: [-4, 2, -4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M258 118 C254 112 246 115 249 123 C252 128 258 132 258 132 C258 132 264 128 267 123 C270 115 262 112 258 118 Z"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.88"
          animate={{ y: [0, -4, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Hand-drawn doodle accent ticks */}
        <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85">
          <path d="M228 66 L239 59" />
          <path d="M232 76 L246 74" />
          <path d="M230 86 L240 90" />
          <path d="M222 266 Q226 276 221 286" opacity="0.7" />
          <path d="M106 294 Q102 304 106 314" opacity="0.7" />
        </g>

        {/* Ground shadow under sneakers */}
        <ellipse cx="164" cy="326" rx="52" ry="7" fill="#0B1610" opacity="0.55" />

        {/* === CHARACTER WITH WHITE STICKER DIE-CUT CONTOUR === */}
        <g filter="url(#stickerOutline)">
          {/* Voluminous curly dark-brown/black high ponytail cascading behind shoulder */}
          <g fill="#1C1618">
            <circle cx="114" cy="82" r="24" />
            <circle cx="98" cy="108" r="25" />
            <circle cx="90" cy="138" r="24" />
            <circle cx="88" cy="164" r="21" />
            <circle cx="98" cy="184" r="19" />
            <circle cx="112" cy="196" r="16" />
            <circle cx="122" cy="144" r="22" />
            <circle cx="118" cy="172" r="20" />
          </g>
          {/* Soft warm highlight curls */}
          <g stroke="#3A2D31" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.8">
            <path d="M108 74 C96 76 92 90 100 98" />
            <path d="M90 104 C80 112 80 126 90 132" />
            <path d="M84 140 C78 150 80 162 90 166" />
            <path d="M96 176 C96 186 104 192 112 188" />
          </g>

          {/* Back legs / tailored charcoal-black ankle pants (cute crossed-ankle stance) */}
          <path
            d="M138 202 L162 204 L176 296 L154 298 Z"
            fill="url(#charcoalPants)"
          />
          <path
            d="M158 202 L192 202 L182 296 L158 296 Z"
            fill="url(#charcoalPants)"
          />
          {/* Cuffed hems */}
          <rect x="150" y="290" width="27" height="9" rx="3" fill="#2A2D36" transform="rotate(-4 163 294)" />
          <rect x="132" y="292" width="26" height="9" rx="3" fill="#22252D" transform="rotate(8 145 296)" />

          {/* Left sneaker (slightly raised/tilted crossed behind) */}
          <g transform="translate(122, 294) rotate(12)">
            <rect x="0" y="14" width="38" height="14" rx="6" fill="#F8FAFC" />
            <path d="M4 14 C8 4 22 4 30 14 Z" fill="#F8FAFC" />
            <rect x="0" y="24" width="38" height="5" rx="2.5" fill="#E2E8F0" />
            <path d="M12 11 L20 12 M14 14 L22 15" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Right sneaker (planted firmly forward) */}
          <g transform="translate(152, 298)">
            <rect x="0" y="12" width="44" height="14" rx="6" fill="#F8FAFC" />
            <path d="M4 12 C8 2 24 2 34 12 Z" fill="#F8FAFC" />
            <rect x="0" y="22" width="44" height="5" rx="2.5" fill="#E2E8F0" />
            <path d="M14 9 L24 10 M16 12 L26 13" stroke="#CBD5E1" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Left arm resting comfortably on hip */}
          <g>
            <path
              d="M138 158 C122 162 112 178 118 196 C122 206 134 208 142 204 L144 192 C136 194 132 190 132 182 C132 174 138 168 144 166 Z"
              fill="#C68663"
            />
            {/* Pink left short sleeve */}
            <path d="M138 152 C126 154 120 164 122 174 L140 172 Z" fill="url(#pinkKnit)" />
            {/* Hand resting on hip */}
            <ellipse cx="143" cy="199" rx="9" ry="7.5" fill="#C68663" />
          </g>

          {/* Torso — textured pastel-pink short-sleeve top */}
          <path
            d="M138 150 C142 146 184 146 188 150 L194 204 C178 210 148 210 132 204 Z"
            fill="url(#pinkKnit)"
          />
          {/* Subtle rib knit texture lines */}
          <g stroke="#FFFFFF" strokeWidth="1" opacity="0.2">
            <line x1="146" y1="158" x2="144" y2="202" />
            <line x1="156" y1="156" x2="155" y2="204" />
            <line x1="166" y1="156" x2="166" y2="204" />
            <line x1="176" y1="156" x2="177" y2="204" />
          </g>
          {/* Neckline scoop */}
          <path d="M150 149 Q163 160 176 149" fill="#B87654" />
          {/* Tiny silver heart pendant necklace */}
          <path
            d="M152 151 Q163 168 174 151"
            stroke="#E2E8F0"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M163 166 C161 163 158 164 159.5 167.5 C160.5 169.5 163 171 163 171 C163 171 165.5 169.5 166.5 167.5 C168 164 165 163 163 166 Z"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="0.6"
          />

          {/* Articulated Right Arm & Hand — waves on scroll/click/hover! */}
          <motion.g
            key={`arm-${waveKey}`}
            style={{ transformOrigin: "188px 158px" }}
            initial={{ rotate: 0 }}
            animate={
              waveKey > 0
                ? { rotate: [0, -24, 14, -20, 10, 0] }
                : { rotate: 0 }
            }
            transition={{
              duration: 1.3,
              ease: "easeInOut",
              times: [0, 0.2, 0.42, 0.64, 0.84, 1],
            }}
          >
            {/* Right short sleeve */}
            <path d="M186 150 C200 152 206 162 202 172 L184 169 Z" fill="url(#pinkKnit)" />
            {/* Raised upper arm & forearm */}
            <path
              d="M196 158 C216 156 226 142 232 122 L248 128 C242 156 224 176 194 174 Z"
              fill="#C68663"
            />
            {/* Waving open palm & cute fingers */}
            <g transform="translate(232, 92) rotate(12)">
              <ellipse cx="11" cy="18" rx="10" ry="11.5" fill="#C68663" />
              <rect x="2" y="2" width="4.4" height="14" rx="2.2" fill="#C68663" />
              <rect x="7.8" y="-2" width="4.5" height="16" rx="2.25" fill="#C68663" />
              <rect x="13.5" y="0" width="4.4" height="15" rx="2.2" fill="#C68663" />
              <rect x="19" y="7" width="4" height="11" rx="2" fill="#C68663" transform="rotate(26 19 7)" />
            </g>
          </motion.g>

          {/* Neck */}
          <rect x="154" y="132" width="19" height="22" rx="9" fill="#B87654" />

          {/* === HEAD WITH LIVE CURSOR TILT & EYE-TRACKING === */}
          <motion.g
            style={{
              rotate: headTilt,
              x: headShiftX,
              transformOrigin: "163px 136px",
            }}
          >
            {/* Outer curly hair framing face */}
            <circle cx="163" cy="92" r="46" fill="#1C1618" />
            <circle cx="122" cy="84" r="16" fill="#1C1618" />
            <circle cx="198" cy="82" r="14" fill="#1C1618" />
            <circle cx="144" cy="54" r="17" fill="#1C1618" />
            <circle cx="176" cy="52" r="16" fill="#1C1618" />

            {/* Ears + tiny stud earrings */}
            <circle cx="122" cy="112" r="9" fill="#C68663" />
            <circle cx="204" cy="108" r="8.5" fill="#C68663" />
            <circle cx="122" cy="118" r="2.5" fill="#F8FAFC" />
            <circle cx="204" cy="114" r="2.5" fill="#F8FAFC" />

            {/* Rounded Pixar-cute face shape */}
            <ellipse cx="163" cy="105" rx="40" ry="39" fill="url(#skinShade)" />

            {/* Swept dark curly bangs across forehead */}
            <path
              d="M123 94 C126 68 148 56 170 60 C188 63 200 78 202 96 C188 80 174 74 156 80 C142 84 132 90 123 94 Z"
              fill="#1C1618"
            />
            <path
              d="M144 66 C158 60 174 62 184 70"
              stroke="#3D2E33"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Expressive dark eyebrows */}
            <path d="M134 91 Q145 84 155 90" stroke="#1C1618" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M172 89 Q183 82 193 89" stroke="#1C1618" strokeWidth="3.2" strokeLinecap="round" />

            {/* BIG PIXAR-CUTE EYES WITH LIVE CURSOR PUPIL TRACKING + BLINK */}
            <motion.g
              animate={{ scaleY: blinking ? 0.08 : 1 }}
              transition={{ duration: 0.09 }}
              style={{ transformOrigin: "164px 107px" }}
            >
              {/* Left eye sclera */}
              <ellipse cx="145" cy="108" rx="12" ry="12.5" fill="#FFFFFF" />
              <g clipPath="url(#leftIrisClip)">
                {/* Dark brown iris tracking pointer */}
                <motion.g style={{ x: pupilX, y: pupilY }}>
                  <circle cx="145" cy="108" r="9.2" fill="#3A2116" />
                  <circle cx="145" cy="108" r="5.6" fill="#120A07" />
                  <circle cx="141.5" cy="104" r="3" fill="#FFFFFF" />
                  <circle cx="148.5" cy="112" r="1.4" fill="#FFFFFF" opacity="0.85" />
                </motion.g>
              </g>
              {/* Soft upper lash arc */}
              <path d="M133 105 Q145 92 157 104" stroke="#1C1618" strokeWidth="3.4" strokeLinecap="round" fill="none" />

              {/* Right eye sclera */}
              <ellipse cx="183" cy="106" rx="12" ry="12.5" fill="#FFFFFF" />
              <g clipPath="url(#rightIrisClip)">
                {/* Dark brown iris tracking pointer */}
                <motion.g style={{ x: pupilX, y: pupilY }}>
                  <circle cx="183" cy="106" r="9.2" fill="#3A2116" />
                  <circle cx="183" cy="106" r="5.6" fill="#120A07" />
                  <circle cx="179.5" cy="102" r="3" fill="#FFFFFF" />
                  <circle cx="186.5" cy="110" r="1.4" fill="#FFFFFF" opacity="0.85" />
                </motion.g>
              </g>
              <path d="M171 103 Q183 90 195 102" stroke="#1C1618" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            </motion.g>

            {/* Rosy cheek blush */}
            <ellipse cx="136" cy="121" rx="7.5" ry="4" fill="#E88B84" opacity="0.48" />
            <ellipse cx="192" cy="119" rx="7.5" ry="4" fill="#E88B84" opacity="0.48" />

            {/* Cute button nose */}
            <path d="M164 114 Q167 120 162 122" stroke="#9F6142" strokeWidth="1.9" strokeLinecap="round" fill="none" />

            {/* Gentle confident smile */}
            <path
              d="M153 128 Q165 137 177 126"
              stroke="#7A3C2B"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </motion.g>
        </g>
      </svg>

      {/* Replay wave badge */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          replayWave();
        }}
        className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-[#FF7F50]/60 bg-[#1B3026]/92 backdrop-blur-sm px-2.5 py-1 font-mono text-[9.5px] font-medium text-[#F3EADB] hover:bg-[#FF7F50] hover:text-[#1A2B22] transition-colors"
      >
        👋 Wave
      </button>
    </div>
  );
}
