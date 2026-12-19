// Synthesized gentle Web Audio API sound effects (zero external files needed)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.09,
  delay = 0,
  endFreq?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(muted: boolean) {
  if (muted) return;
  playTone(520, 0.06, 'triangle', 0.05, 0, 620);
}

export function playCorrect(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0.09, 0);
  playTone(659.25, 0.14, 'triangle', 0.09, 0.08);
  playTone(783.99, 0.24, 'sine', 0.1, 0.16);
}

export function playWrong(muted: boolean) {
  if (muted) return;
  playTone(260, 0.15, 'triangle', 0.07, 0, 210);
  playTone(205, 0.22, 'triangle', 0.06, 0.11, 175);
}

export function playBadgeUnlock(muted: boolean) {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, i === notes.length - 1 ? 0.45 : 0.16, 'triangle', 0.1, i * 0.11);
  });
}

export function playVictoryFanfare(muted: boolean) {
  if (muted) return;
  const chord = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
  const delays = [0, 0.12, 0.24, 0.36, 0.48, 0.62];
  chord.forEach((n, i) => {
    playTone(n, i === chord.length - 1 ? 0.7 : 0.18, 'triangle', 0.1, delays[i]);
  });
}
