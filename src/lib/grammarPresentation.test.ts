import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TEACHING_UNITS,
  COURSE_TRACKS,
  GRAMMAR_TEACHING_UNITS,
  ONET_WRITING_BOOSTER_UNITS,
  QUICK_GRAMMAR_CHEAT_SHEETS,
  getGrammarUnitsByGrade,
  getGrammarUnitsByCategory,
} from '../data/grammar/grammarPresentationData.ts';
import {
  getTotalTblMinutes,
  getTotalTwoW3PMinutes,
  type TblLessonPlan,
  type TwoW3PLessonPlan,
} from '../data/grammar/types.ts';
import { ALL_WORKSHEETS } from '../data/worksheets/index.ts';

test('GRAMMAR_TEACHING_UNITS contains 25 self-contained units across M1, M2, M3, ONET and 6 topic categories', () => {
  assert.equal(GRAMMAR_TEACHING_UNITS.length, 25);

  assert.equal(getGrammarUnitsByGrade('ALL').length, 25);
  assert.equal(getGrammarUnitsByGrade('M1').length, 9);
  assert.equal(getGrammarUnitsByGrade('M2').length, 7);
  assert.equal(getGrammarUnitsByGrade('M3').length, 6);
  assert.equal(getGrammarUnitsByGrade('ONET').length, 3);

  assert.equal(getGrammarUnitsByCategory('ALL').length, 25);
  assert.equal(getGrammarUnitsByCategory('foundation').length, 6);
  assert.equal(getGrammarUnitsByCategory('tenses').length, 3);
  assert.equal(getGrammarUnitsByCategory('structures').length, 7);
  assert.equal(getGrammarUnitsByCategory('conversation').length, 3);
  assert.equal(getGrammarUnitsByCategory('vocabulary').length, 3);
  assert.equal(getGrammarUnitsByCategory('reading_writing').length, 3);

  const seenIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (let i = 0; i < GRAMMAR_TEACHING_UNITS.length; i++) {
    const unit = GRAMMAR_TEACHING_UNITS[i];
    assert.equal(unit.unitNumber, i + 1);
    assert.ok(unit.id.length > 0);
    assert.ok(!seenIds.has(unit.id), `Duplicate unit id: ${unit.id}`);
    seenIds.add(unit.id);

    assert.ok(unit.title.trim().length > 0);
    assert.ok(unit.goldenTrick.trim().length > 0);
    assert.ok(unit.gradeLevel, `Unit ${unit.unitNumber} must have a gradeLevel`);
    assert.ok(unit.gradeLabel, `Unit ${unit.unitNumber} must have a gradeLabel`);
    assert.ok(unit.category, `Unit ${unit.unitNumber} must have a category`);
    assert.ok(unit.categoryLabel, `Unit ${unit.unitNumber} must have a categoryLabel`);
    assert.ok(unit.durationMinutes && unit.durationMinutes > 0, `Unit ${unit.unitNumber} must have durationMinutes`);
    assert.ok(
      Array.isArray(unit.recommendedWorksheets) && unit.recommendedWorksheets.length > 0,
      `Unit ${unit.unitNumber} must have recommendedWorksheets`,
    );
    assert.ok(unit.conceptSlides.length >= 2, `Unit ${unit.unitNumber} must have at least 2 concept slides`);

    for (const slide of unit.conceptSlides) {
      assert.ok(slide.slideTitle.trim().length > 0);
      assert.ok(slide.keyFormula.trim().length > 0);
      assert.ok(slide.bulletPoints.length >= 3);
      assert.ok(slide.signalTable.length >= 2);
      assert.ok(slide.commonTrap.trap.trim().length > 0);
      assert.ok(slide.commonTrap.howToFix.trim().length > 0);
      assert.ok(slide.teacherScript.trim().length > 0);
    }

    assert.equal(unit.practiceQuestions.length, 5, `Unit ${unit.unitNumber} must have 5 practice questions`);
    assert.equal(unit.realOnetQuestions.length, 3, `Unit ${unit.unitNumber} must have 3 real O-NET questions`);

    const allQuestions = [...unit.practiceQuestions, ...unit.realOnetQuestions];
    for (const q of allQuestions) {
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenQuestionIds.add(q.id);
      assert.equal(q.choices.length, 4);
      assert.equal(q.choiceBreakdowns.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      assert.ok(q.clueText.trim().length > 0);
      assert.ok(q.eliminatedIndices.length === 2, `Question ${q.id} should eliminate 2 wrong choices`);
      assert.ok(
        !q.eliminatedIndices.includes(q.correctIndex),
        `Question ${q.id} must not eliminate correctIndex`,
      );
      assert.ok(q.explanation.trim().length > 0);
      assert.ok(q.teacherScript.trim().length > 0);
    }
  }
});

test('ONET_WRITING_BOOSTER_UNITS contains 9 units (5 Core Writing Booster + 4 Full-Year 2565-2568 Exams) with 4-dimension deep analysis', () => {
  assert.equal(ONET_WRITING_BOOSTER_UNITS.length, 9);

  for (const unit of ONET_WRITING_BOOSTER_UNITS) {
    assert.ok(unit.unitNumber >= 101 && unit.unitNumber <= 109);
    assert.ok(unit.conceptSlides.length >= (unit.unitNumber >= 106 ? 2 : 1));
    assert.equal(unit.practiceQuestions.length, 5);
    if (unit.unitNumber >= 106) assert.ok(unit.realOnetQuestions.length >= 4);

    for (const q of [...unit.practiceQuestions, ...unit.realOnetQuestions]) {
      assert.ok(q.clueText.trim().length > 0, `Missing clueText in ${q.id}`);
      assert.ok(Array.isArray(q.howToApproach) && q.howToApproach.length >= 2, `Missing howToApproach in ${q.id}`);
      assert.ok(q.mustKnowRule && q.mustKnowRule.trim().length > 0, `Missing mustKnowRule in ${q.id}`);
      assert.ok(Array.isArray(q.essentialVocab) && q.essentialVocab.length >= 2, `Missing essentialVocab in ${q.id}`);
      assert.equal(q.choices.length, 4);
      assert.equal(q.choiceBreakdowns.length, 4);
    }
  }
});

test('QUICK_GRAMMAR_CHEAT_SHEETS has unique topics including grammar basics, tenses and collocations', () => {
  assert.ok(QUICK_GRAMMAR_CHEAT_SHEETS.length >= 14);
  const ids = QUICK_GRAMMAR_CHEAT_SHEETS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const required of ['adjective-order', 'parts-of-speech', 'tenses', 'connectors', 'prepositions-collocations']) {
    assert.ok(ids.includes(required), required);
  }

  for (const sheet of QUICK_GRAMMAR_CHEAT_SHEETS) {
    assert.ok(sheet.title.length > 0);
    assert.ok(sheet.shortTitle.length > 0);
    assert.ok(sheet.summaryFormula.length > 0);
    assert.ok(sheet.memoryTip.length > 0);
    assert.ok(sheet.sections.length >= 1);
    for (const sec of sheet.sections) {
      assert.ok(sec.heading.length > 0);
      assert.ok(sec.rows.length >= 1);
    }
    assert.ok(sheet.examTraps.length >= 1);
  }
});

test('getTotalTblMinutes and getTotalTwoW3PMinutes sum 50-minute lesson budgets accurately', () => {
  const tblBudget: TblLessonPlan['timeBudget'] = {
    preTaskMinutes: 10,
    taskMinutes: 12,
    planningMinutes: 7,
    reportMinutes: 6,
    analysisMinutes: 8,
    practiceMinutes: 7,
  };
  const twoW3PBudget: TwoW3PLessonPlan['timeBudget'] = {
    warmUpMinutes: 5,
    presentMinutes: 12,
    practiceMinutes: 13,
    productionMinutes: 15,
    wrapUpMinutes: 5,
  };
  assert.equal(getTotalTblMinutes(tblBudget), 50);
  assert.equal(getTotalTwoW3PMinutes(twoW3PBudget), 50);
});

test('Booster 101-105 have distinct topic-aligned recommendedWorksheets and all IDs exist in ALL_WORKSHEETS', () => {
  const validIds = new Set(ALL_WORKSHEETS.map((w) => `${w.grade}-U${w.unitNumber}`));
  const boosters = ONET_WRITING_BOOSTER_UNITS.filter((u) => u.unitNumber <= 105);
  const serializedSets = new Set(boosters.map((u) => JSON.stringify(u.recommendedWorksheets)));
  assert.ok(serializedSets.size >= 4, 'Boosters 1-5 should not share identical copy-pasted worksheet sets');
  for (const u of ALL_TEACHING_UNITS) {
    for (const wsId of u.recommendedWorksheets ?? []) {
      assert.ok(validIds.has(wsId), `Invalid worksheet ID ${wsId} in unit ${u.unitNumber}`);
    }
  }
});

test('COURSE_TRACKS defines M1, M2, and M3_ONET with 18 periods (6 weeks x 3 periods)', () => {
  assert.equal(COURSE_TRACKS.length, 3);
  const validIds = new Set(ALL_WORKSHEETS.map((w) => `${w.grade}-U${w.unitNumber}`));
  for (const track of COURSE_TRACKS) {
    assert.equal(track.sessions.length, 18, `${track.id} must have 18 sessions`);
    for (const s of track.sessions) {
      assert.ok([1, 2, 3].includes(s.period));
      assert.ok(validIds.has(s.primaryWorksheetId), `Invalid worksheet ${s.primaryWorksheetId} in ${track.id}`);
    }
  }
});

function assertDualModeUnitEnriched(unitNumber: number) {
  const u = ALL_TEACHING_UNITS.find((x) => x.unitNumber === unitNumber);
  assert.ok(u, `Missing unit ${unitNumber}`);
  assert.ok(u.dualModePlan, `Unit ${unitNumber} missing dualModePlan`);
  assert.equal(getTotalTwoW3PMinutes(u.dualModePlan.twoW3P.timeBudget), 50, `Unit ${unitNumber} 2W3P budget != 50`);
  assert.equal(getTotalTblMinutes(u.dualModePlan.tbl.timeBudget), 50, `Unit ${unitNumber} TBL budget != 50`);
  for (const ch of ['system', 'paper', 'notebook'] as const) {
    assert.ok(u.dualModePlan.twoW3P.production.channels[ch].steps.length >= 2);
    assert.ok(u.dualModePlan.tbl.taskCycle.channels[ch].steps.length >= 2);
  }
  if (unitNumber <= 25) {
    assert.ok(
      u.conceptSlides.some((s) => (s.spotDifferences?.length ?? 0) >= 2 && (s.examScanSteps?.length ?? 0) >= 3),
      `Unit ${unitNumber} should have enriched conceptSlides with spotDifferences and examScanSteps`,
    );
  }
  for (const q of [...u.practiceQuestions, ...u.realOnetQuestions]) {
    assert.ok((q.howToApproach?.length ?? 0) >= 2, `Missing howToApproach in ${q.id}`);
    assert.ok(q.mustKnowRule?.trim(), `Missing mustKnowRule in ${q.id}`);
    assert.ok((q.essentialVocab?.length ?? 0) >= 2, `Missing essentialVocab in ${q.id}`);
    assert.ok(q.keyTakeaway?.trim(), `Missing keyTakeaway in ${q.id}`);
  }
}

test('All 25 M1-M3 and ONET strategy units have complete Dual-Mode (2W3P + TBL) plans, enriched slides, and 4D question analysis', () => {
  for (let num = 1; num <= 25; num++) {
    assertDualModeUnitEnriched(num);
  }
});

test('All 9 ONET Writing Booster & Past Exam units (101-109) have Dual-Mode plans and non-empty teacherScripts', () => {
  for (let num = 101; num <= 109; num++) {
    assertDualModeUnitEnriched(num);
    const u = ONET_WRITING_BOOSTER_UNITS.find((x) => x.unitNumber === num)!;
    for (const s of u.conceptSlides) {
      assert.ok(s.teacherScript.trim().length > 0, `Missing teacherScript in Unit ${num} slide: ${s.slideTitle}`);
    }
  }
});
