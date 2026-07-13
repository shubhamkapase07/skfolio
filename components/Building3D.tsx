"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  RoundedBox,
} from "@react-three/drei";
import { Suspense, useRef, ReactNode } from "react";
import * as THREE from "three";
import { Milestone } from "@/lib/data";

const CREAM = "#efe9dd";
const STONE = "#e7dfd0";
const INK = "#2a2733";
const ACCENT = "#6b4dff";
const ACCENT2 = "#ff5c8a";
const AMBER = "#ffb020";
const CYAN = "#4fd1ff";

/** A glowing window pane. */
function Win({
  position,
  size = [0.22, 0.28, 0.06] as [number, number, number],
  color = AMBER,
}: {
  position: [number, number, number];
  size?: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.7}
        roughness={0.3}
      />
    </mesh>
  );
}

function School() {
  return (
    <group position={[0, -0.9, 0]}>
      {/* body */}
      <RoundedBox args={[1.8, 1.2, 1.3]} radius={0.05} position={[0, 0.6, 0]}>
        <meshStandardMaterial color={CREAM} roughness={0.7} />
      </RoundedBox>
      {/* pyramid roof */}
      <mesh position={[0, 1.55, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.45, 0.8, 4]} />
        <meshStandardMaterial color={ACCENT2} roughness={0.5} />
      </mesh>
      {/* bell tower */}
      <RoundedBox args={[0.5, 0.7, 0.5]} radius={0.04} position={[0, 2.15, 0]}>
        <meshStandardMaterial color={STONE} roughness={0.7} />
      </RoundedBox>
      <mesh position={[0, 2.7, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.42, 0.45, 4]} />
        <meshStandardMaterial color={ACCENT} roughness={0.5} />
      </mesh>
      {/* flag */}
      <mesh position={[0, 3.1, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0.14, 3.18, 0]}>
        <planeGeometry args={[0.24, 0.15]} />
        <meshStandardMaterial color={ACCENT2} side={THREE.DoubleSide} />
      </mesh>
      {/* door */}
      <mesh position={[0, 0.35, 0.67]}>
        <boxGeometry args={[0.34, 0.55, 0.06]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* windows */}
      <Win position={[-0.55, 0.8, 0.67]} color={AMBER} />
      <Win position={[0.55, 0.8, 0.67]} color={AMBER} />
      <Win position={[-0.7, 0.5, 0.67]} color={ACCENT} size={[0.2, 0.24, 0.06]} />
      <Win position={[0.7, 0.5, 0.67]} color={ACCENT} size={[0.2, 0.24, 0.06]} />
    </group>
  );
}

function College() {
  const winY = [0.95, 0.5];
  const winX = [-0.75, -0.25, 0.25, 0.75];
  return (
    <group position={[0, -0.9, 0]}>
      {/* main body */}
      <RoundedBox args={[2.1, 1.4, 1.3]} radius={0.05} position={[0, 0.7, 0]}>
        <meshStandardMaterial color={STONE} roughness={0.7} />
      </RoundedBox>
      {/* flat roof cap */}
      <RoundedBox args={[2.2, 0.18, 1.4]} radius={0.03} position={[0, 1.45, 0]}>
        <meshStandardMaterial color={ACCENT} roughness={0.5} />
      </RoundedBox>
      {/* arched entrance */}
      <mesh position={[0, 0.4, 0.67]}>
        <boxGeometry args={[0.44, 0.7, 0.06]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.75, 0.68]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.06, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={INK} roughness={0.6} />
      </mesh>
      {/* windows grid */}
      {winY.map((y, r) =>
        winX.map((x, c) => (
          <Win
            key={`${r}-${c}`}
            position={[x, y, 0.67]}
            color={(r + c) % 3 === 0 ? ACCENT2 : AMBER}
          />
        ))
      )}
      {/* steps */}
      <RoundedBox args={[1.0, 0.1, 0.5]} radius={0.02} position={[0, 0.05, 0.75]}>
        <meshStandardMaterial color={CREAM} roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[1.3, 0.1, 0.35]} radius={0.02} position={[0, -0.02, 0.9]}>
        <meshStandardMaterial color={CREAM} roughness={0.8} />
      </RoundedBox>
    </group>
  );
}

function University() {
  const cols = [-0.85, -0.42, 0, 0.42, 0.85];
  return (
    <group position={[0, -0.9, 0]}>
      {/* base steps */}
      <RoundedBox args={[2.4, 0.18, 1.5]} radius={0.02} position={[0, 0.1, 0]}>
        <meshStandardMaterial color={STONE} roughness={0.8} />
      </RoundedBox>
      {/* back wall */}
      <RoundedBox args={[2.0, 1.2, 0.6]} radius={0.03} position={[0, 0.8, -0.3]}>
        <meshStandardMaterial color={CREAM} roughness={0.7} />
      </RoundedBox>
      <Win position={[-0.5, 0.85, 0.02]} color={AMBER} />
      <Win position={[0.5, 0.85, 0.02]} color={AMBER} />
      {/* columns */}
      {cols.map((x) => (
        <mesh key={x} position={[x, 0.85, 0.35]}>
          <cylinderGeometry args={[0.12, 0.12, 1.3, 20]} />
          <meshStandardMaterial color={ACCENT} roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
      {/* entablature */}
      <RoundedBox args={[2.3, 0.22, 0.8]} radius={0.02} position={[0, 1.6, 0.15]}>
        <meshStandardMaterial color={STONE} roughness={0.6} />
      </RoundedBox>
      {/* pediment (triangular prism) */}
      <mesh position={[0, 1.95, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.8, 3]} />
        <meshStandardMaterial color={ACCENT2} roughness={0.5} />
      </mesh>
    </group>
  );
}

function Work() {
  const grid = (
    xBase: number,
    z: number,
    rows: number,
    color: string
  ): ReactNode[] => {
    const nodes: ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = -1; c <= 1; c++) {
        nodes.push(
          <Win
            key={`${xBase}-${z}-${r}-${c}`}
            position={[xBase + c * 0.32, 0.5 + r * 0.42, z]}
            size={[0.18, 0.24, 0.05]}
            color={(r + c) % 3 === 0 ? ACCENT2 : color}
          />
        );
      }
    }
    return nodes;
  };

  return (
    <group position={[0, -1.0, 0]}>
      {/* tall tower */}
      <RoundedBox args={[1.25, 3.0, 1.0]} radius={0.04} position={[-0.4, 1.5, 0]}>
        <meshStandardMaterial color={INK} roughness={0.35} metalness={0.35} />
      </RoundedBox>
      {/* short tower */}
      <RoundedBox args={[1.0, 2.0, 0.9]} radius={0.04} position={[0.75, 1.0, 0.2]}>
        <meshStandardMaterial color="#3a3550" roughness={0.4} metalness={0.3} />
      </RoundedBox>
      {/* antenna */}
      <mesh position={[-0.4, 3.2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[-0.4, 3.45, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={ACCENT2} emissive={ACCENT2} emissiveIntensity={0.8} />
      </mesh>
      {grid(-0.4, 0.52, 6, ACCENT)}
      {grid(0.75, 0.66, 4, CYAN)}
    </group>
  );
}

function Rotator({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.35;
  });
  return <group ref={ref}>{children}</group>;
}

const MAP = {
  school: School,
  college: College,
  university: University,
  work: Work,
};

export default function Building3D({ type }: { type: Milestone["building"] }) {
  const Illustration = MAP[type];
  return (
    <div className="h-52 w-52 md:h-64 md:w-64">
      <Canvas
        camera={{ position: [3.2, 2.4, 4.6], fov: 34 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 6, 3]} intensity={1.5} castShadow />
          <pointLight position={[-4, 2, -2]} intensity={0.5} color={ACCENT} />
          <Float speed={2} rotationIntensity={0} floatIntensity={0.7}>
            <Rotator>
              <Illustration />
            </Rotator>
          </Float>
          <ContactShadows
            position={[0, -0.95, 0]}
            opacity={0.32}
            scale={7}
            blur={2.6}
            far={4}
            color={INK}
          />
          <Environment preset="sunset" />
        </Suspense>
      </Canvas>
    </div>
  );
}
