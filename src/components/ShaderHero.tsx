import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, Download, Layers, BookOpen, GraduationCap } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";
import { CornerBrackets } from "./GeometricMarks";

interface ShaderHeroProps {
  onNavigate: (href: string) => void;
}

// Soft sunlit silk-wave contours in Warm Cream (#F3EADB), Forest Green (#2D493B), and Coral (#FF7F50)
const SILK_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const SILK_FRAGMENT = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  float contourWave(vec2 uv, float t) {
    float w = sin(uv.x * 3.8 + t * 0.25 + sin(uv.y * 2.9 - t * 0.2) * 1.15);
    w += 0.55 * cos(uv.y * 4.4 - t * 0.22 + sin(uv.x * 3.2 + t * 0.18) * 1.05);
    return w * 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 m = uMouse;
    float d = distance(uv, m);
    float ripple = sin(d * 8.0 - uTime * 0.9) * exp(-d * 2.8) * 0.18;

    float w1 = contourWave(uv + vec2(ripple), uTime);
    float w2 = contourWave(uv * 1.35 + vec2(0.4, -0.25), uTime * 0.85);
    float lines = smoothstep(0.06, 0.012, abs(fract((w1 + w2 * 0.5) * 2.8) - 0.5));

    vec3 cream = vec3(0.953, 0.918, 0.859);     // #F3EADB
    vec3 alabaster = vec3(0.980, 0.965, 0.933); // #FAF6EE
    vec3 forest = vec3(0.176, 0.286, 0.231);    // #2D493B
    vec3 coral = vec3(1.000, 0.498, 0.314);     // #FF7F50

    vec3 col = mix(cream, alabaster, smoothstep(-0.6, 0.7, w1));
    // Soft forest botanical wash on edges
    float forestWash = smoothstep(0.2, 0.95, uv.x * 0.55 + (1.0 - uv.y) * 0.45);
    col = mix(col, mix(cream, forest, 0.09), forestWash);

    // Subtle sunlit coral wash near pointer
    float coralWash = exp(-d * 2.4) * 0.16;
    col = mix(col, coral, coralWash);

    // Delicate topographic silk contour lines
    col = mix(col, mix(forest, coral, smoothstep(-0.3, 0.6, w2)), lines * 0.14);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function ShaderHero({ onNavigate }: ShaderHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);

  // GSAP entrance reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".bot-hero-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Dynamically import Three.js custom GLSL shader on desktop (>= 768px) only
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timerId: number | undefined;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !canvasHostRef.current) return;

        const targetHost = canvasHostRef.current;
        const w = Math.max(targetHost.clientWidth, 1);
        const h = Math.max(targetHost.clientHeight, 1);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        targetHost.appendChild(renderer.domElement);

        const onContextLost = (e: Event) => e.preventDefault();
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        const uniforms = {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.65, 0.52) },
        };

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
          vertexShader: SILK_VERTEX,
          fragmentShader: SILK_FRAGMENT,
          uniforms,
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const targetMouse = new THREE.Vector2(0.65, 0.52);

        const onPointerMove = (e: PointerEvent) => {
          targetMouse.x = e.clientX / window.innerWidth;
          targetMouse.y = 1 - e.clientY / window.innerHeight;
        };

        const onResize = () => {
          if (!canvasHostRef.current) return;
          const nw = Math.max(canvasHostRef.current.clientWidth, 1);
          const nh = Math.max(canvasHostRef.current.clientHeight, 1);
          renderer.setSize(nw, nh);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        const clock = new THREE.Clock();
        let rafId = 0;

        const animate = () => {
          if (cancelled) return;
          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uMouse.value.lerp(targetMouse, 0.04);
          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(animate);
        };

        animate();

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost, false);
          scene.remove(mesh);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === targetHost) {
            targetHost.removeChild(renderer.domElement);
          }
        };
      } catch {
        // Graceful fallback: CSS aura stays visible
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(init, { timeout: 700 });
    } else {
      timerId = window.setTimeout(init, 200);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
      cleanup?.();
    };
  }, []);

  // Subtle 3D portrait tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 160, damping: 20 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 160, damping: 20 });

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-[96px] pb-14 border-b border-hairline"
    >
      {/* Mobile / pre-WebGL sunlit cream aura fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 58% at 78% 36%, rgba(255,127,80,0.16), transparent 62%), radial-gradient(ellipse 65% 60% at 18% 72%, rgba(45,73,59,0.11), transparent 64%), #F3EADB",
        }}
      />

      {/* Lazy-mounted Three.js sunlit silk-wave GLSL contour canvas */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10 my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <div className="bot-hero-reveal inline-flex items-center gap-2.5 rounded-full border border-hairline bg-alabaster/90 backdrop-blur-sm px-4 py-1.5 mb-5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-coral" />
              </span>
              <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.08em] text-forest">
                {IDENTITY.status}
              </span>
            </div>

            <p className="bot-hero-reveal font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.12em] text-forestMuted mb-4">
              {IDENTITY.roles}
            </p>

            <h1 className="bot-hero-reveal font-serif font-normal tracking-[-0.025em] leading-[1.03] text-[clamp(2.8rem,6vw,5.25rem)] text-forest">
              {IDENTITY.name}{" "}
              <span className="block">
                crafting{" "}
                <em className="italic text-coralDeep">scalable web</em> &amp;{" "}
                <em className="italic">deep learning</em> systems.
              </span>
            </h1>

            <p className="bot-hero-reveal mt-6 max-w-[56ch] text-[16px] md:text-[17px] leading-[1.68] text-bodyInk/85">
              MCA student (2025&ndash;2027), MERN Stack Developer, C++ Tutor at
              Cybernaut Ed Tech, and ISBN-published researcher turning complex
              engineering into calm, dependable web products.
            </p>

            <div className="bot-hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#work");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-cream hover:bg-forestDeep transition-colors whitespace-nowrap"
              >
                Explore Selected Work <ArrowDownRight size={15} className="text-coral" aria-hidden="true" />
              </a>

              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-alabaster px-6 py-3.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-forest hover:border-coral hover:bg-coral hover:text-forestDeep transition-colors whitespace-nowrap"
              >
                <Download size={14} aria-hidden="true" /> Resume
              </a>
            </div>
          </div>

          {/* Framed Portrait with Custom SVG Corner Brackets */}
          <div className="bot-hero-reveal lg:col-span-5 flex justify-center lg:justify-end">
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              style={{ perspective: 1100 }}
              className="relative w-full max-w-[330px] sm:max-w-[360px]"
            >
              <motion.figure
                style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
                className="relative rounded-2xl border border-hairline bg-alabaster p-3 shadow-[0_24px_60px_-24px_rgba(45,73,59,0.28)]"
              >
                <CornerBrackets color="#FF7F50" />
                <div className="overflow-hidden rounded-xl aspect-[4/5] bg-cream">
                  <img
                    src={IDENTITY.portrait}
                    alt="Portrait of Priyanka Pandiyan"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 px-1 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.1em] text-forestMuted">
                  <span>Fig. 01 &mdash; Coimbatore</span>
                  <span className="text-coralDeep font-medium">MCA &rsquo;27</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>

        {/* 3 Signature Bento Cards: Forest Green, Coral, Alabaster Cream */}
        <div className="bot-hero-reveal mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {/* Card 1: Deep Forest Green (#2D493B) with Cream text */}
          <div className="rounded-2xl bg-forest text-cream p-6 md:p-7 flex items-end justify-between gap-4 border border-forest shadow-[0_18px_40px_-24px_rgba(27,46,36,0.55)]">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-cream/75 block mb-2">
                Shipped Portfolio
              </span>
              <strong className="font-serif font-normal text-5xl leading-none block">
                10+
              </strong>
              <span className="text-sm text-cream/90 mt-1.5 block">
                Deployed Full-Stack Builds
              </span>
            </div>
            <Layers size={28} className="text-coral shrink-0" aria-hidden="true" />
          </div>

          {/* Card 2: Warm Coral (#FF7F50) with Dark Forest (#1A2B22) text */}
          <div className="rounded-2xl bg-coral text-coralInk p-6 md:p-7 flex items-end justify-between gap-4 border border-coralInk/10 shadow-[0_18px_40px_-24px_rgba(255,127,80,0.45)]">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-coralInk/80 block mb-2">
                Published Research
              </span>
              <strong className="font-serif font-normal text-5xl leading-none block">
                01
              </strong>
              <span className="text-sm font-semibold text-coralInk mt-1.5 block">
                ISBN Published Research
              </span>
              <span className="font-mono text-[10.5px] text-coralInk/80 mt-0.5 block">
                978-93-90084-81-4
              </span>
            </div>
            <BookOpen size={28} className="text-coralInk shrink-0" aria-hidden="true" />
          </div>

          {/* Card 3: Crisp Cream (#FAF6EE) with Forest Green border */}
          <div className="rounded-2xl bg-alabaster/95 text-forest p-6 md:p-7 flex items-end justify-between gap-4 border border-forest/35 shadow-[0_14px_34px_-24px_rgba(45,73,59,0.28)]">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-forestMuted block mb-2">
                Academic Track
              </span>
              <strong className="font-serif font-normal text-5xl leading-none block">
                8.5
              </strong>
              <span className="text-sm font-medium text-bodyInk mt-1.5 block">
                BCA CGPA &bull; MCA 2027
              </span>
            </div>
            <GraduationCap size={28} className="text-coralDeep shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
