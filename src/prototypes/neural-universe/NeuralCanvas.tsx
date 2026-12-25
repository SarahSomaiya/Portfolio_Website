import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

export interface NeuralNodeSpec {
  id: string;
  label: string;
  cluster: "RL & Control" | "GenAI & RAG" | "Forensics & CV" | "Deep Learning";
  position: [number, number, number];
  color: string;
}

const NODES: NeuralNodeSpec[] = [
  { id: "rl-traffic", label: "RL Traffic Sim", cluster: "RL & Control", position: [-1.7, 0.85, 0.4], color: "#FBBF24" },
  { id: "adv-search", label: "Adversarial Fuzzy Paper", cluster: "RL & Control", position: [-2.3, -0.3, -0.5], color: "#F59E0B" },
  { id: "asklumenai-platform", label: "AskLumenAI (35+ Tools)", cluster: "GenAI & RAG", position: [0.2, 1.2, -0.4], color: "#2DD4BF" },
  { id: "rag-genesis-systems", label: "RAG Genesis Systems", cluster: "GenAI & RAG", position: [1.3, 0.55, 0.7], color: "#2DD4BF" },
  { id: "cv-forgery", label: "CV Document Forgery", cluster: "Forensics & CV", position: [1.85, -0.7, -0.35], color: "#38BDF8" },
  { id: "truthteller", label: "TruthTeller (HC3)", cluster: "Forensics & CV", position: [0.45, -1.1, 0.5], color: "#38BDF8" },
  { id: "image-caption", label: "InceptionV3 + LSTM", cluster: "Deep Learning", position: [-0.75, -0.95, -0.8], color: "#A7F3D0" },
];

const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 5],
  [5, 6],
  [6, 0],
  [2, 5],
  [1, 6],
];

const ClusterGraph: React.FC<{
  selectedCluster: string;
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
}> = ({ selectedCluster, selectedProjectId, onSelectProject }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.12 + pointer.x * 0.3;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.2, 0.05);
  });

  const edgeLines = useMemo(
    () =>
      EDGES.map(([a, b]) => ({
        key: `${a}-${b}`,
        points: [NODES[a].position, NODES[b].position] as [[number, number, number], [number, number, number]],
        highlighted:
          selectedCluster === "all" ||
          NODES[a].cluster === selectedCluster ||
          NODES[b].cluster === selectedCluster,
      })),
    [selectedCluster]
  );

  return (
    <group ref={groupRef}>
      {edgeLines.map((edge) => (
        <Line
          key={edge.key}
          points={edge.points}
          color={edge.highlighted ? "#2DD4BF" : "#1E293B"}
          transparent
          opacity={edge.highlighted ? 0.55 : 0.16}
          lineWidth={edge.highlighted ? 1.5 : 0.8}
        />
      ))}

      {NODES.map((node) => {
        const isClusterActive = selectedCluster === "all" || node.cluster === selectedCluster;
        const isSelected = node.id === selectedProjectId;
        const radius = isSelected ? 0.24 : isClusterActive ? 0.17 : 0.1;

        return (
          <group key={node.id} position={node.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                if (node.id !== "adv-search") onSelectProject(node.id);
              }}
            >
              <sphereGeometry args={[radius, 24, 24]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isSelected ? 2.2 : isClusterActive ? 1.2 : 0.25}
                transparent
                opacity={isClusterActive ? 1 : 0.35}
              />
            </mesh>
            {isSelected && (
              <mesh>
                <ringGeometry args={[0.3, 0.34, 32]} />
                <meshBasicMaterial color="#FBBF24" side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

export const NeuralCanvas: React.FC<{
  selectedCluster: string;
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
}> = ({ selectedCluster, selectedProjectId, onSelectProject }) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 46 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} intensity={2.5} color="#2DD4BF" />
      <pointLight position={[-3, -2, 3]} intensity={1.8} color="#FBBF24" />
      <ClusterGraph
        selectedCluster={selectedCluster}
        selectedProjectId={selectedProjectId}
        onSelectProject={onSelectProject}
      />
    </Canvas>
  );
};
