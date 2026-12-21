import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Send } from "lucide-react";
import { IDENTITY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

// Liquid-chrome undulating GLSL wave field
const CHROME_VERTEX = `
  varying vec2 vUv;
  varying float vElev;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float d = distance(uv, uMouse);
    float ripple = sin(d * 13.0 - uTime * 2.5) * exp(-d * 3.0) * 0.45;
    float w1 = sin(pos.x * 0.95 + uTime * 0.55) * cos(pos.y * 0.8 + uTime * 0.42) * 0.44;
    float w2 = sin((pos.x * 0.55 - pos.y * 0.95) + uTime * 0.38 + uVelocity * 0.02) * 0.28;
    pos.z += w1 + w2 + ripple;
    vElev = pos.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CHROME_FRAGMENT = `
  varying vec2 vUv;
  varying float vElev;
  uniform float uTime;
  uniform vec2 uMouse;

  void main() {
    vec2 uv = vUv;
    float band = sin(uv.x * 9.0 + vElev * 4.2 + uTime * 0.42) * 0.5 + 0.5;
    float sheen = pow(clamp(1.0 - abs(vElev * 0.95), 0.0, 1.0), 4.0);
    float mGlow = exp(-distance(uv, uMouse) * 3.4);

    vec3 obsidian = vec3(0.016, 0.016, 0.024);
    vec3 chrome = vec3(0.28, 0.31, 0.39);
    vec3 laser = vec3(0.22, 0.74, 0.97);   // #38BDF8
    vec3 indigo = vec3(0.388, 0.40, 0.945); // #6366F1

    vec3 col = mix(obsidian, chrome * 0.45, band * 0.48);
    col += mix(indigo, laser, band) * (sheen * 0.16 + mGlow * 0.22);
    col += vec3(0.88, 0.93, 1.0) * pow(band, 12.0) * 0.09;

    float vig = smoothstep(0.95, 0.18, distance(uv, vec2(0.5, 0.5)));
    col = mix(obsidian, col, vig);

    gl_FragColor = vec4(col, 0.96);
  }
`;

export default function ShaderHero({ ready, velocityRef, onNavigate }) {
  const heroRef = useRef(null);
  const depthStageRef = useRef(null);
  const canvasHostRef = useRef(null);

  // Z-axis spatial depth scrub on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !depthStageRef.current || !heroRef.current) return;

      gsap.to(depthStageRef.current, {
        scale: 0.86,
        y: -64,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Kinetic split-line reveal after shutter preloader
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        ".hero-split-line",
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.92,
          stagger: 0.1,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".hero-reveal-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.18,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  // Dynamically imported Three.js liquid-chrome wave field + cursor-reactive constellation
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let idleId;
    let timerId;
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
          alpha: false,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        renderer.setClearColor(0x040406, 1);
        targetHost.appendChild(renderer.domElement);

        const onContextLost = (e) => e.preventDefault();
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
        camera.position.z = 5.4;

        const uniforms = {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uVelocity: { value: 0 },
        };

        // Undulating liquid-chrome surface
        const waveGeo = new THREE.PlaneGeometry(14.5, 9.2, 84, 52);
        const waveMat = new THREE.ShaderMaterial({
          vertexShader: CHROME_VERTEX,
          fragmentShader: CHROME_FRAGMENT,
          uniforms,
        });
        const waveMesh = new THREE.Mesh(waveGeo, waveMat);
        waveMesh.rotation.x = -0.24;
        waveMesh.position.z = -1.2;
        scene.add(waveMesh);

        // Cursor-reactive particle constellation
        const nodeCount = 64;
        const nodePos = new Float32Array(nodeCount * 3);
        const nodeVel = [];
        for (let i = 0; i < nodeCount; i++) {
          nodePos[i * 3] = (Math.random() - 0.5) * 11.5;
          nodePos[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
          nodePos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
          nodeVel.push({
            x: (Math.random() - 0.5) * 0.008,
            y: (Math.random() - 0.5) * 0.008,
          });
        }

        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(nodePos, 3));
        const pMat = new THREE.PointsMaterial({
          color: 0x38bdf8,
          size: 0.055,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const points = new THREE.Points(pGeo, pMat);
        scene.add(points);

        const maxSegments = 220;
        const linePositions = new Float32Array(maxSegments * 6);
        const lGeo = new THREE.BufferGeometry();
        lGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
        const lMat = new THREE.LineBasicMaterial({
          color: 0x6366f1,
          transparent: true,
          opacity: 0.24,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const lines = new THREE.LineSegments(lGeo, lMat);
        scene.add(lines);

        const targetMouse = new THREE.Vector2(0.5, 0.5);
        const cursorWorld = new THREE.Vector3(0, 0, 0);

        const onMove = (e) => {
          targetMouse.x = e.clientX / window.innerWidth;
          targetMouse.y = 1 - e.clientY / window.innerHeight;
          cursorWorld.x = (targetMouse.x - 0.5) * 9.5;
          cursorWorld.y = (targetMouse.y - 0.5) * 5.2;
        };

        const onResize = () => {
          if (!canvasHostRef.current) return;
          const nw = Math.max(canvasHostRef.current.clientWidth, 1);
          const nh = Math.max(canvasHostRef.current.clientHeight, 1);
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });

        let rafId = 0;
        const clock = new THREE.Clock();

        const animate = () => {
          if (cancelled) return;
          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uMouse.value.lerp(targetMouse, 0.06);
          const vel = velocityRef?.current || 0;
          uniforms.uVelocity.value += (vel - uniforms.uVelocity.value) * 0.08;

          // Update constellation positions & subtle mouse attraction
          for (let i = 0; i < nodeCount; i++) {
            const ix = i * 3;
            const iy = ix + 1;
            nodePos[ix] += nodeVel[i].x;
            nodePos[iy] += nodeVel[i].y;

            if (nodePos[ix] > 5.8 || nodePos[ix] < -5.8) nodeVel[i].x *= -1;
            if (nodePos[iy] > 3.3 || nodePos[iy] < -3.3) nodeVel[i].y *= -1;

            const dx = cursorWorld.x - nodePos[ix];
            const dy = cursorWorld.y - nodePos[iy];
            const distSq = dx * dx + dy * dy;
            if (distSq < 4.8 && distSq > 0.05) {
              nodePos[ix] += dx * 0.0022;
              nodePos[iy] += dy * 0.0022;
            }
          }
          pGeo.attributes.position.needsUpdate = true;

          // Connect nearby nodes
          let segIdx = 0;
          const thresholdSq = 2.65;
          for (let i = 0; i < nodeCount && segIdx < maxSegments; i++) {
            const ix = i * 3;
            for (let j = i + 1; j < nodeCount && segIdx < maxSegments; j++) {
              const jx = j * 3;
              const dx = nodePos[ix] - nodePos[jx];
              const dy = nodePos[ix + 1] - nodePos[jx + 1];
              const dz = nodePos[ix + 2] - nodePos[jx + 2];
              if (dx * dx + dy * dy + dz * dz < thresholdSq) {
                const l = segIdx * 6;
                linePositions[l] = nodePos[ix];
                linePositions[l + 1] = nodePos[ix + 1];
                linePositions[l + 2] = nodePos[ix + 2];
                linePositions[l + 3] = nodePos[jx];
                linePositions[l + 4] = nodePos[jx + 1];
                linePositions[l + 5] = nodePos[jx + 2];
                segIdx++;
              }
            }
          }
          lGeo.setDrawRange(0, segIdx * 2);
          lGeo.attributes.position.needsUpdate = true;

          renderer.render(scene, camera);
          rafId = window.requestAnimationFrame(animate);
        };

        animate();

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("resize", onResize);
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost, false);
          scene.remove(waveMesh, points, lines);
          waveGeo.dispose();
          waveMat.dispose();
          pGeo.dispose();
          pMat.dispose();
          lGeo.dispose();
          lMat.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === targetHost) {
            targetHost.removeChild(renderer.domElement);
          }
        };
      } catch {
        // Fallback CSS aura remains visible
      }
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(init, { timeout: 650 });
    } else {
      timerId = window.setTimeout(init, 180);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
      cleanup?.();
    };
  }, [velocityRef]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative z-10 min-h-screen flex flex-col justify-between overflow-hidden pt-[96px] pb-10 border-b border-white/10"
      style={{ perspective: "1200px" }}
    >
      {/* Mobile / Fallback CSS aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 55% at 50% 44%, rgba(56,189,248,0.16) 0%, rgba(99,102,241,0.16) 38%, rgba(4,4,6,0.96) 76%)",
        }}
      />

      {/* Live Three.js liquid-chrome wave & particle constellation */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 hidden md:block pointer-events-none"
      />

      {/* Soft center contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 56% 56% at 50% 50%, rgba(4,4,6,0.52) 0%, transparent 72%)",
        }}
      />

      {/* Z-axis depth-scaled stage */}
      <div
        ref={depthStageRef}
        className="relative z-10 flex flex-1 flex-col justify-between will-change-transform"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 flex justify-center">
          <div className="hero-reveal-item inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-[#040406]/65 backdrop-blur-xl px-4 py-1.5 shadow-[0_0_24px_-8px_rgba(56,189,248,0.5)]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#F4F5FA] text-center">
              {IDENTITY.status}
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1160px] px-6 md:px-10 my-auto py-8 text-center">
          <p className="hero-reveal-item font-mono text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.18em] text-sky-400 mb-5">
            Priyanka Pandiyan &mdash; MERN Stack &bull; Full-Stack &bull; C++ Tutor &bull; Freelancer
          </p>

          <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.96] text-[clamp(2.45rem,6.4vw,5.8rem)] text-[#F4F5FA]">
            <span className="block overflow-hidden pb-1.5 px-2">
              <span className="hero-split-line block">
                Engineering{" "}
                <span className="aurora-gradient-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Fluid Web
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-2 px-2">
              <span className="hero-split-line block">
                &amp; Deep Learning{" "}
                <span className="whitespace-nowrap">Systems.</span>
              </span>
            </span>
          </h1>

          <p className="hero-reveal-item mx-auto mt-6 max-w-[62ch] text-[15px] md:text-[16.5px] leading-[1.7] text-[#E4E7F2]/85">
            MCA student (2025&ndash;2027), Full-Stack &amp; Freelance Web
            Developer, C++ Tutor at Cybernaut Ed Tech, and ISBN-published Deep
            Learning researcher.
          </p>

          <div className="hero-reveal-item mt-9 flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("#work");
                }}
                data-cursor="ENTER ↗"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-500 aurora-gradient-text px-7 py-3.5 font-mono text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#040406] shadow-[0_0_32px_-6px_rgba(56,189,248,0.55)] hover:shadow-[0_0_40px_-2px_rgba(99,102,241,0.8)] transition-shadow whitespace-nowrap"
              >
                Enter Selected Works <ArrowDownRight size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.("#contact");
                }}
                data-cursor="HIRE ↗"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#040406]/65 backdrop-blur-xl px-7 py-3.5 font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[#F4F5FA] hover:border-sky-400/60 hover:text-sky-300 transition-colors whitespace-nowrap"
              >
                <Send size={13} aria-hidden="true" /> Hire for Freelance
              </a>
            </div>

            {/* Compact circular portrait pill (no boxy card) */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#040406]/65 backdrop-blur-xl pl-1.5 pr-4 py-1.5">
              <span className="h-9 w-9 overflow-hidden rounded-full ring-1 ring-sky-400/60 bg-[#0C0E18] shrink-0">
                <img
                  src={IDENTITY.portrait}
                  alt="Priyanka Pandiyan"
                  width="720"
                  height="900"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-[12.5px] font-semibold text-[#F4F5FA]">
                  {IDENTITY.name}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                  Coimbatore &bull; ED. 2027
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <div className="flex flex-wrap items-center gap-8 md:gap-12">
            <span>
              <strong className="text-[#F4F5FA] font-semibold">10+</strong> Shipped Builds
            </span>
            <span>
              <strong className="text-[#F4F5FA] font-semibold">01</strong> ISBN Publication
            </span>
            <span>
              <strong className="text-sky-400 font-semibold">8.5</strong> BCA CGPA
            </span>
          </div>
          <span className="hidden sm:inline">Scroll to dive in ↓</span>
        </div>
      </div>
    </section>
  );
}
