import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { OpeningPhase } from "../types/workspace";

export type { OpeningPhase };

interface MacBookHardwareProps {
  phase: OpeningPhase;
  onLidOpened: () => void;
  onKeyboardSweepDone?: () => void;
  onCanvasClick: () => void;
  reducedMotion: boolean;
}

// Physical 14-inch MacBook-inspired proportions (1 unit = 10 cm)
const W = 3.12;
const D = 2.21;
const CORNER_R = 0.11;
const HINGE_Z = -D / 2 + 0.045;
const BASE_Y = 0.096;
const HINGE_Y = BASE_Y + 0.028;
const OPEN_ANGLE = -1.91; // ~109.5 deg open angle (negative X rotation lifts +Z lid edge upward)

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createBrushedAluminumRoughness(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#5a5a5a";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = 78 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

interface KeyDef {
  x: number;
  z: number;
  w: number;
  d: number;
}

function buildKeyboardLayout(): KeyDef[] {
  const keys: KeyDef[] = [];
  const rows: { widths: number[]; d: number; z: number }[] = [
    { widths: [1.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.3], d: 0.65, z: -0.45 },
    { widths: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6], d: 0.92, z: -0.29 },
    { widths: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1], d: 0.92, z: -0.11 },
    { widths: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85], d: 0.92, z: 0.07 },
    { widths: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.35], d: 0.92, z: 0.25 },
    { widths: [1, 1, 1, 1.25, 5.1, 1.25, 1, 1, 1, 1], d: 0.94, z: 0.43 },
  ];

  const totalWellW = 2.66;
  const gap = 0.018;

  for (const row of rows) {
    const sumUnits = row.widths.reduce((a, b) => a + b, 0);
    const totalGaps = (row.widths.length - 1) * gap;
    const unitW = (totalWellW - totalGaps) / sumUnits;
    let cursorX = -totalWellW / 2;

    for (const u of row.widths) {
      const kw = u * unitW;
      keys.push({
        x: cursorX + kw / 2,
        z: row.z,
        w: kw,
        d: row.d * 0.145,
      });
      cursorX += kw + gap;
    }
  }
  return keys;
}

const BOOT_MESSAGES = [
  "Initializing SARAH PORTFOLIO...",
  "Loading personal workspace...",
  "Initializing AI environment...",
  "Loading user profile...",
  "Workspace ready.",
] as const;

export const MacBookHardware: React.FC<MacBookHardwareProps> = ({
  phase,
  onLidOpened,
  onKeyboardSweepDone,
  onCanvasClick,
  reducedMotion,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const keysRef = useRef<THREE.InstancedMesh>(null);
  const glowKeysRef = useRef<THREE.InstancedMesh>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const keyBacklightRef = useRef<THREE.MeshBasicMaterial>(null);

  const lidAngleRef = useRef<number>(0);
  const openedNotifiedRef = useRef<boolean>(false);
  const sweepProgressRef = useRef<number>(0);
  const sweepDoneNotifiedRef = useRef<boolean>(false);
  const bootProgressRef = useRef<number>(0);
  const screenIllumRef = useRef<number>(0);

  const roughnessTex = useMemo(() => createBrushedAluminumRoughness(), []);

  // Base unibody geometry (chamfered rounded slab)
  const baseGeometry = useMemo(() => {
    const shape = createRoundedRectShape(W, D, CORNER_R);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.072,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.014,
      bevelThickness: 0.014,
      curveSegments: 24,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  }, []);

  // Lid geometry (thin chamfered aluminum shell extending from z=0 to z=+D relative to rear hinge)
  const lidGeometry = useMemo(() => {
    const shape = createRoundedRectShape(W, D, CORNER_R);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      curveSegments: 24,
    });
    geo.rotateX(Math.PI / 2);
    // Shift so z=0 is exactly at the rear hinge edge (-D/2 -> 0)
    geo.translate(0, 0.028, D / 2 - 0.045);
    return geo;
  }, []);

  // Display glass bezel rounded geometry
  const bezelGeometry = useMemo(() => {
    const shape = createRoundedRectShape(W - 0.055, D - 0.06, CORNER_R - 0.02);
    const geo = new THREE.ShapeGeometry(shape, 20);
    geo.rotateX(Math.PI / 2);
    geo.translate(0, -0.003, D / 2 - 0.045);
    return geo;
  }, []);

  // Dynamic boot CanvasTexture rendered directly onto the 3D display
  const { screenTex, screenCanvas, screenCtx } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 640;
    const ctx = c.getContext("2d")!;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { screenTex: tex, screenCanvas: c, screenCtx: ctx };
  }, []);

  const keysLayout = useMemo(() => buildKeyboardLayout(), []);

  // Pre-compute normalized horizontal coordinates (0 = left edge, 1 = right edge) for left-to-right light sweep
  const keyNormXs = useMemo(() => {
    const xs = keysLayout.map((k) => k.x);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const span = Math.max(0.001, maxX - minX);
    return keysLayout.map((k) => (k.x - minX) / span);
  }, [keysLayout]);

  // Populate instanced keycaps + individual perimeter LED collars once
  useEffect(() => {
    const dummy = new THREE.Object3D();
    const initKeyCol = new THREE.Color("#191C23");
    const initBedCol = new THREE.Color("#0B0914");

    if (keysRef.current) {
      keysLayout.forEach((k, i) => {
        dummy.position.set(k.x, 0.0155, k.z - 0.24);
        dummy.scale.set(k.w, 0.015, k.d);
        dummy.updateMatrix();
        keysRef.current!.setMatrixAt(i, dummy.matrix);
        keysRef.current!.setColorAt(i, initKeyCol);
      });
      keysRef.current.instanceMatrix.needsUpdate = true;
      if (keysRef.current.instanceColor) keysRef.current.instanceColor.needsUpdate = true;
    }

    if (glowKeysRef.current) {
      keysLayout.forEach((k, i) => {
        dummy.position.set(k.x, 0.0118, k.z - 0.24);
        dummy.scale.set(k.w + 0.018, 0.004, k.d + 0.018);
        dummy.updateMatrix();
        glowKeysRef.current!.setMatrixAt(i, dummy.matrix);
        glowKeysRef.current!.setColorAt(i, initBedCol);
      });
      glowKeysRef.current.instanceMatrix.needsUpdate = true;
      if (glowKeysRef.current.instanceColor) glowKeysRef.current.instanceColor.needsUpdate = true;
    }
  }, [keysLayout]);

  // Reusable color scratchpad (zero GC per frame)
  const keyColorScratch = useMemo(
    () => ({
      unlitKey: new THREE.Color("#191C23"),
      ambientKey: new THREE.Color("#272142"),
      peakKey: new THREE.Color("#C4A7FF"),
      unlitBed: new THREE.Color("#0A0812"),
      ambientBed: new THREE.Color("#5E3BB5"),
      peakBed: new THREE.Color("#F3E8FF"),
      sweepPurple: new THREE.Color("#9333EA"),
      workKey: new THREE.Color(),
      workBed: new THREE.Color(),
    }),
    []
  );

  // Paint boot/illumination screen onto CanvasTexture
  const drawScreenFrame = (illum: number, bootProg: number, isLogin: boolean) => {
    const w = screenCanvas.width;
    const h = screenCanvas.height;
    screenCtx.clearRect(0, 0, w, h);

    // Base deep midnight-violet glass
    const grad = screenCtx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.5, w * 0.72);
    grad.addColorStop(0, `rgba(42, 24, 78, ${0.15 + illum * 0.85})`);
    grad.addColorStop(0.55, `rgba(14, 10, 30, ${0.28 + illum * 0.72})`);
    grad.addColorStop(1, "#080711");
    screenCtx.fillStyle = grad;
    screenCtx.fillRect(0, 0, w, h);

    if (illum > 0.06 && !isLogin) {
      screenCtx.save();
      screenCtx.globalAlpha = Math.min(1, illum);

      // Sarah Portfolio geometric boot emblem + Satisfy signature
      screenCtx.strokeStyle = "rgba(196, 167, 255, 0.72)";
      screenCtx.lineWidth = 2.2;
      screenCtx.beginPath();
      screenCtx.arc(w / 2, h / 2 - 58, 32, 0, Math.PI * 2);
      screenCtx.stroke();

      screenCtx.fillStyle = "rgba(139, 92, 246, 0.65)";
      screenCtx.beginPath();
      screenCtx.arc(w / 2, h / 2 - 58, 9, 0, Math.PI * 2);
      screenCtx.fill();

      screenCtx.fillStyle = "#F5F1FF";
      screenCtx.font = "400 42px 'Satisfy', 'Cormorant Garamond', Georgia, cursive";
      screenCtx.textAlign = "center";
      screenCtx.fillText("Sarah Portfolio", w / 2, h / 2 + 12);

      const msgIdx =
        bootProg >= 0.88
          ? 4
          : bootProg >= 0.65
          ? 3
          : bootProg >= 0.42
          ? 2
          : bootProg >= 0.2
          ? 1
          : 0;
      const bootText = bootProg > 0.01 ? BOOT_MESSAGES[msgIdx] : "Powering workspace hardware...";

      screenCtx.fillStyle = bootProg >= 0.88 ? "#E9D5FF" : "rgba(196, 167, 255, 0.9)";
      screenCtx.font = "500 14px 'Nunito Sans', Georgia, sans-serif";
      screenCtx.fillText(bootText, w / 2, h / 2 + 48);

      // Smooth lavender-to-purple progress bar
      const barW = 248;
      const barX = w / 2 - barW / 2;
      const barY = h / 2 + 74;
      screenCtx.fillStyle = "rgba(255,255,255,0.12)";
      screenCtx.fillRect(barX, barY, barW, 3);
      const barGrad = screenCtx.createLinearGradient(barX, barY, barX + barW, barY);
      barGrad.addColorStop(0, "#8B5CF6");
      barGrad.addColorStop(1, "#E9D5FF");
      screenCtx.fillStyle = barGrad;
      screenCtx.fillRect(barX, barY, barW * Math.min(1, bootProg), 3);
      screenCtx.restore();
    } else if (isLogin) {
      // Subtle ambient violet wallpaper glow behind crisp HTML login interface
      const aura = screenCtx.createRadialGradient(w * 0.5, h * 0.35, 20, w * 0.5, h * 0.5, w * 0.65);
      aura.addColorStop(0, "rgba(139, 92, 246, 0.22)");
      aura.addColorStop(0.5, "rgba(23, 16, 43, 0.55)");
      aura.addColorStop(1, "#080711");
      screenCtx.fillStyle = aura;
      screenCtx.fillRect(0, 0, w, h);
    }

    screenTex.needsUpdate = true;
  };

  useEffect(() => {
    drawScreenFrame(0, 0, false);
    return () => {
      baseGeometry.dispose();
      lidGeometry.dispose();
      bezelGeometry.dispose();
      roughnessTex.dispose();
      screenTex.dispose();
    };
  }, [baseGeometry, lidGeometry, bezelGeometry, roughnessTex, screenTex]);

  useFrame(({ clock, pointer }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    // Gentle floating & slow 3D showcase rotation when closed; smoothly locks frontal when activated
    if (rootRef.current) {
      const targetPosY =
        phase === "closed"
          ? 0.06 + (reducedMotion ? 0 : Math.sin(t * 1.15) * 0.055)
          : 0;
      const targetRotY =
        phase === "closed"
          ? (reducedMotion ? -0.18 : Math.sin(t * 0.4) * 0.34 - 0.14) + pointer.x * 0.16
          : pointer.x * 0.02;
      const targetRotX =
        phase === "closed"
          ? (reducedMotion ? 0.04 : 0.045 + Math.cos(t * 0.48) * 0.04) - pointer.y * 0.06
          : -pointer.y * 0.015;

      const damp = reducedMotion ? 1 : 1 - Math.exp(-(phase === "closed" ? 3.5 : 5.4) * dt);
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetPosY,
        damp
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        damp
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        damp
      );
    }

    // Physical hinge motion (stays shut during idle & activating, opens on "opening" and stays open afterward)
    const isLidClosedPhase = phase === "closed" || phase === "activating";
    const targetAngle = isLidClosedPhase ? 0 : OPEN_ANGLE;
    if (reducedMotion) {
      lidAngleRef.current = targetAngle;
    } else {
      const speed = isLidClosedPhase ? 4.2 : 2.75;
      lidAngleRef.current = THREE.MathUtils.lerp(lidAngleRef.current, targetAngle, 1 - Math.exp(-speed * dt));
    }

    if (lidGroupRef.current) {
      lidGroupRef.current.rotation.x = lidAngleRef.current;
    }

    if (phase === "opening" && !openedNotifiedRef.current) {
      if (Math.abs(lidAngleRef.current - OPEN_ANGLE) < 0.14) {
        openedNotifiedRef.current = true;
        onLidOpened();
      }
    }

    if (phase === "closed" || phase === "activating") {
      openedNotifiedRef.current = false;
      sweepProgressRef.current = 0;
      sweepDoneNotifiedRef.current = false;
      bootProgressRef.current = 0;
    }

    // Left-to-right keyboard illumination wave
    if (phase === "keyboard-sweep") {
      if (reducedMotion) {
        sweepProgressRef.current = 1;
      } else {
        sweepProgressRef.current = Math.min(1, sweepProgressRef.current + dt * 0.85);
      }

      if (sweepProgressRef.current >= 1 && !sweepDoneNotifiedRef.current) {
        sweepDoneNotifiedRef.current = true;
        onKeyboardSweepDone?.();
      }
    } else if (
      phase === "booting" ||
      phase === "login" ||
      phase === "entering" ||
      phase === "desktop"
    ) {
      sweepProgressRef.current = 1;
    }

    // Per-key color illumination update (follows actual 78-key geometry left-to-right)
    if (keysRef.current && glowKeysRef.current) {
      const { unlitKey, ambientKey, peakKey, unlitBed, ambientBed, peakBed, sweepPurple, workKey, workBed } =
        keyColorScratch;

      if (isLidClosedPhase || phase === "opening") {
        // Unlit while opening until keyboard-sweep triggers
        for (let i = 0; i < keysLayout.length; i++) {
          keysRef.current.setColorAt(i, unlitKey);
          glowKeysRef.current.setColorAt(i, unlitBed);
        }
      } else if (phase === "keyboard-sweep") {
        const front = sweepProgressRef.current * 1.28 - 0.14;
        for (let i = 0; i < keysLayout.length; i++) {
          const nx = keyNormXs[i];
          const dist = nx - front;
          const beam = Math.exp(-Math.pow(dist / 0.1, 2));

          if (dist > 0.12) {
            // Not reached yet
            workKey.copy(unlitKey);
            workBed.copy(unlitBed);
          } else {
            // Illuminated: bright traveling crest settling into ambient lavender/violet
            const settledRatio = sweepProgressRef.current > 0.96 ? 1 : 0.72;
            workKey.copy(ambientKey).lerp(peakKey, Math.min(1, beam * 0.88));
            workBed
              .copy(unlitBed)
              .lerp(ambientBed, settledRatio)
              .lerp(sweepPurple, Math.min(1, beam * 0.75))
              .lerp(peakBed, Math.min(1, Math.pow(beam, 1.5)));
          }
          keysRef.current.setColorAt(i, workKey);
          glowKeysRef.current.setColorAt(i, workBed);
        }
      } else {
        // Settled subtle ambient purple illumination
        for (let i = 0; i < keysLayout.length; i++) {
          keysRef.current.setColorAt(i, ambientKey);
          glowKeysRef.current.setColorAt(i, ambientBed);
        }
      }

      if (keysRef.current.instanceColor) keysRef.current.instanceColor.needsUpdate = true;
      if (glowKeysRef.current.instanceColor) glowKeysRef.current.instanceColor.needsUpdate = true;
    }

    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = THREE.MathUtils.lerp(-1.45, 1.45, sweepProgressRef.current);
      sweepLightRef.current.intensity =
        phase === "keyboard-sweep"
          ? 2.4 * Math.sin(Math.min(1, sweepProgressRef.current) * Math.PI)
          : phase === "booting" || phase === "login"
          ? 0.45
          : 0;
    }

    // Screen illumination & boot progress
    const targetIllum = isLidClosedPhase
      ? 0
      : phase === "opening"
      ? 0.28
      : phase === "keyboard-sweep"
      ? 0.62
      : phase === "entering"
      ? 1.45
      : 1;
    screenIllumRef.current = THREE.MathUtils.lerp(screenIllumRef.current, targetIllum, 1 - Math.exp(-3.6 * dt));

    if (phase === "booting") {
      bootProgressRef.current = Math.min(1, bootProgressRef.current + dt * 0.5);
    } else if (phase === "login" || phase === "entering" || phase === "desktop") {
      bootProgressRef.current = 1;
    }

    if (screenMatRef.current) {
      screenMatRef.current.emissiveIntensity = screenIllumRef.current * 0.94;
    }
    if (keyBacklightRef.current) {
      keyBacklightRef.current.opacity =
        phase === "keyboard-sweep"
          ? 0.42
          : phase === "booting" || phase === "login"
          ? 0.26
          : 0;
    }

    drawScreenFrame(
      Math.min(1, screenIllumRef.current),
      bootProgressRef.current,
      phase === "login" || phase === "entering" || phase === "desktop"
    );
  });

  // Cool brushed silver anodized aluminum (#C7CBD5 metallic aesthetic)
  const silverAluminumProps = {
    color: "#C7CBD5",
    metalness: 0.9,
    roughness: 0.23,
    roughnessMap: roughnessTex,
    envMapIntensity: 1.45,
  };

  return (
    <group
      ref={rootRef}
      onClick={(e) => {
        if (phase === "closed") {
          e.stopPropagation();
          onCanvasClick();
        }
      }}
      onPointerOver={() => {
        if (phase === "closed") document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* ==================== LOWER UNIBODY CHASSIS ==================== */}
      <group position={[0, BASE_Y, 0]}>
        <mesh geometry={baseGeometry} castShadow receiveShadow>
          <meshStandardMaterial {...silverAluminumProps} />
        </mesh>

        {/* Bottom dark rubber feet pads flush with y=0 studio floor */}
        {[
          [-1.32, -0.091, -0.88],
          [1.32, -0.091, -0.88],
          [-1.32, -0.091, 0.88],
          [1.32, -0.091, 0.88],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <cylinderGeometry args={[0.075, 0.08, 0.012, 20]} />
            <meshStandardMaterial color="#111317" roughness={0.85} metalness={0.1} />
          </mesh>
        ))}

        {/* Side Thunderbolt / MagSafe / Audio port slots */}
        {[-0.55, -0.35, -0.15].map((zOff, i) => (
          <mesh key={`port-l-${i}`} position={[-W / 2 - 0.011, -0.004, zOff]}>
            <boxGeometry args={[0.008, 0.018, 0.075]} />
            <meshStandardMaterial color="#0A0B0E" roughness={0.6} metalness={0.5} />
          </mesh>
        ))}
        {[-0.45, -0.22].map((zOff, i) => (
          <mesh key={`port-r-${i}`} position={[W / 2 + 0.011, -0.004, zOff]}>
            <boxGeometry args={[0.008, 0.018, 0.08]} />
            <meshStandardMaterial color="#0A0B0E" roughness={0.6} metalness={0.5} />
          </mesh>
        ))}

        {/* Front thumb scoop indent */}
        <mesh position={[0, 0.012, D / 2 + 0.006]}>
          <boxGeometry args={[0.56, 0.014, 0.035]} />
          <meshStandardMaterial color="#8E95A3" metalness={0.8} roughness={0.35} />
        </mesh>

        {/* Recessed dark keyboard well */}
        <mesh position={[0, 0.011, -0.24]} receiveShadow>
          <boxGeometry args={[2.76, 0.008, 1.04]} />
          <meshStandardMaterial color="#111318" roughness={0.7} metalness={0.15} />
        </mesh>

        {/* Subtle soft-lavender keyboard backlight glow sheet */}
        <mesh position={[0, 0.013, -0.24]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.68, 0.96]} />
          <meshBasicMaterial ref={keyBacklightRef} color="#C4A7FF" transparent opacity={0} />
        </mesh>

        {/* Gliding Left-to-Right Keyboard Sweep PointLight */}
        <pointLight
          ref={sweepLightRef}
          position={[-1.4, 0.24, -0.24]}
          intensity={0}
          distance={1.85}
          color="#C4A7FF"
        />

        {/* 78 Per-Key Individual Lavender/Purple Under-Key Illumination Collars */}
        <instancedMesh ref={glowKeysRef} args={[undefined, undefined, keysLayout.length]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#FFFFFF" toneMapped={false} />
        </instancedMesh>

        {/* 78 Instanced Scissor-Switch Keycaps (per-instance illuminated tint) */}
        <instancedMesh ref={keysRef} args={[undefined, undefined, keysLayout.length]} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.48} metalness={0.14} />
        </instancedMesh>

        {/* Force Touch Glass Trackpad + subtle dark outline bevel */}
        <mesh position={[0, 0.0146, 0.63]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.28, 0.78]} />
          <meshStandardMaterial color="#1D2129" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.0154, 0.63]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.26, 0.76]} />
          <meshStandardMaterial color="#C6CBD4" metalness={0.82} roughness={0.22} envMapIntensity={1.2} />
        </mesh>

        {/* Rear Clutch Hinge Assembly */}
        <mesh position={[0, 0.024, HINGE_Z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 2.28, 24]} />
          <meshStandardMaterial color="#14161B" roughness={0.38} metalness={0.72} />
        </mesh>
        {[-1.28, 1.28].map((x) => (
          <mesh key={`hinge-cap-${x}`} position={[x, 0.024, HINGE_Z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.029, 0.029, 0.16, 20]} />
            <meshStandardMaterial {...silverAluminumProps} />
          </mesh>
        ))}
      </group>

      {/* ==================== HINGED UPPER LID & DISPLAY ==================== */}
      <group ref={lidGroupRef} position={[0, HINGE_Y, HINGE_Z]}>
        {/* Anodized Silver Lid Shell */}
        <mesh geometry={lidGeometry} castShadow receiveShadow>
          <meshStandardMaterial {...silverAluminumProps} />
        </mesh>

        {/* Custom subtle geometric SARAH.OS emblem on lid exterior (non-branded original orb & ring) */}
        <group position={[0, 0.038, D / 2 - 0.045]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh>
            <ringGeometry args={[0.115, 0.132, 48]} />
            <meshStandardMaterial
              color="#F5F1FF"
              emissive="#C4A7FF"
              emissiveIntensity={phase === "closed" ? 0.85 : 0.25}
              metalness={0.85}
              roughness={0.14}
            />
          </mesh>
          <mesh position={[0, 0, 0.001]}>
            <circleGeometry args={[0.045, 32]} />
            <meshStandardMaterial
              color="#E9D5FF"
              emissive="#8B5CF6"
              emissiveIntensity={phase === "closed" ? 1.1 : 0.3}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Glossy Black Glass Bezel */}
        <mesh geometry={bezelGeometry}>
          <meshStandardMaterial color="#050608" roughness={0.12} metalness={0.25} envMapIntensity={1.4} />
        </mesh>

        {/* Active 16:10 Retina Display Surface */}
        <mesh
          position={[0, -0.0045, D / 2 - 0.045]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[2.94, 1.88]} />
          <meshStandardMaterial
            ref={screenMatRef}
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#ffffff"
            emissiveIntensity={0}
            roughness={0.14}
            metalness={0.08}
          />
        </mesh>

        {/* Top Display Camera Notch & Micro Lens */}
        <mesh position={[0, -0.0055, D - 0.11]}>
          <boxGeometry args={[0.36, 0.002, 0.08]} />
          <meshBasicMaterial color="#050608" />
        </mesh>
        <mesh position={[0, -0.0068, D - 0.11]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.015, 16]} />
          <meshStandardMaterial color="#1E293B" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
};
