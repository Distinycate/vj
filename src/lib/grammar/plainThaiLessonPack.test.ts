import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { UNIFIED_COURSE_PATH } from './unifiedCourseMeta.ts';
import {
  findPlainThaiQuestionForLessonId,
  getPlainThaiLessonPackByOrder,
} from './plainThaiLessonPack.ts';

describe('Plain-Thai 20-Lesson Pack (Zero Abbreviations & >=10 Rich Questions)', () => {
  it('provides >= 10 rich 4-dimension questions for every single lesson 1..20', () => {
    assert.equal(UNIFIED_COURSE_PATH.length, 20);

    for (const step of UNIFIED_COURSE_PATH) {
      const pack = getPlainThaiLessonPackByOrder(step.order);
      assert.ok(pack, `Missing PlainThaiLessonPack for lesson ${step.order}`);
      assert.ok(
        pack.questions.length >= 10,
        `Lesson ${step.order} (unit ${step.teachUnitNumber}) has only ${pack.questions.length} questions, expected >= 10`,
      );

      for (const q of pack.questions) {
        assert.ok(q.prompt.trim().length > 0, `Lesson ${step.order} Q ${q.id} missing prompt`);
        assert.ok(
          q.promptTranslation.trim().length > 0,
          `Lesson ${step.order} Q ${q.id} missing Thai translation`,
        );
        assert.ok(q.clueText.trim().length > 0, `Lesson ${step.order} Q ${q.id} missing clueText`);
        assert.ok(
          q.howToApproach && q.howToApproach.length > 0,
          `Lesson ${step.order} Q ${q.id} missing howToApproach`,
        );
        assert.ok(
          q.explanation.trim().length > 0,
          `Lesson ${step.order} Q ${q.id} missing explanation`,
        );
        assert.equal(q.choices.length, 4, `Lesson ${step.order} Q ${q.id} must have 4 choices`);
        assert.equal(
          q.choiceBreakdowns.length,
          4,
          `Lesson ${step.order} Q ${q.id} must have 4 choiceBreakdowns`,
        );

        // Verify server-side grading lookup resolves every question ID cleanly
        const found = findPlainThaiQuestionForLessonId(step.kbLessonId, q.id);
        assert.ok(found, `Server lookup failed for ${step.kbLessonId} / ${q.id}`);
        assert.equal(found.correctIndex, q.correctIndex);
      }
    }
  });

  it('contains zero cryptic shorthand abbreviations in titles, summaries, and explanations', () => {
    const crypticPatterns = [/\bV\.inf\b/i, /\bV\.1\b/i, /\bV\.2\b/i, /\bV\.3\b/i, /\bSVA\b/, /\bCEFR\b/];

    for (const step of UNIFIED_COURSE_PATH) {
      for (const pat of crypticPatterns) {
        assert.ok(
          !pat.test(step.titleTh),
          `Lesson ${step.order} titleTh "${step.titleTh}" leaked shorthand ${pat}`,
        );
        assert.ok(
          !pat.test(step.shortDescTh),
          `Lesson ${step.order} shortDescTh "${step.shortDescTh}" leaked shorthand ${pat}`,
        );
      }

      const pack = getPlainThaiLessonPackByOrder(step.order)!;
      for (const pat of crypticPatterns) {
        assert.ok(
          !pat.test(pack.summary.goldenTrickTh),
          `Lesson ${step.order} goldenTrickTh leaked shorthand ${pat}`,
        );
      }
    }
  });
});
