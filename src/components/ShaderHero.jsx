import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { IDENTITY } from "../data/portfolioData";

// Shared 3D Simplex Noise (Ashima Arts / Stefan Gustavson, GLSL ES 1.00 safe)
const SIMPLEX_NOISE_3D = `
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(
      permute(
        permute(i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0)
      )
      + i.x + vec4(0.0, i1.x, i2.x, 1.0)
    );

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

// Liquid-chrome & molten-amber iridescent core sculpture shaders
const SCULPTURE_VERTEX = `
  ${SIMPLEX_NOISE_3D}
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vNoise;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uVelocity;
  uniform vec2 uMouse;

  void main() {
    vUv = uv;
    float speed = 0.24 + clamp(abs(uVelocity) * 0.012, 0.0, 0.45);
    float n1 = snoise(position * 0.85 + vec3(uTime * speed, uTime * 0.17, -uTime * 0.14));
    float n2 = snoise(position * 1.9 - vec3(uTime * 0.22, -uTime * 0.15, uTime * 0.18)) * 0.4;
    float disp = (n1 + n2) * (0.14 + clamp(abs(uVelocity) * 0.004, 0.0, 0.08));

    vec3 displaced = position + normal * disp;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vec4 mvPosition = viewMatrix * worldPosition;

    vNoise = n1;
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(normalMatrix * normalize(normal + vec3(n2 * 0.35)));
    vViewDir = normalize(-mvPosition.xyz);

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SCULPTURE_FRAGMENT = `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vNoise;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);

    // Pointer-steered studio key light + fixed cool rim light
    vec3 keyLight = normalize(vec3((uMouse.x - 0.5) * 4.2 + 0.8, (uMouse.y - 0.5) * 3.4 + 1.2, 2.4));
    vec3 rimLight = normalize(vec3(-2.4, -1.6, 1.1));
    vec3 halfKey = normalize(keyLight + V);
    vec3 halfRim = normalize(rimLight + V);

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.75);
    float keySpec = pow(max(dot(N, halfKey), 0.0), 42.0);
    float broadSpec = pow(max(dot(N, halfKey), 0.0), 10.0);
    float rimSpec = pow(max(dot(N, halfRim), 0.0), 18.0);

    // Iridescent phase shifting along surface normal, noise, and time
    float irid = 0.5 + 0.5 * sin(vNoise * 4.2 + fresnel * 5.0 + uTime * 0.45 + vUv.x * 6.2831);

    vec3 obsidian = vec3(0.045, 0.044, 0.058);
    vec3 liquidChrome = vec3(0.68, 0.72, 0.79);
    vec3 bone = vec3(0.95, 0.935, 0.905);
    vec3 moltenAmber = vec3(1.0, 0.231, 0.0);
    vec3 copperGold = vec3(1.0, 0.54, 0.22);

    vec3 iridescent = mix(liquidChrome, copperGold, smoothstep(0.18, 0.78, irid));
    iridescent = mix(iridescent, moltenAmber, pow(fresnel, 1.35) * (0.55 + 0.35 * sin(uTime * 0.6 + vWorldPos.x * 1.4)));

    // Liquid-chrome reflection bands
    vec3 refl = reflect(-V, N);
    float band = smoothstep(0.15, 0.9, abs(sin(refl.y * 5.0 + refl.x * 2.5 + uTime * 0.35)));

    vec3 color = obsidian * 0.85;
    color += liquidChrome * band * (0.14 + broadSpec * 0.42);
    color += iridescent * fresnel * 0.92;
    color += bone * keySpec * 0.95;
    color += moltenAmber * rimSpec * 0.48;

    gl_FragColor = vec4(color, 0.92);
  }
`;

// Synchronized outer iridescent wireframe ribbon shader
const WIREFRAME_VERTEX = `
  ${SIMPLEX_NOISE_3D}
  varying float vFresnel;
  varying float vPulse;

  uniform float uTime;
  uniform float uVelocity;

  void main() {
    float speed = 0.24 + clamp(abs(uVelocity) * 0.012, 0.0, 0.45);
    float n1 = snoise(position * 0.85 + vec3(uTime * speed, uTime * 0.17, -uTime * 0.14));
    float disp = n1 * (0.14 + clamp(abs(uVelocity) * 0.004, 0.0, 0.08));
    vec3 displaced = position + normal * (disp + 0.085);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vec3 N = normalize(normalMatrix * normal);
    vec3 V = normalize(-mvPosition.xyz);

    vFresnel = pow(1.0 - max(dot(N, V), 0.0), 1.7);
    vPulse = 0.5 + 0.5 * sin(position.x * 2.2 - uTime * 0.9 + n1 * 2.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const WIREFRAME_FRAGMENT = `
  varying float vFresnel;
  varying float vPulse;

  void main() {
    vec3 amber = vec3(1.0, 0.231, 0.0);
    vec3 chrome = vec3(0.84, 0.86, 0.90);
    vec3 col = mix(chrome, amber, smoothstep(0.25, 0.9, vPulse));
    float alpha = mix(0.08, 0.34, vFresnel) * (0.68 + 0.32 * vPulse);
    gl_FragColor = vec4(col, alpha);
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
        const width = Math.max(targetHost.clientWidth, 1);
        const height = Math.max(targetHost.clientHeight, 1);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        targetHost.appendChild(renderer.domElement);

        const onContextLost = (e) => {
          e.preventDefault();
        };
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0, 7.6);

        const sharedUniforms = {
          uTime: { value: 0 },
          uVelocity: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.55, 0.5) },
        };

        const sculptureGroup = new THREE.Group();
        sculptureGroup.position.set(1.05, 0.05, -0.35);
        scene.add(sculptureGroup);

        // Layer 1: Liquid-chrome & molten-amber morphing ribbon sculpture
        const coreGeo = new THREE.TorusKnotGeometry(1.82, 0.46, 200, 40, 2, 3);
        const coreMat = new THREE.ShaderMaterial({
          vertexShader: SCULPTURE_VERTEX,
          fragmentShader: SCULPTURE_FRAGMENT,
          uniforms: sharedUniforms,
          transparent: true,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        sculptureGroup.add(coreMesh);

        // Layer 2: Precision iridescent wireframe halo synced to vertex displacement
        const wireGeo = new THREE.TorusKnotGeometry(1.82, 0.46, 116, 16, 2, 3);
        const wireMat = new THREE.ShaderMaterial({
          vertexShader: WIREFRAME_VERTEX,
          fragmentShader: WIREFRAME_FRAGMENT,
          uniforms: sharedUniforms,
          wireframe: true,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        sculptureGroup.add(wireMesh);

        // Layer 3: Subtle orbital ember particles for atmospheric depth
        const particleCount = 150;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const amberColor = new THREE.Color(0xff3b00);
        const boneColor = new THREE.Color(0xf2efe9);

        for (let i = 0; i < particleCount; i++) {
          const radius = 2.6 + Math.random() * 2.4;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
          positions[i * 3 + 2] = radius * Math.cos(phi) * 0.85;

          const mixed = i % 3 === 0 ? amberColor : boneColor;
          colors[i * 3] = mixed.r;
          colors[i * 3 + 1] = mixed.g;
          colors[i * 3 + 2] = mixed.b;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const particleMat = new THREE.PointsMaterial({
          size: 0.038,
          vertexColors: true,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        sculptureGroup.add(particles);

        const targetMouse = new THREE.Vector2(0.55, 0.5);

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
          const elapsed = clock.getElapsedTime();
          sharedUniforms.uTime.value = elapsed;
          sharedUniforms.uMouse.value.lerp(targetMouse, 0.06);

          const vel = velocityRef?.current || 0;
          sharedUniforms.uVelocity.value += (vel - sharedUniforms.uVelocity.value) * 0.08;

          // Smooth autonomous sculptural rotation + responsive pointer tilt
          const tiltX = (sharedUniforms.uMouse.value.y - 0.5) * -0.52;
          const tiltY = (sharedUniforms.uMouse.value.x - 0.5) * 0.68;

          sculptureGroup.rotation.x += (tiltX + Math.sin(elapsed * 0.22) * 0.14 - sculptureGroup.rotation.x) * 0.05;
          sculptureGroup.rotation.y += (tiltY + elapsed * 0.11 - sculptureGroup.rotation.y) * 0.05;
          coreMesh.rotation.z = elapsed * 0.065;
          wireMesh.rotation.z = elapsed * 0.065;
          particles.rotation.y = -elapsed * 0.04;
          particles.rotation.x = elapsed * 0.02;

          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(animate);
        };

        animate();

        cleanupShader = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("resize", onResize);
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost, false);

          sculptureGroup.remove(coreMesh, wireMesh, particles);
          scene.remove(sculptureGroup);
          coreGeo.dispose();
          coreMat.dispose();
          wireGeo.dispose();
          wireMat.dispose();
          particleGeo.dispose();
          particleMat.dispose();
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
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-[92px] pb-8 md:pb-10 border-b border-hairline"
    >
      {/* Lightweight CSS ambient silk backdrop (instant on mobile & pre-WebGL desktop) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 68% 42%, rgba(255,59,0,0.18), transparent 64%), radial-gradient(ellipse 60% 56% at 24% 64%, rgba(242,239,233,0.06), transparent 60%), linear-gradient(180deg, #070709 0%, #0D0B0C 52%, #070709 100%)",
        }}
      />

      {/* Dynamically mounted Three.js interactive 3D sculpture host (desktop >=768px only) */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-90"
      />

      {/* Soft readability scrim behind left typography column */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 72% at 26% 52%, rgba(7,7,9,0.68) 0%, rgba(7,7,9,0.28) 58%, transparent 100%)",
        }}
      />

      {/* Top status bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 flex flex-wrap items-center justify-between gap-4">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-velvet/70 backdrop-blur-sm px-4 py-1.5 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] text-bone"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
          {IDENTITY.status}
        </motion.span>

        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone hidden sm:inline">
          11.0168° N / 76.9558° E &mdash; {IDENTITY.edition}
        </span>
      </div>

      {/* Main Asymmetric Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 my-auto py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Display Typography (8 cols) */}
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber mb-4 md:mb-5"
          >
            Priyanka Pandiyan &mdash; MCA Student (2025&ndash;2027)
          </motion.p>

          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-[clamp(2.45rem,5.75vw,5.8rem)] text-bone">
            <span className="block overflow-hidden pb-1 pr-4">
              <motion.span
                className="block pr-4"
                custom={0}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                Engineering
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-2 pr-4">
              <motion.span
                className="block pr-4"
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

            <span className="block overflow-hidden pb-2 pr-4">
              <motion.span
                className="block pr-4"
                custom={2}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
                variants={lineVariants}
              >
                <em className="font-serif italic font-normal text-bone/90 tracking-[-0.01em] pr-2 md:pr-4">
                  Deep Learning
                </em>
                <span className="whitespace-nowrap">Systems.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 md:mt-8 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-bone/80">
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
                className="font-mono text-[11px] uppercase tracking-[0.16em] bg-amber text-velvet px-6 py-3.5 font-semibold hover:bg-bone transition-colors whitespace-nowrap"
              >
                Selected Work ↗
              </a>
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="PDF ↗"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone border-b border-bone/40 hover:border-amber hover:text-amber pb-1 transition-colors whitespace-nowrap"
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
            className="w-full max-w-[300px] xl:max-w-[320px]"
            data-cursor="HI ✦"
          >
            <motion.figure
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="w-full"
            >
              <div className="chromatic-img-wrap aspect-[4/5] w-full bg-velvet/80 border border-hairline">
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
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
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
