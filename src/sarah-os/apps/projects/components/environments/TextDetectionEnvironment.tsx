import React, { useState } from "react";
import { motion } from "framer-motion";

const SAMPLES = [
  {
    id: "sample-a",
    label: "Sample Input A",
    excerpt:
      "Furthermore, leveraging multi-faceted architectures yields comprehensive synergy across downstream benchmarks.",
    classification: "AI-Generated Pattern Signal",
    barColor: "#A78BFA",
  },
  {
    id: "sample-b",
    label: "Sample Input B",
    excerpt:
      "When I ran the replay buffer overnight, the loss spiked right after target sync until I tuned the learning rate.",
    classification: "Human-Written Pattern Signal",
    barColor: "#38BDF8",
  },
] as const;

export const TextDetectionEnvironment: React.FC<{ reducedMotion: boolean }> = ({
  reducedMotion,
}) => {
  const [activeId, setActiveId] = useState<"sample-a" | "sample-b">("sample-a");
  const sample = SAMPLES.find((s) => s.id === activeId) ?? SAMPLES[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-violet-400/25 bg-[radial-gradient(ellipse_at_70%_25%,rgba(139,92,246,0.22),rgba(10,10,22,0.92)_62%,#060711)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-violet-300">
          HC3 TEXT CLASSIFICATION PIPELINE
        </span>
        <div className="flex gap-1.5">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition ${
                activeId === s.id
                  ? "bg-violet-400 text-[#070612] font-semibold"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:border-violet-400/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layered Floating Document + TF-IDF Classification Pathway */}
      <div className="my-auto grid gap-3 py-3 sm:grid-cols-12 sm:items-center">
        <motion.div
          animate={reducedMotion ? undefined : { y: [-2, 2, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="sm:col-span-6 rounded-xl border border-violet-400/30 bg-black/50 p-3.5 backdrop-blur-md"
        >
          <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Document Fragment
          </div>
          <p className="mt-1.5 text-xs italic leading-relaxed text-slate-200">
            &ldquo;{sample.excerpt}&rdquo;
          </p>
        </motion.div>

        <div className="sm:col-span-6 space-y-2.5">
          <div className="rounded-xl border border-white/10 bg-black/45 p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
              <span>TF-IDF + Logistic Regression</span>
              <span className="text-violet-300">Flask REST</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                key={sample.id}
                initial={{ width: "18%" }}
                animate={{ width: sample.id === "sample-a" ? "82%" : "24%" }}
                transition={{ duration: reducedMotion ? 0.1 : 0.6 }}
                className="h-full rounded-full"
                style={{ backgroundColor: sample.barColor }}
              />
            </div>
            <div className="mt-2 font-mono text-[11px] font-semibold" style={{ color: sample.barColor }}>
              {sample.classification}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>MULTI-FORMAT INGESTION</span>
        <span className="text-blue-300">HUGGING FACE API + SCIKIT-LEARN</span>
      </div>
    </div>
  );
};
