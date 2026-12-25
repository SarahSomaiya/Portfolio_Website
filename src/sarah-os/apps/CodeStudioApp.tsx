import React, { useState } from "react";
import { FileCode2, FolderOpen, Terminal } from "lucide-react";

interface VirtualFile {
  name: string;
  lang: string;
  lines: string[];
}

const VIRTUAL_FILES: VirtualFile[] = [
  {
    name: "dqn_agent.py",
    lang: "Python",
    lines: [
      "import random",
      "from collections import deque",
      "import numpy as np",
      "",
      "class DQNTrafficAgent:",
      '    """Adaptive signal controller with 15D state & 2x64 network."""',
      "",
      "    def __init__(self, state_dim: int = 15, action_dim: int = 2):",
      "        self.state_dim = state_dim",
      "        self.action_dim = action_dim",
      "        self.hidden_units = (64, 64)",
      "        self.replay_buffer = deque(maxlen=10_000)",
      "        self.epsilon = 1.0",
      "        self.epsilon_min = 0.05",
      "        self.gamma = 0.95",
      "",
      "    def select_action(self, state: np.ndarray) -> int:",
      "        if random.random() < self.epsilon:",
      "            return random.randrange(self.action_dim)",
      "        q_values = self.policy_net.predict(state)",
      "        return int(np.argmax(q_values))",
      "",
      "    def store_transition(self, s, a, r, s_next, done: bool):",
      "        self.replay_buffer.append((s, a, r, s_next, done))",
    ],
  },
  {
    name: "state_encoder.py",
    lang: "Python",
    lines: [
      "def encode_intersection_state(queues, wait_times, density, emergency):",
      '    """Builds the 15-dimensional state representation for RL."""',
      "    state = [",
      "        *queues,        # lane queue lengths",
      "        *wait_times,    # normalized vehicle waiting times",
      "        density,        # intersection traffic density",
      "        int(emergency), # emergency vehicle awareness flag",
      "    ]",
      "    return state",
    ],
  },
  {
    name: "README.md",
    lang: "Markdown",
    lines: [
      "# RL Traffic Light Simulator",
      "",
      "- Deep Q-Network (DQN) adaptive signal control",
      "- 15-dimensional traffic state representation",
      "- Two 64-unit hidden layers + 10,000-transition replay",
      "- Target network synchronization & epsilon-greedy policy",
      "- Interactive Three.js 3D intersection + fixed-time baseline",
    ],
  },
];

export const CodeStudioApp: React.FC = () => {
  const [activeFile, setActiveFile] = useState<string>("dqn_agent.py");
  const current = VIRTUAL_FILES.find((f) => f.name === activeFile) ?? VIRTUAL_FILES[0];

  const colorizeLine = (line: string) => {
    if (line.trim().startsWith("#") || line.trim().startsWith('"""')) {
      return "text-slate-400 italic";
    }
    if (/^(import|from|class|def|return|if)\b/.test(line.trim())) {
      return "text-cyan-300";
    }
    if (line.includes("self.")) {
      return "text-sky-200";
    }
    return "text-slate-200";
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#05080F] text-slate-200">
      {/* Editor Tabs */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#080C16] px-2 pt-1.5">
        <div className="flex items-center gap-1 overflow-x-auto">
          {VIRTUAL_FILES.map((file) => {
            const active = file.name === activeFile;
            return (
              <button
                key={file.name}
                type="button"
                onClick={() => setActiveFile(file.name)}
                className={`inline-flex items-center gap-1.5 rounded-t-md border-t px-3 py-1 font-mono text-[10px] transition ${
                  active
                    ? "border-cyan-400 bg-[#05080F] text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <FileCode2 className="h-3 w-3 text-cyan-400" />
                {file.name}
              </button>
            );
          })}
        </div>
        <span className="hidden sm:inline pr-2 font-mono text-[9px] uppercase text-slate-500">
          {current.lang} · Simulated IDE
        </span>
      </div>

      {/* Main Split: File Explorer + Code View */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="hidden sm:flex w-36 shrink-0 flex-col border-r border-white/10 bg-[#070A12] p-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <FolderOpen className="h-3 w-3 text-sky-400" />
            <span>rl-traffic</span>
          </div>
          <div className="mt-2 space-y-1">
            {VIRTUAL_FILES.map((f) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setActiveFile(f.name)}
                className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-left font-mono text-[10px] transition ${
                  f.name === activeFile
                    ? "bg-cyan-400/15 text-cyan-200"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <FileCode2 className="h-3 w-3 shrink-0" />
                <span className="truncate">{f.name}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Code Lines */}
        <div className="flex-1 overflow-auto p-3 font-mono text-[11px] leading-5">
          {current.lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-slate-600">{i + 1}</span>
              <pre className={`whitespace-pre ${colorizeLine(line)}`}>{line || " "}</pre>
            </div>
          ))}
        </div>
      </div>

      {/* Integrated Terminal Panel */}
      <div className="border-t border-white/10 bg-[#060910] px-3 py-2 font-mono text-[10px] text-slate-400">
        <div className="flex items-center gap-2 text-emerald-300">
          <Terminal className="h-3 w-3" />
          <span>~/rl-traffic-sim $</span>
          <span className="text-slate-300">DQN module loaded · 15D state · 10k replay ready</span>
        </div>
      </div>
    </div>
  );
};
