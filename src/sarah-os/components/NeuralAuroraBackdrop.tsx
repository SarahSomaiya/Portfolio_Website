import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface NeuralAuroraBackdropProps {
  reducedMotion?: boolean;
}

interface CosmicStar {
  nx: number;
  ny: number;
  r: number;
  phase: number;
  speed: number;
  tint: string;
}

interface DepthParticle {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  r: number;
  depth: number;
  alpha: number;
  tint: string;
}

interface OuterNeuralNode {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  depth: number;
}

function createRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const NeuralAuroraBackdrop: React.FC<NeuralAuroraBackdropProps> = ({
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; tx: number; ty: number }>({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
  });

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rng = createRng(9417);
    const starTints = ["#F5F1FF", "#D8CCFF", "#93C5FD", "#E9D5FF"];
    const stars: CosmicStar[] = Array.from({ length: 58 }, () => ({
      nx: rng(),
      ny: rng(),
      r: 0.45 + rng() * 1.1,
      phase: rng() * Math.PI * 2,
      speed: 0.35 + rng() * 0.75,
      tint: starTints[Math.floor(rng() * starTints.length)],
    }));

    const particleTints = [
      "rgba(196, 167, 255,",
      "rgba(147, 197, 253,",
      "rgba(232, 121, 249,",
      "rgba(245, 241, 255,",
    ];
    const particles: DepthParticle[] = Array.from({ length: 34 }, () => {
      const depth = 0.25 + rng() * 0.75;
      return {
        nx: rng(),
        ny: rng(),
        vx: (rng() - 0.5) * 0.008 * depth,
        vy: (-0.004 - rng() * 0.008) * depth,
        r: 0.9 + depth * 1.9,
        depth,
        alpha: 0.14 + depth * 0.28,
        tint: particleTints[Math.floor(rng() * particleTints.length)],
      };
    });

    // Place neural nodes strictly along outer perimeter margins (keeping central login clear)
    const nodes: OuterNeuralNode[] = [];
    let guard = 0;
    while (nodes.length < 18 && guard < 240) {
      guard++;
      const nx = 0.04 + rng() * 0.92;
      const ny = 0.06 + rng() * 0.88;
      const dx = (nx - 0.5) / 0.36;
      const dy = (ny - 0.48) / 0.42;
      if (dx * dx + dy * dy < 1.05) continue; // Keep center free of geometric lines

      nodes.push({
        nx,
        ny,
        vx: (rng() - 0.5) * 0.0045,
        vy: (rng() - 0.5) * 0.0045,
        phase: rng() * Math.PI * 2,
        speed: 0.4 + rng() * 0.55,
        depth: 0.4 + rng() * 0.6,
      });
    }

    // Organic sparse neighbor pairs (max 2 links per node so it never forms a dense mesh)
    const edges: [number, number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      let count = 0;
      for (let j = i + 1; j < nodes.length && count < 2; j++) {
        const d = Math.hypot(nodes[i].nx - nodes[j].nx, nodes[i].ny - nodes[j].ny);
        if (d < 0.28 && d > 0.07) {
          edges.push([i, j, rng() * Math.PI * 2]);
          count++;
        }
      }
    }

    let width = 0;
    let height = 0;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      if (!width || !height) {
        if (!reducedMotion) rafId = window.requestAnimationFrame(draw);
        return;
      }

      // Smooth pointer parallax easing
      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.05;
      ptr.y += (ptr.ty - ptr.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Soft Aurora Veil Gradients layered subtly across background
      const driftX = reducedMotion ? 0 : Math.sin(t * 0.14) * width * 0.04;
      const driftY = reducedMotion ? 0 : Math.cos(t * 0.11) * height * 0.03;

      // Upper-left to right cosmic magenta/violet aurora wisp
      const g1 = ctx.createRadialGradient(
        width * 0.24 + driftX,
        height * 0.22 + driftY,
        10,
        width * 0.3 + driftX,
        height * 0.28 + driftY,
        width * 0.56
      );
      g1.addColorStop(0, "rgba(192, 132, 252, 0.16)");
      g1.addColorStop(0.45, "rgba(124, 58, 237, 0.09)");
      g1.addColorStop(1, "rgba(12, 8, 32, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Subtle indigo-cobalt aurora wash on right / lower horizon
      const g2 = ctx.createRadialGradient(
        width * 0.78 - driftX * 0.7,
        height * 0.68 - driftY * 0.8,
        10,
        width * 0.74 - driftX * 0.7,
        height * 0.64 - driftY * 0.8,
        width * 0.54
      );
      g2.addColorStop(0, "rgba(99, 102, 241, 0.16)");
      g2.addColorStop(0.5, "rgba(59, 130, 246, 0.06)");
      g2.addColorStop(1, "rgba(8, 6, 22, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Twinkling stars across cosmic depth
      for (const s of stars) {
        const tw = reducedMotion
          ? 0.65
          : 0.32 + 0.68 * Math.pow(0.5 + 0.5 * Math.sin(t * s.speed + s.phase), 2.0);
        const px = s.nx * width - ptr.x * 4;
        const py = s.ny * height - ptr.y * 3;
        ctx.globalAlpha = tw * 0.75;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Outer-edge organic delicate neural links & soft node pulses
      if (!reducedMotion) {
        for (const n of nodes) {
          n.nx += n.vx * dt;
          n.ny += n.vy * dt;
          if (n.nx < 0.03 || n.nx > 0.97) n.vx *= -1;
          if (n.ny < 0.05 || n.ny > 0.95) n.vy *= -1;
        }
      }

      ctx.lineWidth = 0.65;
      for (const [aIdx, bIdx, ph] of edges) {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        const pulse = reducedMotion
          ? 0.45
          : Math.pow(0.5 + 0.5 * Math.sin(t * 0.42 + ph), 3.0);
        const alpha = 0.05 + pulse * 0.14;
        const ax = a.nx * width - ptr.x * 8 * a.depth;
        const ay = a.ny * height - ptr.y * 6 * a.depth;
        const bx = b.nx * width - ptr.x * 8 * b.depth;
        const by = b.ny * height - ptr.y * 6 * b.depth;

        ctx.strokeStyle = `rgba(196, 167, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      }

      for (const n of nodes) {
        const glow = reducedMotion
          ? 0.6
          : 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * n.speed + n.phase), 2.2);
        const nx = n.nx * width - ptr.x * 8 * n.depth;
        const ny = n.ny * height - ptr.y * 6 * n.depth;

        const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 8);
        ng.addColorStop(0, `rgba(233, 213, 255, ${(glow * 0.65).toFixed(3)})`);
        ng.addColorStop(0.5, `rgba(139, 92, 246, ${(glow * 0.22).toFixed(3)})`);
        ng.addColorStop(1, "rgba(139, 92, 246, 0)");
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(nx, ny, 8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Slow drifting luminous depth particles
      for (const p of particles) {
        if (!reducedMotion) {
          p.nx = (p.nx + p.vx * dt + 1) % 1;
          p.ny = (p.ny + p.vy * dt + 1) % 1;
        }
        const px = p.nx * width - ptr.x * 12 * p.depth;
        const py = p.ny * height - ptr.y * 9 * p.depth;
        const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 2.6);
        g.addColorStop(0, `${p.tint}${p.alpha.toFixed(3)})`);
        g.addColorStop(1, `${p.tint}0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      draw(performance.now());
    } else {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#060514]"
    >
      {/* 1. Deep Midnight Indigo -> Violet -> Subtle Blue Atmospheric Foundation */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 72% at 50% 42%, rgba(76, 46, 150, 0.36) 0%, rgba(22, 16, 56, 0.88) 54%, #060514 100%)",
        }}
      />

      {/* 2. Painterly Nebula & Soft Aurora Veil Ribbons */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.65, 0.9, 0.65],
                scale: [1, 1.05, 1],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 -top-20 h-[75%] w-[85%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 40% 45%, rgba(168, 85, 247, 0.24) 0%, rgba(99, 102, 241, 0.14) 48%, transparent 74%)",
        }}
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.55, 0.82, 0.55],
                x: [0, -14, 0],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -right-16 h-[72%] w-[80%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 58% 55%, rgba(96, 165, 250, 0.15) 0%, rgba(139, 92, 246, 0.18) 45%, transparent 74%)",
        }}
      />

      {/* 3. Animated Stars, Depth Particles & Delicate Outer Neural Links */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 4. Soft Lavender-Violet Centre Halo Behind Portrait & Welcome Heading */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.7, 0.95, 0.7],
                scale: [0.98, 1.03, 0.98],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[40%] h-[300px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(196, 167, 255, 0.22) 0%, rgba(139, 92, 246, 0.14) 46%, transparent 74%)",
        }}
      />

      {/* 5. Edge Vignette Blending Naturally into Hardware Bezel */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, transparent 45%, rgba(4, 3, 12, 0.52) 100%)",
        }}
      />
    </div>
  );
};
