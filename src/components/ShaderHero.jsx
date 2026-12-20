import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, BookOpen, Code2, Cpu, FileText } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

const MESH_VERTEX = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float d = distance(uv, uMouse);
    float ripple = sin(d * 14.0 - uTime * 2.8) * exp(-d * 3.4) * 0.55;
    float w1 = sin(pos.x * 0.85 + uTime * 0.65) * cos(pos.y * 0.72 + uTime * 0.45) * 0.42;
    float w2 = sin((pos.x * 0.45 - pos.y * 0.9) + uTime * 0.48 + uVelocity * 0.025) * 0.28;
    float elev = w1 + w2 + ripple;
    pos.z += elev;
    vElevation = elev;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const MESH_FRAGMENT = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;

  void main() {
    vec3 indigo = vec3(0.388, 0.400, 0.945);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    float t = clamp((vElevation + 0.75) * 0.65, 0.0, 1.0);
    vec3 col = mix(indigo, cyan, t * (0.65 + 0.35 * sin(uTime * 0.4 + vUv.x * 3.14)));
    float edgeFade = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x)
                   * smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
    gl_FragColor = vec4(col, (0.08 + t * 0.16) * edgeFade);
  }
`;

const PARTICLES_VERTEX = `
  attribute float aPhase;
  varying float vAlpha;
  varying float vMix;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;

  void main() {
    vec3 pos = position;
    vec2 uv = (pos.xy + vec2(8.0, 4.5)) / vec2(16.0, 9.0);
    float d = distance(uv, uMouse);
    float ripple = sin(d * 14.0 - uTime * 2.8) * exp(-d * 3.2) * 0.65;
    float wave = sin(pos.x * 0.85 + uTime * 0.65) * cos(pos.y * 0.72 + uTime * 0.45) * 0.46;
    float drift = sin((pos.x * 0.45 - pos.y * 0.9) + uTime * 0.48 + uVelocity * 0.025) * 0.28;
    pos.z += wave + drift + ripple + sin(uTime * 0.9 + aPhase) * 0.08;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp((16.0 / -mvPos.z) * (0.85 + 0.35 * sin(uTime * 1.4 + aPhase)), 1.5, 4.5);
    vAlpha = clamp(0.28 + (pos.z + 0.6) * 0.38, 0.14, 0.88);
    vMix = clamp(0.5 + 0.5 * sin(pos.x * 0.4 + uTime * 0.5 + aPhase * 0.3), 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PARTICLES_FRAGMENT = `
  varying float vAlpha;
  varying float vMix;

  void main() {
    float r = distance(gl_PointCoord, vec2(0.5));
    if (r > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, r);
    vec3 indigo = vec3(0.388, 0.400, 0.945);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 col = mix(indigo, cyan, vMix);
    gl_FragColor = vec4(col, vAlpha * glow);
  }
`;

export default function ShaderHero({ velocityRef, onNavigate }) {
  const heroRef = useRef(null);
  const canvasHostRef = useRef(null);
  const countBuildsRef = useRef(null);
  const countPubRef = useRef(null);
  const countCgpaRef = useRef(null);

  // GSAP masked line-by-line headline reveal & animated count-up metrics
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        if (countBuildsRef.current) countBuildsRef.current.textContent = "10+";
        if (countPubRef.current) countPubRef.current.textContent = "01";
        if (countCgpaRef.current) countCgpaRef.current.textContent = "8.5";
        return;
      }

      gsap.from(".hero-reveal-line", {
        yPercent: 112,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: "power4.out",
        delay: 0.08,
      });

      gsap.from(".hero-fade-in", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.35,
      });

      const counters = { builds: 0, pub: 0, cgpa: 0 };
      gsap.to(counters, {
        builds: 10,
        pub: 1,
        cgpa: 8.5,
        duration: 1.5,
        delay: 0.45,
        ease: "power2.out",
        onUpdate: () => {
          if (countBuildsRef.current) {
            countBuildsRef.current.textContent = `${Math.round(counters.builds)}+`;
          }
          if (countPubRef.current) {
            countPubRef.current.textContent = String(Math.round(counters.pub)).padStart(2, "0");
          }
          if (countCgpaRef.current) {
            countCgpaRef.current.textContent = counters.cgpa.toFixed(1);
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Dynamically imported Three.js GLSL particle wave + undulating mesh (desktop >= 768px)
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    if (window.innerWidth < 768) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let idleId;
    let timeoutId;
    let cleanup = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !canvasHostRef.current) return;

        const targetHost = canvasHostRef.current;
        const w = Math.max(targetHost.clientWidth, 1);
        const h = Math.max(targetHost.clientHeight, 1);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        renderer.setClearColor(0x000000, 0);
        targetHost.appendChild(renderer.domElement);

        const onContextLost = (e) => e.preventDefault();
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 100);
        camera.position.set(0, -1.6, 8.2);
        camera.lookAt(0, 0, 0);

        const waveGroup = new THREE.Group();
        waveGroup.rotation.x = -0.82;
        waveGroup.position.y = -0.85;
        scene.add(waveGroup);

        const uniforms = {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uVelocity: { value: 0 },
        };

        // Undulating GLSL wireframe shader mesh
        const meshGeo = new THREE.PlaneGeometry(16, 9, 64, 36);
        const meshMat = new THREE.ShaderMaterial({
          vertexShader: MESH_VERTEX,
          fragmentShader: MESH_FRAGMENT,
          uniforms,
          wireframe: true,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const waveMesh = new THREE.Mesh(meshGeo, meshMat);
        waveGroup.add(waveMesh);

        // Floating GLSL particle wave field aligned to mesh
        const cols = 48;
        const rows = 28;
        const count = cols * rows;
        const positions = new Float32Array(count * 3);
        const phases = new Float32Array(count);

        let idx = 0;
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            positions[idx * 3] = (i / (cols - 1) - 0.5) * 16;
            positions[idx * 3 + 1] = (j / (rows - 1) - 0.5) * 9;
            positions[idx * 3 + 2] = 0.08;
            phases[idx] = Math.random() * Math.PI * 2;
            idx++;
          }
        }

        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        pGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

        const pMat = new THREE.ShaderMaterial({
          vertexShader: PARTICLES_VERTEX,
          fragmentShader: PARTICLES_FRAGMENT,
          uniforms,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const particleField = new THREE.Points(pGeo, pMat);
        waveGroup.add(particleField);

        const targetMouse = new THREE.Vector2(0.5, 0.5);

        const onPointerMove = (e) => {
          targetMouse.x = e.clientX / window.innerWidth;
          targetMouse.y = 1 - e.clientY / window.innerHeight;
        };

        const onResize = () => {
          if (!canvasHostRef.current) return;
          const nw = Math.max(canvasHostRef.current.clientWidth, 1);
          const nh = Math.max(canvasHostRef.current.clientHeight, 1);
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        let rafId = 0;
        const clock = new THREE.Clock();

        const animate = () => {
          if (cancelled) return;
          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uMouse.value.lerp(targetMouse, 0.06);
          const vel = velocityRef?.current || 0;
          uniforms.uVelocity.value += (vel - uniforms.uVelocity.value) * 0.08;

          // Subtle dynamic tilt reacting to pointer & scroll velocity
          const tx = -0.82 + (uniforms.uMouse.value.y - 0.5) * 0.16;
          const ty = (uniforms.uMouse.value.x - 0.5) * 0.22;
          waveGroup.rotation.x += (tx - waveGroup.rotation.x) * 0.04;
          waveGroup.rotation.y += (ty - waveGroup.rotation.y) * 0.04;

          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(animate);
        };

        animate();

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost, false);
          waveGroup.remove(waveMesh, particleField);
          scene.remove(waveGroup);
          meshGeo.dispose();
          meshMat.dispose();
          pGeo.dispose();
          pMat.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === targetHost) {
            targetHost.removeChild(renderer.domElement);
          }
        };
      } catch {
        // Fallback aurora orbs remain visible
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(init, { timeout: 600 });
    } else {
      timeoutId = window.setTimeout(init, 180);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
      cleanup?.();
    };
  }, [velocityRef]);

  // 3D mouse-tilt physics for the portrait card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 18,
  });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 18,
  });

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-screen flex flex-col justify-between overflow-hidden pt-[104px] pb-12 border-b border-white/10"
    >
      {/* Interactive Three.js WebGL particle wave & shader mesh */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-85"
      />

      {/* Soft center-left readability veil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 68% at 24% 46%, rgba(5,5,8,0.58) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 my-auto py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Display Copy (7 cols) */}
        <div className="lg:col-span-7">
          <div className="hero-fade-in inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-white/[0.04] backdrop-blur-xl px-4 py-1.5 mb-7">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <span className="font-mono text-[10.5px] md:text-[11px] uppercase tracking-[0.12em] text-[#F4F5FA]">
              {IDENTITY.status}
            </span>
          </div>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[clamp(2.4rem,5.2vw,4.9rem)] text-[#F4F5FA]">
            <span className="block overflow-hidden pb-1.5 pr-4">
              <span className="hero-reveal-line block pr-4 text-[clamp(1rem,1.4vw,1.25rem)] font-mono font-medium uppercase tracking-[0.2em] text-cyan-300 mb-3">
                {IDENTITY.name}
              </span>
            </span>
            <span className="block overflow-hidden pb-1.5 pr-4">
              <span className="hero-reveal-line block pr-4">Crafting</span>
            </span>
            <span className="block overflow-hidden pb-2 pr-4">
              <span className="hero-reveal-line block pr-4 aurora-gradient-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Interactive Web
              </span>
            </span>
            <span className="block overflow-hidden pb-2 pr-4">
              <span className="hero-reveal-line block pr-4">
                &amp; Deep Learning{" "}
                <span className="whitespace-nowrap">Systems.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade-in mt-6 max-w-[54ch] text-[15.5px] md:text-[16.5px] leading-[1.7] text-muted">
            MCA student (2025&ndash;2027), MERN Stack Developer, C++ Mentor, and
            published IoT security researcher turning complex engineering into
            fluid, high-craft digital products.
          </p>

          <div className="hero-fade-in mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.("#work");
              }}
              data-cursor="EXPLORE ↗"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 aurora-gradient-text px-7 py-3.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#050508] shadow-[0_0_32px_-6px_rgba(34,211,238,0.55)] hover:shadow-[0_0_40px_-2px_rgba(99,102,241,0.75)] transition-shadow whitespace-nowrap"
            >
              Explore Projects <ArrowDownRight size={15} aria-hidden="true" />
            </a>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF ↗"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl px-6 py-3.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-cyan-400/50 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <FileText size={14} aria-hidden="true" /> Resume
            </a>
          </div>
        </div>

        {/* 3D Tilt Portrait Card with Glowing Ring & Floating Badges (5 cols) */}
        <div className="hero-fade-in lg:col-span-5 flex justify-center lg:justify-end">
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
            style={{ perspective: 1100 }}
            className="relative w-full max-w-[330px] sm:max-w-[360px]"
            data-cursor="HI ✦"
          >
            <motion.div
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              {/* Animated glowing gradient border ring */}
              <div className="animated-aurora-border rounded-3xl p-[2px] shadow-[0_24px_80px_-24px_rgba(99,102,241,0.55)]">
                <div className="rounded-[22px] bg-[#090A12] p-2.5 overflow-hidden">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#10121E]">
                    <img
                      src={IDENTITY.portrait}
                      alt="Portrait of Priyanka Pandiyan, Creative Developer and UI/UX Engineer"
                      width="720"
                      height="900"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3 px-1 pb-0.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <span>Coimbatore, IN</span>
                    <span className="text-cyan-300">MCA &rsquo;27</span>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badges */}
              <div
                className="badge-float-1 hidden sm:flex items-center gap-2 rounded-full border border-indigo-400/35 bg-[#0A0B14]/90 backdrop-blur-xl px-3.5 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.55)] absolute -left-8 top-12"
                style={{ transform: "translateZ(36px)" }}
              >
                <Code2 size={13} className="text-cyan-300" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-medium text-[#F4F5FA] whitespace-nowrap">
                  MERN Stack
                </span>
              </div>

              <div
                className="badge-float-2 hidden sm:flex items-center gap-2 rounded-full border border-cyan-400/35 bg-[#0A0B14]/90 backdrop-blur-xl px-3.5 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.55)] absolute -right-7 top-1/2"
                style={{ transform: "translateZ(42px)" }}
              >
                <BookOpen size={13} className="text-indigo-300" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-medium text-[#F4F5FA] whitespace-nowrap">
                  ISBN Researcher
                </span>
              </div>

              <div
                className="badge-float-3 hidden sm:flex items-center gap-2 rounded-full border border-indigo-400/35 bg-[#0A0B14]/90 backdrop-blur-xl px-3.5 py-2 shadow-[0_8px_28px_rgba(0,0,0,0.55)] absolute -left-4 bottom-12"
                style={{ transform: "translateZ(30px)" }}
              >
                <Cpu size={13} className="text-cyan-300" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-medium text-[#F4F5FA] whitespace-nowrap">
                  C++ Mentor
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom GSAP Count-Up Metrics Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-8">
        <div className="flex flex-wrap items-center gap-10 md:gap-16">
          <div>
            <span
              ref={countBuildsRef}
              className="block font-display text-3xl md:text-4xl font-extrabold aurora-gradient-text bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent"
            >
              10+
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              Shipped Builds
            </span>
          </div>
          <div>
            <span
              ref={countPubRef}
              className="block font-display text-3xl md:text-4xl font-extrabold text-[#F4F5FA]"
            >
              01
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              ISBN Publication
            </span>
          </div>
          <div>
            <span
              ref={countCgpaRef}
              className="block font-display text-3xl md:text-4xl font-extrabold text-cyan-300"
            >
              8.5
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              BCA CGPA
            </span>
          </div>
        </div>

        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          Scroll to explore ↓
        </span>
      </div>
    </section>
  );
}
