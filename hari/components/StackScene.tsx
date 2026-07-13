"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Environment } from "@react-three/drei";
import * as THREE from "three";

const LAYERS = [
  { label: "Frontend", color: "#6C5CE7", y: 1.1 },
  { label: "Backend", color: "#2DD4BF", y: 0 },
  { label: "Database", color: "#F5A623", y: -1.1 },
];

function StackLayer({
  color,
  y,
  index,
}: {
  color: string;
  y: number;
  index: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.25 + index * 0.6;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <RoundedBox
        ref={ref}
        args={[3.4, 0.32, 3.4]}
        radius={0.12}
        smoothness={4}
        position={[0, y, 0]}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.35}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.18}
        />
      </RoundedBox>
    </Float>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const { pointer } = state;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.4,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.2,
      0.04
    );
  });

  return (
    <group ref={group} rotation={[0.25, 0.6, 0]}>
      {LAYERS.map((layer, i) => (
        <StackLayer key={layer.label} color={layer.color} y={layer.y} index={i} />
      ))}
    </group>
  );
}

export default function StackScene() {
  return (
    <Canvas
      camera={{ position: [4.2, 2.4, 4.6], fov: 42 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#6C5CE7" />
      <pointLight position={[-5, -3, -5]} intensity={25} color="#2DD4BF" />
      <pointLight position={[0, -4, 4]} intensity={20} color="#F5A623" />
      <Suspense fallback={null}>
        <Rig />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
