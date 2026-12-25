import React from "react";
import { CheckCircle2 } from "lucide-react";

const ASPIRATIONS = [
  {
    title: "AI/ML Engineering",
    detail: "Designing reliable machine learning pipelines from feature engineering through deployment.",
  },
  {
    title: "Generative AI Engineering",
    detail: "Architecting multi-agent systems, retrieval-augmented generation, and structured LLM evaluation.",
  },
  {
    title: "Reinforcement Learning",
    detail: "Advancing adaptive decision-making and policy control in dynamic multi-agent simulations.",
  },
  {
    title: "Advanced AI Research",
    detail: "Exploring game-theoretic, neuro-symbolic, and verifiable intelligence architectures.",
  },
  {
    title: "Building Intelligent & Scalable Systems",
    detail: "Combining strong software engineering fundamentals with high-impact AI technologies.",
  },
];

const ACHIEVED_FOUNDATION = [
  "B.Tech CSE at Manipal University Jaipur (CGPA: 9.28)",
  "3 AI/ML internships (RAG Genesis Global, AskLumenAI, 1Stop)",
  "ResearchGate publication on Adversarial Search & Fuzzy Logic",
  "Shipped DQN 3D Traffic Simulator, Document Forgery CV, TruthTeller & Captioning",
];

export const GoalsApp: React.FC = () => {
  return (
    <div className="space-y-5 text-slate-200">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300">
          My Goals
        </p>
        <h2 className="mt-1 font-jakarta text-xl font-bold text-white">
          Career Direction &amp; Future Aspirations
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Explicit distinction between forward-looking career goals and verified achieved milestones.
        </p>
      </div>

      {/* Future Focus & Aspirations */}
      <section>
        <div className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
          <span>Future Direction &amp; Interests</span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {ASPIRATIONS.map((goal) => (
            <div
              key={goal.title}
              className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4"
            >
              <h3 className="font-jakarta text-sm font-semibold text-white">{goal.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{goal.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achieved Qualifications Distinction */}
      <section className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
        <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
          Verified Achieved Foundation (Completed / In-Progress)
        </div>
        <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
          {ACHIEVED_FOUNDATION.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
