import React, { useEffect, useRef, useState } from "react";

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
    // Slight zoom to hide edge clamping during ripple
    res = (res - 0.5) * 0.96 + 0.5;
    return res;
  }

  void main() {
    vec2 uv = coverUv(vUv, uImageAspect, uPlaneAspect);
    vec2 diff = vUv - uMouse;
    diff.x *= uPlaneAspect;
    float dist = length(diff);

    // Real-time pointer-tracked liquid ripple wave displacement
    float ripple = sin(dist * 22.0 - uTime * 5.2) * exp(-dist * 4.5) * 0.032 * uHover;
    vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
    vec2 warpedUv = uv + dir * ripple;

    // Subtle RGB chromatic dispersion scaled by hover intensity & wave
    float rgbShift = (0.0045 + abs(ripple) * 0.35) * uHover;
    float r = texture2D(uTexture, warpedUv + vec2(rgbShift, ripple * 0.25)).r;
    float g = texture2D(uTexture, warpedUv).g;
    float b = texture2D(uTexture, warpedUv - vec2(rgbShift, ripple * 0.25)).b;

    vec3 color = vec3(r, g, b);

    // Gentle dark-studio tonal polish + specular sheen on ripple crest
    float sheen = pow(max(0.0, 1.0 - dist * 2.2), 2.5) * uHover;
    color = mix(color * 0.92, color, 0.4 + 0.6 * uHover);
    color += vec3(0.22, 0.74, 0.97) * sheen * 0.08;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function LiquidImagePlane({ src, alt, width, height, className = "" }) {
  const wrapRef = useRef(null);
  const canvasHostRef = useRef(null);
  const hoverTargetRef = useRef(0);
  const mouseTargetRef = useRef({ x: 0.5, y: 0.5 });
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const host = canvasHostRef.current;
    if (!wrap || !host) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !canvasHostRef.current || !wrapRef.current) return;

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

        const onContextLost = (e) => {
          e.preventDefault();
          setGlReady(false);
        };
        renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
        camera.position.z = 1;

        const loader = new THREE.TextureLoader();
        const texture = await loader.loadAsync(src);
        if (cancelled) {
          texture.dispose();
          renderer.dispose();
          return;
        }
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;

        const uniforms = {
          uTexture: { value: texture },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uImageAspect: { value: (width || 1200) / (height || 600) },
          uPlaneAspect: { value: w / h },
        };

        const geometry = new THREE.PlaneGeometry(1, 1, 1, 1);
        const material = new THREE.ShaderMaterial({
          vertexShader: PLANE_VERTEX,
          fragmentShader: PLANE_FRAGMENT,
          uniforms,
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const onResize = () => {
          if (!host) return;
          const nw = Math.max(host.clientWidth, 1);
          const nh = Math.max(host.clientHeight, 1);
          uniforms.uPlaneAspect.value = nw / nh;
          renderer.setSize(nw, nh);
          renderer.render(scene, camera);
        };

        const ro = new ResizeObserver(onResize);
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

        // Render first crisp frame
        renderer.render(scene, camera);
        setGlReady(true);

        const animate = () => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(animate);
          if (!visible && uniforms.uHover.value < 0.01) return;

          uniforms.uTime.value = clock.getElapsedTime();
          uniforms.uHover.value += (hoverTargetRef.current - uniforms.uHover.value) * 0.085;
          uniforms.uMouse.value.x += (mouseTargetRef.current.x - uniforms.uMouse.value.x) * 0.12;
          uniforms.uMouse.value.y += (mouseTargetRef.current.y - uniforms.uMouse.value.y) * 0.12;

          renderer.render(scene, camera);
        };

        animate();

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          ro.disconnect();
          io.disconnect();
          renderer.domElement.removeEventListener("webglcontextlost", onContextLost, false);
          scene.remove(mesh);
          geometry.dispose();
          material.dispose();
          texture.dispose();
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement);
          }
        };
      } catch {
        setGlReady(false);
      }
    };

    init();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [src, width, height]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseTargetRef.current.x = (e.clientX - rect.left) / rect.width;
    mouseTargetRef.current.y = 1 - (e.clientY - rect.top) / rect.height;
    hoverTargetRef.current = 1;
  };

  const handleLeave = () => {
    hoverTargetRef.current = 0;
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerEnter={() => {
        hoverTargetRef.current = 1;
      }}
      onPointerLeave={handleLeave}
      className={`relative overflow-hidden bg-[#090A12] ${className}`}
    >
      {/* Instant crisp fallback image (shown on mobile, reduced motion, & pre-texture load) */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* WebGL Liquid Ripple & Chromatic Dispersion Layer */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className={`absolute inset-0 hidden md:block transition-opacity duration-500 ${
          glReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
