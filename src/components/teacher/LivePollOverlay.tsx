'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Radio,
  RotateCcw,
  Users,
  X,
} from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  buildLivePollChannelName,
  buildPublicQuestionPayload,
  computePollDistribution,
  generateLivePollRoomCode,
  groupVotersByChoice,
  isValidLivePollChoice,
  LIVE_POLL_CHOICES,
  upsertVoterAnswer,
  type LivePollAnswerPayload,
  type LivePollChoice,
  type LivePollQuestionState,
  type LivePollVoterRecord,
} from '@/lib/livePoll/livePollProtocol';

interface LivePollOverlayProps {
  contextLabel?: string;
  expectedCount?: number;
  /** Controlled open trigger from parent toolbar (optional). */
  externalOpenSignal?: number;
  /** Syncs question label when teacher moves slide. */
  defaultCorrectChoice?: LivePollChoice;
}

const CHOICE_STYLE: Record<LivePollChoice, { bar: string; chip: string }> = {
  A: { bar: 'bg-blue-600', chip: 'bg-blue-50 text-blue-800 border-blue-200' },
  B: { bar: 'bg-emerald-600', chip: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  C: { bar: 'bg-amber-500', chip: 'bg-amber-50 text-amber-800 border-amber-200' },
  D: { bar: 'bg-slate-600', chip: 'bg-slate-100 text-slate-800 border-slate-300' },
};

/**
 * Clean Teacher Live Poll Overlay:
 * - Default active mode: Compact Mini-Pill in bottom-right showing ONLY A/B/C/D counts.
 * - Click "ขยายดูรายชื่อ" to open Expanded Inspector modal with QR code, bar chart,
 *   student names grouped by choice, Show/Hide Names toggle, Reveal, and Reset Poll.
 */
export default function LivePollOverlay({
  contextLabel = 'กระดานสอนหน้าห้อง',
  expectedCount,
  externalOpenSignal,
  defaultCorrectChoice,
}: LivePollOverlayProps) {
  const [active, setActive] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showNames, setShowNames] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [qrUrl, setQrUrl] = useState('');
  const [questionNumber, setQuestionNumber] = useState(1);
  const [isAccepting, setIsAccepting] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [correctChoice, setCorrectChoice] = useState<LivePollChoice>(defaultCorrectChoice ?? 'A');
  const [answersByVoter, setAnswersByVoter] = useState<Record<string, LivePollVoterRecord>>({});
  const [connectedCount, setConnectedCount] = useState(0);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const questionKey = `q-${questionNumber}`;

  useEffect(() => {
    if (defaultCorrectChoice && !revealed) {
      setCorrectChoice(defaultCorrectChoice);
    }
  }, [defaultCorrectChoice, revealed]);

  useEffect(() => {
    if (externalOpenSignal && externalOpenSignal > 0) {
      if (!active) {
        setRoomCode(generateLivePollRoomCode());
        setActive(true);
        setExpanded(true);
        setAnswersByVoter({});
        setQuestionNumber(1);
        setIsAccepting(true);
        setRevealed(false);
      } else {
        setExpanded((v) => !v);
      }
    }
  }, [externalOpenSignal, active]);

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

  const latestPayloadRef = useRef(currentPayload);
  latestPayloadRef.current = currentPayload;

  const activeQuestionKeyRef = useRef(questionKey);
  activeQuestionKeyRef.current = questionKey;

  const broadcastState = useCallback((state: LivePollQuestionState, event: 'poll_question' | 'poll_reset' = 'poll_question') => {
    if (!channelRef.current) return;
    channelRef.current
      .send({
        type: 'broadcast',
        event,
        payload: buildPublicQuestionPayload(state),
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!active || !roomCode) return;
    const joinUrl = `${window.location.origin}/live?room=${roomCode}`;
    QRCode.toDataURL(joinUrl, { width: 200, margin: 1 })
      .then((url) => setQrUrl(url))
      .catch(() => setQrUrl(''));

    const channel = supabase.channel(buildLivePollChannelName(roomCode), {
      config: { broadcast: { self: false }, presence: { key: `teacher-${roomCode}` } },
    });

    channel
      .on('broadcast', { event: 'poll_answer' }, ({ payload }) => {
        const ans = payload as LivePollAnswerPayload;
        if (!ans?.voterId || !isValidLivePollChoice(ans.choice)) return;
        setAnswersByVoter((prev) => upsertVoterAnswer(prev, ans, activeQuestionKeyRef.current));
      })
      .on('broadcast', { event: 'poll_request_state' }, () => {
        broadcastState(latestPayloadRef.current, 'poll_question');
      })
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const studentCount = Object.values(state).reduce<number>(
          (acc, list) =>
            acc + (Array.isArray(list) ? (list as Array<{ role?: string }>).filter((item) => item?.role === 'student').length : 0),
          0
        );
        setConnectedCount(studentCount);
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          broadcastState(latestPayloadRef.current, 'poll_question');
        }
      });

    channelRef.current = channel;
    return () => {
      channel.send({ type: 'broadcast', event: 'poll_close', payload: {} }).catch(() => undefined);
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [active, roomCode, broadcastState]);

  useEffect(() => {
    if (!active) return;
    broadcastState(currentPayload, 'poll_question');
  }, [active, currentPayload, broadcastState]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded]);

  const distribution = useMemo(() => computePollDistribution(answersByVoter), [answersByVoter]);
  const groupedVoters = useMemo(() => groupVotersByChoice(answersByVoter), [answersByVoter]);

  const handleCloseSession = () => {
    setActive(false);
    setExpanded(false);
    setShowNames(false);
    setAnswersByVoter({});
    setRoomCode('');
    setConnectedCount(0);
  };

  const handleResetNextQuestion = () => {
    const nextNum = questionNumber + 1;
    setQuestionNumber(nextNum);
    setAnswersByVoter({});
    setRevealed(false);
    setIsAccepting(true);
    broadcastState(
      {
        questionKey: `q-${nextNum}`,
        label: `${contextLabel} • ข้อที่ ${nextNum}`,
        isOpen: true,
        revealed: false,
      },
      'poll_reset'
    );
  };

  if (!active) {
    return null;
  }

  // Compact Mini-Pill (default while teaching so slides stay unobstructed)
  if (!expanded) {
    return (
      <div className="fixed bottom-16 right-4 z-40 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur border border-slate-300 shadow-lg px-3.5 py-2 text-xs text-slate-800">
        <span className="inline-flex items-center gap-1 font-bold text-blue-700">
          <Radio className="w-3.5 h-3.5" />
          <span className="font-mono">{roomCode}</span>
        </span>
        <span className="text-slate-300">|</span>
        <div className="flex items-center gap-2 font-mono font-bold tabular-nums">
          {LIVE_POLL_CHOICES.map((ch) => (
            <span
              key={ch}
              className={`px-1.5 py-0.5 rounded border ${
                revealed && correctChoice === ch
                  ? 'bg-green-100 text-green-800 border-green-400'
                  : CHOICE_STYLE[ch].chip
              }`}
            >
              {ch}: {distribution.counts[ch]}
            </span>
          ))}
        </div>
        <span className="text-slate-500 tabular-nums">
          ({distribution.totalResponded}
          {expectedCount ? `/${expectedCount}` : ''} คน)
        </span>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white font-semibold hover:bg-slate-700 cursor-pointer"
        >
          <Maximize2 className="w-3 h-3" />
          ขยายดูรายชื่อ
        </button>
      </div>
    );
  }

  // Expanded Modal Inspector
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setExpanded(false)}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5 min-w-0">
            <Radio className="w-4 h-4 text-blue-700 shrink-0" />
            <span className="font-bold text-slate-900 truncate">Live Poll • ข้อที่ {questionNumber}</span>
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
              รหัส {roomCode}
            </span>
            <span className="text-xs text-slate-500 inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> {connectedCount} ออนไลน์ · ตอบแล้ว {distribution.totalResponded}
              {expectedCount ? `/${expectedCount}` : ''}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              title="ย่อเป็นกล่องเล็ก"
            >
              <Minimize2 className="w-3.5 h-3.5" /> ย่อ
            </button>
            <button
              type="button"
              onClick={handleCloseSession}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
              title="ปิดห้อง Live Poll"
            >
              <X className="w-3.5 h-3.5" /> ปิดห้อง
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-[190px_1fr] gap-5">
          {/* QR Code */}
          <div className="flex flex-col items-center justify-start gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
            {qrUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrUrl} alt={`QR Code ห้อง ${roomCode}`} className="w-36 h-36 rounded-lg bg-white p-1 border border-slate-200" />
            ) : (
              <div className="w-36 h-36 rounded-lg bg-slate-200 animate-pulse" />
            )}
            <p className="text-xs text-slate-500">สแกนหรือเข้า</p>
            <p className="text-xs font-mono font-bold text-slate-800">/live?room={roomCode}</p>
          </div>

          {/* Results + optional student names */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-slate-600">ผลคำตอบแบบเรียลไทม์</div>
              <button
                type="button"
                onClick={() => setShowNames((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                  showNames
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {showNames ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showNames ? 'ซ่อนรายชื่อ' : 'แสดงรายชื่อนักเรียน'}
              </button>
            </div>

            {LIVE_POLL_CHOICES.map((ch) => {
              const count = distribution.counts[ch];
              const pct = distribution.percents[ch];
              const voters = groupedVoters[ch];
              const isCorrect = revealed && correctChoice === ch;
              return (
                <div
                  key={ch}
                  className={`rounded-xl border p-3 ${
                    isCorrect ? 'border-green-400 bg-green-50/70' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 text-center font-black text-base text-slate-900">{ch}</span>
                    <div className="flex-1 h-6 rounded-lg bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${isCorrect ? 'bg-green-600' : CHOICE_STYLE[ch].bar}`}
                        style={{ width: `${Math.max(count > 0 ? 4 : 0, pct)}%` }}
                      />
                    </div>
                    <span className="w-20 text-right font-mono text-xs font-bold text-slate-700 tabular-nums">
                      {count} คน ({pct}%)
                    </span>
                  </div>
                  {showNames && voters.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {voters.map((v) => (
                        <span
                          key={v.voterId}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          {v.voterName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600">เฉลย:</span>
            {LIVE_POLL_CHOICES.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setCorrectChoice(ch)}
                className={`w-7 h-7 rounded-lg font-bold border cursor-pointer ${
                  correctChoice === ch
                    ? 'bg-green-600 text-white border-green-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAccepting((v) => !v)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {isAccepting ? 'หยุดรับคำตอบ' : 'เปิดรับคำตอบต่อ'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRevealed(true);
                setIsAccepting(false);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-green-600 text-white hover:bg-green-700 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> เฉลยคำตอบ
            </button>
            <button
              type="button"
              onClick={handleResetNextQuestion}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> เริ่มข้อใหม่ (Reset Poll)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
