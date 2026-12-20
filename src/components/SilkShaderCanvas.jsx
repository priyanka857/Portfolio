import React, { useEffect, useRef } from "react";
import * as THREE from "three";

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

export default function SilkShaderCanvas({ velocityRef }) {
  const canvasHostRef = useRef(null);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    // Cap pixel ratio at 1.5 so mobile GPUs hold 60fps
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(Math.max(host.clientWidth, 1), Math.max(host.clientHeight, 1));
    renderer.setClearColor(0x070709, 1);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 5.2;

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uVelocity: { value: 0 },
    };

    const segsX = isMobile ? 48 : 88;
    const segsY = isMobile ? 32 : 56;
    const geometry = new THREE.PlaneGeometry(14, 9, segsX, segsY);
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
      if (!host) return;
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!reduced) {
        uniforms.uTime.value = clock.getElapsedTime();
      }
      uniforms.uMouse.value.lerp(targetMouse, 0.05);
      const vel = velocityRef?.current || 0;
      uniforms.uVelocity.value += (vel - uniforms.uVelocity.value) * 0.08;
      renderer.render(scene, camera);
      if (!reduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [velocityRef]);

  return (
    <div
      ref={canvasHostRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}
