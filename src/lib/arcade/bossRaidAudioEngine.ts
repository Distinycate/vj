import type { FighterId } from '../battle/battleTypes';
import type { BossDisruptionType } from './arcadeTypes';
import type { BossRaidPresentationSettings } from './bossRaidSettings';
import { DEFAULT_BOSS_RAID_SETTINGS } from './bossRaidSettings';

export type MusicState =
  | 'silent'
  | 'lobby'
  | 'phase1'
  | 'phase2'
  | 'phase3'
  | 'countdown'
  | 'victory'
  | 'defeat';

export type VoicePriority = 1 | 2 | 3 | 4; // 1=combo/crit, 2=timer/ult-ready, 3=boss-warn/phase, 4=victory/defeat/start

// D Harmonic Minor epic RPG progression frequencies (Hz)
const BASS_SEQ: Record<MusicState, number[]> = {
  silent: [],
  lobby: [73.42, 73.42, 87.31, 82.41], // D2 - D2 - F2 - E2
  phase1: [73.42, 73.42, 58.27, 65.41, 73.42, 73.42, 55.0, 69.3], // D2 - Bb1 - C2 - A1 - C#2
  phase2: [73.42, 73.42, 87.31, 73.42, 58.27, 58.27, 69.3, 82.41],
  phase3: [73.42, 77.78, 73.42, 87.31, 58.27, 69.3, 82.41, 73.42],
  countdown: [73.42, 73.42, 87.31, 82.41, 73.42, 87.31, 98.0, 110.0],
  victory: [146.83, 185.0, 220.0, 293.66], // D Major heroic
  defeat: [73.42, 65.41, 58.27, 55.0],
};

const MELODY_SEQ: Record<MusicState, number[]> = {
  silent: [],
  lobby: [293.66, 0, 349.23, 0, 329.63, 0, 220.0, 0],
  phase1: [293.66, 0, 349.23, 329.63, 293.66, 0, 277.18, 220.0],
  phase2: [293.66, 349.23, 440.0, 349.23, 466.16, 440.0, 349.23, 329.63],
  phase3: [587.33, 554.37, 587.33, 440.0, 466.16, 440.0, 349.23, 554.37],
  countdown: [587.33, 0, 587.33, 659.25, 698.46, 0, 554.37, 587.33],
  victory: [293.66, 369.99, 440.0, 587.33],
  defeat: [293.66, 261.63, 233.08, 220.0],
};

/**
 * Centralized AAA Boss Raid Audio Manager + Adaptive Music Director + Cinematic Voice Announcer.
 * - Multi-channel mixer: Master -> Music / Ambient / SFX / UI (with DynamicsCompressor bus)
 * - Automatic BGM ducking during Voice Announcer and Ultimate blasts
 * - Concurrent SFX limiter so 40 simultaneous student answers never clip or stutter
 * - Full cleanup on page exit so audio never leaks
 */
export class BossRaidAudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private distortionCurve: Float32Array<ArrayBuffer> | null = null;

  private settings: BossRaidPresentationSettings = DEFAULT_BOSS_RAID_SETTINGS;
  private musicState: MusicState = 'silent';
  private stepIdx = 0;
  private seqTimer: ReturnType<typeof setInterval> | null = null;
  private duckTimeout: ReturnType<typeof setTimeout> | null = null;
  private isDucked = false;

  // Concurrent SFX rate limiter
  private activeSfxTimestamps: number[] = [];
  private readonly maxConcurrentSfx = 6;

  // Voice Announcer priority + cooldown state
  private lastVoiceAtMs = 0;
  private lastVoicePriority: VoicePriority = 1;
  private preferredVoice: SpeechSynthesisVoice | null = null;

  constructor(initialSettings?: BossRaidPresentationSettings) {
    if (initialSettings) this.settings = initialSettings;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.initVoiceSelection();
  }

  public updateSettings(next: BossRaidPresentationSettings): void {
    this.settings = next;
    this.applyMixerLevels();
    if (next.muted || !next.voiceAnnouncer) {
      this.cancelSpeech();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      if (!this.ctx) {
        const ctx = new Ctor();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, ctx.currentTime);
        comp.knee.setValueAtTime(14, ctx.currentTime);
        comp.ratio.setValueAtTime(6, ctx.currentTime);
        comp.attack.setValueAtTime(0.003, ctx.currentTime);
        comp.release.setValueAtTime(0.16, ctx.currentTime);

        const master = ctx.createGain();
        const music = ctx.createGain();
        const ambient = ctx.createGain();
        const sfx = ctx.createGain();

        music.connect(master);
        ambient.connect(master);
        sfx.connect(master);
        master.connect(comp);
        comp.connect(ctx.destination);

        this.ctx = ctx;
        this.masterGain = master;
        this.musicGain = music;
        this.ambientGain = ambient;
        this.sfxGain = sfx;

        // Precompute noise buffer & overdrive curve once
        const len = Math.floor(ctx.sampleRate * 1.2);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.noiseBuffer = buf;

        const curve = new Float32Array(new ArrayBuffer(256 * 4));
        const deg = Math.PI / 180;
        for (let i = 0; i < 256; i++) {
          const x = (i * 2) / 256 - 1;
          curve[i] = ((3 + 45) * x * 20 * deg) / (Math.PI + 45 * Math.abs(x));
        }
        this.distortionCurve = curve;

        this.applyMixerLevels();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private applyMixerLevels(): void {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.ambientGain || !this.sfxGain) {
      return;
    }
    const now = this.ctx.currentTime;
    const muted = this.settings.muted;
    const master = muted ? 0 : this.settings.masterVolume;
    const musicMult = this.isDucked ? 0.35 : 1;

    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicGain.gain.setTargetAtTime(this.settings.musicVolume * 0.32 * musicMult, now, 0.08);
    this.ambientGain.gain.setTargetAtTime(this.settings.musicVolume * 0.14 * musicMult, now, 0.1);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfxVolume * 1.15, now, 0.03);
  }

  private duckMusic(durationMs: number): void {
    this.isDucked = true;
    this.applyMixerLevels();
    if (this.duckTimeout) clearTimeout(this.duckTimeout);
    this.duckTimeout = setTimeout(() => {
      this.isDucked = false;
      this.applyMixerLevels();
      this.duckTimeout = null;
    }, durationMs);
  }

  private allowCombatVoice(nowMs: number, priorityBoost = false): boolean {
    if (this.settings.muted) return false;
    this.activeSfxTimestamps = this.activeSfxTimestamps.filter((ts) => nowMs - ts < 220);
    const limit = priorityBoost ? this.maxConcurrentSfx + 3 : this.maxConcurrentSfx;
    if (this.activeSfxTimestamps.length >= limit) return false;
    this.activeSfxTimestamps.push(nowMs);
    return true;
  }

  // ── ADAPTIVE DARK FANTASY MUSIC DIRECTOR ───────────────────────────────────
  public setMusicState(next: MusicState): void {
    if (this.musicState === next) return;
    this.musicState = next;
    this.stepIdx = 0;

    if (this.seqTimer) {
      clearInterval(this.seqTimer);
      this.seqTimer = null;
    }

    if (next === 'silent') return;
    if (next === 'victory') {
      this.playVictoryFanfare();
      return;
    }
    if (next === 'defeat') {
      this.playDefeatCadence();
      return;
    }

    const stepMs =
      next === 'lobby'
        ? 620
        : next === 'phase1'
        ? 310
        : next === 'phase2'
        ? 230
        : next === 'phase3'
        ? 195
        : 185; // countdown

    this.seqTimer = setInterval(() => {
      this.tickMusicStep();
    }, stepMs);
  }

  private tickMusicStep(): void {
    if (this.settings.muted || this.settings.musicVolume <= 0.01) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || !this.musicGain || !this.ambientGain) return;

    const state = this.musicState;
    const bassNotes = BASS_SEQ[state];
    const melNotes = MELODY_SEQ[state];
    if (!bassNotes || bassNotes.length === 0) return;

    const t = ctx.currentTime;
    const step = this.stepIdx++;

    // 1. Dark orchestral cello/brass bass pulse on every 2nd step (or every step in Phase 3)
    const bassFreq = bassNotes[step % bassNotes.length];
    if (bassFreq > 0 && (state === 'phase3' || state === 'countdown' || step % 2 === 0)) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = state === 'lobby' ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(bassFreq, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(
        state === 'phase3' ? 680 : state === 'phase2' ? 500 : 320,
        t,
      );
      const dur = state === 'lobby' ? 0.8 : 0.34;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(state === 'lobby' ? 0.22 : 0.3, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    }

    // 2. War Taiko / Epic Percussion Layer
    if (state !== 'lobby') {
      const isDownbeat = step % 4 === 0;
      const isOffbeat = step % 2 === 1 && (state === 'phase2' || state === 'phase3' || state === 'countdown');
      if (isDownbeat || isOffbeat) {
        const drum = ctx.createOscillator();
        const dg = ctx.createGain();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(isDownbeat ? 115 : 88, t);
        drum.frequency.exponentialRampToValueAtTime(32, t + 0.16);
        dg.gain.setValueAtTime(isDownbeat ? 0.48 : 0.24, t);
        dg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        drum.connect(dg);
        dg.connect(this.musicGain);
        drum.start(t);
        drum.stop(t + 0.2);
      }
      // Crisp hi-hat/shaker drive in Phase 2, Phase 3 & Countdown
      if ((state === 'phase2' || state === 'phase3' || state === 'countdown') && this.noiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(6500, t);
        const hg = ctx.createGain();
        hg.gain.setValueAtTime(step % 2 === 0 ? 0.09 : 0.045, t);
        hg.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        src.connect(hp);
        hp.connect(hg);
        hg.connect(this.musicGain);
        src.start(t);
        src.stop(t + 0.05);
      }
    }

    // 3. Dark Fantasy Ostinato Melody / Brass Lead
    const melFreq = melNotes[step % melNotes.length];
    if (melFreq > 0) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = state === 'phase3' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(melFreq, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(state === 'lobby' ? 900 : 2100, t);
      const dur = state === 'lobby' ? 0.55 : 0.22;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(state === 'lobby' ? 0.1 : 0.14, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }
  }

  // ── LOW-LEVEL COMBAT SYNTH PRIMITIVES ──────────────────────────────────────
  private subHit(t: number, startHz: number, endHz: number, dur: number, gain: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfxGain) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(startHz, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(18, endHz), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    if (this.distortionCurve) {
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.distortionCurve;
      osc.connect(shaper);
      shaper.connect(g);
    } else {
      osc.connect(g);
    }
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private noiseHit(
    t: number,
    dur: number,
    type: BiquadFilterType,
    startHz: number,
    endHz: number,
    gain: number,
    q = 2.0,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.sfxGain || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const flt = ctx.createBiquadFilter();
    flt.type = type;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(startHz, t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.sfxGain);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  // ── CLASS-SPECIFIC HERO ATTACK SFX ─────────────────────────────────────────
  public playHeroClassAttack(fighterId: FighterId, combo = 1): void {
    if (!this.allowCombatVoice(Date.now(), false)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    const pitchBoost = 1 + Math.min(combo, 10) * 0.025;

    if (fighterId === 'ninja') {
      // Assassin: Shadow dash + rapid twin razor katana slashes
      this.noiseHit(t, 0.14, 'highpass', 4200, 1100, 0.28, 3.0);
      [0, 0.065].forEach((off, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime((1650 + i * 480) * pitchBoost, t + off);
        osc.frequency.exponentialRampToValueAtTime(340, t + off + 0.09);
        g.gain.setValueAtTime(0.14, t + off);
        g.gain.exponentialRampToValueAtTime(0.001, t + off + 0.1);
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(t + off);
        osc.stop(t + off + 0.12);
      });
      this.subHit(t + 0.05, 165, 36, 0.16, 0.34);
    } else if (fighterId === 'brawler') {
      // Fighter: Heavy seismic flame fist punch + ground impact
      this.subHit(t, 220, 26, 0.24, 0.52);
      this.noiseHit(t, 0.22, 'bandpass', 1500, 220, 0.36, 1.5);
    } else if (fighterId === 'striker') {
      // Ranger: High-velocity cyan plasma laser bolt + precision crack
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1180 * pitchBoost, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.18);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.22);
      this.subHit(t + 0.05, 180, 42, 0.18, 0.38);
    } else {
      // Mage / Emerald Knight: Arcane magic circle + radiant beam burst
      [659.25, 987.77].forEach((hz, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(hz * pitchBoost, t);
        osc.frequency.exponentialRampToValueAtTime(hz * 0.55, t + 0.24);
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.28);
      });
      this.subHit(t + 0.04, 155, 34, 0.22, 0.38);
    }
  }

  public playCriticalHit(): void {
    if (!this.allowCombatVoice(Date.now(), true)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;

    [1760, 2637, 3520].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(hz, t);
      osc.frequency.exponentialRampToValueAtTime(hz * 0.8, t + 0.36);
      g.gain.setValueAtTime(i === 0 ? 0.2 : 0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.4);
    });
    this.subHit(t + 0.02, 250, 22, 0.48, 0.65);
    this.noiseHit(t + 0.02, 0.4, 'lowpass', 5200, 240, 0.42, 1.4);
  }

  /** Soft, respectful miss sound (never harsh or embarrassing!) */
  public playSoftMiss(): void {
    if (!this.allowCombatVoice(Date.now(), false)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(160, t + 0.14);
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  public playBossTelegraph(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;

    // Ominous low war horn + rising danger charge
    const horn = ctx.createOscillator();
    const hg = ctx.createGain();
    horn.type = 'sawtooth';
    horn.frequency.setValueAtTime(110, t);
    horn.frequency.linearRampToValueAtTime(146.83, t + 0.55);
    hg.gain.setValueAtTime(0.01, t);
    hg.gain.linearRampToValueAtTime(0.24, t + 0.15);
    hg.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(640, t);
    horn.connect(flt);
    flt.connect(hg);
    hg.connect(this.sfxGain);
    horn.start(t);
    horn.stop(t + 0.75);
    this.subHit(t, 120, 48, 0.35, 0.32);
  }

  public playBossSkillCast(skillType?: BossDisruptionType): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;

    if (skillType === 'cane-split') {
      // Sharp rattan cane whip-crack + wooden slap!
      this.noiseHit(t, 0.16, 'highpass', 3600, 1200, 0.52, 2.4);
      this.subHit(t + 0.04, 240, 48, 0.22, 0.55);
      this.noiseHit(t + 0.06, 0.14, 'bandpass', 2800, 900, 0.48, 3.2);
      return;
    }

    if (skillType === 'chicken-swarm') {
      // Comical energetic rooster cluck/crow synth bursts!
      [0, 0.14, 0.28, 0.44].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        const s = t + offset;
        const base = idx === 3 ? 680 : 520 + idx * 55;
        osc.frequency.setValueAtTime(base, s);
        osc.frequency.exponentialRampToValueAtTime(base * 1.48, s + 0.07);
        osc.frequency.exponentialRampToValueAtTime(base * 0.72, s + (idx === 3 ? 0.24 : 0.11));
        g.gain.setValueAtTime(0.18, s);
        g.gain.exponentialRampToValueAtTime(0.001, s + (idx === 3 ? 0.26 : 0.12));
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(s);
        osc.stop(s + 0.28);
      });
      return;
    }

    if (skillType === 'trash-storm') {
      // Metallic school trash-can clatter + rattle!
      [0, 0.09, 0.2, 0.34].forEach((offset, i) => {
        this.noiseHit(t + offset, 0.16, 'bandpass', 2200 - i * 280, 620, 0.38, 4.5);
        this.subHit(t + offset, 190 - i * 20, 55, 0.16, 0.36);
      });
      return;
    }

    if (skillType === 'teacher-shout') {
      // Booming megaphone shout shockwave!
      this.duckMusic(1200);
      this.subHit(t, 210, 32, 0.6, 0.72);
      this.noiseHit(t, 0.42, 'bandpass', 1100, 380, 0.45, 2.2);
      return;
    }

    if (skillType === 'white-mist' || skillType === 'choice-swap') {
      // Quiet eerie whisper + soft misty shimmer (Kru Jin's calm voice!)
      this.duckMusic(1600);
      this.noiseHit(t, 0.7, 'bandpass', 1800, 700, 0.24, 3.0);
      [659.25, 783.99, 987.77].forEach((hz, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const s = t + idx * 0.09;
        osc.frequency.setValueAtTime(hz, s);
        g.gain.setValueAtTime(0.1, s);
        g.gain.exponentialRampToValueAtTime(0.001, s + 0.35);
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(s);
        osc.stop(s + 0.38);
      });
      return;
    }

    if (skillType === 'ice-slow-next') {
      // Crystalline freezing chime!
      [1567.98, 2093, 2637.02, 3135.96].forEach((hz, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const s = t + i * 0.055;
        osc.frequency.setValueAtTime(hz, s);
        g.gain.setValueAtTime(0.16, s);
        g.gain.exponentialRampToValueAtTime(0.001, s + 0.45);
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(s);
        osc.stop(s + 0.48);
      });
      this.noiseHit(t, 0.35, 'highpass', 4200, 2000, 0.28, 2.0);
      return;
    }

    if (skillType === 'fire-burn-prompt') {
      // Blazing ignition roar!
      this.subHit(t, 160, 34, 0.55, 0.6);
      this.noiseHit(t, 0.65, 'lowpass', 2800, 320, 0.5, 1.3);
      return;
    }

    if (skillType === 'wind-swing') {
      // Sweeping gale tornado whoosh!
      this.noiseHit(t, 0.72, 'bandpass', 420, 2600, 0.42, 3.4);
      this.noiseHit(t + 0.25, 0.55, 'bandpass', 2400, 480, 0.36, 3.0);
      return;
    }

    if (skillType === 'earth-bury') {
      // Deep seismic rumble!
      this.subHit(t, 115, 22, 0.85, 0.75);
      this.noiseHit(t, 0.68, 'lowpass', 720, 120, 0.48, 1.2);
      return;
    }

    // Default / Standard dragon / Kru Bee electric glare cast
    this.subHit(t, 175, 22, 0.72, 0.65);
    this.noiseHit(t + 0.02, 0.58, 'bandpass', 1450, 210, 0.44, 1.9);
    [440, 311.13, 220].forEach((hz, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      const s = t + 0.04 + idx * 0.08;
      osc.frequency.setValueAtTime(hz, s);
      osc.frequency.exponentialRampToValueAtTime(hz * 0.65, s + 0.32);
      g.gain.setValueAtTime(0.16, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.34);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(s);
      osc.stop(s + 0.36);
    });
  }

  public playBossHeal(): void {
    if (this.settings.muted || !this.allowCombatVoice(Date.now(), false)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    // Sinister-emerald ascending lifesteal chime when Final Boss Kru Tae heals!
    [392.0, 523.25, 659.25].forEach((hz, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const s = t + idx * 0.05;
      osc.frequency.setValueAtTime(hz, s);
      osc.frequency.exponentialRampToValueAtTime(hz * 1.08, s + 0.22);
      g.gain.setValueAtTime(0.18, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.26);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(s);
      osc.stop(s + 0.28);
    });
  }

  public playShieldBreak(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    this.noiseHit(t, 0.35, 'highpass', 3200, 1400, 0.36, 2.5);
    [1318.5, 1760, 2093, 2637].forEach((hz, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const s = t + i * 0.04;
      osc.frequency.setValueAtTime(hz, s);
      g.gain.setValueAtTime(0.18, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.25);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(s);
      osc.stop(s + 0.28);
    });
    this.subHit(t + 0.05, 210, 32, 0.35, 0.48);
  }

  public playPhaseTransition(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.duckMusic(1800);
    const t = ctx.currentTime;
    this.subHit(t, 140, 20, 0.95, 0.72);
    this.noiseHit(t, 0.75, 'lowpass', 3200, 180, 0.45, 1.2);
    [146.83, 220, 293.66, 440].forEach((hz) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(hz, t + 0.08);
      g.gain.setValueAtTime(0.14, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, t + 1.15);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t + 0.08);
      osc.stop(t + 1.2);
    });
  }

  public playTeamUltimateCinematic(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    this.duckMusic(3600);
    const t = ctx.currentTime;

    // 0.0s - 1.5s: Rising classroom energy convergence turbine
    const charge = ctx.createOscillator();
    const cg = ctx.createGain();
    charge.type = 'sawtooth';
    charge.frequency.setValueAtTime(130, t);
    charge.frequency.exponentialRampToValueAtTime(1120, t + 1.45);
    cg.gain.setValueAtTime(0.04, t);
    cg.gain.linearRampToValueAtTime(0.28, t + 1.4);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 1.55);
    charge.connect(cg);
    cg.connect(this.sfxGain);
    charge.start(t);
    charge.stop(t + 1.6);

    // 1.5s: COLOSSAL BEAM BLAST!
    const blastAt = t + 1.5;
    this.subHit(blastAt, 260, 20, 1.1, 0.78);
    this.noiseHit(blastAt, 1.0, 'lowpass', 6200, 220, 0.52, 1.2);
    [523.25, 659.25, 783.99, 1046.5].forEach((hz) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, blastAt);
      g.gain.setValueAtTime(0.16, blastAt);
      g.gain.exponentialRampToValueAtTime(0.001, blastAt + 1.2);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(blastAt);
      osc.stop(blastAt + 1.25);
    });
  }

  public playCountdownTick(urgent = false): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(urgent ? 987.77 : 783.99, t);
    g.gain.setValueAtTime(urgent ? 0.24 : 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.14);
    if (urgent) {
      // Heartbeat double-thump
      this.subHit(t, 95, 36, 0.12, 0.42);
      this.subHit(t + 0.18, 82, 32, 0.14, 0.34);
    }
  }

  public playVictoryFanfare(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    const notes = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
    notes.forEach((hz, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx >= 4 ? 'triangle' : 'sawtooth';
      const s = t + idx * 0.11;
      osc.frequency.setValueAtTime(hz, s);
      g.gain.setValueAtTime(0.18, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + (idx === notes.length - 1 ? 1.4 : 0.36));
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(s);
      osc.stop(s + 1.5);
    });
    this.subHit(t + 0.55, 160, 42, 0.6, 0.45);
  }

  public playDefeatCadence(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const t = ctx.currentTime;
    [293.66, 261.63, 233.08, 220.0].forEach((hz, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const s = t + idx * 0.24;
      osc.frequency.setValueAtTime(hz, s);
      g.gain.setValueAtTime(0.18, s);
      g.gain.exponentialRampToValueAtTime(0.001, s + 0.55);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(s);
      osc.stop(s + 0.6);
    });
  }

  // ── CINEMATIC ENGLISH VOICE ANNOUNCER ──────────────────────────────────────
  private initVoiceSelection(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) return;
      const preferred =
        voices.find((v) => /Daniel|Aaron|Arthur|Google UK English Male/i.test(v.name)) ||
        voices.find((v) => /^en-(GB|US)/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang)) ||
        null;
      this.preferredVoice = preferred;
    } catch {
      // ignore speech synthesis restrictions
    }
  }

  public announce(text: string, priority: VoicePriority = 2): void {
    if (this.settings.muted || !this.settings.voiceAnnouncer || this.settings.voiceVolume <= 0.01) {
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const now = Date.now();
    const minCooldownMs = priority >= 4 ? 400 : priority === 3 ? 1400 : priority === 2 ? 2800 : 4800;
    if (now - this.lastVoiceAtMs < minCooldownMs && priority <= this.lastVoicePriority) {
      return;
    }

    try {
      if (!this.preferredVoice) this.initVoiceSelection();
      if (priority >= 3) {
        window.speechSynthesis.cancel();
      } else if (window.speechSynthesis.speaking) {
        return;
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.pitch = 0.84;
      utter.rate = 1.05;
      utter.volume = Math.max(0, Math.min(1, this.settings.masterVolume * this.settings.voiceVolume));
      if (this.preferredVoice) utter.voice = this.preferredVoice;

      this.lastVoiceAtMs = now;
      this.lastVoicePriority = priority;
      this.duckMusic(2200);
      window.speechSynthesis.speak(utter);
    } catch {
      // Graceful zero-error fallback
    }
  }

  public cancelSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public dispose(): void {
    this.setMusicState('silent');
    this.cancelSpeech();
    if (this.duckTimeout) {
      clearTimeout(this.duckTimeout);
      this.duckTimeout = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.musicGain = null;
      this.ambientGain = null;
      this.sfxGain = null;
    }
  }
}
