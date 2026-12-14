import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBattleChannelName,
  createBattleChannel,
  type BattleRealtimeClientLike,
} from './battleRealtime.ts';
import type { BattleWireEvent } from './battleTypes.ts';

test('1. getBattleChannelName normalizes room codes cleanly', () => {
  assert.equal(getBattleChannelName(' ab-23 cd '), 'live-battle:AB23CD');
  assert.equal(getBattleChannelName('xk92mp'), 'live-battle:XK92MP');
});

test('2. createBattleChannel wires broadcast self:false, sends payloads, forwards events, and removes channel on close', async () => {
  let capturedName = '';
  let capturedOpts: unknown = null;
  const hooks: {
    broadcastCb?: (msg: { payload: BattleWireEvent }) => void;
    statusCb?: (status: string) => void;
  } = {};
  const sentMessages: unknown[] = [];
  let removedChannel: unknown = null;

  const fakeChannel = {
    on(
      _type: string,
      _filter: { event: string },
      cb: (msg: { payload: BattleWireEvent }) => void,
    ) {
      hooks.broadcastCb = cb;
      return fakeChannel;
    },
    subscribe(cb?: (status: string) => void) {
      hooks.statusCb = cb;
      return fakeChannel;
    },
    async send(msg: unknown) {
      sentMessages.push(msg);
      return 'ok';
    },
  };

  const fakeClient: BattleRealtimeClientLike = {
    channel(name, opts) {
      capturedName = name;
      capturedOpts = opts;
      return fakeChannel;
    },
    async removeChannel(ch) {
      removedChannel = ch;
    },
  };

  const received: BattleWireEvent[] = [];
  const statuses: string[] = [];

  const handle = createBattleChannel(
    'ab23cd',
    {
      onEvent: (ev) => received.push(ev),
      onStatus: (st) => statuses.push(st),
    },
    fakeClient,
  );

  assert.equal(capturedName, 'live-battle:AB23CD');
  assert.deepEqual(capturedOpts, { config: { broadcast: { self: false } } });

  // Simulate status and incoming event
  hooks.statusCb?.('SUBSCRIBED');
  assert.deepEqual(statuses, ['SUBSCRIBED']);

  const incoming: BattleWireEvent = {
    type: 'join_request',
    playerId: 'p1',
    name: 'Namo',
    side: 'left',
    fighterId: 'striker',
  };
  hooks.broadcastCb?.({ payload: incoming });
  assert.deepEqual(received, [incoming]);

  // Send outgoing event
  const outgoing: BattleWireEvent = { type: 'host_closed', roomCode: 'AB23CD' };
  await handle.send(outgoing);
  assert.deepEqual(sentMessages, [
    { type: 'broadcast', event: 'battle', payload: outgoing },
  ]);

  // Close removes channel
  await handle.close();
  assert.equal(removedChannel, fakeChannel);
});
