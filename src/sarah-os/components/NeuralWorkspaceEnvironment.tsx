import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { OpeningPhase } from "../types/workspace";

interface NeuralWorkspaceEnvironmentProps {
  phase: OpeningPhase;
  reducedMotion: boolean;
  isCompactViewport?: boolean;
}

const ORBIT_RING_VERTEX = /* glsl */ `
  varying vec2 vRingPos;
  void main() {
    vRingPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ORBIT_RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uLightAngle;
  uniform float uDirection;
  uniform float uEnergy;
  uniform float uFade;
  uniform float uBaseAlpha;
  uniform vec3 uBaseColor;
  uniform vec3 uHighlightColor;
  uniform vec3 uCoreColor;
  varying vec2 vRingPos;

  void main() {
    float angle = atan(vRingPos.y, vRingPos.x);
    float twoPi = 6.28318530718;

    float lag = mod((uLightAngle - angle) * uDirection, twoPi);
    float lead = mod((angle - uLightAngle) * uDirection, twoPi);

    float trailWake = exp(-lag * 2.2) * (1.0 - smoothstep(2.3, 3.6, lag));
    float headCore = exp(-lag * 12.0) * exp(-lead * 12.0);
    float headCorona = exp(-lead * 10.0) * 0.8;
    float wake = clamp(trailWake + headCorona, 0.0, 1.0);

    float pulse = 0.90 + 0.10 * sin(uTime * 1.25 + angle * 2.0);

    vec3 col = mix(uBaseColor, uHighlightColor, wake * 0.92 * uFade);
    col = mix(col, uCoreColor, clamp(headCore * 1.35 * uEnergy * uFade, 0.0, 0.95));

    float alpha = (uBaseAlpha * pulse + wake * 0.65 * uEnergy * uFade);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

const CAM_FWD = new THREE.Vector3(-1.88, -1.27, -3.24).normalize();
const CAM_RIGHT = new THREE.Vector3().crossVectors(CAM_FWD, new THREE.Vector3(0, 1, 0)).normalize();
const CAM_UP = new THREE.Vector3().crossVectors(CAM_RIGHT, CAM_FWD).normalize();
const SCENE_CENTER = new THREE.Vector3(0, 0.05, 0.04);

function placeRelativeToCamera(sx: number, sy: number, depth: number): [number, number, number] {
  const p = SCENE_CENTER.clone()
    .addScaledVector(CAM_RIGHT, sx)
    .addScaledVector(CAM_UP, sy)
    .addScaledVector(CAM_FWD, depth);
  return [p.x, p.y, p.z];
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createSoftGlowTexture(
  coreRgba: string,
  midRgba: string,
  outerRgba: string
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, coreRgba);
  g.addColorStop(0.24, midRgba);
  g.addColorStop(0.58, outerRgba);
  g.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const IGNITE_DUR = 0.5;
const FIRST_REV_DUR = 3.6;
const START_ANGLE = -Math.PI / 2;

export const NeuralWorkspaceEnvironment: React.FC<NeuralWorkspaceEnvironmentProps> = ({
  phase,
  reducedMotion,
  isCompactViewport = false,
}) => {
  const starFieldRef = useRef<THREE.Points>(null);
  const driftDustRef = useRef<THREE.Points>(null);
  const largeObsRing1MatRef = useRef<THREE.ShaderMaterial>(null);
  const largeObsRing2MatRef = useRef<THREE.ShaderMaterial>(null);
  const largeObsRing3MatRef = useRef<THREE.ShaderMaterial>(null);
  const orbitalGroupRef = useRef<THREE.Group>(null);

  const primaryOrbRef = useRef<THREE.Group>(null);
  const secondaryOrbRef = useRef<THREE.Group>(null);
  const primaryCoreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const secondaryCoreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const underBloomRef = useRef<THREE.MeshBasicMaterial>(null);
  const primaryGlowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const secondaryGlowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const primaryPointLightRef = useRef<THREE.PointLight>(null);
  const secondaryPointLightRef = useRef<THREE.PointLight>(null);
  const trailPointsRef = useRef<THREE.Points>(null);
  const trailMatRef = useRef<THREE.PointsMaterial>(null);

  const orbitStateRef = useRef<"idle-active" | "fading-out">("idle-active");
  const idleElapsedRef = useRef<number>(0);
  const prevPhaseRef = useRef<OpeningPhase>(phase);
  const primaryAngleRef = useRef<number>(START_ANGLE);
  const secondaryAngleRef = useRef<number>(START_ANGLE - 0.55);
  const energySmoothedRef = useRef<number>(0.25);
  const fadeAlphaRef = useRef<number>(1.0);

  useEffect(() => {
    if (phase === "closed") {
      if (prevPhaseRef.current !== "closed") {
        idleElapsedRef.current = 0;
        primaryAngleRef.current = START_ANGLE;
        secondaryAngleRef.current = START_ANGLE - 0.55;
        energySmoothedRef.current = 0.25;
        fadeAlphaRef.current = 1.0;
      }
      orbitStateRef.current = "idle-active";
    } else {
      orbitStateRef.current = "fading-out";
    }
    prevPhaseRef.current = phase;
  }, [phase]);

  const isClosed = phase === "closed";

  // Distant twinkling stars in cool white, indigo blue, and soft lavender
  const starCount = isCompactViewport ? 72 : 140;
  const { starPositions, starColors, starBaseColors, starTwinkle } = useMemo(() => {
    const rng = seededRandom(2026);
    const pos = new Float32Array(starCount * 3);
    const col = new Float32Array(starCount * 3);
    const baseCol = new Float32Array(starCount * 3);
    const tw = new Float32Array(starCount * 2);

    const palette = [
      new THREE.Color("#F8FAFC"),
      new THREE.Color("#93C5FD"),
      new THREE.Color("#C4B5FD"),
      new THREE.Color("#818CF8"),
    ];

    for (let i = 0; i < starCount; i++) {
      const [px, py, pz] = placeRelativeToCamera(
        (rng() - 0.5) * 14.5,
        (rng() - 0.45) * 8.0,
        3.6 + rng() * 6.5
      );
      pos[i * 3] = px;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = pz;

      const c = palette[Math.floor(rng() * palette.length)];
      const dim = 0.4 + rng() * 0.55;
      baseCol[i * 3] = c.r * dim;
      baseCol[i * 3 + 1] = c.g * dim;
      baseCol[i * 3 + 2] = c.b * dim;
      col[i * 3] = baseCol[i * 3];
      col[i * 3 + 1] = baseCol[i * 3 + 1];
      col[i * 3 + 2] = baseCol[i * 3 + 2];

      tw[i * 2] = rng() * Math.PI * 2;
      tw[i * 2 + 1] = 0.35 + rng() * 0.85;
    }

    return { starPositions: pos, starColors: col, starBaseColors: baseCol, starTwinkle: tw };
  }, [starCount]);

  // Soft floating cosmic dust particles at varying camera depths
  const dustCount = isCompactViewport ? 36 : 82;
  const { dustPositions, dustBasePos } = useMemo(() => {
    const rng = seededRandom(4419);
    const arr = new Float32Array(dustCount * 3);
    const base = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const [x, y, z] = placeRelativeToCamera(
        (rng() - 0.5) * 10.5,
        (rng() - 0.45) * 5.8,
        1.2 + rng() * 4.8
      );
      arr[i * 3] = x;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
    }
    return { dustPositions: arr, dustBasePos: base };
  }, [dustCount]);

  // Shaders for floor orbital rings & large architectural observatory rings
  const { innerRingMat, midRingMat, outerRingMat, obsRing1Mat, obsRing2Mat, obsRing3Mat } =
    useMemo(() => {
      const makeRingShader = (
        baseColor: string,
        highlightColor: string,
        coreColor: string,
        baseAlpha: number,
        direction: number
      ) =>
        new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uLightAngle: { value: START_ANGLE },
            uDirection: { value: direction },
            uEnergy: { value: 1 },
            uFade: { value: 1 },
            uBaseAlpha: { value: baseAlpha },
            uBaseColor: { value: new THREE.Color(baseColor) },
            uHighlightColor: { value: new THREE.Color(highlightColor) },
            uCoreColor: { value: new THREE.Color(coreColor) },
          },
          vertexShader: ORBIT_RING_VERTEX,
          fragmentShader: ORBIT_RING_FRAGMENT,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });

      return {
        innerRingMat: makeRingShader("#4C2F96", "#C4A7FF", "#F5F1FF", 0.08, 1),
        midRingMat: makeRingShader("#5E39B8", "#A78BFA", "#F7F3FF", 0.11, 1),
        outerRingMat: makeRingShader("#432578", "#D946EF", "#E9D5FF", 0.06, 1),
        obsRing1Mat: makeRingShader("#312E81", "#818CF8", "#E0F2FE", 0.09, 1),
        obsRing2Mat: makeRingShader("#3B2E7E", "#A78BFA", "#EDE9FE", 0.075, -1),
        obsRing3Mat: makeRingShader("#1E3A8A", "#60A5FA", "#E0F2FE", 0.06, 1),
      };
    }, []);

  const { violetWhiteGlowTex, magentaGlowTex, underBloomTex, trailSpriteTex, starSpriteTex } =
    useMemo(() => {
      return {
        violetWhiteGlowTex: createSoftGlowTexture(
          "rgba(248, 245, 255, 1)",
          "rgba(196, 167, 255, 0.78)",
          "rgba(139, 92, 246, 0.24)"
        ),
        magentaGlowTex: createSoftGlowTexture(
          "rgba(245, 240, 255, 0.95)",
          "rgba(217, 70, 239, 0.55)",
          "rgba(139, 92, 246, 0.16)"
        ),
        underBloomTex: createSoftGlowTexture(
          "rgba(244, 240, 255, 0.85)",
          "rgba(139, 92, 246, 0.45)",
          "rgba(217, 70, 239, 0.12)"
        ),
        trailSpriteTex: createSoftGlowTexture(
          "rgba(255, 255, 255, 0.95)",
          "rgba(196, 167, 255, 0.5)",
          "rgba(139, 92, 246, 0.1)"
        ),
        starSpriteTex: createSoftGlowTexture(
          "rgba(255, 255, 255, 1)",
          "rgba(147, 197, 253, 0.65)",
          "rgba(139, 92, 246, 0.06)"
        ),
      };
    }, []);

  const primaryTrailLen = 24;
  const secondaryTrailLen = 16;
  const totalTrailPts = primaryTrailLen + secondaryTrailLen;

  const { trailPositions, trailColors, trailSeedOffsets } = useMemo(() => {
    const pos = new Float32Array(totalTrailPts * 3);
    const col = new Float32Array(totalTrailPts * 3);
    const seed = new Float32Array(totalTrailPts * 2);

    const pHead = new THREE.Color("#F6F2FF");
    const pMid = new THREE.Color("#8B5CF6");
    const pTail = new THREE.Color("#D946EF");
    const sHead = new THREE.Color("#E9D5FF");
    const sTail = new THREE.Color("#D946EF");
    const tmp = new THREE.Color();

    for (let i = 0; i < primaryTrailLen; i++) {
      const f = i / (primaryTrailLen - 1);
      const fade = Math.pow(1 - f, 2.2);
      if (f < 0.55) {
        tmp.copy(pHead).lerp(pMid, f / 0.55);
      } else {
        tmp.copy(pMid).lerp(pTail, (f - 0.55) / 0.45);
      }
      col[i * 3] = tmp.r * fade;
      col[i * 3 + 1] = tmp.g * fade;
      col[i * 3 + 2] = tmp.b * fade;
      seed[i * 2] = Math.sin(i * 11.4) * 0.018;
      seed[i * 2 + 1] = Math.cos(i * 6.8) * 0.009;
    }

    for (let j = 0; j < secondaryTrailLen; j++) {
      const idx = primaryTrailLen + j;
      const f = j / (secondaryTrailLen - 1);
      const fade = Math.pow(1 - f, 2.15);
      tmp.copy(sHead).lerp(sTail, f);
      col[idx * 3] = tmp.r * fade;
      col[idx * 3 + 1] = tmp.g * fade;
      col[idx * 3 + 2] = tmp.b * fade;
      seed[idx * 2] = Math.sin(idx * 8.7) * 0.014;
      seed[idx * 2 + 1] = Math.cos(idx * 5.3) * 0.007;
    }

    return { trailPositions: pos, trailColors: col, trailSeedOffsets: seed };
  }, [primaryTrailLen, secondaryTrailLen, totalTrailPts]);

  useEffect(() => {
    return () => {
      innerRingMat.dispose();
      midRingMat.dispose();
      outerRingMat.dispose();
      obsRing1Mat.dispose();
      obsRing2Mat.dispose();
      obsRing3Mat.dispose();
      violetWhiteGlowTex.dispose();
      magentaGlowTex.dispose();
      underBloomTex.dispose();
      trailSpriteTex.dispose();
      starSpriteTex.dispose();
    };
  }, [
    innerRingMat,
    midRingMat,
    outerRingMat,
    obsRing1Mat,
    obsRing2Mat,
    obsRing3Mat,
    violetWhiteGlowTex,
    magentaGlowTex,
    underBloomTex,
    trailSpriteTex,
    starSpriteTex,
  ]);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // Distant star twinkle & gentle celestial drift
    if (starFieldRef.current && !reducedMotion) {
      starFieldRef.current.rotation.y = Math.sin(t * 0.024) * 0.045 + pointer.x * 0.02;
      starFieldRef.current.rotation.x = Math.cos(t * 0.02) * 0.018 - pointer.y * 0.012;

      const sColAttr = starFieldRef.current.geometry.attributes
        .color as THREE.BufferAttribute;
      const arr = sColAttr.array as Float32Array;
      for (let i = 0; i < starCount; i++) {
        const twinkle =
          0.5 + 0.5 * Math.sin(t * starTwinkle[i * 2 + 1] + starTwinkle[i * 2]);
        arr[i * 3] = starBaseColors[i * 3] * twinkle;
        arr[i * 3 + 1] = starBaseColors[i * 3 + 1] * twinkle;
        arr[i * 3 + 2] = starBaseColors[i * 3 + 2] * twinkle;
      }
      sColAttr.needsUpdate = true;
    }

    // Drifting ambient dust particles
    if (driftDustRef.current && !reducedMotion) {
      const dAttr = driftDustRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = dAttr.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        arr[i * 3] = dustBasePos[i * 3] + Math.sin(t * 0.16 + i) * 0.18;
        arr[i * 3 + 1] = dustBasePos[i * 3 + 1] + Math.cos(t * 0.2 + i * 0.7) * 0.14;
      }
      dAttr.needsUpdate = true;
    }

    // Large architectural observatory rings slow pulse waves
    const obsMult = isClosed ? 1.0 : 0.45;
    if (largeObsRing1MatRef.current) {
      largeObsRing1MatRef.current.uniforms.uTime.value = reducedMotion ? 0 : t;
      largeObsRing1MatRef.current.uniforms.uLightAngle.value = reducedMotion
        ? 0.8
        : t * 0.28;
      largeObsRing1MatRef.current.uniforms.uEnergy.value = 0.68 * obsMult;
      largeObsRing1MatRef.current.uniforms.uBaseAlpha.value = 0.14 * obsMult;
    }
    if (largeObsRing2MatRef.current) {
      largeObsRing2MatRef.current.uniforms.uTime.value = reducedMotion ? 0 : t;
      largeObsRing2MatRef.current.uniforms.uLightAngle.value = reducedMotion
        ? -1.1
        : -t * 0.21 + 1.8;
      largeObsRing2MatRef.current.uniforms.uEnergy.value = 0.6 * obsMult;
      largeObsRing2MatRef.current.uniforms.uBaseAlpha.value = 0.11 * obsMult;
    }
    if (largeObsRing3MatRef.current) {
      largeObsRing3MatRef.current.uniforms.uTime.value = reducedMotion ? 0 : t;
      largeObsRing3MatRef.current.uniforms.uLightAngle.value = reducedMotion
        ? 2.2
        : t * 0.15 + 3.4;
      largeObsRing3MatRef.current.uniforms.uEnergy.value = 0.52 * obsMult;
      largeObsRing3MatRef.current.uniforms.uBaseAlpha.value = 0.09 * obsMult;
    }

    // Persistent Under-Laptop Orbital Light Loop (stops & fades smoothly on click)
    const isIdleActive = orbitStateRef.current === "idle-active";
    let targetEnergy = 1.2;
    let dimProgress = 1.0;

    if (isIdleActive) {
      fadeAlphaRef.current = THREE.MathUtils.lerp(
        fadeAlphaRef.current,
        1.0,
        1 - Math.exp(-5.0 * dt)
      );

      if (reducedMotion) {
        primaryAngleRef.current = START_ANGLE + 0.35;
        secondaryAngleRef.current = START_ANGLE + Math.PI + 0.35;
        targetEnergy = 0.95;
      } else {
        idleElapsedRef.current += dt;
        const elapsed = idleElapsedRef.current;

        if (elapsed < IGNITE_DUR) {
          const igniteU = elapsed / IGNITE_DUR;
          const igniteEase = igniteU * igniteU * (3 - 2 * igniteU);
          primaryAngleRef.current = START_ANGLE;
          secondaryAngleRef.current = START_ANGLE - 0.55;
          dimProgress = 0.16 + 0.84 * igniteEase;
          targetEnergy = 0.4 + 1.45 * igniteEase;
        } else if (elapsed < IGNITE_DUR + FIRST_REV_DUR) {
          const revU = (elapsed - IGNITE_DUR) / FIRST_REV_DUR;
          const blended = revU + 0.08 * Math.sin(revU * Math.PI * 2);
          primaryAngleRef.current = START_ANGLE + Math.PI * 2 * blended;
          secondaryAngleRef.current = START_ANGLE - 0.55 + Math.PI * 2 * blended * 0.72;
          dimProgress = 1.0;
          const arcBell = Math.sin(revU * Math.PI);
          targetEnergy = 1.38 + 0.42 * arcBell;
        } else {
          const postT = elapsed - (IGNITE_DUR + FIRST_REV_DUR);
          const breathe = 0.5 + 0.5 * Math.sin(postT * 0.75);
          primaryAngleRef.current += dt * (0.58 + 0.1 * breathe);
          secondaryAngleRef.current += dt * (0.41 + 0.07 * breathe);
          dimProgress = 1.0;
          targetEnergy = 1.15 + 0.25 * breathe;
        }
      }
    } else {
      fadeAlphaRef.current = THREE.MathUtils.lerp(
        fadeAlphaRef.current,
        0.0,
        1 - Math.exp(-4.2 * dt)
      );
      targetEnergy = 0.0;
    }

    const fade = fadeAlphaRef.current;

    energySmoothedRef.current = THREE.MathUtils.lerp(
      energySmoothedRef.current,
      targetEnergy,
      1 - Math.exp(-4.5 * dt)
    );
    const energy = energySmoothedRef.current;

    const a1 = primaryAngleRef.current;
    const a2 = secondaryAngleRef.current;

    const r1 = 2.595;
    const p1x = Math.cos(a1) * r1;
    const p1z = -Math.sin(a1) * r1;
    if (primaryOrbRef.current) {
      primaryOrbRef.current.position.set(p1x, 0.022, p1z);
      primaryOrbRef.current.visible = fade > 0.015;
    }

    const r2 = 1.965;
    const p2x = Math.cos(a2) * r2;
    const p2z = -Math.sin(a2) * r2;
    if (secondaryOrbRef.current) {
      secondaryOrbRef.current.position.set(p2x, 0.018, p2z);
      secondaryOrbRef.current.visible = fade > 0.015;
    }

    if (primaryCoreMatRef.current) primaryCoreMatRef.current.opacity = fade;
    if (secondaryCoreMatRef.current) secondaryCoreMatRef.current.opacity = fade;
    if (primaryGlowMatRef.current) {
      primaryGlowMatRef.current.opacity = THREE.MathUtils.clamp(0.48 * energy, 0, 0.96) * fade;
    }
    if (secondaryGlowMatRef.current) {
      secondaryGlowMatRef.current.opacity = THREE.MathUtils.clamp(0.36 * energy, 0, 0.72) * fade;
    }
    if (underBloomRef.current) {
      const underFade =
        isIdleActive && !reducedMotion
          ? Math.max(0.24, 1.0 - Math.max(0, (idleElapsedRef.current - IGNITE_DUR) / 2.4) * 0.65)
          : 0.24;
      underBloomRef.current.opacity =
        THREE.MathUtils.clamp(underFade * 0.58 * dimProgress, 0, 0.65) * fade;
    }
    if (trailMatRef.current) {
      trailMatRef.current.opacity = THREE.MathUtils.clamp(0.58 * energy, 0, 0.95) * fade;
    }
    if (trailPointsRef.current) {
      trailPointsRef.current.visible = fade > 0.015;
    }

    if (primaryPointLightRef.current) {
      primaryPointLightRef.current.position.set(p1x * 0.74, 0.16, p1z * 0.74);
      primaryPointLightRef.current.intensity = 1.3 * energy * dimProgress * fade;
    }
    if (secondaryPointLightRef.current) {
      secondaryPointLightRef.current.position.set(p2x * 0.78, 0.14, p2z * 0.78);
      secondaryPointLightRef.current.intensity = 0.55 * energy * dimProgress * fade;
    }

    const baseRingScale = isIdleActive ? dimProgress : 0.35 * fade + 0.1;
    innerRingMat.uniforms.uTime.value = reducedMotion ? 0 : t;
    innerRingMat.uniforms.uLightAngle.value = a2;
    innerRingMat.uniforms.uEnergy.value = energy * 0.9;
    innerRingMat.uniforms.uFade.value = fade;
    innerRingMat.uniforms.uBaseAlpha.value = 0.09 * baseRingScale;

    midRingMat.uniforms.uTime.value = reducedMotion ? 0 : t;
    midRingMat.uniforms.uLightAngle.value = a1;
    midRingMat.uniforms.uEnergy.value = energy * 1.15;
    midRingMat.uniforms.uFade.value = fade;
    midRingMat.uniforms.uBaseAlpha.value = 0.12 * baseRingScale;

    outerRingMat.uniforms.uTime.value = reducedMotion ? 0 : t;
    outerRingMat.uniforms.uLightAngle.value = a1 - 0.35;
    outerRingMat.uniforms.uEnergy.value = energy * 0.72;
    outerRingMat.uniforms.uFade.value = fade;
    outerRingMat.uniforms.uBaseAlpha.value = 0.065 * baseRingScale;

    if (trailPointsRef.current && fade > 0.015) {
      const attr = trailPointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;

      for (let i = 0; i < primaryTrailLen; i++) {
        const lagAngle = a1 - (i + 1) * 0.036;
        const r = r1 + trailSeedOffsets[i * 2];
        arr[i * 3] = Math.cos(lagAngle) * r;
        arr[i * 3 + 1] = 0.017 + trailSeedOffsets[i * 2 + 1];
        arr[i * 3 + 2] = -Math.sin(lagAngle) * r;
      }

      for (let j = 0; j < secondaryTrailLen; j++) {
        const idx = primaryTrailLen + j;
        const lagAngle = a2 - (j + 1) * 0.04;
        const r = r2 + trailSeedOffsets[idx * 2];
        arr[idx * 3] = Math.cos(lagAngle) * r;
        arr[idx * 3 + 1] = 0.015 + trailSeedOffsets[idx * 2 + 1];
        arr[idx * 3 + 2] = -Math.sin(lagAngle) * r;
      }

      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Distant Twinkling Starfield */}
      <points ref={starFieldRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starPositions.length / 3}
            array={starPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={starColors.length / 3}
            array={starColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={starSpriteTex}
          size={isCompactViewport ? 0.075 : 0.06}
          vertexColors
          transparent
          opacity={isClosed ? 0.85 : 0.35}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Soft Floating Cosmic Dust */}
      <points ref={driftDustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#A5B4FC"
          size={0.026}
          transparent
          opacity={isClosed ? 0.38 : 0.18}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Large Architectural Observatory Rings Sweeping Behind & Around Laptop */}
      <group position={[0, 0.08, -0.3]}>
        <mesh rotation={[-1.08, 0.42, 0.24]}>
          <ringGeometry args={[3.95, 3.98, 128]} />
          <primitive object={obsRing1Mat} ref={largeObsRing1MatRef} attach="material" />
        </mesh>
        <mesh rotation={[-1.24, -0.38, -0.18]}>
          <ringGeometry args={[4.78, 4.808, 144]} />
          <primitive object={obsRing2Mat} ref={largeObsRing2MatRef} attach="material" />
        </mesh>
        <mesh rotation={[-0.96, 0.28, -0.32]}>
          <ringGeometry args={[5.55, 5.575, 160]} />
          <primitive object={obsRing3Mat} ref={largeObsRing3MatRef} attach="material" />
        </mesh>
      </group>

      {/* Under-Laptop Concentric Orbital Ring Stage */}
      <group ref={orbitalGroupRef} position={[0, -0.34, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.012, 0]}>
          <circleGeometry args={[3.65, 64]} />
          <meshStandardMaterial
            color="#07091C"
            metalness={0.58}
            roughness={0.52}
            transparent
            opacity={0.76}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0.35]}>
          <planeGeometry args={[3.8, 3.8]} />
          <meshBasicMaterial
            ref={underBloomRef}
            map={underBloomTex}
            transparent
            opacity={0.48}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} material={innerRingMat}>
          <ringGeometry args={[1.946, 1.984, 96]} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} material={midRingMat}>
          <ringGeometry args={[2.572, 2.618, 112]} />
        </mesh>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]} material={outerRingMat}>
          <ringGeometry args={[3.275, 3.305, 120]} />
        </mesh>

        <group ref={primaryOrbRef} position={[0, 0.022, 2.595]}>
          <mesh>
            <sphereGeometry args={[0.046, 16, 16]} />
            <meshBasicMaterial ref={primaryCoreMatRef} color="#F8F5FF" transparent opacity={1} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.006, 0]}>
            <planeGeometry args={[0.78, 0.78]} />
            <meshBasicMaterial
              ref={primaryGlowMatRef}
              map={violetWhiteGlowTex}
              transparent
              opacity={0.85}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        <group ref={secondaryOrbRef} position={[0, 0.018, -1.965]}>
          <mesh>
            <sphereGeometry args={[0.032, 14, 14]} />
            <meshBasicMaterial ref={secondaryCoreMatRef} color="#F3E8FF" transparent opacity={1} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
            <planeGeometry args={[0.52, 0.52]} />
            <meshBasicMaterial
              ref={secondaryGlowMatRef}
              map={magentaGlowTex}
              transparent
              opacity={0.55}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        <points ref={trailPointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={totalTrailPts}
              array={trailPositions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={totalTrailPts}
              array={trailColors}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            ref={trailMatRef}
            map={trailSpriteTex}
            size={0.105}
            vertexColors
            transparent
            opacity={0.85}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <pointLight
          ref={primaryPointLightRef}
          position={[0, 0.16, 1.9]}
          color="#C9B2FF"
          intensity={1.3}
          distance={4.8}
          decay={1.8}
        />
        <pointLight
          ref={secondaryPointLightRef}
          position={[0, 0.14, -1.5]}
          color="#D946EF"
          intensity={0.52}
          distance={3.8}
          decay={2}
        />
      </group>
    </group>
  );
};
