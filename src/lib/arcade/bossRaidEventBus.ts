import type { FighterId } from '../battle/battleTypes.ts';
import type { BossDisruptionType, BossPhase } from './arcadeTypes.ts';

export type CombatEvent =
  | { id: string; type: 'BATTLE_STARTED'; bossName: string; playerCount: number; ts: number }
  | {
      id: string;
      type: 'HERO_ATTACK';
      playerId: string;
      playerName: string;
      fighterId: FighterId;
      damage: number;
      isCritical: boolean;
      isShieldBreak: boolean;
      isTeamUltimate: boolean;
      combo: number;
      ts: number;
    }
  | {
      id: string;
      type: 'ANSWER_INCORRECT';
      playerId: string;
      playerName: string;
      fighterId: FighterId;
      ts: number;
    }
  | {
      id: string;
      type: 'BOSS_HEALED';
      playerId: string;
      playerName: string;
      healAmount: number;
      bossName: string;
      ts: number;
    }
  | {
      id: string;
      type: 'BOSS_SKILL_WARNING';
      skillType: BossDisruptionType;
      nameEn: string;
      nameTh: string;
      durationMs: number;
      ts: number;
    }
  | {
      id: string;
      type: 'BOSS_SKILL_CAST';
      skillType: BossDisruptionType;
      nameEn: string;
      nameTh: string;
      targetCount: number;
      ts: number;
    }
  | {
      id: string;
      type: 'BOSS_PHASE_CHANGED';
      phase: BossPhase;
      ts: number;
    }
  | {
      id: string;
      type: 'ULTIMATE_CHARGED';
      ts: number;
    }
  | {
      id: string;
      type: 'ULTIMATE_CAST';
      playerName: string;
      fighterId: FighterId;
      damage: number;
      isCritical: boolean;
      ts: number;
    }
  | {
      id: string;
      type: 'TIMER_MILESTONE';
      secondsLeft: 30 | 15 | 10 | 5 | 4 | 3 | 2 | 1;
      ts: number;
    }
  | { id: string; type: 'BATTLE_VICTORY'; bossName: string; ts: number }
  | { id: string; type: 'BATTLE_DEFEAT'; bossName: string; ts: number };

type Listener = (ev: CombatEvent) => void;

/**
 * Event-driven Combat Event Bus with event deduplication & bounded seen-ID ring buffer.
 * Strictly separates Presentation (VFX/Audio/Voice/Cinematics) from Authoritative Game Logic.
 */
export class BossRaidEventBus {
  private listeners = new Set<Listener>();
  private seenOrder: string[] = [];
  private seenSet = new Set<string>();
  private readonly maxSeen = 256;

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  emit(ev: CombatEvent): boolean {
    if (this.seenSet.has(ev.id)) return false;
    this.seenSet.add(ev.id);
    this.seenOrder.push(ev.id);
    if (this.seenOrder.length > this.maxSeen) {
      const oldest = this.seenOrder.shift();
      if (oldest) this.seenSet.delete(oldest);
    }
    this.listeners.forEach((fn) => fn(ev));
    return true;
  }

  clear(): void {
    this.listeners.clear();
    this.seenOrder = [];
    this.seenSet.clear();
  }
}
