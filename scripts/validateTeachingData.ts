/**
 * Validates teaching lesson files under src/data/teaching/lessons/ and verbs3Forms.ts.
 * Run: npx tsx scripts/validateTeachingData.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import type { TeachingLesson, TeachingSlide, VerbEntry } from '../src/data/teaching/types';

const ROOT = process.cwd();
const LESSONS_DIR = path.join(ROOT, 'src/data/teaching/lessons');
const VERBS_FILE = path.join(ROOT, 'src/data/teaching/verbs3Forms.ts');

const OCR_NOISE_PATTERNS: RegExp[] = [
  /[\uFFFD]/,
  /[|]{2,}/,
  /[A-Za-z0-9]{30,}/, // suspiciously long unbroken token
];

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function slideBodyText(slide: TeachingSlide): string {
  switch (slide.kind) {
    case 'concept':
      return [
        slide.title,
        slide.subtitle ?? '',
        slide.formula ?? '',
        ...slide.bullets,
        ...(slide.examples?.flatMap((e) => [e.en, e.th]) ?? []),
        slide.tipTh ?? '',
        slide.warningTh ?? '',
      ].join(' ');
    case 'table':
      return [slide.title, slide.subtitle ?? '', ...slide.headers, ...slide.rows.flat(), slide.tipTh ?? ''].join(' ');
    case 'pos':
      return [
        slide.title,
        slide.subtitle ?? '',
        ...slide.sentences.flatMap((s) => [...s.tokens.map((t) => t.text), s.th]),
        slide.tipTh ?? '',
      ].join(' ');
    case 'phonics':
      return [
        slide.title,
        slide.subtitle ?? '',
        ...slide.items.flatMap((i) => [i.symbol, i.soundTh, i.exampleWord, i.exampleMeaningTh]),
        slide.tipTh ?? '',
      ].join(' ');
    case 'exercise':
      return [slide.promptEn, slide.promptTh ?? '', ...slide.options.map((o) => o.label), slide.explanationTh].join(' ');
    case 'onet-real':
      return [slide.title, slide.partLabel, ...slide.options.map((o) => o.label), slide.explanationTh].join(' ');
  }
}

async function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!fs.existsSync(LESSONS_DIR)) {
    errors.push(`Missing directory: ${LESSONS_DIR}`);
  } else {
    const files = fs
      .readdirSync(LESSONS_DIR)
      .filter((f) => /^T-\d{2}\.ts$/.test(f))
      .sort();

    if (files.length === 0) {
      errors.push('No lesson files found under src/data/teaching/lessons/');
    }

    const seenLessonIds = new Set<string>();

    for (const file of files) {
      const modUrl = pathToFileURL(path.join(LESSONS_DIR, file)).href;
      const mod = await import(modUrl);
      const lesson: TeachingLesson | undefined = mod.default ?? Object.values(mod)[0];

      if (!lesson || !lesson.id || !Array.isArray(lesson.slides)) {
        errors.push(`${file}: invalid TeachingLesson export`);
        continue;
      }

      if (seenLessonIds.has(lesson.id)) {
        errors.push(`${file}: duplicate lesson id ${lesson.id}`);
      }
      seenLessonIds.add(lesson.id);

      const seenSlideIds = new Set<string>();
      for (const slide of lesson.slides) {
        if (!slide.id || seenSlideIds.has(slide.id)) {
          errors.push(`${file}: missing or duplicate slide id "${slide.id}"`);
        }
        seenSlideIds.add(slide.id);

        const body = slideBodyText(slide);
        for (const pat of OCR_NOISE_PATTERNS) {
          if (pat.test(body)) {
            errors.push(`${file}/${slide.id}: suspicious OCR noise matched ${pat}`);
          }
        }

        if (slide.kind === 'table' && slide.rows.length > 5) {
          warnings.push(`${file}/${slide.id}: table has ${slide.rows.length} rows (> 5 recommended for TV clarity)`);
        }

        if (slide.kind === 'concept') {
          const words = countWords(body);
          if (words > 95) {
            warnings.push(`${file}/${slide.id}: concept slide has ${words} words (> 80 guideline)`);
          }
        }

        if (slide.kind === 'exercise' || slide.kind === 'onet-real') {
          if (!slide.correctKey || !['A', 'B', 'C', 'D'].includes(slide.correctKey)) {
            errors.push(`${file}/${slide.id}: invalid correctKey`);
          }
          if (!slide.explanationTh || slide.explanationTh.trim().length < 5) {
            errors.push(`${file}/${slide.id}: missing explanationTh`);
          }
          if (!Array.isArray(slide.options) || slide.options.length !== 4) {
            errors.push(`${file}/${slide.id}: must have exactly 4 options`);
          }
          const optionKeys = new Set(slide.options.map((o) => o.key));
          if (!optionKeys.has(slide.correctKey)) {
            errors.push(`${file}/${slide.id}: correctKey "${slide.correctKey}" not found in options`);
          }
        }
      }
      console.log(`✓ Checked ${file} (${lesson.slides.length} slides)`);
    }
  }

  if (fs.existsSync(VERBS_FILE)) {
    const mod = await import(pathToFileURL(VERBS_FILE).href);
    const verbs: VerbEntry[] = mod.VERBS_3_FORMS ?? [];
    if (!Array.isArray(verbs) || verbs.length < 150) {
      errors.push(`verbs3Forms.ts: expected >= 150 clean verbs, found ${verbs.length}`);
    }
    const seenV1 = new Set<string>();
    for (const v of verbs) {
      if (!v.v1 || !v.v2 || !v.v3 || !v.meaningTh) {
        errors.push(`verbs3Forms.ts: incomplete verb entry ${JSON.stringify(v)}`);
      }
      if (seenV1.has(v.v1.toLowerCase())) {
        warnings.push(`verbs3Forms.ts: duplicate v1 "${v.v1}"`);
      }
      seenV1.add(v.v1.toLowerCase());
    }
    console.log(`✓ Checked verbs3Forms.ts (${verbs.length} verbs)`);
  } else {
    errors.push(`Missing file: ${VERBS_FILE}`);
  }

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\nValidation FAILED (${errors.length} errors):`);
    for (const e of errors) console.error(`  ✗ ${e}`);
    process.exit(1);
  }

  console.log('\nValidation PASSED (0 errors)');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
