"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Environment,
  MeshDistortMaterial,
  Sphere,
  Icosahedron,
  Torus,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function MorphingBlob() {
  const mesh = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    // Gentle idle rotation
    mesh.current.rotation.y = t * 0.15;
    mesh.current.rotation.z = t * 0.05;
    // Ease toward the pointer for an interactive, mouse-reactive feel
    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      pointer.y * 0.4,
      0.05
    );
    mesh.current.position.x = THREE.MathUtils.lerp(
      mesh.current.position.x,
      pointer.x * 0.5,
      0.05
    );
  });

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <Sphere ref={mesh} args={[1.4, 128, 128]} scale={1.4}>
        <MeshDistortMaterial
          color="#6b4dff"
          attach="material"
          distort={0.45}
          speed={1.8}
          roughness={0.15}
          metalness={0.55}
        />
      </Sphere>
    </Float>
  );
}

function FloatingBits() {
  return (
    <>
      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <Icosahedron args={[0.35, 0]} position={[2.6, 1.2, -1]}>
          <meshStandardMaterial
            color="#ff5c8a"
            roughness={0.2}
            metalness={0.4}
          />
        </Icosahedron>
      </Float>
      <Float speed={1.6} rotationIntensity={1.5} floatIntensity={1.8}>
        <Torus args={[0.3, 0.12, 16, 60]} position={[-2.8, -1, -0.5]}>
          <meshStandardMaterial
            color="#ffb020"
            roughness={0.3}
            metalness={0.4}
          />
        </Torus>
      </Float>
      <Float speed={2.4} rotationIntensity={1} floatIntensity={2.2}>
        <Icosahedron args={[0.22, 0]} position={[-2, 1.6, -1.5]}>
          <meshStandardMaterial
            color="#4fd1ff"
            roughness={0.2}
            metalness={0.7}
          />
        </Icosahedron>
      </Float>
    </>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#ff5c8a" />
        <MorphingBlob />
        <FloatingBits />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
}
