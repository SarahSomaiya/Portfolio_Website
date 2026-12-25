import React, { useEffect, useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";

const STREAMED_RESPONSE =
  "Active modules synced for Sarah's engineering workspace: (1) Deep Q-Network intersection control utilizing a 15-dimensional traffic state vector, two 64-unit hidden layers, and a 10,000-transition replay buffer; (2) Multi-agent RAG orchestration with vector embeddings and citation networks; and (3) Forensic document analysis via Error Level Analysis and edge detection.";

export const AIAssistantApp: React.FC<{ reducedMotion?: boolean }> = ({ reducedMotion = false }) => {
  const [visibleChars, setVisibleChars] = useState<number>(
    reducedMotion ? STREAMED_RESPONSE.length : 18
  );
  const [draftPrompt, setDraftPrompt] = useState<string>("");
  const [customReplies, setCustomReplies] = useState<{ q: string; a: string }[]>([]);

  useEffect(() => {
    if (reducedMotion || visibleChars >= STREAMED_RESPONSE.length) return;
    const id = window.setInterval(() => {
      setVisibleChars((c) => {
        if (c >= STREAMED_RESPONSE.length) {
          window.clearInterval(id);
          return c;
        }
        return Math.min(STREAMED_RESPONSE.length, c + 4);
      });
    }, 24);
    return () => window.clearInterval(id);
  }, [reducedMotion, visibleChars]);

  const isGenerating = visibleChars < STREAMED_RESPONSE.length;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const q = draftPrompt.trim();
    if (!q) return;
    setCustomReplies((prev) => [
      ...prev,
      {
        q,
        a: "Simulated local workspace response: explore the Projects, Experience, and Research applications in the dock below for verified architecture details.",
      },
    ]);
    setDraftPrompt("");
  };

  return (
    <div className="flex h-full flex-col justify-between gap-3 text-slate-200">
      {/* Top Status Strip */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/30">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-jakarta text-xs font-semibold text-white">AI Assistant</div>
            <div className="font-mono text-[9px] text-slate-400">LOCAL SIMULATION</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          AI WORKSPACE ACTIVE
        </span>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 space-y-3 overflow-y-auto pr-1 text-xs">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300">
            <User className="h-3 w-3" />
          </span>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-slate-200">
            Summarize the active AI/ML and research architecture modules loaded in SARAH PORTFOLIO.
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Sparkles className="h-3 w-3" />
          </span>
          <div className="rounded-xl border border-cyan-400/20 bg-[#07111C] px-3 py-2.5 leading-relaxed text-slate-200">
            <span>{STREAMED_RESPONSE.slice(0, visibleChars)}</span>
            {isGenerating && (
              <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-cyan-300 align-middle" />
            )}
          </div>
        </div>

        {customReplies.map((item, idx) => (
          <React.Fragment key={idx}>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300">
                <User className="h-3 w-3" />
              </span>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-slate-200">
                {item.q}
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Sparkles className="h-3 w-3" />
              </span>
              <div className="rounded-xl border border-cyan-400/20 bg-[#07111C] px-3 py-2 text-slate-200">
                {item.a}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Simulated Prompt Input */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-3 py-1.5"
      >
        <input
          type="text"
          value={draftPrompt}
          onChange={(e) => setDraftPrompt(e.target.value)}
          placeholder="Ask simulated AI assistant..."
          className="w-full bg-transparent text-xs text-white outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          aria-label="Send simulated prompt"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-300 transition hover:bg-cyan-400 hover:text-[#05070C]"
        >
          <Send className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
};
