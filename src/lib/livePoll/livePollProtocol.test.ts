import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildLivePollChannelName,
  buildPublicQuestionPayload,
  computePollDistribution,
  generateLivePollRoomCode,
  groupVotersByChoice,
  normalizeRoomCode,
  upsertVoterAnswer,
} from './livePollProtocol.ts';

test('live poll room code is 6 chars and normalized cleanly', () => {
  const code = generateLivePollRoomCode();
  assert.equal(code.length, 6);
  assert.match(code, /^[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(normalizeRoomCode('ab-12 cd!!'), 'AB12CD');
  assert.equal(buildLivePollChannelName('xy1234'), 'vj-live-poll-XY1234');
});

test('public question payload never leaks correctChoice before teacher reveals', () => {
  const hidden = buildPublicQuestionPayload({
    questionKey: 'q1',
    label: 'ข้อที่ 1',
    isOpen: true,
    revealed: false,
    correctChoice: 'C',
  });
  assert.equal('correctChoice' in hidden, false);

  const revealed = buildPublicQuestionPayload({
    questionKey: 'q1',
    label: 'ข้อที่ 1',
    isOpen: false,
    revealed: true,
    correctChoice: 'C',
  });
  assert.equal(revealed.correctChoice, 'C');
});

test('distribution aggregates anonymously and accurately', () => {
  const map = new Map([
    ['v1', 'A' as const],
    ['v2', 'A' as const],
    ['v3', 'B' as const],
    ['v4', 'C' as const],
  ]);
  const dist = computePollDistribution(map);
  assert.equal(dist.totalResponded, 4);
  assert.deepEqual(dist.counts, { A: 2, B: 1, C: 1, D: 0 });
  assert.deepEqual(dist.percents, { A: 50, B: 25, C: 25, D: 0 });
});

test('upsertVoterAnswer replaces duplicate votes per voterId and ignores stale questionKey', () => {
  let state = {};
  state = upsertVoterAnswer(
    state,
    { voterId: 's1', voterName: 'ด.ช.ก้อง', isAuthenticated: true, choice: 'A', questionKey: 'q-1', answeredAt: 10 },
    'q-1'
  );
  state = upsertVoterAnswer(
    state,
    { voterId: 's1', voterName: 'ด.ช.ก้อง', isAuthenticated: true, choice: 'B', questionKey: 'q-1', answeredAt: 20 },
    'q-1'
  );
  state = upsertVoterAnswer(
    state,
    { voterId: 's2', voterName: 'ฟ้า', isAuthenticated: false, choice: 'A', questionKey: 'q-0', answeredAt: 30 },
    'q-1'
  );
  state = upsertVoterAnswer(
    state,
    { voterId: 's2', voterName: 'ฟ้า', isAuthenticated: false, choice: 'B', questionKey: 'q-1', answeredAt: 40 },
    'q-1'
  );

  const dist = computePollDistribution(state);
  assert.equal(dist.totalResponded, 2);
  assert.deepEqual(dist.counts, { A: 0, B: 2, C: 0, D: 0 });

  const grouped = groupVotersByChoice(state);
  assert.deepEqual(
    grouped.B.map((v) => v.voterName),
    ['ด.ช.ก้อง', 'ฟ้า']
  );
});
