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
      battleAudioCtx.resume().catch(() => { });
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

/** One Piece Conqueror's Haki Bass Wave + Crackling Crimson Lightning SFX */
export function playHakiConquerorBoomSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // 1. Deep Conqueror sub-bass pressure drop (85Hz -> 18Hz)
  playSubImpact(ctx, t, { startFreq: 110, endFreq: 18, duration: 0.65, gain: 0.78 });

  // 2. Crackling Haki lightning whip sweeps
  [0, 0.08, 0.17].forEach((offset, idx) => {
    playNoiseBurst(ctx, t + offset, {
      duration: 0.14 + idx * 0.04,
      filterType: 'bandpass',
      startFreq: 3800 - idx * 600,
      endFreq: 420,
      q: 3.4,
      gain: 0.42,
    });
  });

  // 3. Dark resonant pressure hum
  const osc = ctx.createOscillator();
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(80);
  const g = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(146.83, t); // D3
  osc.frequency.exponentialRampToValueAtTime(36.71, t + 0.55); // D1
  g.gain.setValueAtTime(0.24, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.58);
  osc.connect(shaper);
  shaper.connect(g);
  g.connect(out);
  osc.start(t);
  osc.stop(t + 0.6);
}

/** Razor-sharp Anime Eye Cut-In "SHING-WHOOSH!" sting */
export function playEyeCutInSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // High metallic blade glint
  [2093, 3136].forEach((hz, i) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = i === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.18, t + 0.18);
    g.gain.setValueAtTime(i === 0 ? 0.22 : 0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    osc.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + 0.28);
  });

  playNoiseBurst(ctx, t, {
    duration: 0.22,
    filterType: 'bandpass',
    startFreq: 900,
    endFreq: 4200,
    q: 2.2,
    gain: 0.34,
  });
}

/** Dramatic Match-Start VS Clash Slam + Taiko Strike */
export function playVsClashSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // Two opposing whooshes slamming into center at +0.22s
  playNoiseBurst(ctx, t, {
    duration: 0.22,
    filterType: 'bandpass',
    startFreq: 600,
    endFreq: 2800,
    q: 1.6,
    gain: 0.28,
  });

  // Massive clash impact + Taiko hit
  playSubImpact(ctx, t + 0.22, { startFreq: 190, endFreq: 24, duration: 0.55, gain: 0.72 });
  playNoiseBurst(ctx, t + 0.22, {
    duration: 0.36,
    filterType: 'highpass',
    startFreq: 2600,
    endFreq: 700,
    q: 2.0,
    gain: 0.44,
  });

  // Heroic D5 power chord
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(55);
  shaper.connect(out);
  [293.66, 440, 587.33].forEach((hz) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(hz, t + 0.24);
    g.gain.setValueAtTime(0.14, t + 0.24);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
    osc.connect(g);
    g.connect(shaper);
    osc.start(t + 0.24);
    osc.stop(t + 0.88);
  });
}

/** Phase 2 Haki Awakening / Phase 3 Final Climax Roar */
export function playPhaseAwakenSfx(phase: 2 | 3) {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  // Rapid Taiko roll leading into Conqueror Boom
  [0, 0.08, 0.16, 0.24].forEach((off, idx) => {
    playSubImpact(ctx, t + off, {
      startFreq: 140 + idx * 18,
      endFreq: 38,
      duration: 0.12,
      gain: 0.36 + idx * 0.08,
    });
  });

  // Big thunderous awakening drop
  playSubImpact(ctx, t + 0.32, { startFreq: 220, endFreq: 20, duration: 0.7, gain: 0.8 });
  playNoiseBurst(ctx, t + 0.32, {
    duration: 0.55,
    filterType: 'lowpass',
    startFreq: 5600,
    endFreq: 260,
    q: 1.5,
    gain: 0.5,
  });

  const chord = phase === 3 ? [329.63, 493.88, 659.25, 987.77] : [293.66, 440, 587.33];
  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDistortionCurve(65);
  shaper.connect(out);
  chord.forEach((hz) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(hz, t + 0.32);
    g.gain.setValueAtTime(0.13, t + 0.32);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.1);
    osc.connect(g);
    g.connect(shaper);
    osc.start(t + 0.32);
    osc.stop(t + 1.15);
  });
}

/** Dramatic Finish K.O. Slow-Mo Sub-Drop + Victory Stinger */
export function playDramaticKoSfx() {
  const ctx = getCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  const out = getMasterOut(ctx);

  playSubImpact(ctx, t, { startFreq: 260, endFreq: 18, duration: 0.85, gain: 0.82 });
  playNoiseBurst(ctx, t, {
    duration: 0.65,
    filterType: 'lowpass',
    startFreq: 4800,
    endFreq: 180,
    q: 1.2,
    gain: 0.52,
  });

  // Heroic anime finisher fanfare
  [587.33, 739.99, 880, 1174.66].forEach((hz, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const start = t + 0.35 + idx * 0.09;
    osc.frequency.setValueAtTime(hz, start);
    g.gain.setValueAtTime(0.2, start);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.55);
    osc.connect(g);
    g.connect(out);
    osc.start(start);
    osc.stop(start + 0.6);
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADAPTIVE 3-PHASE SHONEN TAIKO + ANIME ROCK BGM SEQUENCER
   Phase 1 (132 BPM): Driving Taiko + D-minor Rock Bass
   Phase 2 (150 BPM): Faster Tempo + Distorted Power Chords + Snare Drive
   Phase 3 (168 BPM): Climax Double-Time Percussion + Heroic Anime Lead Riff
   ═══════════════════════════════════════════════════════════════════════════ */
let bgmTimerId: ReturnType<typeof setInterval> | null = null;
let bgmStep = 0;
let bgmPhaseLevel: 1 | 2 | 3 = 1;
let bgmRunning = false;

// D minor heroic shonen bass & lead scale (Hz)
const BASS_PATTERN = [
  73.42, 0, 73.42, 87.31, 98.0, 0, 110.0, 98.0,
  73.42, 0, 73.42, 110.0, 130.81, 110.0, 98.0, 87.31,
];
const LEAD_PATTERN_P3 = [
  587.33, 0, 659.25, 698.46, 880.0, 0, 698.46, 659.25,
  587.33, 698.46, 880.0, 1046.5, 1174.66, 0, 880.0, 0,
];

function scheduleBgmTick() {
  if (!bgmRunning || !isSoundEnabled()) return;
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;
  const out = getMasterOut(ctx);
  const t = ctx.currentTime + 0.015;
  const step = bgmStep % 16;
  bgmStep += 1;

  // 1. Taiko Kick Drum on driving shonen beats
  const isTaikoHit =
    step === 0 ||
    step === 4 ||
    step === 8 ||
    step === 10 ||
    step === 12 ||
    (bgmPhaseLevel >= 2 && (step === 6 || step === 14)) ||
    (bgmPhaseLevel === 3 && step % 2 === 0);

  if (isTaikoHit) {
    playSubImpact(ctx, t, {
      startFreq: step === 0 || step === 8 ? 135 : 112,
      endFreq: 38,
      duration: 0.14,
      gain: step === 0 || step === 8 ? 0.24 : 0.16,
    });
  }

  // 2. Crisp Rim / Snare accent on backbeats (stronger in Phase 2/3)
  if (step === 4 || step === 12 || (bgmPhaseLevel >= 2 && step === 15)) {
    playNoiseBurst(ctx, t, {
      duration: 0.075,
      filterType: 'highpass',
      startFreq: 2400,
      endFreq: 900,
      q: 1.5,
      gain: bgmPhaseLevel >= 2 ? 0.13 : 0.08,
    });
  }

  // 3. Aggressive Rock Bassline
  const bassHz = BASS_PATTERN[step];
  if (bassHz > 0) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(bassHz, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bgmPhaseLevel >= 2 ? 950 : 620, t);
    g.gain.setValueAtTime(bgmPhaseLevel >= 2 ? 0.11 : 0.085, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    osc.connect(filter);
    filter.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  // 4. Phase 2 & 3 Power-Chord Guitar Stabs on bar starts
  if (bgmPhaseLevel >= 2 && (step === 0 || step === 8)) {
    const root = step === 0 ? 146.83 : 174.61; // D3 / F3
    [root, root * 1.498].forEach((hz) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(hz, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, t);
      g.gain.setValueAtTime(0.055, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  // 5. Phase 3 Final Climax Heroic Anime Lead Melody!
  if (bgmPhaseLevel === 3) {
    const leadHz = LEAD_PATTERN_P3[step];
    if (leadHz > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(leadHz, t);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  }
}

function restartBgmInterval() {
  if (bgmTimerId) {
    clearInterval(bgmTimerId);
    bgmTimerId = null;
  }
  if (!bgmRunning) return;
  // 16th-note step duration: P1=132bpm (114ms), P2=150bpm (100ms), P3=168bpm (89ms)
  const stepMs = bgmPhaseLevel === 3 ? 89 : bgmPhaseLevel === 2 ? 100 : 114;
  bgmTimerId = setInterval(scheduleBgmTick, stepMs);
}

export function startBattlePhaseBgm(phase: 1 | 2 | 3 = 1) {
  bgmPhaseLevel = phase;
  bgmStep = 0;
  bgmRunning = true;
  getCtx();
  restartBgmInterval();
}

export function setBattlePhaseBgmLevel(phase: 1 | 2 | 3) {
  if (bgmPhaseLevel === phase) return;
  bgmPhaseLevel = phase;
  if (bgmRunning) {
    restartBgmInterval();
  }
}

export function stopBattlePhaseBgm() {
  bgmRunning = false;
  if (bgmTimerId) {
    clearInterval(bgmTimerId);
    bgmTimerId = null;
  }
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
