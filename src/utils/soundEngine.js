// Lightweight, zero-asset generative Web Audio API micro-interaction synthesizer.
// Muted by default until the user explicitly toggles SFX on.

let audioCtx = null;
let enabled = false;
let lastHoverTime = 0;
const listeners = new Set();

function ensureContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function notify() {
  listeners.forEach((fn) => {
    try {
      fn(enabled);
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function isSoundEnabled() {
  return enabled;
}

export function subscribeSound(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setSoundEnabled(next) {
  enabled = Boolean(next);
  if (enabled) {
    ensureContext();
    playToggleOn();
  }
  notify();
  return enabled;
}

export function toggleSound() {
  return setSoundEnabled(!enabled);
}

function playToggleOn() {
  const ctx = ensureContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(780, now + 0.055);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

// Ultra-subtle tactile micro-click on link/button hover
export function playHover() {
  if (!enabled) return;
  const perfNow = performance.now();
  if (perfNow - lastHoverTime < 68) return;
  lastHoverTime = perfNow;

  const ctx = ensureContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "sine";
  // Slight organic pitch variation for tactile naturalism
  const baseFreq = 980 + Math.random() * 160;
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.62, now + 0.026);

  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1400, now);
  filter.Q.setValueAtTime(1.4, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.026, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

// Subtle crisp mechanical click for interactive activations
export function playClick() {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.035);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.04, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

// Soft warm harmonic chime when opening the Case Study drawer
export function playChime() {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const freqs = [392.0, 587.33, 783.99]; // G4, D5, G5 warm open fifth chord

  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = idx === 0 ? "triangle" : "sine";
    const start = now + idx * 0.038;
    osc.frequency.setValueAtTime(freq, start);
    osc.detune.setValueAtTime(idx === 2 ? 4 : -2, start);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, start);
    filter.frequency.exponentialRampToValueAtTime(680, start + 0.65);

    const peak = idx === 0 ? 0.038 : idx === 1 ? 0.028 : 0.018;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.68);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.72);
  });
}

// Gentle muted downward tone when closing the drawer
export function playClose() {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(360, now);
  osc.frequency.exponentialRampToValueAtTime(210, now + 0.11);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.03, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}
