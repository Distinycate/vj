import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function readProjectFile(relPath: string): string {
  return fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
}

test('Worksheet submit API uses valid economy_transactions schema via grant_student_reward RPC and checks DB errors', () => {
  const src = readProjectFile('src/app/api/worksheets/submit/route.ts');

  // Must NEVER use non-existent columns that caused silent 100% score loss
  assert.doesNotMatch(src, /\bamount\s*:/);
  assert.doesNotMatch(src, /\bdescription\s*:/);
  assert.doesNotMatch(src, /\bwrong_count\s*:/);
  assert.doesNotMatch(src, /\blast_wrong_at\s*:/);

  // Must use atomic grant_student_reward RPC and valid fallback columns
  assert.match(src, /rpc\('grant_student_reward'/);
  assert.match(src, /transaction_type:\s*'WORKSHEET_SUBMISSION'/);
  assert.match(src, /source:\s*'worksheet_submission'/);
  assert.match(src, /coins_delta:/);
  assert.match(src, /exp_delta:/);

  // Must enforce teacher classroom unlock settings and support teacher preview mode
  assert.match(src, /unlocked_units/);
  assert.match(src, /previewOnly:\s*true/);

  // Must check RPC/insert errors instead of silently returning success
  assert.match(src, /if\s*\(\s*rpcError\s*\)/);
  assert.match(src, /if\s*\(\s*directErr\s*\)/);
});

test('WorksheetQuestionCard renders a visible answer slot for matching prompts without inline blanks', () => {
  const src = readProjectFile('src/components/worksheets/WorksheetQuestionCard.tsx');
  assert.match(src, /promptParts\.length === 1/);
  assert.match(src, /คำตอบของคุณ:/);
});

test('Admin worksheets API checks write errors and avoids 1000-row PostgREST truncation', () => {
  const adminWs = readProjectFile('src/app/api/admin/worksheets/route.ts');
  assert.match(adminWs, /\.range\(0,\s*9999\)/);
  assert.match(adminWs, /if\s*\(\s*updErr\s*\)/);
  assert.match(adminWs, /if\s*\(\s*insErr\s*\)/);

  const enricher = readProjectFile('src/lib/server/adminAnalyticsEnricher.ts');
  assert.match(enricher, /\.eq\('source',\s*'worksheet_submission'\)[\s\S]*?\.range\(0,\s*9999\)/);
});

test('Grandmaster & Puzzle complete APIs check persistence errors and use real wrong_words columns', () => {
  const gm = readProjectFile('src/app/api/game/grandmaster/complete/route.ts');
  assert.match(gm, /if\s*\(\s*completeErr\s*\)/);
  assert.match(gm, /error_count:/);
  assert.match(gm, /last_attempt_at:/);
  assert.doesNotMatch(gm, /\bwrong_count\s*:/);
  assert.doesNotMatch(gm, /\blast_wrong_at\s*:/);

  const puzzle = readProjectFile('src/app/api/game/puzzle/complete/route.ts');
  assert.match(puzzle, /if\s*\(\s*attemptInsertErr\s*\)/);
});

test('4-Skill CEFR progress API persists to economy_transactions using valid schema', () => {
  const api = readProjectFile('src/app/api/skills/progress/route.ts');
  assert.match(api, /transaction_type:\s*'CEFR_SKILL_COMPLETION'/);
  assert.match(api, /source:\s*'cefr_skill_completion'/);
  assert.match(api, /coins_delta:\s*0/);
  assert.match(api, /if\s*\(\s*error\s*\)/);
});

test('Mutating auth, profile, and card endpoints enforce CSRF same-origin and prevent client rank spoofing', () => {
  const changePw = readProjectFile('src/app/api/auth/change-password/route.ts');
  assert.match(changePw, /assertSameOrigin\(request\)/);

  const cards = readProjectFile('src/app/api/student/cards/route.ts');
  assert.match(cards, /assertSameOrigin\(request\)/);

  const profile = readProjectFile('src/app/api/student/profile/route.ts');
  assert.match(profile, /assertSameOrigin\(request\)/);
  assert.doesNotMatch(profile, /updates\.current_rank/);
  assert.doesNotMatch(profile, /updates\.rank_score/);
});

test('Worksheet room dock uses sticky flow layout so the last question is never obscured, and submit returns isPassed', () => {
  const room = readProjectFile('src/app/challenge/worksheets/[unitId]/page.tsx');
  assert.doesNotMatch(room, /\bfixed bottom-0\b/);
  assert.match(room, /\bsticky bottom-0\b/);

  const submit = readProjectFile('src/app/api/worksheets/submit/route.ts');
  assert.match(submit, /isWorksheetPassed\(/);
  assert.match(submit, /\bisPassed\b/);
});
