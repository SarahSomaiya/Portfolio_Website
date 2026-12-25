// Shared single-instance HTMLAudioElement controller for SARAH.OS intro soundtrack (/audio/wandering.mp3).
// Attempts autoplay on page load, supports muted fallback + "Enable Sound" prompt if blocked by browser,
// continues seamlessly through laptop opening, keyboard sweep, and login (ducking softly during typing),
// and fades out smoothly over ~3.5 seconds once the desktop is revealed.

export type SoundtrackStage =
  | "idle"
  | "activating"
  | "opening"
  | "keyboard-sweep"
  | "booting"
  | "login"
  | "desktop-fadeout"
  | "stopped";

const AUDIO_SRC = "/audio/wandering.mp3";

let sharedAudio: HTMLAudioElement | null = null;
let audioUnavailable = false;
let hasCompletedIntro = false;
let fadeRafId: number | null = null;
let autoplayBlockedState = false;
const blockedListeners = new Set<(blocked: boolean) => void>();

let currentStage: SoundtrackStage = "idle";

function notifyBlockedState(blocked: boolean): void {
  if (autoplayBlockedState === blocked) return;
  autoplayBlockedState = blocked;
  blockedListeners.forEach((cb) => cb(blocked));
}

export function subscribeAutoplayBlocked(cb: (blocked: boolean) => void): () => void {
  blockedListeners.add(cb);
  cb(autoplayBlockedState);
  return () => {
    blockedListeners.delete(cb);
  };
}

function getStageMultiplier(stage: SoundtrackStage): number {
  switch (stage) {
    case "idle":
      return 0.72;
    case "activating":
    case "opening":
    case "keyboard-sweep":
      return 1.0;
    case "booting":
    case "login":
      // Duck gently during automated password typing so mechanical keystrokes stay clear
      return 0.45;
    case "desktop-fadeout":
    case "stopped":
      return 0;
  }
}

function computeTargetVolume(stage: SoundtrackStage, muted: boolean, baseVol: number): number {
  if (muted || stage === "desktop-fadeout" || stage === "stopped") return 0;
  const clamped = Math.max(0, Math.min(1, baseVol));
  return Math.max(0, Math.min(1, clamped * getStageMultiplier(stage)));
}

function cancelFade(): void {
  if (fadeRafId !== null) {
    window.cancelAnimationFrame(fadeRafId);
    fadeRafId = null;
  }
}

function fadeAudioVolumeTo(
  targetVolume: number,
  durationMs: number,
  stopAtZero = false
): void {
  if (!sharedAudio) return;
  cancelFade();

  const audio = sharedAudio;
  const startVol = audio.volume;
  const clampedTarget = Math.max(0, Math.min(1, targetVolume));

  if (Math.abs(clampedTarget - startVol) < 0.002 || durationMs <= 0) {
    audio.volume = clampedTarget;
    if (stopAtZero && clampedTarget === 0 && !audio.paused) {
      audio.pause();
      audio.currentTime = 0;
    }
    return;
  }

  const startTime = performance.now();

  const tick = (now: number) => {
    if (!sharedAudio) return;
    const t = Math.min(1, (now - startTime) / durationMs);
    const eased = 1 - Math.pow(1 - t, 2);
    sharedAudio.volume = Math.max(
      0,
      Math.min(1, startVol + (clampedTarget - startVol) * eased)
    );

    if (t < 1) {
      fadeRafId = window.requestAnimationFrame(tick);
    } else {
      fadeRafId = null;
      if (stopAtZero && clampedTarget === 0 && !sharedAudio.paused) {
        sharedAudio.pause();
        sharedAudio.currentTime = 0;
      }
    }
  };

  fadeRafId = window.requestAnimationFrame(tick);
}

function onAudioError(): void {
  audioUnavailable = true;
  cancelFade();
  notifyBlockedState(false);
}

function ensureAudioInstance(): HTMLAudioElement | null {
  if (typeof window === "undefined" || audioUnavailable) return null;
  if (sharedAudio) return sharedAudio;

  try {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audio.addEventListener("error", onAudioError);
    sharedAudio = audio;
    return sharedAudio;
  } catch {
    audioUnavailable = true;
    return null;
  }
}

/**
 * Attempts intro playback immediately on page load.
 * Falls back gracefully to muted autoplay + "Enable Sound" UI cue if browser blocks audible autoplay.
 */
export function attemptInitialAutoplay(muted: boolean, baseVolume: number): void {
  if (hasCompletedIntro || audioUnavailable) return;
  currentStage = "idle";
  if (muted) {
    notifyBlockedState(false);
    return;
  }

  const audio = ensureAudioInstance();
  if (!audio) return;

  if (!audio.paused && !audio.muted) {
    notifyBlockedState(false);
    return;
  }

  audio.muted = false;
  audio.volume = 0;
  audio
    .play()
    .then(() => {
      notifyBlockedState(false);
      fadeAudioVolumeTo(computeTargetVolume("idle", false, baseVolume), 2800, false);
    })
    .catch(() => {
      // Audible autoplay blocked -> fall back to muted autoplay where supported & prompt user cleanly
      audio.muted = true;
      audio
        .play()
        .catch(() => {
          // Even muted autoplay blocked; user click will start playback directly
        });
      notifyBlockedState(true);
    });
}

/**
 * Unlocks/starts audible soundtrack cleanly from a genuine user gesture (Enable Sound button or clicking laptop).
 */
export function unlockSoundtrackFromGesture(
  stage: SoundtrackStage,
  muted: boolean,
  baseVolume: number
): void {
  currentStage = stage;
  if (stage === "desktop-fadeout" || stage === "stopped" || audioUnavailable) return;
  if (muted) return;

  hasCompletedIntro = false;
  const audio = ensureAudioInstance();
  if (!audio) return;

  const target = computeTargetVolume(stage, false, baseVolume);
  const wasMutedOrPaused = audio.paused || audio.muted;
  audio.muted = false;

  if (audio.paused) {
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        notifyBlockedState(false);
        fadeAudioVolumeTo(target, 2600, false);
      })
      .catch(() => {
        notifyBlockedState(true);
      });
  } else {
    notifyBlockedState(false);
    fadeAudioVolumeTo(target, wasMutedOrPaused ? 2200 : 800, false);
  }
}

/**
 * Transitions the soundtrack smoothly across intro stages (without ever restarting on desktop app switches).
 */
export function startOrUpdateSoundtrack(
  stage: SoundtrackStage,
  muted: boolean,
  baseVolume: number
): void {
  currentStage = stage;

  if (stage === "desktop-fadeout") {
    hasCompletedIntro = true;
    notifyBlockedState(false);
    if (sharedAudio && !sharedAudio.paused) {
      fadeAudioVolumeTo(0, 3500, true);
    }
    return;
  }

  if (stage === "stopped") {
    hasCompletedIntro = true;
    notifyBlockedState(false);
    if (sharedAudio && !sharedAudio.paused) {
      fadeAudioVolumeTo(0, 600, true);
    }
    return;
  }

  if (hasCompletedIntro && stage === "idle") {
    // Re-armed cleanly when replaying the opening experience
    hasCompletedIntro = false;
  }

  if (muted || audioUnavailable) {
    if (sharedAudio && !sharedAudio.paused) {
      fadeAudioVolumeTo(0, 300, false);
    }
    return;
  }

  const audio = ensureAudioInstance();
  if (!audio) return;

  // If browser blocked initial autoplay and user has not interacted yet, keep waiting quietly
  if (autoplayBlockedState && (stage === "idle")) return;

  const target = computeTargetVolume(stage, false, baseVolume);
  const fadeMs =
    stage === "login" || stage === "booting"
      ? 900
      : audio.paused || audio.muted
      ? 2400
      : 750;

  audio.muted = false;
  if (audio.paused) {
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        notifyBlockedState(false);
        fadeAudioVolumeTo(target, fadeMs, false);
      })
      .catch(() => {
        notifyBlockedState(true);
      });
  } else {
    notifyBlockedState(false);
    fadeAudioVolumeTo(target, fadeMs, false);
  }
}

/**
 * Live updates mute/volume settings while intro music is active.
 */
export function syncSoundtrackPreferences(muted: boolean, baseVolume: number): void {
  if (audioUnavailable) return;

  if (muted) {
    if (sharedAudio && !sharedAudio.paused) {
      fadeAudioVolumeTo(0, 260, false);
    }
    return;
  }

  if (hasCompletedIntro || currentStage === "desktop-fadeout" || currentStage === "stopped") {
    return;
  }

  const audio = ensureAudioInstance();
  if (!audio) return;

  if (autoplayBlockedState && audio.paused) return;

  const target = computeTargetVolume(currentStage, false, baseVolume);
  audio.muted = false;
  if (!audio.paused) {
    fadeAudioVolumeTo(target, 280, false);
  }
}

/**
 * Marks the intro audio lifecycle ready for a fresh replay when the user replays the laptop opening.
 */
export function resetIntroSoundtrack(): void {
  hasCompletedIntro = false;
  currentStage = "idle";
}

/**
 * Cleans up event listeners and tears down the shared audio instance on app unmount.
 */
export function stopSoundtrack(): void {
  cancelFade();
  notifyBlockedState(false);
  if (!sharedAudio) return;

  const audio = sharedAudio;
  sharedAudio = null;
  currentStage = "stopped";

  try {
    audio.removeEventListener("error", onAudioError);
    audio.pause();
    audio.src = "";
  } catch {
    // Ignore cleanup errors
  }
}
