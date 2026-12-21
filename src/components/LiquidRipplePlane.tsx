import { useEffect, useRef, useState } from "react";

interface LiquidRipplePlaneProps {
  src: string;
  alt: string;
  className?: string;
}

const PLANE_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PLANE_FRAGMENT = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  uniform float uImageAspect;
  uniform float uPlaneAspect;

  vec2 coverUv(vec2 uv, float imgAspect, float planeAspect) {
    vec2 res = uv;
    if (planeAspect > imgAspect) {
      float scale = imgAspect / planeAspect;
      res.y = (uv.y - 0.5) * scale + 0.5;
    } else {
      float scale = planeAspect / imgAspect;
      res.x = (uv.x - 0.5) * scale + 0.5;
    }
    return (res - 0.5) * 0.96 + 0.5;
  }

  void main() {
    vec2 uv = coverUv(vUv, uImageAspect, uPlaneAspect);
    vec2 diff = vUv - uMouse;
    diff.x *= uPlaneAspect;
    float dist = length(diff);

    // Smooth liquid-silk ripple distortion reacting to cursor
    float wave = sin(dist * 20.0 - uTime * 4.8) * exp(-dist * 4.2) * 0.028 * uHover;
    vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 warped = uv + dir * wave;

    // Subtle Coral (#FF7F50) / Emerald (#2D493B) chromatic edge dispersion
    float shift = (0.0038 + abs(wave) * 0.3) * uHover;
    vec3 baseCol = texture2D(uTexture, warped).rgb;
    float r = texture2D(uTexture, warped + vec2(shift, wave * 0.2)).r;
    float g = texture2D(uTexture, warped).g;
    float b = texture2D(uTexture, warped - vec2(shift, wave * 0.2)).b;

    vec3 col = mix(baseCol, vec3(r, g, b), 0.72 * uHover);

    // Delicate warm Coral/Emerald rim shimmer along the liquid crest
    float rim = pow(max(0.0, 1.0 - dist * 2.1), 2.6) * uHover;
    vec3 coral = vec3(1.0, 0.498, 0.314);
    vec3 emerald = vec3(0.176, 0.286, 0.231);
    col = mix(col, mix(emerald, coral, 0.65), rim * 0.14);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function LiquidRipplePlane({ src, alt, className = "" }: LiquidRipplePlaneProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const hoverTarget = useRef(0);
  const mouseTarget = useRef({ x: 0.5, y: 0.5 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const host = hostRef.current;
    if (!wrap || !host) return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !hostRef.current) return;

        const w = Math.max(host.clientWidth, 1);
        const h = Math.max(host.clientHeight, 1);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h);
        host.appendChild(renderer.domElement);

        const onLost = (e: Event) => {
          e.preventDefault();
          setReady(false);
        };
        renderer.domElement.addEventListener("webglcontextlost", onLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
        camera.position.z = 1;

        const loader = new THREE.TextureLoader();
        const tex = await loader.loadAsync(src);
        if (cancelled) {
          tex.dispose();
          renderer.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;

        const imgEl = tex.image as HTMLImageElement | undefined;
        const imgAspect =
          imgEl && imgEl.naturalWidth && imgEl.naturalHeight
            ? imgEl.naturalWidth / imgEl.naturalHeight
            : 16 / 9;

        const uniforms = {
          uTexture: { value: tex },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uImageAspect: { value: imgAspect },
          uPlaneAspect: { value: w / h },
        };

        const geo = new THREE.PlaneGeometry(1, 1, 1, 1);
        const mat = new THREE.ShaderMaterial({
          vertexShader: PLANE_VERTEX,
          fragmentShader: PLANE_FRAGMENT,
          uniforms,
        });
        const mesh = new THREE.Mesh(geo, mat);
        scene.add(mesh);

        const ro = new ResizeObserver(() => {
          const nw = Math.max(host.clientWidth, 1);
          const nh = Math.max(host.clientHeight, 1);
          uniforms.uPlaneAspect.value = nw / nh;
          renderer.setSize(nw, nh);
          renderer.render(scene, camera);
        });
        ro.observe(host);

        let visible = true;
        const io = new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          },
          { rootMargin: "120px" }
        );
        io.observe(wrap);

        const clock = new THREE.Clock();
        let rafId = 0;

        renderer.render(scene, camera);
        setReady(true);

        const animate = () => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(animate);
          if (!visible && uniforms.uHover.value < 0.01) return;

          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uHover.value += (hoverTarget.current - uniforms.uHover.value) * 0.09;
          uniforms.uMouse.value.x += (mouseTarget.current.x - uniforms.uMouse.value.x) * 0.14;
          uniforms.uMouse.value.y += (mouseTarget.current.y - uniforms.uMouse.value.y) * 0.14;

          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          ro.disconnect();
          io.disconnect();
          renderer.domElement.removeEventListener("webglcontextlost", onLost, false);
          scene.remove(mesh);
          geo.dispose();
          mat.dispose();
          tex.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
        };
      } catch {
        setReady(false);
      }
    };

    init();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [src]);

  return (
    <div
      ref={wrapRef}
      onPointerEnter={() => {
        hoverTarget.current = 1;
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseTarget.current.x = (e.clientX - r.left) / r.width;
        mouseTarget.current.y = 1 - (e.clientY - r.top) / r.height;
        hoverTarget.current = 1;
      }}
      onPointerLeave={() => {
        hoverTarget.current = 0;
      }}
      className={`relative overflow-hidden bg-cream ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
      <div
        ref={hostRef}
        aria-hidden="true"
        className={`absolute inset-0 hidden lg:block transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
