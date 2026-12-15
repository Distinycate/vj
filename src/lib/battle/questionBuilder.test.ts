import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildMixedBattleQuestions, type RawBattleVocabRow } from './questionBuilder.ts';

function makeVocabRows(): RawBattleVocabRow[] {
  return [
    { id: 'v1', word: 'apple', meaning: 'แอปเปิล', meaning_th: 'แอปเปิล', stage_number: 1 },
    { id: 'v2', word: 'journey', meaning: 'การเดินทาง', meaning_th: 'การเดินทาง', stage_number: 2 },
    { id: 'v3', word: 'courage', meaning: 'ความกล้าหาญ', meaning_th: 'ความกล้าหาญ', stage_number: 3 },
    { id: 'v4', word: 'library', meaning: 'ห้องสมุด', meaning_th: 'ห้องสมุด', stage_number: 4 },
    { id: 'v5', word: 'discover', meaning: 'ค้นพบ', meaning_th: 'ค้นพบ', stage_number: 5 },
    { id: 'v6', word: 'harmony', meaning: 'ความกลมเกลียว', meaning_th: 'ความกลมเกลียว', stage_number: 6 },
    { id: 'v7', word: 'ancient', meaning: 'โบราณ', meaning_th: 'โบราณ', stage_number: 7 },
    { id: 'v8', word: 'protect', meaning: 'ปกป้อง', meaning_th: 'ปกป้อง', stage_number: 8 },
    // Dirty rows that should be ignored cleanly
    { id: 'dirty1', word: '', meaning: 'ว่าง', meaning_th: 'ว่าง', stage_number: 9 },
    { id: 'dirty2', word: 'orphan', meaning: '', meaning_th: '', stage_number: 9 },
  ];
}

test('1. buildMixedBattleQuestions mixes stages with valid 4 unique choices and both EN->TH / TH->EN directions', () => {
  const rows = makeVocabRows();
  let seed = 42;
  const deterministicRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const questions = buildMixedBattleQuestions(rows, 8, deterministicRng);
  assert.equal(questions.length, 8);

  const stages = new Set<number>();
  const labels = new Set<string>();

  for (const q of questions) {
    stages.add(q.stageNumber);
    labels.add(q.promptLabel);
    assert.equal(q.choices.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.prompt.trim().length > 0);
    const uniqueChoices = new Set(q.choices.map((c) => c.trim().toLowerCase()));
    assert.equal(uniqueChoices.size, 4, `Question ${q.id} choices must be 4 unique non-empty values`);
    assert.ok(q.choices[q.correctIndex].trim().length > 0);
  }

  assert.ok(stages.size >= 4, 'Should cover multiple stages');
  assert.equal(labels.size, 2, 'Should mix EN->TH and TH->EN prompt directions');
});

test('2. buildMixedBattleQuestions returns empty array safely when fewer than 4 valid rows exist', () => {
  const tiny: RawBattleVocabRow[] = [
    { id: 'v1', word: 'cat', meaning: 'แมว', meaning_th: 'แมว', stage_number: 1 },
    { id: 'v2', word: 'dog', meaning: 'สุนัข', meaning_th: 'สุนัข', stage_number: 1 },
  ];
  assert.deepEqual(buildMixedBattleQuestions(tiny, 10), []);
});

test('3. Battle questions API enforces teacher/admin auth, CSRF same-origin, and zero DB writes', () => {
  const routeSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/app/api/battle/questions/route.ts'),
    'utf8',
  );
  assert.match(routeSrc, /assertSameOrigin\(request\)/);
  assert.match(routeSrc, /requireRole\(\['ADMIN',\s*'TEACHER'\]\)/);
  assert.match(routeSrc, /\.eq\('is_active',\s*true\)/);
  // Zero-DB-write contract
  assert.doesNotMatch(routeSrc, /\.insert\(/);
  assert.doesNotMatch(routeSrc, /\.update\(/);
  assert.doesNotMatch(routeSrc, /\.upsert\(/);
  assert.doesNotMatch(routeSrc, /\.rpc\(/);
});

test('4. buildMixedBattleQuestions strips invisible chars, deduplicates words, and blocks synonym distractors', () => {
  const tricky: RawBattleVocabRow[] = [
    { id: 's1', word: 'big\u200B ', meaning_th: 'ใหญ่', stage_number: 1 },
    { id: 's2', word: 'large', meaning_th: 'ใหญ่', stage_number: 2 }, // synonym of big!
    { id: 's3', word: 'BIG', meaning_th: 'ใหญ่โต', stage_number: 3 }, // duplicate word (case-insensitive)
    { id: 's4', word: 'run', meaning_th: 'วิ่ง / แล่น', stage_number: 4 },
    { id: 's5', word: 'jog', meaning_th: 'วิ่ง', stage_number: 5 }, // overlaps slash meaning with run!
    { id: 's6', word: 'water', meaning_th: 'น้ำ', stage_number: 6 },
    { id: 's7', word: 'fire', meaning_th: 'ไฟ', stage_number: 7 },
    { id: 's8', word: 'stone', meaning_th: 'หิน', stage_number: 8 },
    { id: 's9', word: 'wind', meaning_th: 'ลม', stage_number: 9 },
  ];
  let seed = 7;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const qs = buildMixedBattleQuestions(tricky, 20, rng);
  assert.ok(qs.length >= 4);
  for (const q of qs) {
    assert.equal(q.prompt.includes('\u200B'), false, 'No zero-width chars in prompt');
    assert.equal(new Set(q.choices.map((c) => c.trim().toLowerCase())).size, 4);
    // If prompt is "ใหญ่", "big" and "large" must NEVER appear together as choices!
    if (q.prompt === 'ใหญ่') {
      const lower = q.choices.map((c) => c.toLowerCase());
      assert.equal(lower.includes('big') && lower.includes('large'), false);
    }
    // "วิ่ง / แล่น" and "วิ่ง" must NEVER appear together!
    assert.equal(q.choices.includes('วิ่ง / แล่น') && q.choices.includes('วิ่ง'), false);
  }
});
