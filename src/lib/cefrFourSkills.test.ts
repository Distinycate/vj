import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TEACHING_UNITS,
  CEFR_EXTENDED_UNITS,
  GRAMMAR_TEACHING_UNITS,
  ONET_WRITING_BOOSTER_UNITS,
  SINGLE_TOPIC_MASTERY_UNITS,
  getUnitsByCefr,
  getUnitsBySkill,
} from '../data/grammar/grammarPresentationData.ts';
import { QUICK_GRAMMAR_CHEAT_SHEETS } from '../data/grammar/quickGrammarCheatSheets.ts';
import { LISTENING_UNITS } from '../data/skills/listeningUnits.ts';
import { READING_PASSAGES } from '../data/skills/readingPassages.ts';
import { SPEAKING_MISSIONS } from '../data/skills/speakingMissions.ts';
import { WRITING_TASKS } from '../data/skills/writingTasks.ts';
import { CLASSROOM_PROJECT_TASKS } from '../data/skills/projectTasks.ts';
import { pickPreferredVoice } from '../utils/audio.ts';
import { analyzeThaiLearnerWriting } from './writing/thaiL1Checker.ts';
import {
  CEFR_BAND_ORDER,
  summarizeFourSkillProgress,
} from './skills/cefrProgress.ts';

test('CEFR & Thai Curriculum metadata covers all 71 teaching units (A-Z Pre-A1 to C2 Proficiency) without regressing existing counts', () => {
  assert.equal(GRAMMAR_TEACHING_UNITS.length, 25);
  assert.equal(ONET_WRITING_BOOSTER_UNITS.length, 9);
  assert.equal(CEFR_EXTENDED_UNITS.length, 10);
  assert.equal(SINGLE_TOPIC_MASTERY_UNITS.length, 18);
  assert.equal(ALL_TEACHING_UNITS.length, 71);

  const allowedTeachingBands = [...CEFR_BAND_ORDER, 'C1', 'C2'];
  const seenNumbers = new Set<number>();
  for (const unit of ALL_TEACHING_UNITS) {
    assert.ok(!seenNumbers.has(unit.unitNumber), `Duplicate unitNumber ${unit.unitNumber}`);
    seenNumbers.add(unit.unitNumber);

    assert.ok(unit.cefrBand, `Unit ${unit.unitNumber} missing cefrBand`);
    assert.ok(
      allowedTeachingBands.includes(unit.cefrBand),
      `Unit ${unit.unitNumber} has invalid cefrBand ${unit.cefrBand}`,
    );
    assert.ok(
      Array.isArray(unit.thaiStandards) && unit.thaiStandards.length > 0,
      `Unit ${unit.unitNumber} missing thaiStandards`,
    );
    assert.ok(
      Array.isArray(unit.targetSkills) && unit.targetSkills.length > 0,
      `Unit ${unit.unitNumber} missing targetSkills`,
    );
    assert.ok(unit.dualModePlan, `Unit ${unit.unitNumber} missing dualModePlan`);

    const t2 = unit.dualModePlan.twoW3P.timeBudget;
    const total2W3P =
      t2.warmUpMinutes +
      t2.presentMinutes +
      t2.practiceMinutes +
      t2.productionMinutes +
      t2.wrapUpMinutes;
    assert.equal(total2W3P, 50, `Unit ${unit.unitNumber} 2W3P total must be 50m`);

    const tTbl = unit.dualModePlan.tbl.timeBudget;
    const totalTBL =
      tTbl.preTaskMinutes +
      tTbl.taskMinutes +
      tTbl.planningMinutes +
      tTbl.reportMinutes +
      tTbl.analysisMinutes +
      tTbl.practiceMinutes;
    assert.equal(totalTBL, 50, `Unit ${unit.unitNumber} TBL total must be 50m`);

    for (const slide of unit.conceptSlides) {
      assert.ok(
        (slide.teacherScript ?? '').trim().length > 15,
        `Unit ${unit.unitNumber} slide "${slide.slideTitle}" missing teacherScript`,
      );
    }
  }
});

test('All CEFR_EXTENDED_UNITS (201-210) have valid 4D Question Analysis and cheat sheets', () => {
  assert.ok(QUICK_GRAMMAR_CHEAT_SHEETS.length >= 19);
  const b2Sheets = QUICK_GRAMMAR_CHEAT_SHEETS.filter((s) => s.category === 'b2_advanced');
  assert.ok(b2Sheets.length >= 5);

  const validSheetIds = new Set(QUICK_GRAMMAR_CHEAT_SHEETS.map((s) => s.id));
  for (const unit of CEFR_EXTENDED_UNITS) {
    assert.ok(unit.unitNumber >= 201 && unit.unitNumber <= 210);
    assert.ok(unit.conceptSlides.length >= 2, `Unit ${unit.unitNumber} should have >= 2 concept slides`);
    assert.ok(unit.practiceQuestions.length >= 2);
    assert.ok(unit.realOnetQuestions.length >= 1);

    if (unit.dualModePlan?.recommendedCheatSheetId) {
      assert.ok(
        validSheetIds.has(unit.dualModePlan.recommendedCheatSheetId),
        `Unit ${unit.unitNumber} points to unknown cheat sheet ${unit.dualModePlan.recommendedCheatSheetId}`,
      );
    }

    for (const q of [...unit.practiceQuestions, ...unit.realOnetQuestions]) {
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.choices.length);
      assert.ok((q.clueText ?? '').length > 0);
      assert.ok((q.howToApproach?.length ?? 0) >= 2);
      assert.ok((q.mustKnowRule ?? '').length > 0);
      assert.ok((q.essentialVocab?.length ?? 0) >= 2);
    }
  }
});

test('getUnitsByCefr and getUnitsBySkill return non-empty results across all 5 bands and 4 skills', () => {
  for (const band of CEFR_BAND_ORDER) {
    const units = getUnitsByCefr(band);
    assert.ok(units.length > 0, `Expected at least 1 unit for CEFR ${band}`);
  }
  for (const skill of ['listening', 'speaking', 'reading', 'writing'] as const) {
    const units = getUnitsBySkill(skill);
    assert.ok(units.length > 0, `Expected at least 1 unit for skill ${skill}`);
  }
});

test('pickPreferredVoice chooses requested US/UK accent and falls back gracefully', () => {
  const mockVoices = [
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Daniel', lang: 'en-GB' },
    { name: 'Karen', lang: 'en-AU' },
  ] as unknown as SpeechSynthesisVoice[];

  const usVoice = pickPreferredVoice(mockVoices, 'en-US');
  assert.equal(usVoice?.lang, 'en-US');

  const ukVoice = pickPreferredVoice(mockVoices, 'en-GB');
  assert.equal(ukVoice?.lang, 'en-GB');

  const fallback = pickPreferredVoice([mockVoices[2]], 'en-US');
  assert.equal(fallback?.lang, 'en-AU');

  assert.equal(pickPreferredVoice([], 'en-US'), undefined);
});

test('4-Skill content banks cover all 5 CEFR bands (Pre-A1..B2) with valid items', () => {
  assert.equal(LISTENING_UNITS.length, 10);
  assert.equal(READING_PASSAGES.length, 10);
  assert.equal(SPEAKING_MISSIONS.length, 10);
  assert.equal(WRITING_TASKS.length, 10);

  for (const band of CEFR_BAND_ORDER) {
    assert.equal(
      LISTENING_UNITS.filter((u) => u.cefrBand === band).length,
      2,
      `Listening missing 2 items for ${band}`,
    );
    assert.equal(
      READING_PASSAGES.filter((u) => u.cefrBand === band).length,
      2,
      `Reading missing 2 items for ${band}`,
    );
    assert.equal(
      SPEAKING_MISSIONS.filter((u) => u.cefrBand === band).length,
      2,
      `Speaking missing 2 items for ${band}`,
    );
    assert.equal(
      WRITING_TASKS.filter((u) => u.cefrBand === band).length,
      2,
      `Writing missing 2 items for ${band}`,
    );
  }

  for (const u of LISTENING_UNITS) {
    assert.ok(u.dialogue.length >= 2);
    assert.ok(u.l1ListeningTipTh.length > 10);
    assert.ok(u.questions.length >= 2);
    for (const q of u.questions) {
      assert.equal(q.choices.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    }
  }

  for (const p of READING_PASSAGES) {
    assert.ok(p.passageText.length > 30);
    assert.ok(p.syntaxBreakdown.length >= 3);
    assert.ok(p.questions.length >= 2);
    for (const q of p.questions) {
      assert.equal(q.choices.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    }
  }

  for (const m of SPEAKING_MISSIONS) {
    assert.ok(m.targetPhrases.length >= 3);
    assert.ok(m.expectedKeywords.length >= 3);
    assert.ok(m.rubricChecklistTh.length >= 3);
  }

  for (const w of WRITING_TASKS) {
    assert.ok(w.scaffoldSections.length >= 3);
    assert.ok(w.modelSampleEn.length > 30);
    // Model samples must have zero errors when analyzed by our own Thai L1 checker!
    const modelCheck = analyzeThaiLearnerWriting(w.modelSampleEn, {
      minWords: w.minWords,
      expectedConnectors: w.expectedConnectors,
      checkHedging: w.checkHedging,
    });
    const errors = modelCheck.issues.filter((i) => i.severity === 'error');
    assert.equal(
      errors.length,
      0,
      `Writing model sample ${w.id} triggered unexpected errors: ${JSON.stringify(errors)}`,
    );
    assert.ok(
      modelCheck.passedMinWords,
      `Writing model sample ${w.id} (${modelCheck.wordCount} words) below minWords (${w.minWords})`,
    );
  }
});

test('analyzeThaiLearnerWriting detects Thai L1 error classes without false positives on clean English', () => {
  // 1. Missing capital & period + missing copula be
  const zeroCopula = analyzeThaiLearnerWriting('i very happy today and she busy at school', {
    minWords: 5,
  });
  const zeroCodes = zeroCopula.issues.map((i) => i.code);
  assert.ok(zeroCodes.includes('MISSING_CAPITAL_OR_PERIOD'));
  assert.ok(zeroCodes.includes('MISSING_COPULA_BE'));

  // 2. Double conjunctions
  const dblAlthough = analyzeThaiLearnerWriting('Although it rained heavily, but we still went out.');
  assert.ok(dblAlthough.issues.some((i) => i.code === 'DOUBLE_CONJUNCTION'));

  const dblBecause = analyzeThaiLearnerWriting('Because I woke up late, so I missed the bus.');
  assert.ok(dblBecause.issues.some((i) => i.code === 'DOUBLE_CONJUNCTION'));

  // 3. Despite of & uncountable nouns
  const despiteUncount = analyzeThaiLearnerWriting(
    'Despite of the rain, she gave me an advice and many informations.',
  );
  const duCodes = despiteUncount.issues.map((i) => i.code);
  assert.ok(duCodes.includes('DESPITE_OF'));
  assert.ok(duCodes.includes('UNCOUNTABLE_PLURAL_OR_A'));

  // 4. B2 informal register check
  const informalB2 = analyzeThaiLearnerWriting(
    "Kids don't always read a lot of books at school.",
    { checkHedging: true },
  );
  assert.ok(informalB2.issues.some((i) => i.code === 'INFORMAL_B2_REGISTER'));

  // 5. ZERO false positives on valid English sentences including tricky cases!
  const cleanText =
    'Are you ready for the exam? This guide makes it easy to review. Because I was so tired, I slept early. Although it rained, we enjoyed our trip. Studies suggest that students tend to improve when they practice regularly.';
  const cleanResult = analyzeThaiLearnerWriting(cleanText, {
    minWords: 20,
    expectedConnectors: ['because', 'although'],
    checkHedging: true,
  });
  assert.equal(
    cleanResult.issues.length,
    0,
    `Expected zero issues on clean English, got: ${JSON.stringify(cleanResult.issues)}`,
  );
  assert.ok(cleanResult.hedgingHits.includes('suggest that'));
  assert.ok(cleanResult.hedgingHits.includes('tend to'));
  assert.ok(cleanResult.estimatedScorePercent >= 95);
});

test('summarizeFourSkillProgress enforces zero fabrication on empty history and computes real bands', () => {
  const emptySummary = summarizeFourSkillProgress([]);
  for (const skill of ['listening', 'speaking', 'reading', 'writing'] as const) {
    assert.equal(emptySummary[skill].completedCount, 0);
    assert.equal(emptySummary[skill].averageScore, null);
    assert.equal(emptySummary[skill].highestVerifiedBand, null);
  }

  const realSummary = summarizeFourSkillProgress([
    {
      skill: 'listening',
      itemId: 'listen-a1-1',
      cefrBand: 'A1',
      scorePercent: 80,
      completedAt: '2026-12-06T00:00:00Z',
    },
    {
      skill: 'listening',
      itemId: 'listen-b1-1',
      cefrBand: 'B1',
      scorePercent: 50, // Below 70% threshold — should NOT unlock B1!
      completedAt: '2026-12-06T00:05:00Z',
    },
    {
      skill: 'writing',
      itemId: 'write-b2-1',
      cefrBand: 'B2',
      scorePercent: 85,
      completedAt: '2026-12-06T00:10:00Z',
    },
  ]);

  assert.equal(realSummary.listening.completedCount, 2);
  assert.equal(realSummary.listening.averageScore, 65);
  assert.equal(realSummary.listening.highestVerifiedBand, 'A1');
  assert.equal(realSummary.writing.highestVerifiedBand, 'B2');
  assert.equal(realSummary.reading.completedCount, 0);
  assert.equal(realSummary.reading.averageScore, null);
});

test('All 18 SINGLE_TOPIC_MASTERY_UNITS (301-318) and 10 CLASSROOM_PROJECT_TASKS cover Pre-A1..B2 cleanly', () => {
  const validSheetIds = new Set(QUICK_GRAMMAR_CHEAT_SHEETS.map((s) => s.id));
  for (const unit of SINGLE_TOPIC_MASTERY_UNITS) {
    assert.ok(unit.unitNumber >= 301 && unit.unitNumber <= 318);
    assert.ok(unit.conceptSlides.length >= 2, `Unit ${unit.unitNumber} missing 2nd slide`);
    assert.ok(unit.practiceQuestions.length >= 3, `Unit ${unit.unitNumber} needs >= 3 practice Qs`);
    assert.ok(unit.realOnetQuestions.length >= 2, `Unit ${unit.unitNumber} needs >= 2 applied Qs`);
    if (unit.dualModePlan?.recommendedCheatSheetId) {
      assert.ok(
        validSheetIds.has(unit.dualModePlan.recommendedCheatSheetId),
        `Unit ${unit.unitNumber} points to unknown cheat sheet ${unit.dualModePlan.recommendedCheatSheetId}`,
      );
    }
    for (const q of [...unit.practiceQuestions, ...unit.realOnetQuestions]) {
      assert.equal(q.choices.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      assert.ok(q.clueText.length > 0);
      assert.ok((q.howToApproach?.length ?? 0) >= 1);
      assert.ok((q.mustKnowRule ?? '').length > 0);
      assert.ok((q.essentialVocab?.length ?? 0) >= 2);
    }
  }

  assert.equal(CLASSROOM_PROJECT_TASKS.length, 10);
  for (const band of CEFR_BAND_ORDER) {
    assert.equal(
      CLASSROOM_PROJECT_TASKS.filter((p) => p.cefrBand === band).length,
      2,
      `Expected 2 classroom projects for CEFR ${band}`,
    );
  }
  for (const proj of CLASSROOM_PROJECT_TASKS) {
    assert.ok(proj.milestones.length >= 3);
    assert.equal(proj.rubric.length, 4);
    const totalPts = proj.rubric.reduce((s, r) => s + r.maxPoints, 0);
    assert.equal(totalPts, 20, `Project ${proj.id} rubric should total 20 points`);
  }
});
