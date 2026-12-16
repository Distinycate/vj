import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_TEACHING_UNITS,
  COMPLETE_TEXTBOOK_CHAPTERS,
  GRAMMAR_GLOSSARY_ITEMS,
  QUICK_GRAMMAR_CHEAT_SHEETS,
  THAI_MASTERY_LADDER,
  getMasteryNeighbors,
} from '../data/grammar/grammarPresentationData.ts';
import {
  CLASSROOM_TEACHING_TRACKS,
  getClassroomTrack,
  getTrackStepNeighbors,
  type ClassroomTrackId,
} from '../data/grammar/teachingCurriculumTracks.ts';
import {
  addClassroomRoomInState,
  createDefaultPacingState,
  getRecommendedNextLessonForRoom,
  removeClassroomRoomInState,
  toggleUnitCompletedInState,
} from '../data/grammar/classroomPacingStore.ts';

describe('Ordered Classroom Teaching Tracks (Task 1)', () => {
  const validUnitNumbers = new Set(ALL_TEACHING_UNITS.map((u) => u.unitNumber));
  const validBibleIds = new Set(QUICK_GRAMMAR_CHEAT_SHEETS.map((s) => s.id));

  it('defines ordered CORE + 4 grade tracks: CORE, M1, M2, M3_ONET, HIGH_SCHOOL_B2', () => {
    const ids = CLASSROOM_TEACHING_TRACKS.map((t) => t.id);
    assert.deepEqual(ids, ['CORE', 'M1', 'M2', 'M3_ONET', 'HIGH_SCHOOL_B2']);
    for (const id of ['CORE', 'M1', 'M2', 'M3_ONET', 'HIGH_SCHOOL_B2'] as ClassroomTrackId[]) {
      const track = getClassroomTrack(id);
      assert.equal(track.id, id);
      assert.ok(track.lessons.length >= 12, `Track ${id} should have at least 12 ordered lessons`);
    }
  });

  it('references only valid unitNumbers, valid grammarBibleIds, and has no duplicates per track', () => {
    for (const track of CLASSROOM_TEACHING_TRACKS) {
      const seenUnits = new Set<number>();
      let prevPhase = 1;

      track.lessons.forEach((lesson, idx) => {
        assert.equal(lesson.order, idx + 1, `${track.id} lesson order must be sequential 1..N`);
        assert.ok(
          validUnitNumbers.has(lesson.unitNumber),
          `${track.id} references invalid unitNumber ${lesson.unitNumber}`
        );
        assert.ok(
          !seenUnits.has(lesson.unitNumber),
          `${track.id} contains duplicate unitNumber ${lesson.unitNumber}`
        );
        seenUnits.add(lesson.unitNumber);

        assert.ok(
          lesson.phaseNumber >= prevPhase,
          `${track.id} lesson ${lesson.order} (Unit ${lesson.unitNumber}) phase ${lesson.phaseNumber} regressed below ${prevPhase}`
        );
        prevPhase = lesson.phaseNumber;

        assert.ok(lesson.prerequisiteNote.trim().length >= 8, `${track.id} Unit ${lesson.unitNumber} missing prerequisiteNote`);
        assert.ok(lesson.nextLinkNote.trim().length >= 8, `${track.id} Unit ${lesson.unitNumber} missing nextLinkNote`);
        assert.ok(lesson.grammarBibleIds.length >= 1, `${track.id} Unit ${lesson.unitNumber} must link at least 1 Grammar Bible sheet`);

        for (const bibleId of lesson.grammarBibleIds) {
          assert.ok(
            validBibleIds.has(bibleId),
            `${track.id} Unit ${lesson.unitNumber} references invalid grammarBibleId "${bibleId}"`
          );
        }
      });
    }
  });

  it('computes exact sequential neighbors via getTrackStepNeighbors', () => {
    const m1Mid = getTrackStepNeighbors('M1', 304);
    assert.equal(m1Mid.current?.unitNumber, 304);
    assert.equal(m1Mid.prev?.unitNumber, 21);
    assert.equal(m1Mid.next?.unitNumber, 305);
    assert.equal(m1Mid.currentIndex, 8);
    assert.equal(m1Mid.total, 13);

    const m1Start = getTrackStepNeighbors('M1', 317);
    assert.equal(m1Start.prev, null);
    assert.equal(m1Start.next?.unitNumber, 202);

    const m3Start = getTrackStepNeighbors('M3_ONET', 317);
    assert.equal(m3Start.prev, null);
    assert.equal(m3Start.next?.unitNumber, 318);

    const m3End = getTrackStepNeighbors('M3_ONET', 108);
    assert.equal(m3End.next, null);
    assert.equal(m3End.prev?.unitNumber, 109);

    const missing = getTrackStepNeighbors('M1', 9999);
    assert.equal(missing.current, null);
    assert.equal(missing.currentIndex, -1);
  });

  it('includes shared core foundational topics across grades for smooth Thai-classroom continuity', () => {
    for (const track of CLASSROOM_TEACHING_TRACKS) {
      const sharedCount = track.lessons.filter((l) => l.isSharedCore).length;
      assert.ok(sharedCount >= 1, `Track ${track.id} should identify shared core foundation lessons`);
    }
  });
});

describe('Comprehensive Parts of Speech Grammar Bible (Task 2)', () => {
  it('contains all 8 word classes in dedicated sections plus exam slot scanner and traps', () => {
    const pos = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'parts-of-speech');
    assert.ok(pos, 'parts-of-speech sheet must exist');
    assert.ok(pos.sections.length >= 9, `Expected >= 9 sections for 8 POS + Exam Scanner, got ${pos.sections.length}`);
    assert.ok(pos.examTraps.length >= 6, `Expected >= 6 exam traps, got ${pos.examTraps.length}`);

    const combinedText = [
      pos.title,
      pos.summaryFormula,
      pos.memoryTip,
      ...pos.sections.flatMap((sec) => [
        sec.heading,
        sec.description ?? '',
        ...sec.rows.flatMap((r) => [r.label, r.rule, r.example, r.translation ?? '']),
      ]),
      ...pos.examTraps.flatMap((t) => [t.wrong, t.right, t.why]),
    ].join('\n');

    const requiredTerms = [
      'Noun',
      'Pronoun',
      'Verb',
      'Adjective',
      'Adverb',
      'Preposition',
      'Conjunction',
      'Interjection',
      'Countable',
      'Uncountable',
      'Linking Verb',
      'Transitive',
      'Intransitive',
      'OSASCOMP',
      'Manner',
      'Frequency',
      'FANBOYS',
      'Subordinating',
      '-tion',
      '-ment',
      '-ful',
      '-ous',
      '-ly',
    ];
    for (const term of requiredTerms) {
      assert.ok(combinedText.includes(term), `Parts of Speech Bible must explain "${term}"`);
    }
  });
});

describe('Comprehensive 12 Tenses Master Grammar Bible (Task 3)', () => {
  it('covers 3x4 logic, all 12 Tenses with Aff/Neg/Q + signals, 6 exam comparison pairs, and traps', () => {
    const tenses = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'tenses');
    assert.ok(tenses, 'tenses sheet must exist');
    assert.ok(tenses.sections.length >= 5, `Expected >= 5 sections in 12 Tenses Bible, got ${tenses.sections.length}`);
    assert.ok(tenses.examTraps.length >= 6, `Expected >= 6 exam traps in 12 Tenses Bible, got ${tenses.examTraps.length}`);

    const combinedText = [
      tenses.title,
      tenses.summaryFormula,
      tenses.memoryTip,
      ...tenses.sections.flatMap((sec) => [
        sec.heading,
        sec.description ?? '',
        ...sec.rows.flatMap((r) => [r.label, r.rule, r.example, r.translation ?? '']),
      ]),
      ...tenses.examTraps.flatMap((t) => [t.wrong, t.right, t.why]),
    ].join('\n');

    const twelveNames = [
      'Present Simple',
      'Present Continuous',
      'Present Perfect',
      'Present Perfect Continuous',
      'Past Simple',
      'Past Continuous',
      'Past Perfect',
      'Past Perfect Continuous',
      'Future Simple',
      'Future Continuous',
      'Future Perfect',
      'Future Perfect Continuous',
    ];
    for (const name of twelveNames) {
      assert.ok(combinedText.includes(name), `12 Tenses Bible must include "${name}"`);
    }

    const requiredExamFeatures = [
      'Stative',
      'when / while',
      'since / for',
      'by the time',
      'be going to',
      'บอกเล่า',
      'ปฏิเสธ',
      'คำถาม',
    ];
    for (const feat of requiredExamFeatures) {
      assert.ok(combinedText.includes(feat), `12 Tenses Bible must cover "${feat}"`);
    }
  });
});

describe('Deepened Grammar Bible Chapters & Full-Page Portal (Task 4)', () => {
  it('provides 25 comprehensive Grammar Bible chapters from A-Z Alphabet/Phonics through CEFR C2 Proficiency', () => {
    assert.equal(QUICK_GRAMMAR_CHEAT_SHEETS.length, 25);

    const syntaxSheet = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'sentence-syntax');
    assert.ok(syntaxSheet, 'sentence-syntax chapter must exist');
    assert.ok(syntaxSheet.sections.length >= 4, 'sentence-syntax must have >= 4 structured sections');
    assert.ok(syntaxSheet.examTraps.length >= 5, 'sentence-syntax must have >= 5 exam traps');

    const reported = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'reported-speech');
    assert.ok(reported, 'reported-speech chapter must exist');
    assert.ok(reported.sections.length >= 3, 'reported-speech must have >= 3 structured sections');

    const modals = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'modals-sva');
    assert.ok(modals);
    const modalsText = JSON.stringify(modals);
    assert.ok(modalsText.includes('The number of'), 'modals-sva must include S-V Agreement exception rules');
    assert.ok(modalsText.includes('A number of'), 'modals-sva must contrast A number of vs The number of');

    const passive = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'passive-voice');
    assert.ok(passive);
    const passiveText = JSON.stringify(passive);
    assert.ok(passiveText.includes('happen'), 'passive-voice must include intransitive verb trap (happen/occur)');
    assert.ok(passiveText.includes('being +'), 'passive-voice must cover Continuous Passive');

    const conditionals = QUICK_GRAMMAR_CHEAT_SHEETS.find((s) => s.id === 'conditionals-advanced');
    assert.ok(conditionals);
    const condText = JSON.stringify(conditionals);
    assert.ok(condText.includes('Type 0') && condText.includes('Type 1') && condText.includes('Type 2') && condText.includes('Type 3'), 'conditionals must cover Type 0-3');
    assert.ok(condText.includes('Unless') || condText.includes('unless'), 'conditionals must cover Unless');
  });

  it('provides standalone full-page Grammar Bible component and student route', () => {
    const viewPath = path.join(process.cwd(), 'src/components/grammar/GrammarBibleView.tsx');
    const pagePath = path.join(process.cwd(), 'src/app/challenge/grammar-bible/page.tsx');
    assert.ok(fs.existsSync(viewPath), 'GrammarBibleView.tsx must exist');
    assert.ok(fs.existsSync(pagePath), 'src/app/challenge/grammar-bible/page.tsx must exist');
  });
});

describe('Decluttered Teaching Deck & Zero EngUp Studio Clutter (Task 5)', () => {
  it('removes all EngUp / Ep.8 / Zoom Safe Zone / Studio Soundboard clutter and uses ordered tracks', () => {
    const deckPath = path.join(process.cwd(), 'src/components/admin/GrammarPresentationDeck.tsx');
    const homePath = path.join(process.cwd(), 'src/components/admin/TeachingHomeCleanView.tsx');
    assert.ok(fs.existsSync(homePath), 'TeachingHomeCleanView.tsx must exist');

    const deckSrc = fs.readFileSync(deckPath, 'utf8');
    const forbidden = [
      'engup-logo',
      'ep8-badge',
      'zoomSafeZone',
      'TeachingEffectsOverlay',
      'useTeachingEffects',
      'TeachingEffectsControlStrip',
      'TeachingEffectsVisualLayer',
    ];
    for (const token of forbidden) {
      assert.ok(!deckSrc.includes(token), `GrammarPresentationDeck.tsx must NOT contain removed studio token "${token}"`);
    }

    assert.ok(deckSrc.includes('TeachingHomeCleanView'), 'GrammarPresentationDeck.tsx must render TeachingHomeCleanView');
    assert.ok(deckSrc.includes('getTrackStepNeighbors'), 'GrammarPresentationDeck.tsx must navigate via getTrackStepNeighbors');

    // Confirm dead studio files and legacy brand assets were removed
    assert.ok(!fs.existsSync(path.join(process.cwd(), 'src/components/admin/TeachingEffectsOverlay.tsx')));
    assert.ok(!fs.existsSync(path.join(process.cwd(), 'public/images/brand/engup-logo.png')));
    assert.ok(!fs.existsSync(path.join(process.cwd(), 'public/images/brand/ep8-badge.png')));

    // Confirm student /challenge/grammar page is aligned with CLASSROOM_TEACHING_TRACKS
    const studentGrammarSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/app/challenge/grammar/page.tsx'),
      'utf8',
    );
    assert.ok(studentGrammarSrc.includes('CLASSROOM_TEACHING_TRACKS'));
    assert.ok(studentGrammarSrc.includes('getTrackStepNeighbors'));
  });
});

describe('Per-Classroom Pacing Tracker & Supplemental Unit Coverage', () => {
  it('tracks completed lessons independently per room and computes the exact next untaught lesson', () => {
    let state = createDefaultPacingState();
    state = addClassroomRoomInState(state, 'M1', 'ม.1/3');
    assert.equal(state.activeRoomByTrack.M1, 'ม.1/3');
    assert.ok(state.roomsByTrack.M1.includes('ม.1/3'));

    // Mark lessons 1 (Unit 317) and 2 (Unit 202) done in ม.1/3
    state = toggleUnitCompletedInState(state, 'M1', 'ม.1/3', 317, '2026-12-07T00:00:00Z');
    state = toggleUnitCompletedInState(state, 'M1', 'ม.1/3', 202, '2026-12-07T00:01:00Z');

    const recM13 = getRecommendedNextLessonForRoom(state, 'M1', 'ม.1/3');
    assert.equal(recM13.completedCount, 2);
    assert.equal(recM13.order, 3);
    assert.equal(recM13.unitNumber, 1);
    assert.equal(recM13.allDone, false);

    // Confirm ม.1/1 remains untouched
    const recM11 = getRecommendedNextLessonForRoom(state, 'M1', 'ม.1/1');
    assert.equal(recM11.completedCount, 0);
    assert.equal(recM11.order, 1);

    // Removing custom room cleans up cleanly and never deletes the last room
    state = removeClassroomRoomInState(state, 'M1', 'ม.1/3');
    assert.ok(!state.roomsByTrack.M1.includes('ม.1/3'));
  });

  it('provides Visual Color-Coded Syntax Units 317 & 318 with 15 questions each and rich token breakdowns', () => {
    for (const num of [317, 318]) {
      const unit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      assert.ok(unit, `Syntax Unit ${num} must exist`);
      assert.ok(unit.conceptSlides.length >= 4, `Unit ${num} must have >= 4 slides`);
      const totalBreakdowns = unit.conceptSlides.reduce(
        (sum, s) => sum + (s.syntaxBreakdowns?.length ?? 0),
        0,
      );
      assert.ok(totalBreakdowns >= 8, `Unit ${num} must have >= 8 color-coded syntax breakdowns, got ${totalBreakdowns}`);
      for (const slide of unit.conceptSlides) {
        for (const bd of slide.syntaxBreakdowns ?? []) {
          assert.ok(bd.tokens.length >= 4, `Breakdown "${bd.levelBadge}" must dissect >= 4 tokens`);
          assert.ok(bd.trickNote.trim().length >= 10);
        }
      }
      assert.equal(unit.practiceQuestions.length, 10, `Unit ${num} must have 10 practice questions`);
      assert.equal(unit.realOnetQuestions.length, 5, `Unit ${num} must have 5 exam application questions`);
    }
  });
});

describe('Complete 7-Part English Textbook (A–Z to CEFR C2), C1/C2 Units & Zero-Abbreviation Policy', () => {
  const validUnitNumbers = new Set(ALL_TEACHING_UNITS.map((u) => u.unitNumber));
  const validBibleIds = new Set(QUICK_GRAMMAR_CHEAT_SHEETS.map((s) => s.id));

  it('defines a complete 7-part sequential textbook from A-Z (Pre-A1) to CEFR C2 (51 chapters) with valid units and Bible links', () => {
    assert.equal(THAI_MASTERY_LADDER.length, 7);
    assert.deepEqual(
      THAI_MASTERY_LADDER.map((s) => s.cefrBand),
      ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    );
    assert.equal(COMPLETE_TEXTBOOK_CHAPTERS.length, 51);
    assert.equal(COMPLETE_TEXTBOOK_CHAPTERS[0].chapterNumber, 1);
    assert.equal(COMPLETE_TEXTBOOK_CHAPTERS[0].lesson.unitNumber, 501);
    assert.equal(COMPLETE_TEXTBOOK_CHAPTERS[50].chapterNumber, 51);
    assert.equal(COMPLETE_TEXTBOOK_CHAPTERS[50].lesson.unitNumber, 603);

    const seenUnitNums = new Set<number>();
    for (const stage of THAI_MASTERY_LADDER) {
      assert.ok(stage.lessons.length >= 3, `Stage ${stage.stage} must have >= 3 lessons`);
      assert.ok(stage.researchRationale.length >= 20);
      assert.ok(stage.canDoGoal.length >= 20);
      stage.lessons.forEach((lesson, idx) => {
        assert.equal(lesson.code, `${stage.stage}.${idx + 1}`);
        assert.ok(validUnitNumbers.has(lesson.unitNumber), `Stage ${stage.stage} invalid unit ${lesson.unitNumber}`);
        assert.ok(!seenUnitNums.has(lesson.unitNumber), `Duplicate unit ${lesson.unitNumber} in 7-part textbook`);
        seenUnitNums.add(lesson.unitNumber);
        assert.ok(lesson.thaiL1Focus.trim().length >= 10);
        for (const bId of lesson.grammarBibleIds) {
          assert.ok(validBibleIds.has(bId), `Lesson ${lesson.code} references invalid Bible ID ${bId}`);
        }
      });
    }

    const navStart = getMasteryNeighbors(501);
    assert.equal(navStart.prev, null);
    assert.equal(navStart.current?.lesson.code, '1.1');
    assert.equal(navStart.next?.lesson.code, '1.2');

    const navEnd = getMasteryNeighbors(603);
    assert.equal(navEnd.current?.lesson.code, '7.3');
    assert.equal(navEnd.next, null);

    // Textbook Reader component & standalone route exist
    assert.ok(fs.existsSync(path.join(process.cwd(), 'src/components/grammar/TextbookReaderView.tsx')));
    assert.ok(fs.existsSync(path.join(process.cwd(), 'src/app/challenge/textbook/page.tsx')));
  });

  it('provides Book Beginning A-Z/Phonics/Word units (501-503), Stage 6 C1 (401-403), and Stage 7 C2 Proficiency (601-603)', () => {
    for (const num of [501, 502, 503]) {
      const unit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      assert.ok(unit, `Starter unit ${num} must exist`);
      assert.equal(unit.cefrBand, 'Pre-A1');
      assert.equal(unit.practiceQuestions.length, 5);
      assert.equal(unit.realOnetQuestions.length, 3);
      assert.ok(unit.conceptSlides.some((s) => (s.thaiVsEnglishPairs?.length ?? 0) >= 2));
      assert.ok(unit.conceptSlides.some((s) => (s.workedExamples?.length ?? 0) >= 2));
    }

    for (const num of [401, 402, 403]) {
      const unit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      assert.ok(unit, `C1 Mastery unit ${num} must exist`);
      assert.equal(unit.cefrBand, 'C1');
      assert.equal(unit.conceptSlides.length, 5, `Unit ${num} must have 5 concept slides`);
      assert.equal(unit.practiceQuestions.length, 5);
      assert.equal(unit.realOnetQuestions.length, 3);
      assert.ok(unit.conceptSlides.some((s) => (s.thaiVsEnglishPairs?.length ?? 0) >= 3));
      assert.ok(unit.conceptSlides.some((s) => (s.gradedExamples?.length ?? 0) >= 5));
      assert.ok(unit.conceptSlides.some((s) => (s.workedExamples?.length ?? 0) >= 3));
    }

    for (const num of [601, 602, 603]) {
      const unit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      assert.ok(unit, `C2 Proficiency unit ${num} must exist`);
      assert.equal(unit.cefrBand, 'C2');
      assert.equal(unit.practiceQuestions.length, 5);
      assert.equal(unit.realOnetQuestions.length, 3);
      assert.ok(unit.conceptSlides.some((s) => (s.thaiVsEnglishPairs?.length ?? 0) >= 2));
      assert.ok(unit.conceptSlides.some((s) => (s.gradedExamples?.length ?? 0) >= 3));
      assert.ok(unit.conceptSlides.some((s) => (s.workedExamples?.length ?? 0) >= 2));
    }
  });

  it('expands flagship core units across Stages 1-5 with Thai-English contrasts, graded examples, and worked examples', () => {
    const flagshipUnits = [201, 301, 202, 11, 12, 304, 305, 1, 317, 306, 308, 309, 311, 312, 318, 313];
    for (const num of flagshipUnits) {
      const unit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      assert.ok(unit, `Flagship unit ${num} must exist`);
      assert.ok(unit.conceptSlides.length >= 4, `Flagship unit ${num} should have >= 4 slides, got ${unit.conceptSlides.length}`);
      assert.ok(unit.conceptSlides[0].thaiContrastIntro, `Unit ${num} Slide 1 must include thaiContrastIntro`);
      assert.ok((unit.conceptSlides[0].thaiVsEnglishPairs?.length ?? 0) >= 2, `Unit ${num} Slide 1 must include thaiVsEnglishPairs`);
      assert.ok(unit.conceptSlides.some((s) => (s.gradedExamples?.length ?? 0) >= 4), `Unit ${num} must include gradedExamples`);
      assert.ok(unit.conceptSlides.some((s) => (s.workedExamples?.length ?? 0) >= 1), `Unit ${num} must include workedExamples`);
    }
  });

  it('eliminates cryptic grammar abbreviations across all teaching units and Grammar Bible chapters and provides glossary', () => {
    assert.ok(GRAMMAR_GLOSSARY_ITEMS.length >= 10);
    const forbiddenCryptic = [/\bV\.inf\b/, /\bS\+LV\+C\b/, /\bPrep\+N\b/, /\bSVA\b/, /\bDet\b/];

    for (const sheet of QUICK_GRAMMAR_CHEAT_SHEETS) {
      assert.ok(sheet.masteryStage && sheet.masteryStage >= 1 && sheet.masteryStage <= 7, `Bible ${sheet.id} missing masteryStage`);
      assert.ok(sheet.plainThaiIntro && sheet.plainThaiIntro.length >= 30, `Bible ${sheet.id} missing plainThaiIntro`);
      assert.ok((sheet.thaiContrastBox?.length ?? 0) >= 1, `Bible ${sheet.id} missing thaiContrastBox`);
      assert.ok((sheet.workedSteps?.length ?? 0) >= 1, `Bible ${sheet.id} missing workedSteps`);

      const text = [
        sheet.summaryFormula,
        sheet.memoryTip,
        ...sheet.sections.flatMap((s) => s.rows.map((r) => `${r.label}\n${r.rule}`)),
      ].join('\n');
      for (const rx of forbiddenCryptic) {
        assert.ok(!rx.test(text), `Grammar Bible "${sheet.id}" still contains cryptic abbreviation matching ${rx}`);
      }
    }

    for (const unit of ALL_TEACHING_UNITS) {
      const text = [
        unit.goldenTrick,
        ...unit.conceptSlides.map((s) => `${s.keyFormula}\n${s.bulletPoints.join('\n')}`),
      ].join('\n');
      for (const rx of forbiddenCryptic) {
        assert.ok(!rx.test(text), `Unit ${unit.unitNumber} still contains cryptic abbreviation matching ${rx}`);
      }
    }
  });
});
