import React, { Suspense, lazy, useEffect, useState } from "react";
import { ProjectWorldId } from "../../projectsConfig";
import { usePortfolioSettings } from "../../../../../components/PortfolioContext";
import { WebGLErrorBoundary } from "../../../../../components/WebGLErrorBoundary";
import { TextDetectionEnvironment } from "./TextDetectionEnvironment";
import { ForensicsLabEnvironment } from "./ForensicsLabEnvironment";
import { CaptioningEnvironment } from "./CaptioningEnvironment";

const RLIntersectionScene = lazy(() =>
  import("./RLIntersectionScene").then((m) => ({ default: m.RLIntersectionScene }))
);

const RLFallback: React.FC<{ mode: "dqn" | "fixed" }> = ({ mode }) => (
  <svg viewBox="0 0 420 230" className="h-full w-full bg-[#050A14]" aria-hidden="true">
    <rect width="420" height="230" fill="#050A14" />
    <rect x="0" y="92" width="420" height="46" fill="#0B1628" />
    <rect x="187" y="0" width="46" height="230" fill="#0B1628" />
    <line x1="0" y1="115" x2="420" y2="115" stroke="#22D3EE" strokeOpacity="0.4" strokeDasharray="8 8" />
    <line x1="210" y1="0" x2="210" y2="230" stroke="#3B82F6" strokeOpacity="0.4" strokeDasharray="8 8" />
    <rect x="112" y="99" width="22" height="10" rx="2" fill="#22D3EE" />
    <rect x="284" y="121" width="22" height="10" rx="2" fill="#22D3EE" />
    <rect x="195" y="34" width="10" height="20" rx="2" fill="#60A5FA" />
    <circle cx="182" cy="88" r="5" fill={mode === "dqn" ? "#22D3EE" : "#FB7185"} />
    <circle cx="238" cy="142" r="5" fill={mode === "dqn" ? "#34D399" : "#FB7185"} />
    <text x="16" y="24" fill="#22D3EE" fontSize="10" fontFamily="JetBrains Mono, monospace">
      CONTROLLER: {mode === "dqn" ? "DQN ADAPTIVE POLICY" : "FIXED-TIME BASELINE"}
    </text>
  </svg>
);

export const ProjectBackdrop: React.FC<{ projectId: ProjectWorldId }> = ({ projectId }) => {
  const { shouldRender3D, reducedMotion } = usePortfolioSettings();
  const [rlMode, setRlMode] = useState<"dqn" | "fixed">("dqn");
  const [emergency, setEmergency] = useState<boolean>(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktopViewport(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (projectId === "rl-traffic") {
    return (
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#040914]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/45 px-3.5 py-2 font-mono text-[10px]">
          <span className="text-cyan-300">3D INTERSECTION TELEMETRY</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setRlMode((m) => (m === "dqn" ? "fixed" : "dqn"))}
              className={`rounded px-2 py-0.5 transition ${
                rlMode === "dqn"
                  ? "bg-cyan-400 text-[#050A14] font-semibold"
                  : "border border-white/20 text-slate-300"
              }`}
            >
              {rlMode === "dqn" ? "DQN Adaptive" : "Fixed Baseline"}
            </button>
            <button
              type="button"
              onClick={() => setEmergency((e) => !e)}
              className={`rounded px-2 py-0.5 transition ${
                emergency
                  ? "bg-sky-400 text-[#050A14] font-semibold"
                  : "border border-white/15 text-slate-300 hover:border-cyan-400/50"
              }`}
            >
              {emergency ? "Emergency: ON" : "Emergency Aware"}
            </button>
          </div>
        </div>

        <div className="h-56 sm:h-64 w-full">
          {shouldRender3D && isDesktopViewport ? (
            <WebGLErrorBoundary fallback={<RLFallback mode={rlMode} />}>
              <Suspense fallback={<RLFallback mode={rlMode} />}>
                <RLIntersectionScene mode={rlMode} emergency={emergency} />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <RLFallback mode={rlMode} />
          )}
        </div>
      </div>
    );
  }

  if (projectId === "ai-content") {
    return (
      <div className="h-60 sm:h-64 w-full">
        <TextDetectionEnvironment reducedMotion={reducedMotion} />
      </div>
    );
  }

  if (projectId === "cv-forgery") {
    return (
      <div className="h-60 sm:h-64 w-full">
        <ForensicsLabEnvironment reducedMotion={reducedMotion} />
      </div>
    );
  }

  return (
    <div className="h-60 sm:h-64 w-full">
      <CaptioningEnvironment reducedMotion={reducedMotion} />
    </div>
  );
};
