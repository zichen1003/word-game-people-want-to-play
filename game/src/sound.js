// Sound for DOUBLE DUTY — tiny WebAudio bleeps, synthesized live.
// No audio files: nothing to download, nothing to load over a network.
// Sound is off until the player first interacts (browsers require a gesture),
// and the mute button on screen toggles it.

let context = null;
let muted = false;

function audio() {
  if (typeof window === "undefined") return null;
  if (!context) {
    const Ctor = window.AudioContext ?? window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === "suspended") void context.resume();
  return context;
}

function tone(freq, at, dur, type = "sine", vol = 0.08) {
  const ctx = audio();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ctx.currentTime + at);
  gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur + 0.05);
}

export function playClick() {
  tone(660, 0, 0.06, "triangle", 0.05);
}

export function playCorrect() {
  tone(523.25, 0, 0.12);
  tone(659.25, 0.09, 0.12);
  tone(783.99, 0.18, 0.2);
}

export function playWrong() {
  tone(196, 0, 0.18, "sawtooth", 0.05);
  tone(147, 0.1, 0.22, "sawtooth", 0.05);
}

export function playTick() {
  tone(880, 0, 0.04, "square", 0.03);
}

export function playWin() {
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => tone(freq, i * 0.12, 0.22));
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
