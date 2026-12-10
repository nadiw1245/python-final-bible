// Lightweight zero-dependency Web Audio tactile feedback synthesizer
const SOUND_KEY = 'pybible_sound_enabled';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) audioCtx = new Ctor();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  return window.localStorage.getItem(SOUND_KEY) !== 'false';
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SOUND_KEY, enabled ? 'true' : 'false');
}

function playTone(freq: number, startOffset: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playCorrectChime(): void {
  if (!isSoundEnabled()) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.09);     // C5
  playTone(659.25, 0.07, 0.18, 'triangle', 0.09);  // E5
}

export function playWrongChime(): void {
  if (!isSoundEnabled()) return;
  playTone(220, 0, 0.15, 'sawtooth', 0.05);
  playTone(185, 0.09, 0.18, 'sawtooth', 0.04);
}

export function playVictoryFanfare(): void {
  if (!isSoundEnabled()) return;
  playTone(523.25, 0, 0.14, 'triangle', 0.09);
  playTone(659.25, 0.09, 0.14, 'triangle', 0.09);
  playTone(783.99, 0.18, 0.16, 'triangle', 0.09);
  playTone(1046.5, 0.28, 0.32, 'triangle', 0.1);
}
