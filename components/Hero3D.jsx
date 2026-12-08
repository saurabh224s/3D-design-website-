"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingObject() {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const targetX = (state.pointer.y * Math.PI) / 5;
    const targetY = (state.pointer.x * Math.PI) / 5;

    // Keep a gentle idle spin while smoothly following pointer movement.
    meshRef.current.rotation.x = THREE.MathUtils.damp(
      meshRef.current.rotation.x,
      targetX,
      3,
      delta
    );
    meshRef.current.rotation.y += delta * 0.18;
    meshRef.current.rotation.y = THREE.MathUtils.damp(
      meshRef.current.rotation.y,
      targetY + meshRef.current.rotation.y,
      1.5,
      delta
    );
  });

  return (
    <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <MeshDistortMaterial
          color="#b700ff"
          emissive="#0055ff"
          emissiveIntensity={0.35}
          wireframe
          distort={0.32}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 h-full min-h-screen w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: "low-power", alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#00f3ff" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#b700ff" />
        <FloatingObject />
        <Sparkles
          count={120}
          scale={11}
          size={1.6}
          speed={0.25}
          opacity={0.3}
          color="#00f3ff"
        />
      </Canvas>
    </div>
  );
}
