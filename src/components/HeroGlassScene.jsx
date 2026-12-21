import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";

function LiquidGlassSculpture({ pointerRef, velocityRef }) {
  const groupRef = useRef(null);
  const wireRef = useRef(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const vel = velocityRef?.current || 0;

    if (groupRef.current) {
      const targetX = py * 0.45 + Math.sin(t * 0.35) * 0.12;
      const targetY = px * 0.58 + t * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        dt * 2.8
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        dt * 2.8
      );
      groupRef.current.rotation.z += dt * (0.09 + Math.min(Math.abs(vel) * 0.004, 0.25));
    }

    if (wireRef.current) {
      wireRef.current.rotation.copy(groupRef.current.rotation);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.45}>
      <group ref={groupRef} scale={1.15}>
        {/* Primary iridescent liquid-glass torus knot */}
        <mesh>
          <torusKnotGeometry args={[1.45, 0.42, 160, 28, 2, 3]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={512}
            transmission={0.92}
            thickness={1.15}
            roughness={0.08}
            ior={1.38}
            chromaticAberration={0.32}
            anisotropy={0.35}
            distortion={0.28}
            distortionScale={0.4}
            temporalDistortion={0.18}
            iridescence={1}
            iridescenceIOR={1.35}
            iridescenceThicknessRange={[180, 560]}
            clearcoat={1}
            clearcoatRoughness={0.06}
            color="#d8e9ff"
            attenuationColor="#6366F1"
            attenuationDistance={2.2}
          />
        </mesh>

        {/* Subtle glowing inner core ribbon */}
        <mesh scale={0.96}>
          <torusKnotGeometry args={[1.45, 0.14, 120, 14, 2, 3]} />
          <meshPhysicalMaterial
            color="#22D3EE"
            emissive="#6366F1"
            emissiveIntensity={1.1}
            metalness={0.9}
            roughness={0.18}
            clearcoat={1}
            transparent
            opacity={0.42}
          />
        </mesh>
      </group>

      {/* Hairline precision outer wireframe halo */}
      <mesh ref={wireRef} scale={1.23}>
        <torusKnotGeometry args={[1.45, 0.42, 96, 12, 2, 3]} />
        <meshBasicMaterial
          color="#22D3EE"
          wireframe
          transparent
          opacity={0.11}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </Float>
  );
}

function OrbitalParticles({ pointerRef }) {
  const pointsRef = useRef(null);
  const count = 160;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const indigo = new THREE.Color("#6366F1");
    const cyan = new THREE.Color("#22D3EE");
    const white = new THREE.Color("#E2E8F0");

    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 3.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.85;

      const c = i % 3 === 0 ? cyan : i % 3 === 1 ? indigo : white;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.055;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      pointerRef.current.y * 0.25,
      dt * 2
    );
    pointsRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.12) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function HeroGlassScene({ pointerRef, velocityRef }) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }}
        className="!h-full !w-full pointer-events-none"
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 4, 5]} intensity={1.8} color="#eef2ff" />
        <pointLight position={[-4, -3, 3]} intensity={2.4} color="#22D3EE" />
        <pointLight position={[4, -2, 2]} intensity={2.6} color="#6366F1" />

        {/* Procedural studio environment (zero external HDR network fetches) */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="ring"
            intensity={3.5}
            color="#22D3EE"
            scale={8}
            position={[0, 4, 2]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={4}
            color="#6366F1"
            scale={[10, 4, 1]}
            position={[-6, 1, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="circle"
            intensity={3}
            color="#FFFFFF"
            scale={5}
            position={[6, 2, 4]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#0ea5e9"
            scale={[12, 4, 1]}
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        <LiquidGlassSculpture pointerRef={pointerRef} velocityRef={velocityRef} />
        <OrbitalParticles pointerRef={pointerRef} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
