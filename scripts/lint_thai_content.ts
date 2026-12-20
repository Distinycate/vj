/**
 * scripts/lint_thai_content.ts
 * Audits src/data/ for Thai Unicode normalization & typography defects:
 *   1. Non-NFC strings (e.g., decomposed สระอำ U+0E4D + U+0E32 instead of U+0E33)
 *   2. Duplicate combining Thai tone marks or vowels (e.g., ้้ / ัั)
 *   3. Floating Thai tone marks immediately after whitespace or punctuation
 *   4. Placeholder markers (TODO / TBD / ???)
 *
 * Usage:
 *   node scripts/lint_thai_content.ts          (read-only report)
 *   node scripts/lint_thai_content.ts --fix    (auto-normalize NFC safely)
 */
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'src', 'data');
const FIX_MODE = process.argv.includes('--fix');

const DECOMPOSED_SARA_AM = /\u0E4D\u0E32/g;
const DUP_COMBINING = /([\u0E31\u0E34-\u0E3A\u0E47-\u0E4E])\1+/g;
const FLOATING_TONE = /(?:^|[\s.,;:"'()\[\]{}])([\u0E48-\u0E4B])/g;
const PLACEHOLDER_RE = /\b(?:TODO|TBD)\b|\?\?\?/g;

interface Issue {
  file: string;
  line: number;
  kind: string;
  snippet: string;
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (/\.(ts|tsx|json)$/.test(entry.name)) out.push(p);
  }
  return out;
}

const files = walk(DATA_DIR);
const issues: Issue[] = [];
let fixedFiles = 0;

for (const file of files) {
  const orig = fs.readFileSync(file, 'utf8');
  const rel = path.relative(process.cwd(), file);
  const lines = orig.split('\n');

  lines.forEach((line, idx) => {
    const nfc = line.normalize('NFC');
    if (nfc !== line) {
      issues.push({ file: rel, line: idx + 1, kind: 'NON_NFC', snippet: line.trim().slice(0, 90) });
    }
    if (DECOMPOSED_SARA_AM.test(line)) {
      issues.push({ file: rel, line: idx + 1, kind: 'DECOMPOSED_SARA_AM', snippet: line.trim().slice(0, 90) });
    }
    if (DUP_COMBINING.test(line)) {
      issues.push({ file: rel, line: idx + 1, kind: 'DUP_COMBINING_MARK', snippet: line.trim().slice(0, 90) });
    }
    if (FLOATING_TONE.test(line)) {
      issues.push({ file: rel, line: idx + 1, kind: 'FLOATING_TONE_MARK', snippet: line.trim().slice(0, 90) });
    }
    if (PLACEHOLDER_RE.test(line) && !line.trim().startsWith('//')) {
      issues.push({ file: rel, line: idx + 1, kind: 'PLACEHOLDER', snippet: line.trim().slice(0, 90) });
    }
    DECOMPOSED_SARA_AM.lastIndex = 0;
    DUP_COMBINING.lastIndex = 0;
    FLOATING_TONE.lastIndex = 0;
    PLACEHOLDER_RE.lastIndex = 0;
  });

  if (FIX_MODE) {
    const normalized = orig.replace(DECOMPOSED_SARA_AM, '\u0E33').normalize('NFC');
    if (normalized !== orig) {
      fs.writeFileSync(file, normalized, 'utf8');
      fixedFiles++;
    }
  }
}

const byKind: Record<string, number> = {};
for (const i of issues) byKind[i.kind] = (byKind[i.kind] || 0) + 1;

console.log(`Scanned ${files.length} files under src/data/`);
console.log('Summary:', JSON.stringify(byKind));
if (issues.length > 0) {
  console.log('Sample issues (first 15):');
  for (const i of issues.slice(0, 15)) {
    console.log(`  [${i.kind}] ${i.file}:${i.line} -> ${i.snippet}`);
  }
}
if (FIX_MODE) {
  console.log(`NFC-normalized ${fixedFiles} file(s).`);
}
