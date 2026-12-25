import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const TerrainAndSignals: React.FC<{ emergencyMode: boolean }> = ({ emergencyMode }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const agentsCyanRef = useRef<THREE.InstancedMesh>(null);
  const agentsAmberRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(7.2, 7.2, 42, 42);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  const basePositions = useMemo(() => {
    return Float32Array.from(geometry.attributes.position.array);
  }, [geometry]);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const pos = geometry.attributes.position;
    const px = pointer.x * 2.5;
    const pz = -pointer.y * 2.5;

    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const x = basePositions[ix];
      const z = basePositions[ix + 2];
      const dist = Math.hypot(x - px, z - pz);
      const ridge =
        Math.sin(x * 1.15 + t * 0.7) * 0.22 +
        Math.cos(z * 1.15 - t * 0.55) * 0.22 +
        Math.exp(-dist * dist * 0.45) * 0.65;
      pos.setY(i, ridge);
    }
    pos.needsUpdate = true;

    const updateAgents = (
      inst: THREE.InstancedMesh | null,
      axis: "x" | "z",
      speed: number,
      offset: number
    ) => {
      if (!inst) return;
      for (let i = 0; i < 10; i++) {
        const progress = ((t * speed + i * 0.1 + offset) % 1) * 6.4 - 3.2;
        const lane = i % 2 === 0 ? -0.22 : 0.22;
        const x = axis === "x" ? progress : lane;
        const z = axis === "z" ? progress : lane;
        const y =
          Math.sin(x * 1.15 + t * 0.7) * 0.22 +
          Math.cos(z * 1.15 - t * 0.55) * 0.22 +
          0.12;
        dummy.position.set(x, y, z);
        dummy.scale.set(axis === "x" ? 1.8 : 0.7, 0.7, axis === "z" ? 1.8 : 0.7);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    };

    updateAgents(agentsCyanRef.current, "x", emergencyMode ? 0.34 : 0.22, 0);
    updateAgents(agentsAmberRef.current, "z", emergencyMode ? 0.12 : 0.2, 0.35);
  });

  return (
    <group rotation={[0.12, Math.PI / 4, 0]}>
      {/* Wireframe contour policy manifold */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial color="#1E293B" wireframe transparent opacity={0.85} />
      </mesh>

      {/* Orthogonal intersection signal corridors */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[6.8, 0.02, 0.75]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.14} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.75, 0.02, 6.8]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.14} />
      </mesh>

      {/* Signal corridor agents */}
      <instancedMesh ref={agentsCyanRef} args={[undefined, undefined, 10]}>
        <boxGeometry args={[0.14, 0.08, 0.14]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.6} />
      </instancedMesh>

      <instancedMesh ref={agentsAmberRef} args={[undefined, undefined, 10]}>
        <boxGeometry args={[0.14, 0.08, 0.14]} />
        <meshStandardMaterial
          color={emergencyMode ? "#FB7185" : "#F59E0B"}
          emissive={emergencyMode ? "#FB7185" : "#F59E0B"}
          emissiveIntensity={1.6}
        />
      </instancedMesh>
    </group>
  );
};

export const PolicyManifoldCanvas: React.FC<{ emergencyMode: boolean }> = ({ emergencyMode }) => {
  return (
    <Canvas
      camera={{ position: [0, 4.3, 6.2], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 5, 2]} intensity={2.5} color="#22D3EE" />
      <pointLight position={[-3, 4, -2]} intensity={2} color="#F59E0B" />
      <TerrainAndSignals emergencyMode={emergencyMode} />
    </Canvas>
  );
};
