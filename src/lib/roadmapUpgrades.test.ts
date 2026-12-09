import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { evaluatePronunciation } from './skills/speakingPronunciation.ts';
import {
  cacheStudyCampWords,
  enqueueOfflineSubmission,
  flushOfflineSyncQueue,
  getOfflineQueueCount,
  loadCachedStudyCampWords,
  loadOfflineQueue,
} from './offline/syncQueue.ts';

function installMockBrowserStorage() {
  const store = new Map<string, string>();
  const mockWindow = {
    localStorage: {
      getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
      setItem: (k: string, v: string) => {
        store.set(k, String(v));
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
    },
    dispatchEvent: () => true,
  };
  (globalThis as any).window = mockWindow;
  return () => {
    delete (globalThis as any).window;
  };
}

test('Pronunciation evaluator scores perfect match at 100% with zero retry words', () => {
  const res = evaluatePronunciation({
    referenceText: 'Thank you very much.',
    spokenTranscript: 'Thank you very much',
    expectedKeywords: ['thank', 'very'],
  });
  assert.equal(res.overallScore, 100);
  assert.equal(res.wordAccuracyScore, 100);
  assert.equal(res.retryWords.length, 0);
  assert.equal(res.wordResults.every((w) => w.status === 'correct'), true);
});

test('Pronunciation evaluator detects Thai L1 confusables (th->t, v->w, dropped -ed) and provides tips', () => {
  const res = evaluatePronunciation({
    referenceText: 'I think she walked very fast.',
    spokenTranscript: 'I tink she walk wery fast',
    expectedKeywords: ['think', 'walked', 'very'],
  });
  assert.ok(res.overallScore > 40 && res.overallScore < 95);
  const weakWords = res.retryWords.map((r) => r.word);
  assert.ok(weakWords.includes('think'));
  assert.ok(weakWords.includes('walked'));
  assert.ok(weakWords.includes('very'));

  const thinkTip = res.retryWords.find((r) => r.word === 'think')?.tipTh || '';
  assert.match(thinkTip, /\/θ\/|th/);
  const walkedTip = res.retryWords.find((r) => r.word === 'walked')?.tipTh || '';
  assert.match(walkedTip, /-ed/);
});

test('Offline sync queue scopes by student account, deduplicates, and flushes cleanly when back online', async () => {
  const cleanup = installMockBrowserStorage();
  try {
    enqueueOfflineSubmission(
      {
        kind: 'skill_progress',
        dedupeKey: 'speaking:speak-pre-a1-1',
        endpoint: '/api/skills/progress',
        payload: { skill: 'speaking', itemId: 'speak-pre-a1-1', cefrBand: 'Pre-A1', scorePercent: 70 },
      },
      'student-a'
    );
    // Higher score replaces lower queued score for same account + key
    enqueueOfflineSubmission(
      {
        kind: 'skill_progress',
        dedupeKey: 'speaking:speak-pre-a1-1',
        endpoint: '/api/skills/progress',
        payload: { skill: 'speaking', itemId: 'speak-pre-a1-1', cefrBand: 'Pre-A1', scorePercent: 92 },
      },
      'student-a'
    );
    enqueueOfflineSubmission(
      {
        kind: 'worksheet_submit',
        dedupeKey: 'm1-u1',
        endpoint: '/api/worksheets/submit',
        payload: { unitId: 'm1-u1', answers: { q1: 'a' }, durationSeconds: 20 },
      },
      'student-a'
    );

    assert.equal(getOfflineQueueCount('student-a'), 2);
    assert.equal(getOfflineQueueCount('student-b'), 0);
    assert.equal(loadOfflineQueue('student-a')[0].payload.scorePercent, 92);

    const calls: string[] = [];
    const mockFetch = (async (url: string) => {
      calls.push(String(url));
      return { ok: true, status: 200 } as Response;
    }) as typeof fetch;

    const flushed = await flushOfflineSyncQueue('student-a', mockFetch);
    assert.equal(flushed.synced, 2);
    assert.equal(flushed.remaining, 0);
    assert.equal(getOfflineQueueCount('student-a'), 0);
    assert.deepEqual(calls, ['/api/skills/progress', '/api/worksheets/submit']);

    // Offline Study Camp vocab cache
    cacheStudyCampWords('stage:1', [{ id: 'w1', word: 'apple', meaning_th: 'แอปเปิล' }]);
    const cached = loadCachedStudyCampWords('stage:1');
    assert.equal(cached.length, 1);
    assert.equal(cached[0].word, 'apple');
  } finally {
    cleanup();
  }
});

test('Roadmap upgrades contracts: 1-click card teacher reset, persistent DB rate limit, speaking feedback API, and Playwright smoke suite', () => {
  const cardTeacherRoute = readFileSync('src/app/api/auth/register-card-teacher/route.ts', 'utf8');
  const settingsTab = readFileSync('src/components/admin/SettingsTab.tsx', 'utf8');
  const rateLimitSql = readFileSync('supabase/migrations/20261209230000_persistent_rate_limits.sql', 'utf8');
  const securityLib = readFileSync('src/lib/server/security.ts', 'utf8');
  const speakingApi = readFileSync('src/app/api/skills/speaking-feedback/route.ts', 'utf8');

  // 1-click Card Teacher password reset
  assert.match(cardTeacherRoute, /action: z\.literal\('reset_password'\)/);
  assert.match(cardTeacherRoute, /temporaryPassword/);
  assert.match(cardTeacherRoute, /revokeAllUserSessions/);
  assert.match(settingsTab, /handleResetCardTeacherPassword/);
  assert.match(settingsTab, /รีเซ็ตรหัส/);

  // Persistent DB rate limit
  assert.match(rateLimitSql, /CREATE TABLE IF NOT EXISTS public\.api_rate_limits/);
  assert.match(rateLimitSql, /CREATE OR REPLACE FUNCTION public\.check_rate_limit/);
  assert.match(rateLimitSql, /REVOKE ALL ON FUNCTION public\.check_rate_limit/);
  assert.match(securityLib, /export async function checkRateLimitPersistent/);

  // Speaking AI feedback route
  assert.match(speakingApi, /requireRole\(\['STUDENT'\]\)/);
  assert.match(speakingApi, /assertSameOrigin\(request\)/);
  assert.match(speakingApi, /evaluatePronunciation/);
});
