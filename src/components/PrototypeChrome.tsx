import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Sparkles, EyeOff, Cpu, ChevronUp, ChevronDown } from "lucide-react";
import { usePortfolioSettings } from "./PortfolioContext";

const ROUTES = [
  { path: "/", label: "Selector" },
  { path: "/01-portal", label: "01 Portal" },
  { path: "/02-policy-lab", label: "02 Policy Lab" },
  { path: "/03-neural-universe", label: "03 Neural" },
  { path: "/04-forensic-prism", label: "04 Prism" },
];

export const PrototypeChrome: React.FC = () => {
  const { pathname } = useLocation();
  const { reducedMotion, setReducedMotion, forceFallback, setForceFallback, webglSupported } =
    usePortfolioSettings();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      aria-label="Prototype switcher and accessibility controls"
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]"
    >
      <div className="rounded-2xl border border-white/15 bg-[#07090D]/90 px-3 py-2 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-cyan-400" />
            <span>Prototypes</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setReducedMotion(!reducedMotion)}
              aria-pressed={reducedMotion}
              title="Toggle Reduced Motion"
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] transition ${
                reducedMotion
                  ? "bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {reducedMotion ? <EyeOff className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
              <span className="hidden sm:inline">{reducedMotion ? "Reduced" : "Motion"}</span>
            </button>

            <button
              type="button"
              onClick={() => setForceFallback(!forceFallback)}
              aria-pressed={forceFallback}
              title={webglSupported ? "Toggle 2D Fallback Mode" : "WebGL unavailable — 2D Fallback active"}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] transition ${
                forceFallback || !webglSupported
                  ? "bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40"
                  : "text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Cpu className="h-3 w-3" />
              <span className="hidden sm:inline">
                {!webglSupported ? "No-WebGL" : forceFallback ? "2D Mode" : "3D"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              aria-label={collapsed ? "Expand switcher" : "Collapse switcher"}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              {collapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {!collapsed && (
          <nav className="mt-2 flex flex-wrap gap-1 border-t border-white/10 pt-2">
            {ROUTES.map((r) => {
              const active = pathname === r.path;
              return (
                <Link
                  key={r.path}
                  to={r.path}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                    active
                      ? "bg-white text-[#07090D] font-semibold"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {r.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </aside>
  );
};
