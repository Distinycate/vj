export type GraphicsQuality = 'low' | 'medium' | 'high' | 'cinematic';

export interface BossRaidPresentationSettings {
  graphics: GraphicsQuality;
  reducedMotion: boolean;
  screenShake: boolean;
  particles: boolean;
  voiceAnnouncer: boolean;
  muted: boolean;
  masterVolume: number; // 0..1
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
  voiceVolume: number; // 0..1
}

export interface GraphicsPresetProfile {
  maxParticles: number;
  ambientParticleRate: number;
  enableParallaxFog: boolean;
  enableMagicCircles: boolean;
  enableCanvasVfx: boolean;
  maxConcurrentDamageNumbers: number;
}

export const GRAPHICS_PROFILES: Record<GraphicsQuality, GraphicsPresetProfile> = {
  low: {
    maxParticles: 0,
    ambientParticleRate: 0,
    enableParallaxFog: false,
    enableMagicCircles: false,
    enableCanvasVfx: false,
    maxConcurrentDamageNumbers: 4,
  },
  medium: {
    maxParticles: 65,
    ambientParticleRate: 0.35,
    enableParallaxFog: true,
    enableMagicCircles: true,
    enableCanvasVfx: true,
    maxConcurrentDamageNumbers: 6,
  },
  high: {
    maxParticles: 120,
    ambientParticleRate: 0.7,
    enableParallaxFog: true,
    enableMagicCircles: true,
    enableCanvasVfx: true,
    maxConcurrentDamageNumbers: 8,
  },
  cinematic: {
    maxParticles: 180,
    ambientParticleRate: 1,
    enableParallaxFog: true,
    enableMagicCircles: true,
    enableCanvasVfx: true,
    maxConcurrentDamageNumbers: 10,
  },
};

export const DEFAULT_BOSS_RAID_SETTINGS: BossRaidPresentationSettings = {
  graphics: 'cinematic',
  reducedMotion: false,
  screenShake: true,
  particles: true,
  voiceAnnouncer: true,
  muted: false,
  masterVolume: 0.85,
  musicVolume: 0.55,
  sfxVolume: 0.9,
  voiceVolume: 0.9,
};

const STORAGE_KEY = 'vj_boss_raid_presentation_settings_v1';

export function loadBossRaidSettings(): BossRaidPresentationSettings {
  if (typeof window === 'undefined') return DEFAULT_BOSS_RAID_SETTINGS;
  try {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return prefersReduced
        ? { ...DEFAULT_BOSS_RAID_SETTINGS, reducedMotion: true, screenShake: false }
        : DEFAULT_BOSS_RAID_SETTINGS;
    }
    const parsed = JSON.parse(raw) as Partial<BossRaidPresentationSettings>;
    return {
      ...DEFAULT_BOSS_RAID_SETTINGS,
      ...parsed,
    };
  } catch {
    return DEFAULT_BOSS_RAID_SETTINGS;
  }
}

export function saveBossRaidSettings(settings: BossRaidPresentationSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}
