import { supabase } from '../../utils/supabase/client.ts';
import { normalizeRoomCode } from './battleEngine.ts';
import type { BattleWireEvent } from './battleTypes.ts';

export interface BattleChannelLike {
  on: (
    type: 'broadcast',
    filter: { event: string },
    callback: (message: { payload: BattleWireEvent }) => void,
  ) => BattleChannelLike;
  subscribe: (callback?: (status: string) => void) => BattleChannelLike;
  send: (message: {
    type: 'broadcast';
    event: string;
    payload: BattleWireEvent;
  }) => Promise<unknown>;
}

export interface BattleRealtimeClientLike {
  channel: (
    name: string,
    opts?: { config?: { broadcast?: { self?: boolean } } },
  ) => BattleChannelLike;
  removeChannel: (channel: BattleChannelLike) => Promise<unknown>;
}

export interface BattleChannelHandle {
  channelName: string;
  send: (event: BattleWireEvent) => Promise<void>;
  close: () => Promise<void>;
}

export function getBattleChannelName(roomCode: string): string {
  return `live-battle:${normalizeRoomCode(roomCode)}`;
}

export function createBattleChannel(
  roomCode: string,
  handlers: {
    onEvent: (event: BattleWireEvent) => void;
    onStatus?: (status: string) => void;
  },
  client: BattleRealtimeClientLike = supabase as unknown as BattleRealtimeClientLike,
): BattleChannelHandle {
  const channelName = getBattleChannelName(roomCode);
  const channel = client.channel(channelName, {
    config: {
      broadcast: { self: false },
    },
  });

  channel
    .on('broadcast', { event: 'battle' }, (msg) => {
      if (msg?.payload && typeof msg.payload.type === 'string') {
        handlers.onEvent(msg.payload);
      }
    })
    .subscribe((status) => {
      handlers.onStatus?.(status);
    });

  return {
    channelName,
    async send(event: BattleWireEvent) {
      await channel.send({
        type: 'broadcast',
        event: 'battle',
        payload: event,
      });
    },
    async close() {
      await client.removeChannel(channel);
    },
  };
}
