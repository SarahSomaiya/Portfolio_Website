import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PortalRings: React.FC = () => {
  const outerRef = useRef<THREE.Mesh>(null);
  const midRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.z = t * 0.18;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.12;
    }
    if (midRef.current) {
      midRef.current.rotation.z = -t * 0.28;
      midRef.current.rotation.y = Math.cos(t * 0.4) * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = t * 0.45;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, pointer.x * 0.25, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.18, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core portal disc */}
      <mesh position={[0, 0, -0.35]}>
        <circleGeometry args={[1.55, 64]} />
        <meshBasicMaterial color="#041926" transparent opacity={0.85} />
      </mesh>

      {/* Outer architectural ring */}
      <mesh ref={outerRef}>
        <torusGeometry args={[2.15, 0.045, 24, 96]} />
        <meshStandardMaterial color="#00E5FF" emissive="#00E5FF" emissiveIntensity={1.6} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Middle segmented-feel tilted ring */}
      <mesh ref={midRef} rotation={[0.25, 0.15, 0]}>
        <torusGeometry args={[1.82, 0.025, 16, 80]} />
        <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={1.3} roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Inner horizon ring */}
      <mesh ref={innerRef} position={[0, 0, 0.15]}>
        <torusGeometry args={[1.42, 0.018, 16, 72]} />
        <meshStandardMaterial color="#BAE6FD" emissive="#00E5FF" emissiveIntensity={2.0} />
      </mesh>

      {/* Depth gate frame pillars */}
      {[-2.85, 2.85].map((x) => (
        <mesh key={x} position={[x, 0, -0.4]}>
          <boxGeometry args={[0.14, 4.8, 0.28]} />
          <meshStandardMaterial color="#0F172A" metalness={0.85} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
};

export const PortalCanvas: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 3]} intensity={4} color="#00E5FF" />
      <pointLight position={[3, 2, 2]} intensity={2} color="#3B82F6" />
      <PortalRings />
    </Canvas>
  );
};
