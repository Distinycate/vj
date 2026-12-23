/**
 * Zero-asset Web Audio API synthesizer for Detective Cloze classroom SFX.
 * Works 100% offline over mobile hotspots with no external MP3 downloads.
 */

let ctxRef: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctxRef) ctxRef = new AudioCtx();
  if (ctxRef.state === 'suspended') {
    ctxRef.resume().catch(() => undefined);
  }
  return ctxRef;
}

function playTone(freq: number, duration = 0.12, type: OscillatorType = 'sine', gainVal = 0.12, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playSfx(kind: 'tick' | 'submit' | 'flip' | 'correct' | 'critical' | 'victory' | 'buzz', enabled: boolean) {
  if (!enabled) return;
  try {
    if (kind === 'tick') {
      playTone(880, 0.05, 'triangle', 0.06);
    } else if (kind === 'submit') {
      playTone(523, 0.08, 'sine', 0.09);
      playTone(659, 0.1, 'sine', 0.09, 0.07);
    } else if (kind === 'flip') {
      playTone(440, 0.07, 'triangle', 0.08);
      playTone(587, 0.1, 'triangle', 0.08, 0.06);
    } else if (kind === 'correct') {
      playTone(523, 0.1, 'sine', 0.11);
      playTone(659, 0.1, 'sine', 0.11, 0.08);
      playTone(784, 0.18, 'sine', 0.11, 0.16);
    } else if (kind === 'critical') {
      playTone(220, 0.12, 'sawtooth', 0.09);
      playTone(440, 0.12, 'sawtooth', 0.09, 0.05);
      playTone(880, 0.28, 'triangle', 0.14, 0.1);
    } else if (kind === 'buzz') {
      playTone(185, 0.16, 'sawtooth', 0.08, 0);
      playTone(145, 0.24, 'sawtooth', 0.08, 0.12);
    } else if (kind === 'victory') {
      playTone(523, 0.12, 'triangle', 0.12, 0);
      playTone(659, 0.12, 'triangle', 0.12, 0.1);
      playTone(784, 0.12, 'triangle', 0.12, 0.2);
      playTone(1047, 0.4, 'triangle', 0.14, 0.3);
    }
  } catch {
    // ignore audio errors
  }
}
