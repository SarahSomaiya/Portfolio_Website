import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

const RefractivePrismScene: React.FC = () => {
  const prismRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const rx = Math.sin(t * 0.4) * 0.14 - pointer.y * 0.22;
    const ry = t * 0.28 + pointer.x * 0.35;
    if (prismRef.current) {
      prismRef.current.rotation.x = rx;
      prismRef.current.rotation.y = ry;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = rx;
      wireRef.current.rotation.y = ry;
    }
  });

  return (
    <group>
      {/* Incoming raw signal beams */}
      <Line points={[[-3.8, 0.25, 0], [-0.45, 0.06, 0]]} color="#FB7185" lineWidth={1.6} transparent opacity={0.8} />
      <Line points={[[-3.8, -0.15, 0.1], [-0.45, -0.02, 0]]} color="#FB7185" lineWidth={1.1} transparent opacity={0.45} />

      {/* Central glass prism (triangular cylinder) */}
      <mesh ref={prismRef} rotation={[0, 0.4, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 1.75, 3]} />
        <meshPhysicalMaterial
          color="#E5E7EB"
          roughness={0.08}
          metalness={0.05}
          transmission={0.86}
          thickness={1.2}
          ior={1.52}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={wireRef} rotation={[0, 0.4, 0]}>
        <cylinderGeometry args={[1.16, 1.16, 1.76, 3]} />
        <meshBasicMaterial color="#E5E7EB" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Dispersed structured output vectors */}
      <Line points={[[0.45, 0.12, 0], [3.8, 0.72, 0]]} color="#34D399" lineWidth={1.8} transparent opacity={0.9} />
      <Line points={[[0.45, 0.0, 0], [3.8, 0.0, 0]]} color="#E5E7EB" lineWidth={1.4} transparent opacity={0.75} />
      <Line points={[[0.45, -0.12, 0], [3.8, -0.68, 0]]} color="#FB7185" lineWidth={1.4} transparent opacity={0.75} />
    </group>
  );
};

export const PrismCanvas: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 0.3, 4.9], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={2.5} color="#ffffff" />
      <pointLight position={[-3, 1, 2]} intensity={2.2} color="#FB7185" />
      <pointLight position={[3, -1, 2]} intensity={2.2} color="#34D399" />
      <RefractivePrismScene />
    </Canvas>
  );
};
