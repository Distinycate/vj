import test from 'node:test';
import assert from 'node:assert/strict';
import { FIGHTER_ROSTER } from './battleTypes.ts';
import {
  FIGHTER_SKILLS,
  resolveFighterSkill,
  splitMultiHitDamage,
} from './battleSkills.ts';

test('1. Every fighter has 3 unique multi-hit close-combat skills (>= 3 hits each)', () => {
  const allIds = new Set<string>();
  for (const fighter of FIGHTER_ROSTER) {
    const skills = FIGHTER_SKILLS[fighter.id];
    assert.equal(skills.length, 3);
    for (const s of skills) {
      assert.ok(!allIds.has(s.id), `Duplicate skill id ${s.id}`);
      allIds.add(s.id);
      assert.ok(s.hitCount >= 3, `Skill ${s.id} must be multi-hit (>= 3 hits)`);
      assert.equal(s.hitOffsetsMs.length, s.hitCount);
    }
  }
});

test('2. resolveFighterSkill rotates through all 3 skills across consecutive combos', () => {
  const s1 = resolveFighterSkill('striker', 1);
  const s2 = resolveFighterSkill('striker', 2);
  const s3 = resolveFighterSkill('striker', 3);
  const s4 = resolveFighterSkill('striker', 4);

  assert.notEqual(s1.id, s2.id);
  assert.notEqual(s2.id, s3.id);
  assert.equal(s4.id, s1.id);
});

test('3. splitMultiHitDamage always sums exactly to totalDamage with heaviest final hit', () => {
  for (const [total, count] of [
    [100, 3],
    [120, 4],
    [110, 5],
    [300, 4],
  ]) {
    const parts = splitMultiHitDamage(total, count);
    assert.equal(parts.length, count);
    const sum = parts.reduce((a, b) => a + b, 0);
    assert.equal(sum, total);
    assert.ok(parts[parts.length - 1] >= parts[0], 'Final hit should be the finisher');
  }
});
