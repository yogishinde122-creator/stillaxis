"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Points,
} from "three";

export type BackdropVariant = "lattice" | "orbit" | "network" | "screens" | "rings";

export interface BackdropSceneProps {
  variant: BackdropVariant;
  particleCount: number;
  /** Pointer parallax (off on touch devices). */
  interactive: boolean;
  /** Render loop only runs while the tab is visible. */
  active: boolean;
  maxDpr: number;
  /** Wide screens push the 3D object to the right so text on the left stays readable. */
  wide: boolean;
}

const BLUE = "#38BDF8";
const INDIGO = "#6366F1";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function useDotTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.7)");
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
    const rand = seeded(11);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 16;
      pos[i * 3 + 1] = (rand() - 0.5) * 12;
      pos[i * 3 + 2] = (rand() - 0.5) * 8 - 1;
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        map={dot}
        size={0.07}
        color={BLUE}
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/** A group that smoothly grows in when its variant is active and shrinks away otherwise. */
function Variant({ show, children }: { show: boolean; children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = MathUtils.damp(g.scale.x, show ? 1 : 0.001, 3.5, dt);
    g.scale.setScalar(s);
    g.visible = s > 0.02;
  });
  return <group ref={ref}>{children}</group>;
}

function Spin({ speed = [0.1, 0.15, 0], children }: { speed?: number[]; children: React.ReactNode }) {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * speed[0];
    ref.current.rotation.y += dt * speed[1];
    ref.current.rotation.z += dt * speed[2];
  });
  return <group ref={ref}>{children}</group>;
}

const wire = (color: string, opacity = 0.32) => (
  <meshBasicMaterial color={color} wireframe transparent opacity={opacity} depthWrite={false} />
);

function Orbit() {
  return (
    <Spin speed={[0.08, 0.14, 0.03]}>
      <mesh>
        <torusKnotGeometry args={[1.25, 0.32, 140, 14]} />
        {wire(BLUE)}
      </mesh>
      <mesh scale={0.55}>
        <icosahedronGeometry args={[1, 1]} />
        {wire(INDIGO, 0.5)}
      </mesh>
    </Spin>
  );
}

function Network() {
  return (
    <Spin speed={[0.05, 0.12, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.7, 2]} />
        {wire(BLUE, 0.22)}
      </mesh>
      <mesh scale={0.62}>
        <icosahedronGeometry args={[1.7, 1]} />
        {wire(INDIGO, 0.45)}
      </mesh>
      <mesh scale={0.2}>
        <sphereGeometry args={[1.7, 24, 24]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.85} />
      </mesh>
    </Spin>
  );
}

function Screens() {
  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(1.7, 1.05, 0.06)), []);
  const items = useMemo(
    () => [
      { p: [0, 0.3, 0], r: [0.1, -0.35, 0.02], c: BLUE },
      { p: [-1.5, -0.9, -0.8], r: [-0.1, 0.4, -0.05], c: INDIGO },
      { p: [1.6, 1.0, -1.2], r: [0.15, -0.6, 0.08], c: INDIGO },
      { p: [1.2, -1.2, -0.3], r: [-0.05, -0.25, 0.1], c: BLUE },
    ],
    []
  );
  return (
    <Spin speed={[0, 0.06, 0]}>
      {items.map((it, i) => (
        <lineSegments
          key={i}
          geometry={edges}
          position={it.p as [number, number, number]}
          rotation={it.r as [number, number, number]}
          scale={i === 0 ? 1.25 : 0.9}
        >
          <lineBasicMaterial color={it.c} transparent opacity={0.95} />
        </lineSegments>
      ))}
    </Spin>
  );
}

function Rings() {
  return (
    <Spin speed={[0.12, 0.08, 0.05]}>
      {[1.0, 1.55, 2.1].map((r, i) => (
        <mesh key={r} rotation={[i * 0.9, i * 0.5, 0]}>
          <torusGeometry args={[r, 0.012, 8, 140]} />
          <meshBasicMaterial color={i === 1 ? INDIGO : BLUE} transparent opacity={0.65} />
        </mesh>
      ))}
      <mesh scale={0.28}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.8} />
      </mesh>
    </Spin>
  );
}

function Lattice() {
  return (
    <Spin speed={[0.06, 0.1, 0.02]}>
      <mesh>
        <octahedronGeometry args={[1.5, 1]} />
        {wire(BLUE, 0.3)}
      </mesh>
      <mesh scale={1.5}>
        <octahedronGeometry args={[1.5, 0]} />
        {wire(INDIGO, 0.2)}
      </mesh>
    </Spin>
  );
}

function Rig({ props }: { props: BackdropSceneProps }) {
  const root = useRef<Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const scroll = typeof window !== "undefined" ? window.scrollY : 0;
    if (props.interactive) {
      mouse.current.x = MathUtils.damp(mouse.current.x, state.pointer.x, 3, dt);
      mouse.current.y = MathUtils.damp(mouse.current.y, state.pointer.y, 3, dt);
    }
    const targetX = props.wide ? 2.6 : 0;
    g.position.x = MathUtils.damp(g.position.x, targetX + mouse.current.x * 0.5, 2.5, dt);
    // The object drifts upward as the visitor scrolls, so the scene feels connected to the page.
    g.position.y = MathUtils.damp(g.position.y, Math.min(scroll * 0.0016, 3) + mouse.current.y * 0.3, 2.5, dt);
    g.rotation.y = MathUtils.damp(g.rotation.y, scroll * 0.0009, 2, dt);
  });

  return (
    <group ref={root}>
      <Variant show={props.variant === "lattice"}>
        <Lattice />
      </Variant>
      <Variant show={props.variant === "orbit"}>
        <Orbit />
      </Variant>
      <Variant show={props.variant === "network"}>
        <Network />
      </Variant>
      <Variant show={props.variant === "screens"}>
        <Screens />
      </Variant>
      <Variant show={props.variant === "rings"}>
        <Rings />
      </Variant>
    </group>
  );
}

export default function BackdropScene(props: BackdropSceneProps) {
  return (
    <Canvas
      frameloop={props.active ? "always" : "never"}
      dpr={[1, props.maxDpr]}
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
    >
      <Particles count={props.particleCount} />
      <Rig props={props} />
    </Canvas>
  );
}
