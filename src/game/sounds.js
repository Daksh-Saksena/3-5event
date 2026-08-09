// ============================================================
// SOUND ENGINE — Web Audio API synth sounds, no external files
// ============================================================

let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }
  return audioCtx;
}

function playTone(freq, type, duration, volume = 0.3, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

export const sounds = {
  move: () => {
    playTone(300, 'sine', 0.08, 0.15);
  },
  turn: () => {
    playTone(400, 'sine', 0.06, 0.1);
  },
  boop: () => {
    playTone(200, 'square', 0.15, 0.2);
    playTone(150, 'square', 0.15, 0.15, 0.1);
  },
  success: () => {
    [523, 659, 784, 1047].forEach((f, i) => {
      playTone(f, 'sine', 0.3, 0.35, i * 0.1);
    });
  },
  wrong: () => {
    playTone(200, 'sawtooth', 0.15, 0.3);
    playTone(150, 'sawtooth', 0.2, 0.3, 0.15);
  },
  run: () => {
    playTone(500, 'sine', 0.05, 0.2);
    playTone(600, 'sine', 0.05, 0.2, 0.06);
  },
  letterReveal: () => {
    [784, 988, 1175].forEach((f, i) => {
      playTone(f, 'sine', 0.4, 0.4, i * 0.12);
    });
  },
  levelComplete: () => {
    [523, 587, 659, 698, 784, 880, 988, 1047].forEach((f, i) => {
      playTone(f, 'sine', 0.4, 0.35, i * 0.08);
    });
  },
  finalUnlock: () => {
    const freqs = [523, 659, 784, 1047, 784, 1047, 1319];
    freqs.forEach((f, i) => {
      playTone(f, 'sine', 0.5, 0.4, i * 0.1);
    });
  },
};
