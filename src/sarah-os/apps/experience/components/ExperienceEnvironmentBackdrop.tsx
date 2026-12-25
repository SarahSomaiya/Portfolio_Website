import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExperienceId } from "../experienceConfig";

interface Props {
  experienceId: ExperienceId;
  reducedMotion: boolean;
}

export const ExperienceEnvironmentBackdrop: React.FC<Props> = ({
  experienceId,
  reducedMotion,
}) => {
  const [activePipelineNode, setActivePipelineNode] = useState<number>(0);

  if (experienceId === "rag-genesis") {
    const stages = [
      { title: "OCR Extraction", desc: "Handwritten answer sheets parsed into clean text" },
      { title: "3-Stage LLM Eval", desc: "Structured multi-stage grading pipeline" },
      { title: "WebRTC + WhisperX", desc: "ICE/SFU voice RAG & speaker diarization" },
    ];
    return (
      <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-purple-400/30 bg-[radial-gradient(ellipse_at_70%_25%,rgba(168,85,247,0.22),rgba(13,8,26,0.94)_62%,#06040D)] p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-widest">
          <span className="text-purple-300">AI SYSTEMS // NEURAL &amp; VOICE PIPELINE</span>
          <span className="text-cyan-300">GEMINI · WEBRTC · WHISPERX</span>
        </div>

        {/* Interactive Node Visualization */}
        <div className="my-3 grid grid-cols-3 gap-2">
          {stages.map((st, idx) => {
            const active = idx === activePipelineNode;
            return (
              <button
                key={st.title}
                type="button"
                onClick={() => setActivePipelineNode(idx)}
                className={`rounded-xl border p-2.5 text-left transition ${
                  active
                    ? "border-purple-400 bg-purple-500/20 shadow-[0_0_18px_rgba(168,85,247,0.28)]"
                    : "border-white/10 bg-black/45 hover:border-purple-400/40"
                }`}
              >
                <div className="font-mono text-[9px] text-purple-300">NODE 0{idx + 1}</div>
                <div className="mt-1 font-jakarta text-xs font-semibold text-white">
                  {st.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Connected Retrieval & Diarization Wave Graphic */}
        <div className="relative flex h-24 items-center justify-between rounded-xl border border-white/10 bg-black/50 px-4">
          <div className="max-w-[65%]">
            <div className="font-mono text-[10px] uppercase text-cyan-300">
              {stages[activePipelineNode].title}
            </div>
            <p className="mt-1 text-xs text-slate-300">{stages[activePipelineNode].desc}</p>
          </div>

          <div className="flex items-center gap-1" aria-hidden="true">
            {[18, 34, 24, 42, 28, 36, 20].map((h, i) => (
              <motion.span
                key={i}
                animate={
                  reducedMotion
                    ? undefined
                    : { height: [h * 0.6, h, h * 0.55, h * 0.9] }
                }
                transition={{ duration: 1.6 + i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                style={{ height: h }}
                className="w-1 rounded-full bg-gradient-to-t from-purple-400 to-cyan-300"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (experienceId === "asklumenai") {
    return (
      <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-400/30 bg-[radial-gradient(ellipse_at_28%_28%,rgba(59,130,246,0.22),rgba(6,13,28,0.94)_62%,#040812)] p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-widest">
          <span className="text-blue-300">LANGUAGE INTELLIGENCE // CITATION GRAPH</span>
          <span className="text-cyan-300">35+ TOOLS · LANGGRAPH</span>
        </div>

        <div className="my-3 flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-black/45 p-3">
          <svg viewBox="0 0 340 130" className="h-32 w-full" aria-hidden="true">
            <g stroke="#3B82F6" strokeOpacity="0.4" strokeWidth="1.2">
              <line x1="58" y1="65" x2="148" y2="36" />
              <line x1="58" y1="65" x2="148" y2="94" />
              <line x1="148" y1="36" x2="256" y2="45" />
              <line x1="148" y1="94" x2="256" y2="85" />
              <line x1="148" y1="36" x2="148" y2="94" />
            </g>
            {[
              { x: 58, y: 65, label: "LangGraph", c: "#22D3EE" },
              { x: 148, y: 36, label: "Pinecone", c: "#3B82F6" },
              { x: 148, y: 94, label: "PostgreSQL", c: "#60A5FA" },
              { x: 256, y: 45, label: "Synthesis", c: "#22D3EE" },
              { x: 256, y: 85, label: "Gap Analysis", c: "#93C5FD" },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="10" fill={node.c} fillOpacity="0.2" stroke={node.c} />
                <text
                  x={node.x}
                  y={node.y + 20}
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>PINECONE + POSTGRESQL + REDIS</span>
          <span className="text-blue-300">MISTRAL AI · TAVILY · FASTAPI</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-teal-400/30 bg-[radial-gradient(ellipse_at_75%_25%,rgba(20,184,166,0.22),rgba(5,16,20,0.94)_62%,#040A0D)] p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-widest">
        <span className="text-teal-300">DATA INTELLIGENCE // CLUSTERING &amp; PCA</span>
        <span className="text-emerald-300">10,000+ RECORDS · +15% GAIN</span>
      </div>

      <div className="my-3 flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-black/45 p-3">
        <svg viewBox="0 0 340 130" className="h-32 w-full" aria-hidden="true">
          {/* PCA Projection Axes */}
          <line x1="20" y1="108" x2="315" y2="24" stroke="#14B8A6" strokeOpacity="0.25" strokeDasharray="4 4" />
          <line x1="70" y1="18" x2="255" y2="115" stroke="#34D399" strokeOpacity="0.2" strokeDasharray="4 4" />
          {/* K-Means Clusters */}
          {[
            { cx: 88, cy: 48, c: "#14B8A6" },
            { cx: 74, cy: 62, c: "#14B8A6" },
            { cx: 102, cy: 58, c: "#14B8A6" },
            { cx: 185, cy: 44, c: "#34D399" },
            { cx: 202, cy: 56, c: "#34D399" },
            { cx: 175, cy: 62, c: "#34D399" },
            { cx: 258, cy: 84, c: "#38BDF8" },
            { cx: 274, cy: 72, c: "#38BDF8" },
            { cx: 245, cy: 92, c: "#38BDF8" },
          ].map((pt, i) => (
            <circle key={i} cx={pt.cx} cy={pt.cy} r="4.5" fill={pt.c} fillOpacity="0.75" />
          ))}
          <text x="18" y="22" fill="#5EEAD4" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            K-MEANS SEGMENTATION · PCA PROJECTION
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
        <span>SUPERVISED &amp; UNSUPERVISED ML</span>
        <span className="text-emerald-300">FEATURE ENGINEERING + PCA</span>
      </div>
    </div>
  );
};
