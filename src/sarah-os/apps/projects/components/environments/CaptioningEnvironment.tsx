import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TOKENS = ["<start>", "a", "lit", "scene", "decoded", "via", "attention", "<end>"];

export const CaptioningEnvironment: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const [activePatch, setActivePatch] = useState<number>(4);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setActivePatch((p) => (p + 1) % 9);
    }, 900);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const tokenIdx = activePatch % TOKENS.length;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-amber-400/25 bg-[radial-gradient(ellipse_at_25%_30%,rgba(245,158,11,0.18),rgba(17,12,28,0.94)_58%,#07060D)] p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-widest">
        <span className="text-amber-300">INCEPTIONV3 CNN → ATTENTION → LSTM</span>
        <span className="text-violet-300">SEQ DECODER</span>
      </div>

      <div className="my-auto grid grid-cols-12 items-center gap-3 py-3">
        {/* 3x3 Visual Feature Patches */}
        <div className="col-span-5 flex flex-col items-center">
          <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-amber-400/25 bg-black/50 p-2.5">
            {Array.from({ length: 9 }).map((_, idx) => {
              const hot = idx === activePatch;
              return (
                <motion.div
                  key={idx}
                  animate={hot && !reducedMotion ? { scale: 1.08 } : { scale: 1 }}
                  className={`h-7 w-7 rounded border transition-colors ${
                    hot
                      ? "border-amber-300 bg-amber-400/40 shadow-[0_0_12px_rgba(245,158,11,0.45)]"
                      : "border-white/10 bg-violet-500/15"
                  }`}
                />
              );
            })}
          </div>
          <span className="mt-1.5 font-mono text-[9px] text-slate-400">
            CNN Spatial Features
          </span>
        </div>

        {/* Attention Bridge */}
        <div className="col-span-2 flex flex-col items-center justify-center gap-1">
          <div className="h-0.5 w-full bg-gradient-to-r from-amber-400 via-violet-400 to-sky-400" />
          <span className="font-mono text-[8px] uppercase text-amber-200">Attn</span>
        </div>

        {/* Emerging Language Tokens */}
        <div className="col-span-5 rounded-xl border border-violet-400/25 bg-black/50 p-3">
          <div className="font-mono text-[9px] uppercase text-violet-300">
            LSTM Token Stream
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {TOKENS.map((tok, i) => {
              const active = i === tokenIdx;
              const revealed = i <= tokenIdx || reducedMotion;
              return (
                <span
                  key={tok}
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition ${
                    active
                      ? "bg-amber-400 text-[#07060D] font-bold"
                      : revealed
                      ? "bg-white/10 text-slate-200"
                      : "bg-white/[0.03] text-slate-600"
                  }`}
                >
                  {tok}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>IMAGE-TO-TEXT SEQUENCE</span>
        <span className="text-amber-300">TENSORFLOW / KERAS</span>
      </div>
    </div>
  );
};
