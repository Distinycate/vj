'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { BarChart3, CheckCircle2, Eye, Radio, RotateCcw, Users, X } from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  buildLivePollChannelName,
  buildPublicQuestionPayload,
  computePollDistribution,
  generateLivePollRoomCode,
  isValidLivePollChoice,
  LIVE_POLL_CHOICES,
  type LivePollAnswerPayload,
  type LivePollChoice,
  type LivePollQuestionState,
} from '@/lib/livePoll/livePollProtocol';

interface LivePollOverlayProps {
  /** Label shown on TV (e.g. "Smart Teach Board" or "O-NET Live TV") */
  contextLabel?: string;
  /** Optional expected class size for "16/19 คน" display */
  expectedCount?: number;
}

const CHOICE_COLORS: Record<LivePollChoice, { bar: string; badge: string }> = {
  A: { bar: 'bg-sky-500', badge: 'bg-sky-500/20 text-sky-300 border-sky-400/40' },
  B: { bar: 'bg-emerald-500', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40' },
  C: { bar: 'bg-amber-500', badge: 'bg-amber-500/20 text-amber-300 border-amber-400/40' },
  D: { bar: 'bg-violet-500', badge: 'bg-violet-500/20 text-violet-300 border-violet-400/40' },
};

/**
 * Ephemeral Interactive Live Teaching overlay using Supabase Realtime broadcast.
 * - Zero database writes (fast & works immediately for internal + network schools).
 * - Displays QR Code + 6-digit room code in corner.
 * - Shows anonymous A/B/C/D bar chart (NEVER exposes names of students who answered wrong).
 */
export default function LivePollOverlay({
  contextLabel = 'กระดานสอนหน้าห้อง',
  expectedCount,
}: LivePollOverlayProps) {
  const [open, setOpen] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [qrUrl, setQrUrl] = useState('');
  const [questionNumber, setQuestionNumber] = useState(1);
  const [isAccepting, setIsAccepting] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [correctChoice, setCorrectChoice] = useState<LivePollChoice>('A');
  const [answersByVoter, setAnswersByVoter] = useState<Record<string, LivePollChoice>>({});
  const [connectedCount, setConnectedCount] = useState(0);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const questionKey = `q-${questionNumber}`;

  const currentPayload = useMemo<LivePollQuestionState>(
    () => ({
      questionKey,
      label: `${contextLabel} • ข้อที่ ${questionNumber}`,
      isOpen: isAccepting,
      revealed,
      correctChoice: revealed ? correctChoice : undefined,
    }),
    [contextLabel, questionKey, questionNumber, isAccepting, revealed, correctChoice]
  );

  const broadcastState = useCallback(
    (state: LivePollQuestionState) => {
      if (!channelRef.current) return;
      channelRef.current.send({
        type: 'broadcast',
        event: 'poll_question',
        payload: buildPublicQuestionPayload(state),
      });
    },
    []
  );

  // Start / teardown Realtime channel when overlay opens/closes
  useEffect(() => {
    if (!open || !roomCode) return;

    const joinUrl = `${window.location.origin}/live?room=${roomCode}`;
    QRCode.toDataURL(joinUrl, { width: 220, margin: 1 }).then(setQrUrl).catch(() => setQrUrl(''));

    const channel = supabase.channel(buildLivePollChannelName(roomCode), {
      config: { broadcast: { self: false }, presence: { key: 'host' } },
    });

    channel
      .on('broadcast', { event: 'poll_answer' }, ({ payload }) => {
        const msg = payload as Partial<LivePollAnswerPayload> | undefined;
        if (!msg || !msg.voterId || !isValidLivePollChoice(msg.choice)) return;
        setAnswersByVoter((prev) => ({ ...prev, [msg.voterId!]: msg.choice! }));
      })
      .on('broadcast', { event: 'poll_request_state' }, () => {
        broadcastState({
          questionKey: `q-${questionNumber}`,
          label: `${contextLabel} • ข้อที่ ${questionNumber}`,
          isOpen: isAccepting,
          revealed,
          correctChoice: revealed ? correctChoice : undefined,
        });
      })
      .on('presence', { event: 'sync' }, () => {
        const presenceState = channel.presenceState();
        const studentKeys = Object.keys(presenceState).filter((k) => k !== 'host');
        setConnectedCount(studentKeys.length);
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          channel.track({ role: 'host', at: Date.now() }).catch(() => undefined);
          broadcastState(currentPayload);
        }
      });

    channelRef.current = channel;
    return () => {
      channel.send({ type: 'broadcast', event: 'poll_close', payload: {} }).catch(() => undefined);
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [open, roomCode]);

  // Sync question changes to connected student phones
  useEffect(() => {
    if (!open) return;
    broadcastState(currentPayload);
  }, [open, currentPayload, broadcastState]);

  const distribution = useMemo(() => computePollDistribution(answersByVoter), [answersByVoter]);

  const startLivePoll = () => {
    const code = generateLivePollRoomCode();
    setRoomCode(code);
    setQuestionNumber(1);
    setAnswersByVoter({});
    setIsAccepting(true);
    setRevealed(false);
    setOpen(true);
  };

  const handleNextQuestion = () => {
    setQuestionNumber((n) => n + 1);
    setAnswersByVoter({});
    setIsAccepting(true);
    setRevealed(false);
  };

  const handleReveal = () => {
    setIsAccepting(false);
    setRevealed(true);
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={startLivePoll}
        className="fixed bottom-5 right-5 z-[90] min-h-12 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl flex items-center gap-2 cursor-pointer vj-focus"
      >
        <Radio className="w-4 h-4 animate-pulse" />
        เปิดรับคำตอบสด (QR)
      </button>
    );
  }

  const denominator = expectedCount || connectedCount || distribution.totalResponded || 0;

  return (
    <aside
      aria-label="แผงรับคำตอบสด"
      className="fixed bottom-4 right-4 z-[95] w-[360px] max-w-[calc(100vw-2rem)] vj-surface-elevated border-emerald-500/40 p-4 space-y-3 shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
            <Radio className="w-4 h-4" />
          </span>
          <div>
            <div className="text-sm font-bold text-white leading-tight">
              รับคำตอบสด • ข้อที่ {questionNumber}
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
              <Users className="w-3 h-3" />
              ตอบแล้ว{' '}
              <strong className="text-emerald-300">
                {denominator > 0 ? `${distribution.totalResponded}/${denominator}` : distribution.totalResponded}
              </strong>{' '}
              คน
            </div>
          </div>
        </div>
        <button
          type="button"
          aria-label="ปิดโหมดตอบสด"
          onClick={() => setOpen(false)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* QR + Room Code */}
      <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
        {qrUrl ? (
          // Data URL generated client-side; explicit width/height avoids CLS
          <img src={qrUrl} alt={`QR ตอบสด ${roomCode}`} width={76} height={76} className="rounded-lg bg-white p-1 shrink-0" />
        ) : (
          <div className="w-[76px] h-[76px] rounded-lg bg-slate-800 shrink-0" />
        )}
        <div className="min-w-0">
          <div className="text-[11px] text-slate-400">สแกน QR หรือเข้า /live</div>
          <div className="text-2xl font-mono font-bold tracking-[0.2em] text-emerald-300 mt-0.5">
            {roomCode}
          </div>
          <div className="text-[11px] text-slate-500 truncate">ไม่แสดงชื่อคนตอบผิด</div>
        </div>
      </div>

      {/* Anonymous Bar Chart */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1 font-semibold">
            <BarChart3 className="w-3.5 h-3.5" /> สัดส่วนคำตอบ (ไม่ระบุชื่อ)
          </span>
          <span className={revealed ? 'text-emerald-300 font-bold' : isAccepting ? 'text-sky-300' : 'text-amber-300'}>
            {revealed ? `เฉลยข้อ ${correctChoice}` : isAccepting ? 'กำลังเปิดรับคำตอบ' : 'ปิดรับชั่วคราว'}
          </span>
        </div>
        {LIVE_POLL_CHOICES.map((ch) => {
          const pct = distribution.percents[ch];
          const count = distribution.counts[ch];
          const isCorrect = revealed && ch === correctChoice;
          return (
            <div key={ch} className="flex items-center gap-2">
              <span
                className={`w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold shrink-0 ${
                  isCorrect ? 'bg-emerald-500 text-slate-950 border-emerald-300' : CHOICE_COLORS[ch].badge
                }`}
              >
                {ch}
              </span>
              <div className="flex-1 h-6 bg-slate-950 rounded-lg overflow-hidden border border-slate-800 relative">
                <div
                  className={`h-full transition-all duration-300 ${isCorrect ? 'bg-emerald-400' : CHOICE_COLORS[ch].bar}`}
                  style={{ width: `${pct}%` }}
                />
                <span className="absolute inset-y-0 right-2 flex items-center text-[11px] font-mono text-white font-bold">
                  {pct}% ({count})
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Correct choice selector + Controls */}
      <div className="pt-1 border-t border-slate-800 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-400 font-semibold">ตั้งคำตอบที่ถูก:</span>
          <div className="flex gap-1">
            {LIVE_POLL_CHOICES.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setCorrectChoice(ch)}
                className={`w-8 h-8 rounded-lg text-xs font-bold border cursor-pointer ${
                  correctChoice === ch
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleReveal}
            disabled={revealed}
            className="min-h-10 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {revealed ? <CheckCircle2 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {revealed ? 'เฉลยแล้ว' : 'กดเฉลย'}
          </button>
          <button
            type="button"
            onClick={handleNextQuestion}
            className="min-h-10 px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            ข้อถัดไป
          </button>
        </div>
      </div>
    </aside>
  );
}
