import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { MacBookHardware, OpeningPhase } from "./MacBookHardware";
import { NeuralWorkspaceEnvironment } from "./NeuralWorkspaceEnvironment";

interface StudioStageProps {
  phase: OpeningPhase;
  onLidOpened: () => void;
  onKeyboardSweepDone: () => void;
  onCanvasClick: () => void;
  reducedMotion: boolean;
}

const CameraRig: React.FC<{ phase: OpeningPhase; reducedMotion: boolean }> = ({
  phase,
  reducedMotion,
}) => {
  const lookAtRef = useRef(new THREE.Vector3(0, 0.12, 0));
  const initializedRef = useRef<boolean>(false);

  useFrame(({ camera, pointer, size }, delta) => {
    const dt = Math.min(delta, 0.05);
    const aspect = size.width / Math.max(1, size.height);
    const isPortrait = aspect < 1;

    // Closed: centered hero 3/4 framing showcasing floating laptop + full-screen neural backdrop
    // Activating / Opening / Keyboard-Sweep: frontal perspective revealing full keyboard light sweep
    // Booting / Login / Authorized: frames display cleanly
    // Entering: zooms smoothly into screen
    const parallaxX = phase === "closed" && !reducedMotion && size.width >= 768 ? pointer.x * 0.22 : 0;
    const parallaxY = phase === "closed" && !reducedMotion && size.width >= 768 ? pointer.y * 0.12 : 0;

    const baseTargetPos =
      phase === "closed"
        ? new THREE.Vector3(1.88 + parallaxX, 1.32 + parallaxY, 3.28)
        : phase === "activating" || phase === "opening"
        ? new THREE.Vector3(0.28, 1.48, 3.85)
        : phase === "keyboard-sweep"
        ? new THREE.Vector3(0.0, 1.56, 3.72)
        : phase === "entering" || phase === "desktop"
        ? new THREE.Vector3(0, 1.08, 0.72)
        : new THREE.Vector3(0, 1.44, 4.05);

    const targetLook =
      phase === "closed"
        ? new THREE.Vector3(0, 0.05, 0.04)
        : phase === "keyboard-sweep"
        ? new THREE.Vector3(0, 0.56, -0.34)
        : phase === "entering" || phase === "desktop"
        ? new THREE.Vector3(0, 1.02, -0.58)
        : new THREE.Vector3(0, 1.08, -0.58);

    // Pull camera back & widen FOV cleanly on portrait viewports so the full laptop fits without horizontal clipping
    const targetFov = isPortrait ? 50 : 36;
    const persp = camera as THREE.PerspectiveCamera;
    if (Math.abs(persp.fov - targetFov) > 0.1) {
      persp.fov = targetFov;
      persp.updateProjectionMatrix();
    }

    const distScale =
      isPortrait && phase !== "entering" && phase !== "desktop"
        ? Math.min(2.65, Math.max(1.25, 1.15 / aspect))
        : 1;
    const targetPos =
      distScale === 1
        ? baseTargetPos
        : targetLook.clone().add(baseTargetPos.clone().sub(targetLook).multiplyScalar(distScale));

    if (reducedMotion || !initializedRef.current) {
      initializedRef.current = true;
      camera.position.copy(targetPos);
      lookAtRef.current.copy(targetLook);
    } else {
      const rate = phase === "entering" ? 3.4 : 2.8;
      const k = 1 - Math.exp(-rate * dt);
      camera.position.lerp(targetPos, k);
      lookAtRef.current.lerp(targetLook, k);
    }

    camera.lookAt(lookAtRef.current);
  });

  return null;
};

const DynamicNeuralLights: React.FC<{
  phase: OpeningPhase;
  reducedMotion: boolean;
  isMobile: boolean;
}> = ({ phase, reducedMotion, isMobile }) => {
  const rimLightRef = useRef<THREE.PointLight>(null);

  useFrame(({ pointer }) => {
    if (rimLightRef.current && !reducedMotion && !isMobile) {
      rimLightRef.current.position.x = THREE.MathUtils.lerp(
        rimLightRef.current.position.x,
        -2.6 + pointer.x * 0.9,
        0.05
      );
      rimLightRef.current.position.y = THREE.MathUtils.lerp(
        rimLightRef.current.position.y,
        1.6 + pointer.y * 0.5,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#C4A7FF" />
      <directionalLight
        position={[4, 6.2, 4]}
        intensity={1.95}
        color="#F5F1FF"
        castShadow
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
      />
      {/* Purple & Neon Magenta Rim Lighting */}
      <spotLight
        position={[-4.6, 3.8, -2.4]}
        intensity={2.6}
        angle={0.48}
        penumbra={0.85}
        color="#8B5CF6"
      />
      <pointLight
        ref={rimLightRef}
        position={[-2.6, 1.6, 2.2]}
        intensity={phase === "closed" ? 1.55 : 0.95}
        distance={10}
        color="#D946EF"
      />
      {/* Orbital up-fill reflection onto underside of floating laptop */}
      <pointLight
        position={[0, -0.1, 0.4]}
        intensity={phase === "opening" ? 1.6 : 0.85}
        distance={6}
        color="#8B5CF6"
      />
    </>
  );
};

export const StudioStage: React.FC<StudioStageProps> = ({
  phase,
  onLidOpened,
  onKeyboardSweepDone,
  onCanvasClick,
  reducedMotion,
}) => {
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 900 : false
  );
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => {
      setIsCompact(window.innerWidth < 900);
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [1.88, 1.32, 3.28], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: isMobile ? "default" : "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      <CameraRig phase={phase} reducedMotion={reducedMotion} />
      <DynamicNeuralLights phase={phase} reducedMotion={reducedMotion} isMobile={isMobile} />

      {/* Procedural softbox & purple rim reflections for realistic silver aluminum */}
      <Environment resolution={isMobile ? 128 : 256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#F5F1FF"
            position={[0, 5, -2]}
            scale={[8, 2.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#C4A7FF"
            position={[-5, 2, 1]}
            scale={[4, 3, 1]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.7}
            color="#D946EF"
            position={[5, 2, 1]}
            scale={[4, 3, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.1}
            color="#8B5CF6"
            position={[0, -2, 4]}
            scale={4}
          />
        </group>
      </Environment>

      <NeuralWorkspaceEnvironment
        phase={phase}
        reducedMotion={reducedMotion}
        isCompactViewport={isCompact}
      />

      <MacBookHardware
        phase={phase}
        onLidOpened={onLidOpened}
        onKeyboardSweepDone={onKeyboardSweepDone}
        onCanvasClick={onCanvasClick}
        reducedMotion={reducedMotion}
      />

      {/* Soft contact shadow cast onto the orbital platform plane */}
      <ContactShadows
        position={[0, -0.33, 0]}
        opacity={0.78}
        scale={9.5}
        blur={2.4}
        far={3.2}
        frames={isMobile ? 1 : Infinity}
        color="#090414"
      />
    </Canvas>
  );
};
