import React, { useState } from "react";

const BOOT_LINES = [
  "> Initializing SARAH PORTFOLIO...",
  "> Loading engineering workspace...",
  "> AI modules ready",
  "> Research workspace initialized",
  "> System status: ONLINE",
] as const;

export const TerminalApp: React.FC<{ reducedMotion?: boolean }> = () => {
  const [cmdInput, setCmdInput] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    let out = `sarah-portfolio: command '${raw}' — try 'help', 'whoami', or 'ls'`;
    if (lower === "help") {
      out = "Available commands: whoami, ls, status, clear";
    } else if (lower === "whoami") {
      out = "Sarah K Somaiya — AI/ML & Generative AI Engineer";
    } else if (lower === "ls") {
      out = "about/  projects/  experience/  skills/  research/  resume.pdf";
    } else if (lower === "status") {
      out = "ONLINE · AI Workspace Active · 10 Portfolio Apps Ready";
    } else if (lower === "clear") {
      setHistory([]);
      setCmdInput("");
      return;
    }
    setHistory((prev) => [...prev, `$ ${raw}`, out]);
    setCmdInput("");
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#04060A] p-3.5 font-mono text-xs text-slate-200">
      <div className="space-y-1.5 overflow-y-auto">
        <div className="text-[10px] text-slate-500">zsh — sarah@portfolio</div>
        {BOOT_LINES.map((line, idx) => (
          <div
            key={line}
            className={
              idx === BOOT_LINES.length - 1 ? "text-emerald-300 font-semibold" : "text-cyan-200/90"
            }
          >
            {line}
          </div>
        ))}
        {history.map((line, idx) => (
          <div
            key={idx}
            className={line.startsWith("$") ? "text-white pt-1" : "text-slate-400"}
          >
            {line}
          </div>
        ))}
      </div>

      <form onSubmit={handleCommand} className="mt-3 flex items-center gap-2 border-t border-white/10 pt-2">
        <span className="text-emerald-400">$</span>
        <input
          type="text"
          value={cmdInput}
          onChange={(e) => setCmdInput(e.target.value)}
          placeholder="Type 'help' or 'whoami'..."
          className="w-full bg-transparent text-xs text-white outline-none placeholder:text-slate-600"
        />
      </form>
    </div>
  );
};
