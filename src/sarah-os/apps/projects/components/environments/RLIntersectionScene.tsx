import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

interface RLSceneProps {
  mode: "dqn" | "fixed";
  emergency: boolean;
}

const IntersectionWorld: React.FC<RLSceneProps> = ({ mode, emergency }) => {
  const nsCarsRef = useRef<THREE.InstancedMesh>(null);
  const ewCarsRef = useRef<THREE.InstancedMesh>(null);
  const nsLightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const ewLightMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const neuralRingRef = useRef<THREE.Mesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const neuralArcs = useMemo(() => {
    const arcs: [[number, number, number], [number, number, number]][] = [
      [[-2.2, 0.25, -0.35], [0, 1.35, 0]],
      [[2.2, 0.25, 0.35], [0, 1.35, 0]],
      [[-0.35, 0.25, 2.2], [0, 1.35, 0]],
      [[0.35, 0.25, -2.2], [0, 1.35, 0]],
    ];
    return arcs;
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    // Signal cycle: DQN switches adaptively faster or prioritizes emergency axis
    const cyclePeriod = mode === "dqn" ? 4.4 : 6.0;
    const phase = (t % cyclePeriod) / cyclePeriod;
    const ewGreen = emergency ? true : phase < 0.5;

    if (ewLightMatRef.current) {
      const col = ewGreen ? "#22D3EE" : "#FB7185";
      ewLightMatRef.current.color.set(col);
      ewLightMatRef.current.emissive.set(col);
    }
    if (nsLightMatRef.current) {
      const col = ewGreen ? "#FB7185" : "#34D399";
      nsLightMatRef.current.color.set(col);
      nsLightMatRef.current.emissive.set(col);
    }

    if (neuralRingRef.current) {
      neuralRingRef.current.rotation.z = t * (mode === "dqn" ? 0.55 : 0.15);
      neuralRingRef.current.position.x = THREE.MathUtils.lerp(
        neuralRingRef.current.position.x,
        pointer.x * 0.2,
        0.05
      );
    }

    // Move EW vehicles
    if (ewCarsRef.current) {
      const speed = ewGreen ? (emergency ? 0.32 : 0.24) : 0.08;
      for (let i = 0; i < 6; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const raw = ((t * speed + i * 0.17) % 1) * 7.6 - 3.8;
        const x = raw * dir;
        const z = dir > 0 ? 0.26 : -0.26;
        dummy.position.set(x, 0.09, z);
        dummy.scale.set(0.32, 0.12, 0.18);
        dummy.updateMatrix();
        ewCarsRef.current.setMatrixAt(i, dummy.matrix);
      }
      ewCarsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Move NS vehicles
    if (nsCarsRef.current) {
      const speed = !ewGreen ? 0.24 : 0.07;
      for (let i = 0; i < 6; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const raw = ((t * speed + i * 0.19) % 1) * 7.6 - 3.8;
        const z = raw * dir;
        const x = dir > 0 ? -0.26 : 0.26;
        dummy.position.set(x, 0.09, z);
        dummy.scale.set(0.18, 0.12, 0.32);
        dummy.updateMatrix();
        nsCarsRef.current.setMatrixAt(i, dummy.matrix);
      }
      nsCarsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0.08, Math.PI / 4, 0]}>
      {/* Base grid floor */}
      <gridHelper args={[10, 20, "#1E3A5F", "#0F1B2E"]} position={[0, 0, 0]} />

      {/* East-West & North-South Asphalt Roads */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[8.4, 0.02, 1.15]} />
        <meshStandardMaterial color="#0A1220" roughness={0.8} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[1.15, 0.02, 8.4]} />
        <meshStandardMaterial color="#0A1220" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Road center dashed markings */}
      {[-3.2, -2.0, 2.0, 3.2].map((pos) => (
        <React.Fragment key={pos}>
          <mesh position={[pos, 0.025, 0]}>
            <boxGeometry args={[0.55, 0.005, 0.04]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.45} />
          </mesh>
          <mesh position={[0, 0.025, pos]}>
            <boxGeometry args={[0.04, 0.005, 0.55]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.45} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Signal Poles + Glowing Signal Bulbs */}
      {[
        [-0.72, -0.72],
        [0.72, 0.72],
      ].map(([x, z], i) => (
        <group key={`ew-sig-${i}`} position={[x, 0.3, z]}>
          <mesh>
            <cylinderGeometry args={[0.025, 0.025, 0.55, 10]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshStandardMaterial ref={i === 0 ? ewLightMatRef : undefined} color="#22D3EE" emissive="#22D3EE" emissiveIntensity={2.2} />
          </mesh>
        </group>
      ))}

      {[
        [0.72, -0.72],
        [-0.72, 0.72],
      ].map(([x, z], i) => (
        <group key={`ns-sig-${i}`} position={[x, 0.3, z]}>
          <mesh>
            <cylinderGeometry args={[0.025, 0.025, 0.55, 10]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshStandardMaterial ref={i === 0 ? nsLightMatRef : undefined} color="#FB7185" emissive="#FB7185" emissiveIntensity={2.0} />
          </mesh>
        </group>
      ))}

      {/* Moving Vehicles */}
      <instancedMesh ref={ewCarsRef} args={[undefined, undefined, 6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={emergency ? "#38BDF8" : "#22D3EE"}
          emissive={emergency ? "#38BDF8" : "#22D3EE"}
          emissiveIntensity={1.2}
        />
      </instancedMesh>
      <instancedMesh ref={nsCarsRef} args={[undefined, undefined, 6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#60A5FA" emissive="#3B82F6" emissiveIntensity={1.1} />
      </instancedMesh>

      {/* Neural Network Decision Connections Above Intersection */}
      {neuralArcs.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={mode === "dqn" ? "#22D3EE" : "#64748B"}
          transparent
          opacity={mode === "dqn" ? 0.55 : 0.22}
          lineWidth={1.3}
        />
      ))}
      <mesh ref={neuralRingRef} position={[0, 1.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.018, 12, 48]} />
        <meshStandardMaterial
          color={mode === "dqn" ? "#22D3EE" : "#64748B"}
          emissive={mode === "dqn" ? "#22D3EE" : "#64748B"}
          emissiveIntensity={mode === "dqn" ? 1.8 : 0.5}
        />
      </mesh>
    </group>
  );
};

export const RLIntersectionScene: React.FC<RLSceneProps> = ({ mode, emergency }) => {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 4.1, 5.4], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.55} />
      <pointLight position={[2, 4, 2]} intensity={2.4} color="#22D3EE" />
      <pointLight position={[-3, 3, -2]} intensity={1.8} color="#3B82F6" />
      <IntersectionWorld mode={mode} emergency={emergency} />
    </Canvas>
  );
};
