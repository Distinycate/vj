/**
 * Fierce Arcade Fighting Sound Engine (Web Audio API)
 *
 * Synthesizes punchy, aggressive Street Fighter / Guilty Gear style sound effects
 * with 0ms latency and zero external MP3 dependencies:
 * - Signature attack SFX per fighter (plasma cannon, inferno punch, thunder slash, emerald blade)
 * - Heavy impact transients (layered bandpass noise + sub-bass punch)
 * - Dramatic multi-stage Ultimate Cutscene audio (time-stop -> rising turbine charge -> mega sub-drop)
 * - Arcade ROUND FIGHT! & K.O.! fanfare stingers
 */

import type { FighterId } from './battleTypes';
import type { FighterSkillSpec } from './battleSkills';
import { isSoundEnabled } from '../../utils/soundEffects';

let battleAudioCtx: AudioContext | null = null;
let cachedNoiseBuffer: AudioBuffer | null = null;
let masterBus: GainNode | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined' || !isSoundEnabled()) return null;
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!battleAudioCtx) {
      battleAudioCtx = new AudioContextClass();
      // Punchy arcade master compressor bus so hits sound fierce & loud without digital clipping
      const comp = battleAudioCtx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-14, battleAudioCtx.currentTime);
      comp.knee.setValueAtTime(12, battleAudioCtx.currentTime);
      comp.ratio.setValueAtTime(6, battleAudioCtx.currentTime);
      comp.attack.setValueAtTime(0.003, battleAudioCtx.currentTime);
      comp.release.setValueAtTime(0.14, battleAudioCtx.currentTime);
      const bus = battleAudioCtx.createGain();
      bus.gain.setValueAtTime(1.32, battleAudioCtx.currentTime);
      bus.connect(comp);
      comp.connect(battleAudioCtx.destination);
      masterBus = bus;
    }
    if (battleAudioCtx.state === 'suspended') {
      battleAudioCtx.resume().catch(() => {});
    }
    return battleAudioCtx;
  } catch {
    return null;
  }
}

function getMasterOut(ctx: AudioContext): AudioNode {
  return masterBus ?? ctx.destination;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 1.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

function makeDistortionCurve(amount = 40): Float32Array<ArrayBuffer> {
  const samples = 256;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  const deg = Math.PI / 180;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

function playSubImpact(
  ctx: AudioContext,
  startTime: number,
  options: { startFreq?: number; endFreq?: number; duration?: number; gain?: number },
) {
  const { startFreq = 185, endFreq = 28, duration = 0.3, gain = 0.52 } = options;
  const out = getMasterOut(ctx);
  const osc = ctx.createOscillator();
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(28);
  const g = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startFreq, startTime);
  osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
  g.gain.setValueAtTime(gain, startTime);
  g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(shaper);
  shaper.connect(g);
  g.connect(out);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playNoiseBurst(
  ctx: AudioContext,
  startTime: number,
  options: {
    duration: number;
    filterType: BiquadFilterType;
    startFreq: number;
    endFreq: number;
    q?: number;
    gain?: number;
  },
) {
  const out = getMasterOut(ctx);
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = options.filterType;
  filter.Q.value = options.q ?? 2.0;
  filter.frequency.setValueAtTime(options.startFreq, startTime);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(40, options.endFreq),
    startTime + options.duration,
  );
  const g = ctx.createGain();
  g.gain.setValueAtTime((options.gain ?? 0.34) * 1.15, startTime);
  g.gain.exponentialRampToValueAtTime(0.001, startTime + options.duration);
  src.connect(filter);
  filter.connect(g);
  g.connect(out);
  src.start(startTime);
  src.stop(startTime + options.duration + 0.02);
}

/**
 * Rapid staggered multi-hit close-combat skill SFX!
 * Schedules a dash-in whoosh followed by N crisp staggered martial arts impacts
 * (e.g. jab-cross-uppercut-BOOM or 5 rapid katana slashes) synchronized to `skill.hitOffsetsMs`.
 */
export function playSkillMultiHitSfx(skill: FighterSkillSpec, combo = 1) {
  const ctx = getCtx();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const comboBoost = 1 + Math.min(combo - 1, 8) * 0.035;

  // 0.00s: Rapid dash-in / leap whoosh
  playNoiseBurst(ctx, t0, {
    duration: 0.16,
    filterType: 'bandpass',
    startFreq: skill.motion === 'shadow_blitz' ? 3200 : 750,
    endFreq: skill.motion === 'shadow_blitz' ? 600 : 2100,
    q: 1.8,
    gain: 0.22,
  });

  // Schedule each individual strike at its exact hit offset
  skill.hitOffsetsMs.forEach((offsetMs, idx) => {
    const isFinisher = idx === skill.hitOffsetsMs.length - 1;
    const hitTime = t0 + offsetMs / 1000;
    const pitchStep = (1 + idx * 0.08) * comboBoost;

    if (skill.sfxProfile === 'katana_blitz') {
      // Razor-sharp katana zip + electric crack on every slash
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime((isFinisher ? 2100 : 1450) * pitchStep, hitTime);
      osc.frequency.exponentialRampToValueAtTime(isFinisher ? 240 : 420, hitTime + (isFinisher ? 0.18 : 0.09));
      g.gain.setValueAtTime(isFinisher ? 0.2 : 0.13, hitTime);
      g.gain.exponentialRampToValueAtTime(0.001, hitTime + (isFinisher ? 0.2 : 0.1));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(hitTime);
      osc.stop(hitTime + 0.22);

      playNoiseBurst(ctx, hitTime, {
        duration: isFinisher ? 0.2 : 0.08,
        filterType: 'highpass',
        startFreq: 3600,
        endFreq: 900,
        q: 2.8,
        gain: isFinisher ? 0.34 : 0.22,
      });
      if (isFinisher) {
        playSubImpact(ctx, hitTime, { startFreq: 175, endFreq: 32, duration: 0.26, gain: 0.44 });
      }
    } else if (skill.sfxProfile === 'blade_flurry') {
      // Shimmering emerald sword arc + heavy metallic finisher
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime((isFinisher ? 1180 : 840) * pitchStep, hitTime);
      osc.frequency.exponentialRampToValueAtTime(280, hitTime + (isFinisher ? 0.24 : 0.11));
      g.gain.setValueAtTime(isFinisher ? 0.26 : 0.18, hitTime);
      g.gain.exponentialRampToValueAtTime(0.001, hitTime + (isFinisher ? 0.26 : 0.12));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(hitTime);
      osc.stop(hitTime + 0.28);

      playNoiseBurst(ctx, hitTime, {
        duration: isFinisher ? 0.2 : 0.09,
        filterType: 'bandpass',
        startFreq: 2800,
        endFreq: 700,
        q: 3.0,
        gain: isFinisher ? 0.3 : 0.2,
      });
      playSubImpact(ctx, hitTime, {
        startFreq: isFinisher ? 185 : 135,
        endFreq: isFinisher ? 30 : 48,
        duration: isFinisher ? 0.26 : 0.1,
        gain: isFinisher ? 0.44 : 0.24,
      });
    } else if (skill.sfxProfile === 'uppercut') {
      // Rising fiery/dragon uppercut pitch sweep + big sky-launch thud
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220 * pitchStep, hitTime);
      osc.frequency.exponentialRampToValueAtTime(isFinisher ? 780 * pitchStep : 420, hitTime + 0.14);
      g.gain.setValueAtTime(isFinisher ? 0.24 : 0.15, hitTime);
      g.gain.exponentialRampToValueAtTime(0.001, hitTime + (isFinisher ? 0.26 : 0.14));
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(hitTime);
      osc.stop(hitTime + 0.28);

      playSubImpact(ctx, hitTime, {
        startFreq: isFinisher ? 220 : 155,
        endFreq: isFinisher ? 28 : 50,
        duration: isFinisher ? 0.3 : 0.12,
        gain: isFinisher ? 0.5 : 0.28,
      });
      playNoiseBurst(ctx, hitTime, {
        duration: isFinisher ? 0.24 : 0.1,
        filterType: 'bandpass',
        startFreq: 1400,
        endFreq: 320,
        q: 1.6,
        gain: isFinisher ? 0.34 : 0.22,
      });
    } else {
      // punch_rush / spin_kick / flame_barrage: crisp Street Fighter meaty punch/kick slaps!
      playNoiseBurst(ctx, hitTime, {
        duration: isFinisher ? 0.22 : 0.09,
        filterType: skill.sfxProfile === 'spin_kick' ? 'bandpass' : 'lowpass',
        startFreq: (skill.sfxProfile === 'spin_kick' ? 1900 : 1500) * pitchStep,
        endFreq: 240,
        q: 1.7,
        gain: isFinisher ? 0.38 : 0.26,
      });
      playSubImpact(ctx, hitTime, {
        startFreq: isFinisher ? 210 : 155,
        endFreq: isFinisher ? 28 : 48,
        duration: isFinisher ? 0.28 : 0.11,
        gain: isFinisher ? 0.5 : 0.32,
      });
    }
  });
}

/**
 * Fierce signature normal attack sound tailored to each fighter!
 */
export function playFighterAttackSfx(fighterId: FighterId, combo = 1) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const comboPitchBoost = 1 + Math.min(combo - 1, 8) * 0.045;

  if (fighterId === 'striker') {
    // Cyber Hadouken: electric plasma whoosh + deep sub blast
    const osc = ctx.createOscillator();
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDistortionCurve(35);
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(620 * comboPitchBoost, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.24);
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    osc.connect(shaper);
    shaper.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.28);

    playNoiseBurst(ctx, t + 0.05, {
      duration: 0.2,
      filterType: 'bandpass',
      startFreq: 2400,
      endFreq: 420,
      q: 2.5,
      gain: 0.28,
    });
    playSubImpact(ctx, t + 0.07, { startFreq: 170, endFreq: 38, duration: 0.24, gain: 0.4 });
  } else if (fighterId === 'brawler') {
    // Flame Brawler: heavy meaty punch crack + roaring fire whoosh
    playNoiseBurst(ctx, t, {
      duration: 0.14,
      filterType: 'lowpass',
      startFreq: 1600,
      endFreq: 260,
      q: 1.5,
      gain: 0.36,
    });
    playSubImpact(ctx, t + 0.02, { startFreq: 210, endFreq: 30, duration: 0.3, gain: 0.48 });
    // Second snappy knuckle crack
    playNoiseBurst(ctx, t + 0.06, {
      duration: 0.24,
      filterType: 'bandpass',
      startFreq: 900 * comboPitchBoost,
      endFreq: 220,
      q: 1.8,
      gain: 0.32,
    });
  } else if (fighterId === 'ninja') {
    // Volt Ninja: crisp katana/kunai zip + high-voltage electric crackle
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1600 * comboPitchBoost, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.13);
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.16);

    playNoiseBurst(ctx, t, {
      duration: 0.16,
      filterType: 'highpass',
      startFreq: 3800,
      endFreq: 950,
      q: 3.0,
      gain: 0.3,
    });
    playSubImpact(ctx, t + 0.05, { startFreq: 140, endFreq: 36, duration: 0.18, gain: 0.34 });
  } else {
    // Emerald Striker: shimmering blade wave + resonant metallic clang
    const freqs = [880 * comboPitchBoost, 1318.5 * comboPitchBoost];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.42, t + 0.26);
      g.gain.setValueAtTime(i === 0 ? 0.24 : 0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
    playNoiseBurst(ctx, t + 0.02, {
      duration: 0.18,
      filterType: 'bandpass',
      startFreq: 3200,
      endFreq: 800,
      q: 3.5,
      gain: 0.24,
    });
    playSubImpact(ctx, t + 0.06, { startFreq: 150, endFreq: 35, duration: 0.22, gain: 0.38 });
  }

  // Extra combo accent chime for 3+ hit streaks
  if (combo >= 3) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const note = 523.25 * Math.pow(1.06, Math.min(combo, 12));
    osc.frequency.setValueAtTime(note, t + 0.1);
    osc.frequency.setValueAtTime(note * 1.25, t + 0.17);
    g.gain.setValueAtTime(0.16, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t + 0.1);
    osc.stop(t + 0.34);
  }
}

/**
 * Cinematic 1.9-second Street Fighter / Guilty Gear Ultimate Cutscene audio sequence:
 * 0.00s: Time-freeze dark bass slam + metallic flash chime
 * 0.15s–1.10s: Rising distorted turbine/aura energy charge
 * 1.12s: MASSIVE sub-bass drop + distorted impact explosion!
 */
export function playUltimateCutsceneSfx(fighterId: FighterId) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;

  // 1. Super Freeze "SHING!" chime + dark boom
  playSubImpact(ctx, t, { startFreq: 110, endFreq: 26, duration: 0.45, gain: 0.45 });
  const freezeOsc = ctx.createOscillator();
  const freezeGain = ctx.createGain();
  freezeOsc.type = 'sine';
  freezeOsc.frequency.setValueAtTime(1760, t);
  freezeOsc.frequency.exponentialRampToValueAtTime(880, t + 0.35);
  freezeGain.gain.setValueAtTime(0.2, t);
  freezeGain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
  freezeOsc.connect(freezeGain);
  freezeGain.connect(ctx.destination);
  freezeOsc.start(t);
  freezeOsc.stop(t + 0.4);

  // 2. Rising power-charge sweep (0.15s -> 1.10s)
  const chargeOsc = ctx.createOscillator();
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(55);
  const chargeFilter = ctx.createBiquadFilter();
  chargeFilter.type = 'bandpass';
  chargeFilter.Q.value = 3.5;
  chargeFilter.frequency.setValueAtTime(220, t + 0.15);
  chargeFilter.frequency.exponentialRampToValueAtTime(3200, t + 1.1);

  const chargeGain = ctx.createGain();
  chargeOsc.type = fighterId === 'ninja' ? 'square' : 'sawtooth';
  const baseHz = fighterId === 'brawler' ? 95 : fighterId === 'knight' ? 140 : 120;
  chargeOsc.frequency.setValueAtTime(baseHz, t + 0.15);
  chargeOsc.frequency.exponentialRampToValueAtTime(baseHz * 5.2, t + 1.1);
  chargeGain.gain.setValueAtTime(0.04, t + 0.15);
  chargeGain.gain.linearRampToValueAtTime(0.28, t + 1.08);
  chargeGain.gain.exponentialRampToValueAtTime(0.001, t + 1.18);

  chargeOsc.connect(shaper);
  shaper.connect(chargeFilter);
  chargeFilter.connect(chargeGain);
  chargeGain.connect(ctx.destination);
  chargeOsc.start(t + 0.15);
  chargeOsc.stop(t + 1.2);

  // 3. MASSIVE FINISHER IMPACT at 1.12s!
  const hitAt = t + 1.12;
  playSubImpact(ctx, hitAt, { startFreq: 180, endFreq: 24, duration: 0.65, gain: 0.55 });
  playNoiseBurst(ctx, hitAt, {
    duration: 0.58,
    filterType: 'lowpass',
    startFreq: 4200,
    endFreq: 180,
    q: 1.4,
    gain: 0.45,
  });

  // Dramatic power-chord impact stab
  const chord = fighterId === 'brawler' ? [146.83, 220, 293.66] : [130.81, 196, 261.63];
  chord.forEach((freq) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, hitAt);
    g.gain.setValueAtTime(0.14, hitAt);
    g.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.65);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(hitAt);
    osc.stop(hitAt + 0.68);
  });
}

/**
 * Arcade "ROUND 1 — FIGHT!" opening gong + synth hit
 */
export function playFightStartSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;

  // Taiko/Gong bass hit + fierce brassy triad
  playSubImpact(ctx, t, { startFreq: 150, endFreq: 36, duration: 0.42, gain: 0.45 });
  playNoiseBurst(ctx, t, {
    duration: 0.22,
    filterType: 'bandpass',
    startFreq: 1800,
    endFreq: 600,
    q: 2.0,
    gain: 0.25,
  });
  [261.63, 329.63, 392.0, 523.25].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const start = t + idx * 0.03;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.11, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.45);
  });
}

/**
 * Dramatic Arcade "K.O.!" finishing blow echo + victory chord
 */
export function playKoFinishSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;

  // Triple echoing K.O. thunder hits
  [0, 0.16, 0.32].forEach((delay, i) => {
    playSubImpact(ctx, t + delay, {
      startFreq: 170 - i * 20,
      endFreq: 24,
      duration: 0.45,
      gain: 0.5 - i * 0.1,
    });
    playNoiseBurst(ctx, t + delay, {
      duration: 0.3,
      filterType: 'lowpass',
      startFreq: 3000 - i * 600,
      endFreq: 160,
      gain: 0.35 - i * 0.08,
    });
  });

  // Heroic arcade victory brass fanfare
  const fanfare = [
    { f: 392.0, d: 0.52, len: 0.14 },
    { f: 523.25, d: 0.66, len: 0.14 },
    { f: 659.25, d: 0.8, len: 0.14 },
    { f: 783.99, d: 0.96, len: 0.65 },
  ];
  fanfare.forEach(({ f, d, len }) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, t + d);
    g.gain.setValueAtTime(0.24, t + d);
    g.gain.exponentialRampToValueAtTime(0.001, t + d + len);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t + d);
    osc.stop(t + d + len + 0.04);
  });
}

/**
 * Heavy Stun / Guard-Break sound on wrong answer
 */
export function playStunBuzzSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(185, t);
  osc.frequency.linearRampToValueAtTime(92, t + 0.28);
  g.gain.setValueAtTime(0.22, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.32);
}

/** Dramatic Boss Shield Break shatter + fanfare chime */
export function playShieldBreakSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  playNoiseBurst(ctx, t, {
    duration: 0.32,
    filterType: 'highpass',
    startFreq: 4200,
    endFreq: 900,
    q: 2.5,
    gain: 0.38,
  });
  playSubImpact(ctx, t + 0.03, { startFreq: 190, endFreq: 28, duration: 0.38, gain: 0.48 });
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const start = t + idx * 0.045;
    osc.frequency.setValueAtTime(f, start);
    g.gain.setValueAtTime(0.2, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.28);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.3);
  });
}

/** Bomb Pass urgent tick (urgency 0..1 raises pitch & volume as fuse runs out) */
export function playBombTickSfx(urgency = 0.5) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'square';
  const freq = 620 + Math.min(1, Math.max(0, urgency)) * 780;
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.7, t + 0.06);
  g.gain.setValueAtTime(0.12 + urgency * 0.14, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.08);
}

/** Crisp Bomb Throw whoosh */
export function playBombThrowSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, t);
  osc.frequency.exponentialRampToValueAtTime(980, t + 0.14);
  g.gain.setValueAtTime(0.2, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.18);
}

/** Huge Bomb Explosion BOOM! */
export function playBombExplodeSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  playSubImpact(ctx, t, { startFreq: 160, endFreq: 20, duration: 0.75, gain: 0.62 });
  playNoiseBurst(ctx, t, {
    duration: 0.68,
    filterType: 'lowpass',
    startFreq: 3800,
    endFreq: 140,
    q: 1.2,
    gain: 0.5,
  });
}

/** Survival heart-break / round reveal chime */
export function playHeartBreakSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  [330, 246.94, 185].forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const start = t + idx * 0.08;
    osc.frequency.setValueAtTime(f, start);
    g.gain.setValueAtTime(0.18, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.22);
  });
}

/** Menacing Boss Roar + Dark Curse Cast SFX (for half-screen / shrink / blur / freeze-lock / moving-choices) */
export function playBossSkillSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // Colossal demonic dragon roar drop + distortion growl
  playSubImpact(ctx, t, { startFreq: 165, endFreq: 22, duration: 0.72, gain: 0.65 });
  playNoiseBurst(ctx, t + 0.02, {
    duration: 0.58,
    filterType: 'bandpass',
    startFreq: 1350,
    endFreq: 210,
    q: 2.0,
    gain: 0.45,
  });

  // Eerie descending dark curse chord with overdrive bite
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(65);
  shaper.connect(out);
  [523.25, 369.99, 261.63, 185].forEach((hz, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const start = t + 0.04 + idx * 0.075;
    osc.frequency.setValueAtTime(hz, start);
    osc.frequency.exponentialRampToValueAtTime(hz * 0.65, start + 0.32);
    g.gain.setValueAtTime(0.18, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
    osc.connect(g);
    g.connect(shaper);
    osc.start(start);
    osc.stop(start + 0.36);
  });
}

/** MASSIVE Anime Critical Hit SFX (thunder slam + razor metallic flash + overdrive burst) */
export function playCriticalHitSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // 1. Razor metallic crit flash chime ("SHING!!")
  [1760, 2637, 3520].forEach((hz, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = i === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 0.78, t + 0.38);
    g.gain.setValueAtTime(i === 0 ? 0.22 : 0.13, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    osc.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + 0.44);
  });

  // 2. Massive sub-bass thunder slam + white-hot crunch
  playSubImpact(ctx, t + 0.02, { startFreq: 240, endFreq: 22, duration: 0.52, gain: 0.68 });
  playNoiseBurst(ctx, t + 0.02, {
    duration: 0.44,
    filterType: 'lowpass',
    startFreq: 5200,
    endFreq: 220,
    q: 1.4,
    gain: 0.48,
  });

  // 3. Heroic overdrive power chord tail
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(50);
  shaper.connect(out);
  [329.63, 493.88, 659.25].forEach((hz) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(hz, t + 0.08);
    g.gain.setValueAtTime(0.11, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    osc.connect(g);
    g.connect(shaper);
    osc.start(t + 0.08);
    osc.stop(t + 0.52);
  });
}

/** Comeback Miracle / Critical Twist Fanfare (Survival Heart Revive & Bomb Pass Critical Throw) */
export function playMiracleCritSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  playSubImpact(ctx, t, { startFreq: 190, endFreq: 42, duration: 0.28, gain: 0.45 });
  [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((hz, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = idx >= 3 ? 'triangle' : 'sawtooth';
    const start = t + idx * 0.055;
    osc.frequency.setValueAtTime(hz, start);
    g.gain.setValueAtTime(0.18, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.34);
    osc.connect(g);
    g.connect(out);
    osc.start(start);
    osc.stop(start + 0.36);
  });
}
