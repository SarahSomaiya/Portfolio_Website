import React, { useState } from "react";
import { motion } from "framer-motion";
import { ScanSearch } from "lucide-react";

export const ForensicsLabEnvironment: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const [scanX, setScanX] = useState<number>(54);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-400/25 bg-[radial-gradient(ellipse_at_30%_30%,rgba(20,184,166,0.18),rgba(5,13,13,0.94)_62%,#040808)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
          FORENSIC DOCUMENT INSPECTION LAB
        </span>
        <span className="font-mono text-[10px] text-teal-300">
          ELA · COPY-MOVE · CANNY EDGES
        </span>
      </div>

      {/* Document Inspection Grid & Split Lens */}
      <div className="relative my-3 h-40 w-full overflow-hidden rounded-xl border border-teal-500/30 bg-[#040B0B]">
        {/* Background Inspection Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(20,184,166,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,184,166,0.08)_1px,transparent_1px)] bg-[size:22px_22px]" />

        {/* Right Layer: ELA & Canny Residual Visualization */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="relative h-28 w-56 rounded border border-emerald-400/45 bg-[#041414] p-3">
            <div className="h-2 w-24 rounded bg-emerald-400/40" />
            <div className="mt-2 h-2 w-40 rounded bg-teal-400/25" />
            {/* Highlighted forensic inspection region */}
            <div className="mt-3 flex items-center justify-between">
              <div className="h-8 w-24 rounded border border-dashed border-rose-400/80 bg-rose-500/15 px-1.5 py-1 font-mono text-[8px] text-rose-300">
                ELA ANOMALY
              </div>
              <div className="h-8 w-16 rounded border border-emerald-400/50 bg-emerald-400/10 px-1.5 py-1 font-mono text-[8px] text-emerald-300">
                EDGES
              </div>
            </div>
          </div>
        </div>

        {/* Left Layer: Original Document Sheet */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-[#060E0E] p-4"
          style={{ clipPath: `inset(0 ${100 - scanX}% 0 0)` }}
        >
          <div className="h-28 w-56 rounded border border-white/20 bg-[#0D1717] p-3">
            <div className="h-2 w-24 rounded bg-slate-300/60" />
            <div className="mt-2 h-2 w-40 rounded bg-slate-400/40" />
            <div className="mt-3 flex items-center justify-between">
              <div className="h-8 w-24 rounded bg-slate-500/20" />
              <div className="h-8 w-16 rounded bg-slate-500/20" />
            </div>
          </div>
        </div>

        {/* Animated Laser Scan Sweep */}
        {!reducedMotion && (
          <motion.div
            animate={{ y: [0, 152, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
          />
        )}

        {/* Vertical Split Lens Line */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-emerald-400 shadow-[0_0_12px_#34D399]"
          style={{ left: `${scanX}%` }}
        />
      </div>

      {/* Lens Slider */}
      <div className="flex items-center gap-3 font-mono text-[10px] text-slate-300">
        <ScanSearch className="h-3.5 w-3.5 text-emerald-300" />
        <label htmlFor="forensics-lens-slider" className="shrink-0 text-slate-400">
          INSPECTION LENS ({scanX}%)
        </label>
        <input
          id="forensics-lens-slider"
          type="range"
          min={15}
          max={85}
          value={scanX}
          onChange={(e) => setScanX(Number(e.target.value))}
          className="flex-1 accent-emerald-400"
        />
      </div>
    </div>
  );
};
