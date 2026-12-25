import React from "react";
import { Cpu, EyeOff, Film, Image as ImageIcon, Music, RotateCcw, Sparkles, Volume2, VolumeX } from "lucide-react";
import { usePortfolioSettings } from "../../components/PortfolioContext";
import { unlockAudio } from "../utils/soundEngine";

interface SettingsAppProps {
  onReplayOpening: () => void;
  onReplayDesktopIntro: () => void;
  onReplayTour?: () => void;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  onReplayOpening,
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
    reducedMotion,
    setReducedMotion,
    liveWallpaper,
    setLiveWallpaper,
    forceFallback,
    setForceFallback,
    webglSupported,
  } = usePortfolioSettings();

  return (
    <div className="space-y-5 text-slate-200">
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
          SYS // Preferences
        </p>
        <h2 className="mt-1 font-space text-xl font-bold text-white">SARAH PORTFOLIO Settings</h2>
        <p className="mt-1 text-xs text-slate-400">
          Control system audio, motion accessibility, and hardware rendering preferences.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-jakarta text-sm font-semibold text-white">Sound Effects &amp; Audio</div>
              <div className="text-xs text-slate-400">
                Typing, window open/close, and interface feedback sounds
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                setSoundMuted((m) => !m);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                soundMuted
                  ? "border-white/15 bg-white/5 text-slate-400"
                  : "border-[#B99AFF]/45 bg-[#7650D8]/20 text-[#F4F0FF]"
              }`}
            >
              {soundMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {soundMuted ? "Muted" : "Enabled"}
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3">
            <div>
              <div className="flex items-center gap-1.5 font-jakarta text-sm font-semibold text-white">
                <Music className="h-3.5 w-3.5 text-[#B99AFF]" />
                Ambient Background Music
              </div>
              <div className="text-xs text-slate-400">
                Continuous cinematic synth &amp; piano soundtrack
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                setMusicMuted((m) => !m);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                musicMuted || soundMuted
                  ? "border-white/15 bg-white/5 text-slate-400"
                  : "border-[#B99AFF]/45 bg-[#7650D8]/20 text-[#F4F0FF]"
              }`}
            >
              {musicMuted || soundMuted ? "Off" : "Playing"}
            </button>
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 pt-3">
            <label htmlFor="settings-music-vol" className="font-mono text-[11px] text-slate-400">
              Music Volume
            </label>
            <input
              id="settings-music-vol"
              type="range"
              min={0}
              max={100}
              value={Math.round(musicVolume * 100)}
              onChange={(e) => {
                unlockAudio();
                setMusicVolume(Number(e.target.value) / 100);
              }}
              className="h-1.5 flex-1 cursor-pointer accent-[#B99AFF]"
            />
            <span className="w-10 text-right font-mono text-[11px] tabular-nums text-[#B99AFF]">
              {Math.round(musicVolume * 100)}%
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <div className="font-jakarta text-sm font-semibold text-white">Live Desktop Wallpaper</div>
            <div className="text-xs text-slate-400">
              {reducedMotion
                ? "Static photo active while Reduced Motion is enabled"
                : "Looping Golden Gate coastal sunset motion video"}
            </div>
          </div>
          <button
            type="button"
            disabled={reducedMotion}
            onClick={() => setLiveWallpaper((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition disabled:opacity-50 ${
              liveWallpaper && !reducedMotion
                ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                : "border-white/15 bg-white/5 text-slate-300"
            }`}
          >
            {liveWallpaper && !reducedMotion ? (
              <Film className="h-3.5 w-3.5" />
            ) : (
              <ImageIcon className="h-3.5 w-3.5" />
            )}
            {liveWallpaper && !reducedMotion ? "Live Ocean" : "Static Photo"}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <div className="font-jakarta text-sm font-semibold text-white">Reduced Motion</div>
            <div className="text-xs text-slate-400">
              Disables ambient wallpaper drift, dock zoom, and 3D camera sweeps
            </div>
          </div>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
              reducedMotion
                ? "border-amber-400/50 bg-amber-400/15 text-amber-200"
                : "border-white/15 bg-white/5 text-slate-300"
            }`}
          >
            {reducedMotion ? <EyeOff className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
            {reducedMotion ? "Reduced" : "Standard"}
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <div className="font-jakarta text-sm font-semibold text-white">3D Hardware Mode</div>
            <div className="text-xs text-slate-400">
              {webglSupported
                ? "WebGL available for opening laptop hardware sequence"
                : "WebGL unavailable — 2D fallback active"}
            </div>
          </div>
          <button
            type="button"
            disabled={!webglSupported}
            onClick={() => setForceFallback(!forceFallback)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200 disabled:opacity-50"
          >
            <Cpu className="h-3.5 w-3.5 text-cyan-300" />
            {forceFallback || !webglSupported ? "2D Fallback" : "3D Active"}
          </button>
        </div>

        {onReplayTour && (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div>
              <div className="font-jakarta text-sm font-semibold text-white">Guided Tour</div>
              <div className="text-xs text-slate-400">
                Replay the interactive dock walkthrough across Sarah&apos;s workspace
              </div>
            </div>
            <button
              type="button"
              onClick={onReplayTour}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#B99AFF]/40 bg-[#7650D8]/20 px-3 py-1.5 font-mono text-xs text-[#F4F0FF] hover:bg-[#7650D8]/35"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#B99AFF]" />
              Replay Tour
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <div className="font-jakarta text-sm font-semibold text-white">Desktop Intro Sequence</div>
            <div className="text-xs text-slate-400">
              Replay the 5-window pre-opened workspace &amp; sequential minimize choreography
            </div>
          </div>
          <button
            type="button"
            onClick={onReplayDesktopIntro}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-400/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Intro
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <div className="font-jakarta text-sm font-semibold text-white">Opening Sequence</div>
            <div className="text-xs text-slate-400">
              Lock desktop and replay the MacBook lid-open &amp; login sequence
            </div>
          </div>
          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[#05070C] hover:bg-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        </div>
      </div>
    </div>
  );
};
