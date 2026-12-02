"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BackSide,
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Points,
} from "three";

export interface HeroSceneProps {
  /** Number of drifting particles (lower on phones / weak devices). */
  particleCount: number;
  /** Pointer-reactive motion (disabled on touch devices). */
  interactive: boolean;
  /** Render loop runs only while the hero is visible. */
  active: boolean;
  /** Smaller device pixel ratio cap on weak devices. */
  maxDpr: number;
  onReady?: () => void;
}

const BLUE = "#38BDF8";
const INDIGO = "#6366F1";

/** Deterministic pseudo random so SSR/CSR and re-renders stay stable. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Soft round sprite so particles are circles, not squares. */
function useDotTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.8)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new CanvasTexture(c);
  }, []);
}

function Particles({ count }: { count: number }) {
  const ref = useRef<Points>(null);
  const dot = useDotTexture();
  const geometry = useMemo(() => {
    const rand = seeded(7);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + rand() * 5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.025;
      ref.current.rotation.x += dt * 0.008;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.07}
        map={dot}
        alphaTest={0.01}
        color="#BAE6FD"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}

/** Connected nodes on a sphere: the "connectivity" part of the core. */
function Network() {
  const dot = useDotTexture();
  const { nodes, lines } = useMemo(() => {
    const rand = seeded(21);
    const pts: [number, number, number][] = [];
    const n = 34;
    for (let i = 0; i < n; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const r = 1.9 + rand() * 0.5;
      pts.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi),
      ]);
    }
    const seg: number[] = [];
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 1.35) {
          seg.push(...pts[i], ...pts[j]);
        }
      }
    }
    const nodeGeo = new BufferGeometry();
    nodeGeo.setAttribute("position", new Float32BufferAttribute(pts.flat(), 3));
    const lineGeo = new BufferGeometry();
    lineGeo.setAttribute("position", new Float32BufferAttribute(seg, 3));
    return { nodes: nodeGeo, lines: lineGeo };
  }, []);

  return (
    <group>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={BLUE} transparent opacity={0.35} />
      </lineSegments>
      <points geometry={nodes}>
        <pointsMaterial
          size={0.18}
          map={dot}
          alphaTest={0.01}
          color="#E0F2FE"
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}

const ORBITERS: {
  shape: "octa" | "tetra" | "box" | "torus";
  radius: number;
  speed: number;
  offset: number;
  size: number;
  tilt: number;
  color: string;
}[] = [
  { shape: "octa", radius: 3.3, speed: 0.22, offset: 0.0, size: 0.28, tilt: 0.3, color: "#7DD3FC" },
  { shape: "tetra", radius: 3.9, speed: -0.17, offset: 1.6, size: 0.26, tilt: -0.5, color: "#A5B4FC" },
  { shape: "box", radius: 3.0, speed: 0.28, offset: 3.1, size: 0.22, tilt: 0.8, color: "#93C5FD" },
  { shape: "torus", radius: 4.3, speed: 0.14, offset: 4.4, size: 0.3, tilt: -0.2, color: "#818CF8" },
  { shape: "octa", radius: 4.7, speed: -0.12, offset: 5.2, size: 0.2, tilt: 0.55, color: "#38BDF8" },
  { shape: "tetra", radius: 3.5, speed: 0.2, offset: 2.4, size: 0.18, tilt: -0.9, color: "#C7D2FE" },
];

function Orbiter({ cfg }: { cfg: (typeof ORBITERS)[number] }) {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime * cfg.speed + cfg.offset;
    g.position.set(
      Math.cos(t) * cfg.radius,
      Math.sin(t * 1.3) * 0.9 + Math.sin(t) * cfg.tilt * cfg.radius * 0.25,
      Math.sin(t) * cfg.radius * 0.7
    );
    g.rotation.x = t * 1.4;
    g.rotation.y = t * 0.9;
  });
  return (
    <group ref={ref}>
      <mesh scale={cfg.size}>
        {cfg.shape === "octa" && <octahedronGeometry args={[1, 0]} />}
        {cfg.shape === "tetra" && <tetrahedronGeometry args={[1, 0]} />}
        {cfg.shape === "box" && <boxGeometry args={[1.3, 1.3, 1.3]} />}
        {cfg.shape === "torus" && <torusGeometry args={[1, 0.32, 12, 28]} />}
        <meshStandardMaterial
          color={cfg.color}
          metalness={0.85}
          roughness={0.22}
          emissive={cfg.color}
          emissiveIntensity={0.12}
        />
      </mesh>
    </group>
  );
}

function Core() {
  const shell = useRef<Group>(null);
  const ring = useRef<Group>(null);
  const ring2 = useRef<Group>(null);
  useFrame((state, dt) => {
    if (shell.current) {
      shell.current.rotation.y += dt * 0.12;
      shell.current.rotation.x += dt * 0.05;
    }
    if (ring.current) ring.current.rotation.z += dt * 0.25;
    if (ring2.current) ring2.current.rotation.z -= dt * 0.18;
    // gentle "breathing" of the core
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    shell.current?.scale.setScalar(s);
  });
  return (
    <group>
      {/* glowing inner sphere */}
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshStandardMaterial
          color="#071326"
          emissive={BLUE}
          emissiveIntensity={0.22}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      {/* soft halo */}
      <mesh scale={1.3}>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshBasicMaterial
          color={BLUE}
          transparent
          opacity={0.16}
          side={BackSide}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </mesh>
      {/* wireframe shell */}
      <group ref={shell}>
        <mesh>
          <icosahedronGeometry args={[1.55, 2]} />
          <meshBasicMaterial color="#7DD3FC" wireframe transparent opacity={0.28} />
        </mesh>
        <Network />
      </group>
      {/* orbit rings */}
      <group rotation={[1.25, 0.2, 0]} ref={ring}>
        <mesh>
          <torusGeometry args={[2.55, 0.012, 8, 160]} />
          <meshBasicMaterial color={BLUE} transparent opacity={0.8} />
        </mesh>
      </group>
      <group rotation={[0.4, 0.9, 0]} ref={ring2}>
        <mesh>
          <torusGeometry args={[3.05, 0.01, 8, 160]} />
          <meshBasicMaterial color={INDIGO} transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function Rig({ interactive, children }: { interactive: boolean; children: React.ReactNode }) {
  const group = useRef<Group>(null);
  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const px = interactive ? state.pointer.x : 0;
    const py = interactive ? state.pointer.y : 0;
    g.rotation.y = MathUtils.lerp(g.rotation.y, px * 0.45, 0.04);
    g.rotation.x = MathUtils.lerp(g.rotation.x, -py * 0.25, 0.04);
    // scroll-linked camera pull-back (reads native scroll, never hijacks it)
    const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    state.camera.position.z = MathUtils.lerp(state.camera.position.z, 9 + p * 3.5, 0.06);
    state.camera.position.y = MathUtils.lerp(state.camera.position.y, p * 1.2, 0.06);
    state.camera.lookAt(0, 0, 0);
  });
  return <group ref={group}>{children}</group>;
}

export default function HeroScene({
  particleCount,
  interactive,
  active,
  maxDpr,
  onReady,
}: HeroSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? "always" : "never"}
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0, 9], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 5]} intensity={55} color="#7DD3FC" />
      <pointLight position={[-6, -3, 3]} intensity={40} color="#818CF8" />
      <directionalLight position={[0, 5, 2]} intensity={0.6} />
      <Rig interactive={interactive}>
        <Core />
        {ORBITERS.map((o, i) => (
          <Orbiter key={i} cfg={o} />
        ))}
        <Particles count={particleCount} />
      </Rig>
    </Canvas>
  );
}
