import React, { useEffect, useRef, useState } from "react";
import {
  BatteryCharging,
  Compass,
  LogOut,
  Music,
  RotateCcw,
  Volume2,
  VolumeX,
  Wifi,
} from "lucide-react";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { unlockAudio } from "../utils/soundEngine";

interface SystemMenuBarProps {
  activeAppLabel: string | null;
  onLockScreen: () => void;
  onReplayDesktopIntro: () => void;
  onReplayTour?: () => void;
}

export const SystemMenuBar: React.FC<SystemMenuBarProps> = ({
  activeAppLabel,
  onLockScreen,
  onReplayDesktopIntro,
  onReplayTour,
}) => {
  const {
    soundMuted,
    setSoundMuted,
    musicMuted,
    setMusicMuted,
    musicVolume,
    setMusicVolume,
  } = usePortfolioSettings();
  const [now, setNow] = useState<Date>(() => new Date());
  const [audioMenuOpen, setAudioMenuOpen] = useState<boolean>(false);
  const audioPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!audioMenuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (audioPopoverRef.current && !audioPopoverRef.current.contains(e.target as Node)) {
        setAudioMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAudioMenuOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [audioMenuOpen]);

  const formattedDate = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);

  const isAllMuted = soundMuted && musicMuted;

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-8 items-center justify-between border-b border-white/10 bg-[#060911]/80 px-3 sm:px-5 text-[11px] text-slate-200 backdrop-blur-xl select-none">
      {/* Left: SARAH PORTFOLIO Logo + Workspace Indicator */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 font-space text-[12px] font-semibold tracking-[0.04em] text-white">
          <span className="h-2 w-2 rounded-full bg-[#B99AFF] shadow-[0_0_8px_#7650D8]" />
          <span>SARAH PORTFOLIO</span>
        </div>

        <span className="hidden sm:inline text-white/20">/</span>

        <span className="hidden sm:inline truncate font-manrope text-[11px] font-medium text-slate-300/80">
          {activeAppLabel ? activeAppLabel : "Personal Workspace"}
        </span>
      </div>

      {/* Right: Controls, Status & Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 font-manrope text-[11px]">
        {/* Interactive Audio Popover (Sound Effects + Background Music + Volume) */}
        <div ref={audioPopoverRef} className="relative">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              setAudioMenuOpen((o) => !o);
            }}
            aria-expanded={audioMenuOpen}
            aria-label="Audio & soundtrack controls"
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 transition ${
              isAllMuted
                ? "text-slate-500 hover:bg-white/10 hover:text-slate-300"
                : "text-slate-200 hover:bg-white/10 hover:text-white"
            }`}
          >
            {isAllMuted || soundMuted ? (
              <VolumeX className="h-3 w-3" />
            ) : (
              <Volume2 className="h-3 w-3 text-[#B99AFF]" />
            )}
            <span className="hidden md:inline">{soundMuted ? "Muted" : "Sound"}</span>
          </button>

          {audioMenuOpen && (
            <div className="absolute right-0 top-7 z-50 w-60 rounded-xl border border-[#B99AFF]/25 bg-[#0D0919]/95 p-3.5 text-xs text-[#F4F0FF] shadow-[0_18px_45px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
              <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B99AFF]">
                  Audio &amp; Soundtrack
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-200">
                    <Music className="h-3.5 w-3.5 text-[#B99AFF]" />
                    Ambient Music
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudio();
                      setMusicMuted((prev) => !prev);
                    }}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition ${
                      !musicMuted && !soundMuted
                        ? "border-[#B99AFF]/45 bg-[#7650D8]/30 text-[#F4F0FF]"
                        : "border-white/15 bg-white/5 text-slate-400"
                    }`}
                  >
                    {musicMuted || soundMuted ? "Off" : "On"}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-200">
                    <Volume2 className="h-3.5 w-3.5 text-slate-300" />
                    System SFX
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      unlockAudio();
                      setSoundMuted((m) => !m);
                    }}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition ${
                      !soundMuted
                        ? "border-[#57DDBB]/40 bg-[#57DDBB]/15 text-[#57DDBB]"
                        : "border-white/15 bg-white/5 text-slate-400"
                    }`}
                  >
                    {soundMuted ? "Muted" : "Active"}
                  </button>
                </div>

                <div className="space-y-1 pt-0.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <label htmlFor="sarah-os-music-vol">Music Volume</label>
                    <span className="tabular-nums text-[#B99AFF]">
                      {Math.round(musicVolume * 100)}%
                    </span>
                  </div>
                  <input
                    id="sarah-os-music-vol"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(musicVolume * 100)}
                    onChange={(e) => {
                      unlockAudio();
                      setMusicVolume(Number(e.target.value) / 100);
                    }}
                    className="h-1.5 w-full cursor-pointer accent-[#B99AFF]"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <span
          className="hidden sm:inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-slate-300"
          title="Local Workspace Connected"
        >
          <Wifi className="h-3 w-3 text-[#B99AFF]" />
          <span className="hidden lg:inline">LOCAL</span>
        </span>

        <span
          className="hidden md:inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-slate-300"
          title="Power Status"
        >
          <BatteryCharging className="h-3.5 w-3.5 text-[#57DDBB]" />
          <span>100%</span>
        </span>

        {onReplayTour && (
          <button
            type="button"
            onClick={onReplayTour}
            className="hidden sm:inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            title="Replay interactive dock guided tour"
          >
            <Compass className="h-3 w-3 text-[#B99AFF]" />
            <span className="hidden lg:inline">Replay Tour</span>
          </button>
        )}

        <button
          type="button"
          onClick={onReplayDesktopIntro}
          className="hidden sm:inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          title="Replay workspace intro sequence"
        >
          <RotateCcw className="h-3 w-3" />
          <span className="hidden lg:inline">Replay Intro</span>
        </button>

        <button
          type="button"
          onClick={onLockScreen}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          title="Log out & replay opening"
        >
          <LogOut className="h-3 w-3" />
          <span className="hidden sm:inline">Log Out</span>
        </button>

        <div className="h-3.5 w-px bg-white/10" />

        <div className="flex items-center gap-2 font-mono text-[10.5px] text-slate-200">
          <span className="hidden sm:inline text-slate-400">{formattedDate}</span>
          <span className="tabular-nums font-medium">{formattedTime}</span>
        </div>

        {/* Small Profile Identity Chip */}
        <div
          className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] pl-0.5 pr-2 py-0.5"
          title="Sarah K Somaiya"
        >
          <img
            src="/images/sarah-profile.webp"
            alt="Sarah Somaiya"
            className="h-4 w-4 rounded-full object-cover"
          />
          <span className="hidden lg:inline text-[10px] text-slate-200">Sarah</span>
        </div>
      </div>
    </header>
  );
};
