import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { IDENTITY } from "../data/portfolioData";

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 10.0 - uTime * 2.2) * exp(-dist * 3.0) * 0.28;
    float wave1 = sin(pos.x * 1.45 + uTime * 0.55) * cos(pos.y * 1.1 + uTime * 0.4) * 0.34;
    float wave2 = sin((pos.x * 0.8 - pos.y * 1.3) + uTime * 0.35 + uVelocity * 0.015) * 0.22;
    pos.z += wave1 + wave2 + ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;

  float silkFold(vec2 uv, float t) {
    float f = sin(uv.x * 5.2 + t * 0.35 + sin(uv.y * 3.8 - t * 0.28) * 1.4);
    f += 0.5 * cos(uv.y * 6.5 - t * 0.4 + sin(uv.x * 4.1 + t * 0.25) * 1.2);
    return f * 0.5;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.8 + clamp(abs(uVelocity) * 0.008, 0.0, 1.2);
    float n1 = silkFold(uv, t);
    float n2 = silkFold(uv + vec2(0.18, -0.12), t * 1.15);
    float ridge = smoothstep(0.1, 0.95, abs(n1 - n2));
    float sheen = pow(max(0.0, 1.0 - abs(n1)), 4.0);

    float mDist = distance(uv, uMouse);
    float glow = exp(-mDist * 3.2);

    vec3 velvet = vec3(0.027, 0.027, 0.035);
    vec3 charcoal = vec3(0.075, 0.070, 0.078);
    vec3 amber = vec3(1.0, 0.231, 0.0);
    vec3 bone = vec3(0.949, 0.937, 0.914);

    vec3 col = mix(velvet, charcoal, ridge * 0.9);
    col += amber * sheen * (0.09 + glow * 0.24);
    col += bone * pow(ridge, 5.0) * 0.06;

    float vig = smoothstep(1.25, 0.2, distance(uv, vec2(0.5, 0.45)));
    col = mix(velvet, col, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function ShaderHero({ ready, velocityRef, onNavigate }) {
  const canvasHostRef = useRef(null);

  // Dynamically import Three.js after requestIdleCallback on desktop (>= 768px) only
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    if (window.innerWidth < 768) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let idleId;
    let timeoutId;
    let cleanupShader = null;

    const initShader = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !canvasHostRef.current) return;

        const targetHost = canvasHostRef.current;
        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(Math.max(targetHost.clientWidth, 1), Math.max(targetHost.clientHeight, 1));
        renderer.setClearColor(0x070709, 1);
        targetHost.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          42,
          Math.max(targetHost.clientWidth, 1) / Math.max(targetHost.clientHeight, 1),
          0.1,
          100
        );
        camera.position.z = 5.2;

        const uniforms = {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uVelocity: { value: 0 },
        };

        const geometry = new THREE.PlaneGeometry(14, 9, 88, 56);
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          wireframe: false,
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = -0.22;
        scene.add(mesh);

        const targetMouse = new THREE.Vector2(0.5, 0.5);

        const onPointerMove = (e) => {
          targetMouse.x = e.clientX / window.innerWidth;
          targetMouse.y = 1 - e.clientY / window.innerHeight;
        };

        const onResize = () => {
          if (!canvasHostRef.current) return;
          const w = Math.max(canvasHostRef.current.clientWidth, 1);
          const h = Math.max(canvasHostRef.current.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        let rafId = 0;
        const clock = new THREE.Clock();

        const animate = () => {
          if (cancelled) return;
          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uMouse.value.lerp(targetMouse, 0.05);
          const vel = velocityRef?.current || 0;
          uniforms.uVelocity.value += (vel - uniforms.uVelocity.value) * 0.08;
          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(animate);
        };

        animate();

        cleanupShader = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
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
        // Graceful fallback: CSS ambient gradient remains visible
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(initShader, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(initShader, 250);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      cleanupShader?.();
    };
  }, [velocityRef]);

  // 3D mouse-tilt parallax for editorial portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const lineVariants = {
    hidden: { y: "110%", opacity: 0 },
    visible: (i) => ({
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.95,
        delay: 0.08 + i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-[104px] pb-10 md:pb-14 border-b border-hairline"
    >
      {/* Lightweight CSS ambient silk backdrop (instant on mobile & pre-WebGL desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 72% 38%, rgba(255,59,0,0.16), transparent 62%), radial-gradient(ellipse 65% 60% at 24% 62%, rgba(242,239,233,0.06), transparent 60%), linear-gradient(180deg, #070709 0%, #0D0B0C 52%, #070709 100%)",
        }}
      />

      {/* Dynamically mounted Three.js WebGL shader host (desktop >=768px only) */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Top status bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 flex flex-wrap items-center justify-between gap-4">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-velvet/60 backdrop-blur-sm px-4 py-1.5 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-bone"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
          {IDENTITY.status}
        </motion.span>

        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone hidden sm:inline">
          11.0168° N / 76.9558° E &mdash; {IDENTITY.edition}
        </span>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 my-auto py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Display Typography (8 cols) */}
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-6"
          >
            Priyanka Pandiyan &mdash; MCA Student (2025&ndash;2027)
          </motion.p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-[clamp(2.6rem,6.6vw,6.2rem)] text-bone">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                custom={0}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                Engineering
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                custom={1}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                <em className="font-serif italic font-normal text-amber tracking-[-0.01em] pr-2 md:pr-4">
                  Scalable
                </em>
                Web &amp;
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                custom={2}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                <em className="font-serif italic font-normal text-bone/90 tracking-[-0.01em] pr-2 md:pr-4">
                  Deep Learning
                </em>
                Systems.
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-bone/75">
              Full-stack MERN developer, C++ tutor, and published IoT security
              researcher turning complex ideas into fast, tactile web
              experiences.
            </p>

            <div className="flex items-center gap-6 shrink-0">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("#work");
                }}
                data-cursor="SCROLL ↓"
                className="font-mono text-[11px] uppercase tracking-[0.16em] bg-amber text-velvet px-6 py-3.5 font-semibold hover:bg-bone transition-colors"
              >
                Selected Work ↗
              </a>
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF ↗"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone border-b border-bone/40 hover:border-amber hover:text-amber pb-1 transition-colors"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Unboxed Editorial Portrait with 3D Mouse-Tilt Parallax (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 flex flex-col items-start lg:items-end"
        >
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
            style={{ perspective: 1000 }}
            className="w-full max-w-[330px]"
            data-cursor="HI ✦"
          >
            <motion.figure
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="w-full"
            >
              <div className="chromatic-img-wrap aspect-[4/5] w-full bg-velvet/80 border-b border-hairline">
                <img
                  src={IDENTITY.portrait}
                  alt="Portrait of Priyanka Pandiyan, Full-Stack MERN & Deep Learning Engineer"
                  width="720"
                  height="900"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover grayscale contrast-[1.08] hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
                <span>FIG. 01 &mdash; PORTRAIT</span>
                <span className="text-amber">COIMBATORE</span>
              </figcaption>
            </motion.figure>
          </div>
        </motion.div>
      </div>

      {/* Bottom hairline metrics strip (open typography, zero boxes) */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
        <div className="flex flex-wrap items-center gap-8 md:gap-12">
          <span>
            <strong className="text-bone font-semibold">10</strong> Shipped Builds
          </span>
          <span>
            <strong className="text-bone font-semibold">01</strong> ISBN Publication
          </span>
          <span>
            <strong className="text-amber font-semibold">8.5</strong> BCA CGPA
          </span>
        </div>
        <span className="hidden sm:inline text-bone/70">Scroll to explore ↓</span>
      </div>
    </section>
  );
}
