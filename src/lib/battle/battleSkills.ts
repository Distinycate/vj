import type { FighterId } from './battleTypes.ts';

export type SkillMotionKind =
  | 'dash_flurry'     // Dash across stage -> rapid close-range punch/elbow/blade combo -> hop back
  | 'spin_rush'       // Spinning hurricane kick / piercing spiral rush right across opponent
  | 'rising_uppercut' // Dash in -> crouch -> explosive rising dragon uppercut (launches defender!)
  | 'flying_dive'     // High leap / aerial dive slam crashing onto opponent
  | 'shadow_blitz';   // Vanish teleport -> rapid multi-angle slashes around defender -> reappear

export type DefenderReactionKind = 'multi_jolt' | 'air_launch' | 'heavy_slam';

export interface FighterSkillSpec {
  id: string;
  fighterId: FighterId;
  name: string;
  nameTh: string;
  motion: SkillMotionKind;
  defenderReaction: DefenderReactionKind;
  hitCount: number;
  /** Millisecond offsets for each hit impact inside the ~950ms animation */
  hitOffsetsMs: readonly number[];
  durationMs: number;
  vfxColor: string;
  vfxSecondary: string;
  sfxProfile: 'punch_rush' | 'spin_kick' | 'uppercut' | 'flame_barrage' | 'katana_blitz' | 'blade_flurry';
}

export const FIGHTER_SKILLS: Record<FighterId, readonly [FighterSkillSpec, FighterSkillSpec, FighterSkillSpec]> = {
  striker: [
    {
      id: 'striker-triple-rush',
      fighterId: 'striker',
      name: 'TRIPLE RUSH COMBO!',
      nameTh: 'หมัดรัว 3 จังหวะ',
      motion: 'dash_flurry',
      defenderReaction: 'multi_jolt',
      hitCount: 3,
      hitOffsetsMs: [190, 340, 510],
      durationMs: 920,
      vfxColor: '#38BDF8',
      vfxSecondary: '#E0F2FE',
      sfxProfile: 'punch_rush',
    },
    {
      id: 'striker-hurricane-kick',
      fighterId: 'striker',
      name: 'HURRICANE KICK!',
      nameTh: 'ลูกเตะพายุหมุน 4 ฮิต',
      motion: 'spin_rush',
      defenderReaction: 'multi_jolt',
      hitCount: 4,
      hitOffsetsMs: [180, 300, 420, 550],
      durationMs: 960,
      vfxColor: '#0EA5E9',
      vfxSecondary: '#7DD3FC',
      sfxProfile: 'spin_kick',
    },
    {
      id: 'striker-shoryu-dragon',
      fighterId: 'striker',
      name: 'SHORYU RISING DRAGON!',
      nameTh: 'อัปเปอร์คัตมังกรฟ้า',
      motion: 'rising_uppercut',
      defenderReaction: 'air_launch',
      hitCount: 3,
      hitOffsetsMs: [210, 350, 500],
      durationMs: 980,
      vfxColor: '#38BDF8',
      vfxSecondary: '#FACC15',
      sfxProfile: 'uppercut',
    },
  ],
  brawler: [
    {
      id: 'brawler-muay-barrage',
      fighterId: 'brawler',
      name: 'MUAY THAI 4-HIT FURY!',
      nameTh: 'ศอก-เข่า-หมัดชุดมวยไทย',
      motion: 'dash_flurry',
      defenderReaction: 'multi_jolt',
      hitCount: 4,
      hitOffsetsMs: [180, 300, 420, 560],
      durationMs: 960,
      vfxColor: '#F97316',
      vfxSecondary: '#FEF08A',
      sfxProfile: 'flame_barrage',
    },
    {
      id: 'brawler-tiger-knee',
      fighterId: 'brawler',
      name: 'FLYING TIGER KNEE!',
      nameTh: 'เข่าลอยพยัคฆ์เพลิง',
      motion: 'flying_dive',
      defenderReaction: 'heavy_slam',
      hitCount: 3,
      hitOffsetsMs: [220, 370, 520],
      durationMs: 960,
      vfxColor: '#EF4444',
      vfxSecondary: '#FDE047',
      sfxProfile: 'flame_barrage',
    },
    {
      id: 'brawler-inferno-upper',
      fighterId: 'brawler',
      name: 'INFERNO VOLCANO UPPER!',
      nameTh: 'หมัดเสยเพลิงภูเขาไฟ',
      motion: 'rising_uppercut',
      defenderReaction: 'air_launch',
      hitCount: 3,
      hitOffsetsMs: [200, 350, 520],
      durationMs: 980,
      vfxColor: '#EA580C',
      vfxSecondary: '#FACC15',
      sfxProfile: 'uppercut',
    },
  ],
  ninja: [
    {
      id: 'ninja-shadow-5slash',
      fighterId: 'ninja',
      name: 'SHADOW 5-SLASH BLITZ!',
      nameTh: 'วาร์ปฟันเงาสายฟ้า 5 ทิศ',
      motion: 'shadow_blitz',
      defenderReaction: 'multi_jolt',
      hitCount: 5,
      hitOffsetsMs: [160, 260, 360, 460, 580],
      durationMs: 980,
      vfxColor: '#FACC15',
      vfxSecondary: '#C084FC',
      sfxProfile: 'katana_blitz',
    },
    {
      id: 'ninja-thunder-drop',
      fighterId: 'ninja',
      name: 'THUNDER SKY DIVE!',
      nameTh: 'เหินฟ้าฟาดอัสนี',
      motion: 'flying_dive',
      defenderReaction: 'heavy_slam',
      hitCount: 3,
      hitOffsetsMs: [220, 360, 520],
      durationMs: 960,
      vfxColor: '#EAB308',
      vfxSecondary: '#A855F7',
      sfxProfile: 'katana_blitz',
    },
    {
      id: 'ninja-volt-cyclone',
      fighterId: 'ninja',
      name: 'VOLT CYCLONE CUT!',
      nameTh: 'กงจักรสายฟ้าทะลวง',
      motion: 'spin_rush',
      defenderReaction: 'multi_jolt',
      hitCount: 4,
      hitOffsetsMs: [180, 295, 410, 540],
      durationMs: 960,
      vfxColor: '#A855F7',
      vfxSecondary: '#FEF08A',
      sfxProfile: 'katana_blitz',
    },
  ],
  knight: [
    {
      id: 'knight-emerald-4slash',
      fighterId: 'knight',
      name: 'EMERALD 4-SLASH COMBO!',
      nameTh: 'เพลงดาบมรกต 4 กระบวน',
      motion: 'dash_flurry',
      defenderReaction: 'multi_jolt',
      hitCount: 4,
      hitOffsetsMs: [180, 300, 425, 560],
      durationMs: 960,
      vfxColor: '#34D399',
      vfxSecondary: '#ECFDF5',
      sfxProfile: 'blade_flurry',
    },
    {
      id: 'knight-valkyrie-drill',
      fighterId: 'knight',
      name: 'VALKYRIE SPIRAL THRUST!',
      nameTh: 'ทะลวงหอกแสงมรกต',
      motion: 'spin_rush',
      defenderReaction: 'multi_jolt',
      hitCount: 4,
      hitOffsetsMs: [180, 300, 420, 550],
      durationMs: 960,
      vfxColor: '#10B981',
      vfxSecondary: '#A7F3D0',
      sfxProfile: 'blade_flurry',
    },
    {
      id: 'knight-starfall-cleave',
      fighterId: 'knight',
      name: 'STARFALL EMERALD CLEAVE!',
      nameTh: 'กระโดดผ่าดาบมรกต',
      motion: 'flying_dive',
      defenderReaction: 'heavy_slam',
      hitCount: 3,
      hitOffsetsMs: [210, 360, 530],
      durationMs: 980,
      vfxColor: '#059669',
      vfxSecondary: '#6EE7B7',
      sfxProfile: 'blade_flurry',
    },
  ],
};

/**
 * Picks a rotating signature multi-hit skill for the fighter based on current combo/hit count,
 * so consecutive correct answers cycle through varied close-combat combos instead of repeating one move.
 */
export function resolveFighterSkill(fighterId: FighterId, combo: number): FighterSkillSpec {
  const list = FIGHTER_SKILLS[fighterId] ?? FIGHTER_SKILLS.striker;
  const idx = Math.max(0, combo - 1) % list.length;
  return list[idx];
}

/**
 * Splits a single attack's total damage into satisfying multi-hit damage ticks
 * whose sum equals `totalDamage` exactly (with the final hit dealing the heaviest finisher chunk).
 */
export function splitMultiHitDamage(totalDamage: number, hitCount: number): number[] {
  const safeTotal = Math.max(0, Math.round(totalDamage));
  const count = Math.max(1, Math.round(hitCount));
  if (count === 1) return [safeTotal];

  // Give earlier hits ~60% of total share so the final hit always lands as a heavy ~40% finisher!
  const lightHit = Math.max(1, Math.floor((safeTotal * 0.6) / (count - 1)));
  const hits: number[] = [];
  let assigned = 0;
  for (let i = 0; i < count - 1; i++) {
    hits.push(lightHit);
    assigned += lightHit;
  }
  hits.push(Math.max(1, safeTotal - assigned));
  return hits;
}
