import React from "react";
import { DesktopAppId, DesktopAppMeta } from "../types/workspace";
import { AppGlyph } from "./AppGlyph";

interface DesktopIconProps {
  app: DesktopAppMeta;
  selected: boolean;
  isOpen: boolean;
  onSelect: (id: DesktopAppId) => void;
  onOpen: (id: DesktopAppId) => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({
  app,
  selected,
  isOpen,
  onSelect,
  onOpen,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(app.id);
    if (window.innerWidth < 768) {
      onOpen(app.id);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpen(app.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(app.id);
      onOpen(app.id);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onKeyDown={handleKeyDown}
      aria-label={`Open ${app.label}`}
      className={`group flex w-full flex-col items-center gap-1.5 rounded-xl p-2 text-center transition duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
        selected
          ? "bg-white/10 ring-1 ring-cyan-400/50 backdrop-blur-md"
          : "hover:bg-white/[0.05]"
      }`}
    >
      <div
        className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.11] to-white/[0.03] shadow-[0_8px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:border-white/30"
        style={{
          color: app.accent,
          boxShadow: selected
            ? `0 0 20px ${app.accent}33, 0 8px 20px rgba(0,0,0,0.5)`
            : undefined,
        }}
      >
        <AppGlyph id={app.id} className="h-5 w-5" />
        {isOpen && (
          <span
            aria-hidden="true"
            className="absolute -bottom-1 h-1 w-1 rounded-full bg-cyan-400 shadow-[0_0_6px_#22D3EE]"
          />
        )}
      </div>

      <span className="max-w-[84px] truncate rounded px-1 py-0.5 font-mono text-[10px] font-medium tracking-wider text-slate-200 drop-shadow">
        {app.shortTitle}
      </span>
    </button>
  );
};
