"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";

function Mountains() {
  return (
    <group position={[0, -1.5, 0]}>
      <mesh position={[-2, 0, -3]} rotation={[0, 0.3, 0]}>
        <coneGeometry args={[2.5, 4, 4]} />
        <meshStandardMaterial color="#1e293b" flatShading />
      </mesh>
      <mesh position={[1.5, 0, -4]}>
        <coneGeometry args={[3, 5, 4]} />
        <meshStandardMaterial color="#334155" flatShading />
      </mesh>
      <mesh position={[0, 0, -2]}>
        <coneGeometry args={[2, 3.5, 4]} />
        <meshStandardMaterial color="#475569" flatShading />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 1, 6], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} color="#fbbf24" />
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <Mountains />
      </Float>
      <Stars radius={80} depth={40} count={1200} factor={3} fade speed={0.5} />
    </Canvas>
  );
}
