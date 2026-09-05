"use client";
import { prefs } from "./state";
/** Every sound in the shop is made here, on the spot. There are no audio files. */
let ctx: AudioContext | null = null, out: GainNode, noise: AudioBuffer;
function audio() {
  if (!prefs.get().sound || typeof window === "undefined" || !("AudioContext" in window)) return null;
  if (!ctx) {
    ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = 0.32; out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}
function tone(f: number, at: number, len: number, vol = 0.5, type: OscillatorType = "sine", to?: number) {
  const c = ctx!, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
function hiss(f: number, at: number, len: number, vol = 0.4, q = 1, type: BiquadFilterType = "bandpass", to?: number) {
  const c = ctx!, t = c.currentTime + at, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + len); b.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(b).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02);
}
const SOUNDS = {
  tick: () => hiss(2600, 0, 0.03, 0.35, 3),
  tag: () => { hiss(3400, 0, 0.04, 0.3, 2); tone(880, 0, 0.06, 0.12, "triangle"); },
  /** Cloth, then the weight of the thing */
  bag: () => { hiss(900, 0, 0.16, 0.5, 0.7, "bandpass", 420); tone(170, 0.07, 0.14, 0.5, "sine", 90); },
  bell: () => { tone(1568, 0, 0.9, 0.3); tone(2093, 0.01, 0.7, 0.16); tone(3136, 0, 0.4, 0.07); },
  till: () => { hiss(1800, 0, 0.05, 0.4, 2); tone(1319, 0.06, 0.6, 0.28); tone(1976, 0.1, 0.8, 0.22); },
  tear: () => { for (let i = 0; i < 9; i++) hiss(2400 + i * 260, i * 0.022, 0.05, 0.34, 1.4); },
  print: () => { for (let i = 0; i < 7; i++) hiss(1500, i * 0.05, 0.035, 0.18, 5); },
  shutter: () => { for (let i = 0; i < 12; i++) { hiss(620 + (i % 3) * 180, i * 0.045, 0.05, 0.42, 3); tone(140 + (i % 2) * 20, i * 0.045, 0.05, 0.14, "square"); } tone(90, 0.56, 0.2, 0.5, "sine", 60); },
  coin: () => { tone(2637, 0, 0.18, 0.2, "triangle"); tone(3520, 0.07, 0.3, 0.18, "triangle"); },
  no: () => { tone(220, 0, 0.12, 0.3, "triangle", 170); tone(165, 0.12, 0.18, 0.3, "triangle", 120); },
  drop: () => { tone(120, 0, 0.16, 0.6, "sine", 55); hiss(300, 0, 0.08, 0.3, 1); },
  open: () => hiss(700, 0, 0.12, 0.2, 0.8, "bandpass", 1500),
  shut: () => hiss(1400, 0, 0.1, 0.16, 0.8, "bandpass", 600),
};
const BUZZ: Partial<Record<keyof typeof SOUNDS, number | number[]>> = {
  tick: 5, tag: 8, bag: [10, 30, 18], bell: 12, till: [12, 40, 24], tear: [6, 14, 6, 14, 6, 14, 10], shutter: [8, 30, 8, 30, 8, 30, 20], coin: [8, 30, 8], no: [30, 40, 30], drop: 22,
};
export type Feel = keyof typeof SOUNDS;
/** Play a sound and the matching buzz, if the visitor has left them on */
export function feel(name: Feel) {
  try { if (audio()) SOUNDS[name](); } catch { /* no sound is fine */ }
  if (prefs.get().haptics && typeof navigator !== "undefined" && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(BUZZ[name] ?? 0);
}
