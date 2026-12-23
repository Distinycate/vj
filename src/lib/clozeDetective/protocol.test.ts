import { ALL_CLOZE_MISSIONS } from '../../data/clozeDetective/missions.ts';
import { HOMEWORK_CLOZE_ITEMS } from '../../data/clozeDetective/homeworkData.ts';
import { PRODUCTION_SCENES } from '../../data/clozeDetective/productionScenes.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildDetectiveChannel,
  buildDpaSummaryCsv,
  buildPublicSyncState,
  computePercent,
  generateShortRoomCode,
  isCriticalHit,
  normalizeShortRoomCode,
  summarizePeerVotes,
} from './protocol.ts';

test('short room code is 4 chars and normalized cleanly', () => {
  const code = generateShortRoomCode();
  assert.equal(code.length, 4);
  assert.equal(normalizeShortRoomCode('a-b 12x'), 'AB12');
  assert.equal(buildDetectiveChannel('ab12'), 'vj-cloze-det-AB12');
});

test('buildPublicSyncState hides answer keys while unrevealed', () => {
  const safe = buildPublicSyncState({
    tab: 'practice',
    warmupSub: 'mystery',
    warmupLocked: false,
    warmupRevealed: false,
    practiceRound: 3,
    activeItemKey: 'r3-1',
    itemOpen: true,
    itemRevealed: false,
    bossStage: 'attack',
    bossHp: 100,
    countdownSec: 15,
    countdownRunning: true,
    correctChoice: 'B',
    correctColor: 'green',
  });
  assert.equal('correctChoice' in safe, false);
  assert.equal('correctColor' in safe, false);
});

test('isCriticalHit triggers at >= 4 out of 5 groups (80%)', () => {
  assert.equal(isCriticalHit(3, 5), false);
  assert.equal(isCriticalHit(4, 5), true);
  assert.equal(isCriticalHit(5, 5), true);
  assert.equal(computePercent(4, 5), 80);
});

test('buildDpaSummaryCsv outputs valid rows', () => {
  const csv = buildDpaSummaryCsv([
    { stage: 'boss', item: 'boss-1', groupId: 1, choice: 'B', color: 'orange', isChoiceCorrect: true, isColorCorrect: true },
  ]);
  assert.match(csv, /stage,item,group,choice,color,choice_correct,color_correct/);
  assert.match(csv, /boss,boss-1,G1,B,orange,1,1/);
});


test('all 5 standalone teacher boss missions have unique boss images, scenes, 24-word banks, and 4 boss questions', () => {
  assert.equal(ALL_CLOZE_MISSIONS.length, 5);
  const bossImgs = new Set<string>();
  const sceneIds = new Set<string>();
  for (const m of ALL_CLOZE_MISSIONS) {
    bossImgs.add(m.bossImage);
    sceneIds.add(m.defaultSceneId);
    const words = Object.values(m.colors).flatMap((c) => c.vocabPreview.map((v) => v.word));
    assert.equal(words.length, 24);
    assert.equal(m.practiceRound1.length, 5);
    assert.equal(m.practiceRound2Sets.length, 2);
    assert.equal(m.practiceRound3Passage.items.length, 4);
    assert.equal(m.bossRaidItems.length, 4);
  }
  assert.equal(bossImgs.size, 5);
  assert.equal(sceneIds.size, 5);
  assert.equal(PRODUCTION_SCENES.length, 5);
  for (const s of PRODUCTION_SCENES) {
    assert.equal(s.sentences.length, 7);
  }
});

test('summarizePeerVotes counts stars and each checklist criterion', () => {
  const summary = summarizePeerVotes({
    2: {
      targetGroupId: 1,
      fromGroupId: 2,
      checks: { colorOrder: true, matchesScene: true, clearExplanation: true },
      starred: true,
      submittedAt: 1,
    },
    3: {
      targetGroupId: 1,
      fromGroupId: 3,
      checks: { colorOrder: true, matchesScene: false, clearExplanation: true },
      starred: true,
      submittedAt: 2,
    },
  });
  assert.deepEqual(summary, {
    starCount: 2,
    voterCount: 2,
    maxVoters: 4,
    colorOrderCount: 2,
    matchesSceneCount: 1,
    clearExplanationCount: 2,
  });
});

test('homework Boss Rematch bank has 6 valid 4-choice items', () => {
  assert.equal(HOMEWORK_CLOZE_ITEMS.length, 6);
  for (const item of HOMEWORK_CLOZE_ITEMS) {
    assert.ok(item.choices[item.correctKey]);
    assert.ok(['blue', 'green', 'red', 'orange'].includes(item.correctColor));
    assert.ok(item.explanationTh.length > 0);
  }
});
