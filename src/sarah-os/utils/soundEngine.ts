// Centralised local Web Audio API interface sound manager for SARAH.OS.
// Reuses a single AudioContext, shared master SFX GainNode, and cached AudioBuffers
// across all interface interactions without spawning redundant audio instances.
// Completely independent from soundtrackEngine.ts (/audio/wandering.mp3).

export type InterfaceSfxKey =
  | "app-open"
  | "app-restore"
  | "app-minimize"
  | "app-close"
  | "dock-hover"
  | "dock-select";

interface ActiveVoice {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

const SFX_COOLDOWN_MS: Record<InterfaceSfxKey, number> = {
  "app-open": 120,
  "app-restore": 110,
  "app-minimize": 110,
  "app-close": 100,
  "dock-hover": 85,
  "dock-select": 85,
};

let audioCtx: AudioContext | null = null;
let sfxMasterGain: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let cachedBufferSampleRate = 0;
const interfaceBuffers = new Map<InterfaceSfxKey, AudioBuffer>();
const activeVoices = new Map<InterfaceSfxKey, ActiveVoice>();
const lastPlayedAt = new Map<InterfaceSfxKey, number>();
const activeAmbienceStoppers = new Set<() => void>();

let hasUserInteracted = false;
let gestureListenerAttached = false;
let globalSfxMuted = false;

function markUserInteracted(): void {
  hasUserInteracted = true;
  if (audioCtx && audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
}

function attachGlobalGestureUnlocker(): void {
  if (typeof window === "undefined" || gestureListenerAttached) return;
  gestureListenerAttached = true;

  const onGesture = () => {
    markUserInteracted();
    if (hasUserInteracted && (!audioCtx || audioCtx.state === "running")) {
      window.removeEventListener("pointerdown", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
      window.removeEventListener("touchstart", onGesture, true);
    }
  };

  window.addEventListener("pointerdown", onGesture, { capture: true, passive: true });
  window.addEventListener("keydown", onGesture, { capture: true, passive: true });
  window.addEventListener("touchstart", onGesture, { capture: true, passive: true });
}

if (typeof window !== "undefined") {
  attachGlobalGestureUnlocker();
}

function getAudioContext(fromExplicitGesture = false): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (fromExplicitGesture) {
    hasUserInteracted = true;
  } else {
    attachGlobalGestureUnlocker();
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioCtx) {
    if (!hasUserInteracted) return null;
    audioCtx = new AudioCtx();
  }

  if (audioCtx.state === "suspended" && hasUserInteracted) {
    void audioCtx.resume().catch(() => {});
  }

  if (!sfxMasterGain && audioCtx) {
    sfxMasterGain = audioCtx.createGain();
    sfxMasterGain.gain.value = globalSfxMuted ? 0 : 1;
    sfxMasterGain.connect(audioCtx.destination);
  }

  return audioCtx;
}

function getMasterDestination(ctx: AudioContext): AudioNode {
  if (!sfxMasterGain || sfxMasterGain.context !== ctx) {
    sfxMasterGain = ctx.createGain();
    sfxMasterGain.gain.value = globalSfxMuted ? 0 : 1;
    sfxMasterGain.connect(ctx.destination);
  }
  return sfxMasterGain;
}

export function getSharedAudioContext(): AudioContext | null {
  return getAudioContext(false);
}

export function unlockAudio(): void {
  hasUserInteracted = true;
  const ctx = getAudioContext(true);
  if (ctx && ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }
}

export function stopAllInterfaceSounds(): void {
  activeVoices.forEach((voice) => {
    try {
      voice.gain.gain.cancelScheduledValues(0);
      voice.gain.gain.value = 0;
      voice.source.stop();
      voice.source.disconnect();
      voice.gain.disconnect();
    } catch {
      // Ignore already stopped sources
    }
  });
  activeVoices.clear();

  activeAmbienceStoppers.forEach((stop) => stop());
  activeAmbienceStoppers.clear();
}

export function syncSystemSfxMuted(muted: boolean): void {
  globalSfxMuted = muted;
  if (audioCtx && sfxMasterGain) {
    const now = audioCtx.currentTime;
    sfxMasterGain.gain.cancelScheduledValues(now);
    sfxMasterGain.gain.setTargetAtTime(muted ? 0 : 1, now, muted ? 0.01 : 0.02);
  }
  if (muted) {
    stopAllInterfaceSounds();
  }
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.04); // 40ms short buffer
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.25));
  }
  noiseBuffer = buffer;
  return buffer;
}

// --- Pre-synthesized Reusable macOS-Style Interface Sound Buffers ---

function buildGlassyPopBuffer(ctx: AudioContext): AudioBuffer {
  // Soft glassy macOS-inspired pop (~165ms): rounded pitch lift + delicate crystalline harmonic shimmer
  const duration = 0.165;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase1 = 0;
  let phase2 = 0;
  let prevNoise = 0;

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / 0.008);
    const bodyEnv = attack * Math.exp(-t / 0.044);
    const shimmerEnv = Math.min(1, Math.max(0, (t - 0.012) / 0.012)) * Math.exp(-t / 0.052);

    const f1 = 410 + (690 - 410) * (1 - Math.exp(-t / 0.026));
    const f2 = 1240 + (1560 - 1240) * (1 - Math.exp(-t / 0.032));
    phase1 += (2 * Math.PI * f1) / sr;
    phase2 += (2 * Math.PI * f2) / sr;

    // Gentle filtered air attack transient (first 16ms)
    const raw = (Math.random() * 2 - 1) * 0.35;
    prevNoise = prevNoise * 0.72 + raw * 0.28;
    const airEnv = Math.exp(-t / 0.007);

    const sample =
      0.042 * Math.sin(phase1) * bodyEnv +
      0.016 * Math.sin(phase2) * shimmerEnv +
      0.012 * prevNoise * airEnv;

    ch[i] = sample;
  }
  return buffer;
}

function buildAppRestoreBuffer(ctx: AudioContext): AudioBuffer {
  // Subtle crystal focus/restore chime (~115ms)
  const duration = 0.115;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.min(1, t / 0.007) * Math.exp(-t / 0.032);
    const f = 490 + (660 - 490) * (1 - Math.exp(-t / 0.022));
    phase += (2 * Math.PI * f) / sr;
    ch[i] = 0.028 * Math.sin(phase) * env;
  }
  return buffer;
}

function buildMinimizeWhooshBuffer(ctx: AudioContext): AudioBuffer {
  // Soft descending macOS minimize whoosh (~195ms): smoothed breath sweep + gentle downward sine glide
  const duration = 0.195;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase = 0;
  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const norm = t / duration;
    const bellEnv = Math.sin(Math.PI * Math.pow(norm, 0.72));

    // Descending resonant tonal core (430 Hz -> 175 Hz)
    const freq = 430 * Math.pow(175 / 430, Math.min(1, norm * 1.15));
    phase += (2 * Math.PI * freq) / sr;

    // One-pole lowpass sweep on airy noise for natural descending whoosh
    const alpha = Math.max(0.035, 0.24 * (1 - norm * 0.85));
    const white = Math.random() * 2 - 1;
    lp1 = lp1 + alpha * (white - lp1);
    lp2 = lp2 + alpha * (lp1 - lp2);
    const whooshBand = lp1 - lp2;

    ch[i] =
      (0.024 * Math.sin(phase) + 0.068 * whooshBand) *
      bellEnv *
      Math.exp(-t / 0.11);
  }
  return buffer;
}

function buildCloseClickBuffer(ctx: AudioContext): AudioBuffer {
  // Delicate short closing click (~72ms): distinct damped ceramic/tactile tap + micro pitch settle
  const duration = 0.072;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.min(1, t / 0.0025) * Math.exp(-t / 0.014);
    const f = 760 * Math.pow(210 / 760, Math.min(1, t / 0.038));
    phase += (2 * Math.PI * f) / sr;

    const raw = (Math.random() * 2 - 1) * Math.exp(-t / 0.005);
    const hp = raw - prev;
    prev = raw * 0.85;

    ch[i] = 0.032 * Math.sin(phase) * env + 0.015 * hp;
  }
  return buffer;
}

function buildDockHoverBuffer(ctx: AudioContext): AudioBuffer {
  // Ultra-quiet subtle tactile tick on dock hover (~28ms)
  const duration = 0.028;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.min(1, t / 0.002) * Math.exp(-t / 0.0065);
    phase += (2 * Math.PI * 920) / sr;
    ch[i] = 0.011 * Math.sin(phase) * env;
  }
  return buffer;
}

function buildDockSelectBuffer(ctx: AudioContext): AudioBuffer {
  // Subtle rounded click when selecting an already-focused or dock item (~55ms)
  const duration = 0.055;
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, len, sr);
  const ch = buffer.getChannelData(0);

  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.min(1, t / 0.003) * Math.exp(-t / 0.014);
    const f = 540 + (340 - 540) * (1 - Math.exp(-t / 0.018));
    phase += (2 * Math.PI * f) / sr;
    ch[i] = 0.024 * Math.sin(phase) * env;
  }
  return buffer;
}

function ensureInterfaceBuffer(ctx: AudioContext, key: InterfaceSfxKey): AudioBuffer {
  if (cachedBufferSampleRate !== ctx.sampleRate) {
    interfaceBuffers.clear();
    cachedBufferSampleRate = ctx.sampleRate;
  }
  const existing = interfaceBuffers.get(key);
  if (existing) return existing;

  let built: AudioBuffer;
  switch (key) {
    case "app-open":
      built = buildGlassyPopBuffer(ctx);
      break;
    case "app-restore":
      built = buildAppRestoreBuffer(ctx);
      break;
    case "app-minimize":
      built = buildMinimizeWhooshBuffer(ctx);
      break;
    case "app-close":
      built = buildCloseClickBuffer(ctx);
      break;
    case "dock-hover":
      built = buildDockHoverBuffer(ctx);
      break;
    case "dock-select":
      built = buildDockSelectBuffer(ctx);
      break;
  }
  interfaceBuffers.set(key, built);
  return built;
}

function playInterfaceSfx(key: InterfaceSfxKey, muted: boolean, volumeScale = 1): void {
  if (muted || globalSfxMuted) return;

  const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
  const prevMs = lastPlayedAt.get(key) ?? 0;
  if (nowMs - prevMs < SFX_COOLDOWN_MS[key]) {
    return;
  }

  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  lastPlayedAt.set(key, nowMs);

  // Stop any stale voice for the exact same slot so duplicate clicks never pile up
  const prior = activeVoices.get(key);
  if (prior) {
    try {
      const t = ctx.currentTime;
      prior.gain.gain.setValueAtTime(prior.gain.gain.value, t);
      prior.gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.015);
      prior.source.stop(t + 0.018);
    } catch {
      // Ignore already ended voice
    }
    activeVoices.delete(key);
  }

  const buffer = ensureInterfaceBuffer(ctx, key);
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const gain = ctx.createGain();
  gain.gain.value = volumeScale;

  source.connect(gain);
  gain.connect(getMasterDestination(ctx));

  const voice: ActiveVoice = { source, gain };
  activeVoices.set(key, voice);

  source.onended = () => {
    if (activeVoices.get(key) === voice) {
      activeVoices.delete(key);
    }
    try {
      source.disconnect();
      gain.disconnect();
    } catch {
      // Ignore
    }
  };

  source.start(ctx.currentTime);
}

// --- Desktop Interface & Application SFX Public API ---

export function playAppOpen(muted: boolean): void {
  playInterfaceSfx("app-open", muted, 1.0);
}

export function playAppRestore(muted: boolean): void {
  playInterfaceSfx("app-restore", muted, 0.95);
}

export function playMinimizeSound(muted: boolean): void {
  playInterfaceSfx("app-minimize", muted, 1.0);
}

export function playWindowClose(muted: boolean): void {
  playInterfaceSfx("app-close", muted, 1.0);
}

export function playDockHover(muted: boolean): void {
  playInterfaceSfx("dock-hover", muted, 0.85);
}

export function playDockSelect(muted: boolean): void {
  playInterfaceSfx("dock-select", muted, 0.9);
}

export function playDockTick(muted: boolean): void {
  playInterfaceSfx("dock-select", muted, 0.9);
}

// --- Opening, Typing & Login Sequence SFX ---

export function playKeyTap(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const pitchJitter = 0.96 + Math.random() * 0.08;

  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1850 * pitchJitter, now);
  filter.Q.setValueAtTime(1.8, now);

  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.055, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.018);

  src.connect(filter);
  filter.connect(clickGain);
  clickGain.connect(dest);
  src.start(now);
  src.stop(now + 0.02);

  const osc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(195 * pitchJitter, now);
  osc.frequency.exponentialRampToValueAtTime(88, now + 0.028);

  bodyGain.gain.setValueAtTime(0.042, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.03);

  osc.connect(bodyGain);
  bodyGain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.032);
}

export function playBackspaceTap(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;

  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1050, now);
  filter.Q.setValueAtTime(1.4, now);

  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.028, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.016);

  src.connect(filter);
  filter.connect(clickGain);
  clickGain.connect(dest);
  src.start(now);
  src.stop(now + 0.018);

  const osc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.exponentialRampToValueAtTime(68, now + 0.032);

  bodyGain.gain.setValueAtTime(0.032, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.034);

  osc.connect(bodyGain);
  bodyGain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.036);
}

export function playSubmitChime(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(330, now);
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);

  gain.gain.setValueAtTime(0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.15);
}

export function playStageTick(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);

  gain.gain.setValueAtTime(0.016, now);
  gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.06);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.065);
}

export function playAccessGranted(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const notes = [523.25, 783.99];

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(0.042, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0006, start + 0.36);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + 0.38);
  });
}

export function playDesktopEnter(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const chord = [261.63, 329.63, 392.0, 493.88];
  chord.forEach((freq, idx) => {
    const start = now + idx * 0.055;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(0.022, start + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0006, start + 0.55);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + 0.58);
  });
}

// --- Education Journey Audio (Subtle, Warm, Autoplay-Safe) ---

export function startBusAmbience(muted: boolean): () => void {
  if (muted || globalSfxMuted) return () => {};
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return () => {};

  const dest = getMasterDestination(ctx);
  let stopped = false;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(58, now);

  const subOsc = ctx.createOscillator();
  subOsc.type = "sine";
  subOsc.frequency.setValueAtTime(87, now);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(160, now);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(0.015, now + 0.8);

  osc.connect(filter);
  subOsc.connect(filter);
  filter.connect(masterGain);
  masterGain.connect(dest);

  osc.start(now);
  subOsc.start(now);

  const stopFn = () => {
    if (stopped) return;
    stopped = true;
    activeAmbienceStoppers.delete(stopFn);
    try {
      const t = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(t);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.stop(t + 0.38);
      subOsc.stop(t + 0.38);
    } catch {
      // Ignore already stopped oscillators
    }
  };

  activeAmbienceStoppers.add(stopFn);
  return stopFn;
}

export function playMilestoneChime(muted: boolean, milestoneIndex: 1 | 2): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const notes = milestoneIndex === 1 ? [440, 554.37] : [493.88, 659.25];

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.08;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(0.026, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0006, start + 0.42);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + 0.45);
  });
}

export function playUniversityArrival(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const chord = [349.23, 440.0, 523.25, 659.25];

  chord.forEach((freq, idx) => {
    const start = now + idx * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(0.028, start + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0006, start + 0.85);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + 0.9);
  });
}

// --- Opening, Keyboard Illumination Sweep & Wake Audio ---

export function playLaptopWake(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(110, now);
  osc.frequency.exponentialRampToValueAtTime(220, now + 0.24);

  gain.gain.setValueAtTime(0.0008, now);
  gain.gain.linearRampToValueAtTime(0.026, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.28);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 0.3);
}

export function playKeyboardSweepSound(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(520, now + 0.95);

  filter.type = "bandpass";
  filter.frequency.setValueAtTime(380, now);
  filter.frequency.exponentialRampToValueAtTime(1400, now + 0.95);
  filter.Q.setValueAtTime(1.8, now);

  gain.gain.setValueAtTime(0.0006, now);
  gain.gain.linearRampToValueAtTime(0.022, now + 0.22);
  gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.05);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  osc.start(now);
  osc.stop(now + 1.1);
}

export function playBootInitSound(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const notes = [392.0, 587.33];
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.1;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0006, start);
    gain.gain.linearRampToValueAtTime(0.024, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.36);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + 0.4);
  });
}

export function playMouseClick(muted: boolean): void {
  if (muted || globalSfxMuted) return;
  const ctx = getAudioContext(false);
  if (!ctx || ctx.state !== "running") return;

  const dest = getMasterDestination(ctx);
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.setValueAtTime(1400, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0006, now + 0.015);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(now);
  src.stop(now + 0.018);
}
