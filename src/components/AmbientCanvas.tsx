import { useEffect, useRef } from "react";

interface ThemePaletteRgb {
  bg: [number, number, number];
  secondary: [number, number, number];
  accent: [number, number, number];
}

const PALETTES: Record<string, ThemePaletteRgb> = {
  forest: {
    bg: [0.953, 0.918, 0.859],        // #F3EADB Cream
    secondary: [0.176, 0.286, 0.231], // #2D493B Forest Green
    accent: [1.0, 0.498, 0.314],      // #FF7F50 Coral
  },
  navy: {
    bg: [0.906, 0.843, 0.729],        // #E7D7BA Sandal
    secondary: [0.106, 0.153, 0.290], // #1B274A Navy
    accent: [0.953, 0.549, 0.169],    // #F38C2B Orange
  },
  plum: {
    bg: [0.173, 0.157, 0.188],        // #2C2830 Charcoal
    secondary: [0.420, 0.345, 0.486], // #6B587C Dusty Purple
    accent: [0.953, 0.749, 0.298],    // #F3BF4C Gold
  },
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uAspect;
  uniform vec3 uBg;
  uniform vec3 uSecondary;
  uniform vec3 uAccent;

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);

    // Flowing silk-wave contours influenced by pointer and scroll velocity
    float waveInput = p.x * 2.4 + uTime * 0.28 + uMouse.x * 0.8 + uScroll * 0.08;
    float w1 = sin(waveInput + sin(p.y * 2.2 - uTime * 0.22) * 0.9);
    float w2 = sin(p.x * 1.7 - p.y * 2.8 - uTime * 0.21 + uMouse.y * 0.7);
    float silk = smoothstep(-0.25, 0.95, w1 * 0.55 + w2 * 0.45);
    float ribbonLine = smoothstep(0.06, 0.0, abs(p.y - sin(waveInput * 0.65) * 0.24 - (uMouse.y - 0.5) * 0.12));

    // Large luminous glowing sun/orb drifting smoothly with pointer
    vec2 orbCenter = vec2(0.32 * uAspect, 0.22) + (uMouse - 0.5) * vec2(0.28, -0.22);
    float orbDist = length(p - orbCenter);
    float orbCore = smoothstep(0.38, 0.0, orbDist);
    float orbHalo = exp(-orbDist * 2.4) * 0.36;

    // Secondary soft ambient silk trough on opposite diagonal
    vec2 lowCenter = vec2(-0.34 * uAspect, -0.3) - (uMouse - 0.5) * 0.14;
    float lowGlow = exp(-length(p - lowCenter) * 2.1) * 0.18;

    vec3 col = uBg;
    col = mix(col, uSecondary, silk * 0.095 + lowGlow + ribbonLine * 0.09);
    col = mix(col, uAccent, orbCore * 0.28 + orbHalo * 0.52 + ribbonLine * 0.14);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;

    // Lightweight CSS cursor halo for fine pointers
    let haloRaf = 0;
    const halo = haloRef.current;
    let hTx = window.innerWidth * 0.5;
    let hTy = window.innerHeight * 0.4;
    let hCx = hTx;
    let hCy = hTy;
    let haloActive = false;

    const tickHalo = () => {
      if (!halo) return;
      const dx = hTx - hCx;
      const dy = hTy - hCy;
      hCx += dx * 0.1;
      hCy += dy * 0.1;
      halo.style.transform = `translate3d(${(hCx - 220).toFixed(1)}px, ${(hCy - 220).toFixed(1)}px, 0)`;
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        haloRaf = window.requestAnimationFrame(tickHalo);
      } else {
        haloActive = false;
      }
    };

    const onHaloMove = (e: PointerEvent) => {
      hTx = e.clientX;
      hTy = e.clientY;
      if (halo && !reduced && !haloActive) {
        haloActive = true;
        haloRaf = window.requestAnimationFrame(tickHalo);
      }
    };

    window.addEventListener("pointermove", onHaloMove, { passive: true });

    if (!isDesktop || reduced || !canvas) {
      return () => {
        window.cancelAnimationFrame(haloRaf);
        window.removeEventListener("pointermove", onHaloMove);
      };
    }

    let disposed = false;
    let rafId = 0;
    let cleanupThree: (() => void) | null = null;
    let idleHandle = 0;

    const initShader = async () => {
      const THREE = await import("three");
      if (disposed || !canvas) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const getPalette = () => {
        const key = document.documentElement.getAttribute("data-theme") || "forest";
        return PALETTES[key] || PALETTES.forest;
      };

      const initial = getPalette();
      const targetBg = new THREE.Color(...initial.bg);
      const targetSec = new THREE.Color(...initial.secondary);
      const targetAcc = new THREE.Color(...initial.accent);

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uScroll: { value: 0 },
        uAspect: { value: window.innerWidth / Math.max(window.innerHeight, 1) },
        uBg: { value: new THREE.Color(...initial.bg) },
        uSecondary: { value: new THREE.Color(...initial.secondary) },
        uAccent: { value: new THREE.Color(...initial.accent) },
      };

      const geometry = new THREE.PlaneGeometry(2, 2);
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        depthWrite: false,
        depthTest: false,
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      let mouseTx = 0.5;
      let mouseTy = 0.5;
      let lastScroll = window.scrollY;
      let scrollVel = 0;

      const onMove = (e: PointerEvent) => {
        mouseTx = e.clientX / Math.max(window.innerWidth, 1);
        mouseTy = 1 - e.clientY / Math.max(window.innerHeight, 1);
      };

      const onScroll = () => {
        const curr = window.scrollY;
        scrollVel = Math.max(-10, Math.min(10, (curr - lastScroll) * 0.08));
        lastScroll = curr;
      };

      const onResize = () => {
        const w = window.innerWidth;
        const h = Math.max(window.innerHeight, 1);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
        uniforms.uAspect.value = w / h;
      };

      const observer = new MutationObserver(() => {
        const p = getPalette();
        targetBg.setRGB(...p.bg);
        targetSec.setRGB(...p.secondary);
        targetAcc.setRGB(...p.accent);
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();
      const render = () => {
        if (disposed) return;
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.x += (mouseTx - uniforms.uMouse.value.x) * 0.05;
        uniforms.uMouse.value.y += (mouseTy - uniforms.uMouse.value.y) * 0.05;
        scrollVel *= 0.9;
        uniforms.uScroll.value += (scrollVel - uniforms.uScroll.value) * 0.1;

        // Smoothly lerp shader colors on theme switch
        uniforms.uBg.value.lerp(targetBg, 0.08);
        uniforms.uSecondary.value.lerp(targetSec, 0.08);
        uniforms.uAccent.value.lerp(targetAcc, 0.08);

        renderer.render(scene, camera);
        rafId = window.requestAnimationFrame(render);
      };
      rafId = window.requestAnimationFrame(render);

      cleanupThree = () => {
        window.cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    };

    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    if (ric) {
      idleHandle = ric(() => {
        void initShader();
      });
    } else {
      idleHandle = window.setTimeout(() => {
        void initShader();
      }, 120);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(haloRaf);
      window.removeEventListener("pointermove", onHaloMove);
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (cic && idleHandle) cic(idleHandle);
      else window.clearTimeout(idleHandle);
      cleanupThree?.();
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Desktop (>= 768px) GLSL flowing silk-wave & luminous orb WebGL canvas */}
      <canvas
        ref={canvasRef}
        className="hidden md:block absolute inset-0 h-full w-full"
      />

      {/* Mobile (< 768px) lightweight CSS animated gradient silk orbs */}
      <div
        className="md:hidden aura-orb-coral absolute -top-[18vh] -right-[14vw] h-[72vw] w-[72vw] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, var(--aura-a) 0%, var(--aura-a-mid) 38%, transparent 70%)",
        }}
      />
      <div
        className="md:hidden aura-orb-forest absolute -bottom-[18vh] -left-[12vw] h-[75vw] w-[75vw] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, var(--aura-b) 0%, var(--aura-b-mid) 40%, transparent 70%)",
        }}
      />

      {/* Smooth pointer-following soft accent halo */}
      <div
        ref={haloRef}
        className="hidden md:block absolute top-0 left-0 h-[440px] w-[440px] rounded-full will-change-transform opacity-70"
        style={{
          background:
            "radial-gradient(circle, var(--aura-halo) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}
