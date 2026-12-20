'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Home, Radio, Send } from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  buildLivePollChannelName,
  LIVE_POLL_CHOICES,
  normalizeRoomCode,
  type LivePollChoice,
  type LivePollQuestionState,
} from '@/lib/livePoll/livePollProtocol';

function LivePollStudentInner() {
  const params = useSearchParams();
  const initialRoom = normalizeRoomCode(params?.get('room') || '');
  const [roomInput, setRoomInput] = useState(initialRoom);
  const [nickname, setNickname] = useState('');
  const [joinedRoom, setJoinedRoom] = useState('');
  const [question, setQuestion] = useState<LivePollQuestionState | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<LivePollChoice | null>(null);
  const [submittedForKey, setSubmittedForKey] = useState<string>('');
  const [closedMessage, setClosedMessage] = useState('');

  const voterIdRef = useRef('');
  useEffect(() => {
    const saved = window.sessionStorage.getItem('vj_live_voter_id');
    if (saved) {
      voterIdRef.current = saved;
    } else {
      const id = crypto.randomUUID ? crypto.randomUUID() : `v-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      voterIdRef.current = id;
      window.sessionStorage.setItem('vj_live_voter_id', id);
    }
  }, []);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    if (!joinedRoom) return;
    setClosedMessage('');
    const channel = supabase.channel(buildLivePollChannelName(joinedRoom), {
      config: { broadcast: { self: false }, presence: { key: voterIdRef.current || `guest-${Date.now()}` } },
    });

    channel
      .on('broadcast', { event: 'poll_question' }, ({ payload }) => {
        const next = payload as LivePollQuestionState;
        if (!next?.questionKey) return;
        setQuestion((prev) => {
          if (prev?.questionKey !== next.questionKey) {
            setSelectedChoice(null);
            setSubmittedForKey('');
          }
          return next;
        });
      })
      .on('broadcast', { event: 'poll_close' }, () => {
        setClosedMessage('ครูจบช่วงรับคำตอบสดแล้ว');
        setQuestion(null);
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          channel.track({ role: 'student', nickname: nickname.trim() || 'ผู้เรียน' }).catch(() => undefined);
          channel.send({ type: 'broadcast', event: 'poll_request_state', payload: {} }).catch(() => undefined);
        }
      });

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [joinedRoom, nickname]);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalizeRoomCode(roomInput);
    if (code.length !== 6) return;
    setJoinedRoom(code);
  };

  const handleSubmitChoice = (choice: LivePollChoice) => {
    if (!channelRef.current || !question || !question.isOpen || question.revealed) return;
    setSelectedChoice(choice);
    setSubmittedForKey(question.questionKey);
    channelRef.current.send({
      type: 'broadcast',
      event: 'poll_answer',
      payload: {
        voterId: voterIdRef.current || `anon-${Date.now()}`,
        choice,
        nickname: nickname.trim() || 'ผู้เรียน',
        questionKey: question.questionKey,
        answeredAt: Date.now(),
      },
    });
  };

  const isRevealed = Boolean(question?.revealed);
  const statusTone = useMemo(() => {
    if (!isRevealed || !selectedChoice || !question?.correctChoice) return null;
    return selectedChoice === question.correctChoice ? 'correct' : 'review';
  }, [isRevealed, selectedChoice, question?.correctChoice]);

  if (!joinedRoom) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="vj-surface-elevated w-full max-w-md p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-300">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">ตอบคำถามสดหน้าห้องเรียน</h1>
              <p className="text-xs text-slate-400">ใส่รหัสห้อง 6 หลักจากจอทีวีครู (ไม่ต้องล็อกอิน)</p>
            </div>
          </div>

          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">รหัสห้อง 6 หลัก</label>
              <input
                type="text"
                value={roomInput}
                onChange={(e) => setRoomInput(normalizeRoomCode(e.target.value))}
                placeholder="เช่น AB12CD"
                maxLength={6}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-2xl text-center tracking-[0.25em]"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">ชื่อเล่น (ไม่บังคับ)</label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value.slice(0, 24))}
                placeholder="เช่น น้องมายด์"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white"
              />
            </div>

            <button
              type="submit"
              disabled={normalizeRoomCode(roomInput).length !== 6}
              className="w-full min-h-12 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              เข้าร่วมห้องตอบสด
            </button>
          </form>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white pt-1"
          >
            <Home className="w-3.5 h-3.5" /> กลับหน้าหลัก VJ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4">
      <div className="vj-surface-elevated w-full max-w-md p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-emerald-400 font-mono font-bold">ห้อง {joinedRoom}</span>
            <h1 className="text-lg font-bold text-white">
              {question ? question.label : 'กำลังรอโจทย์จากครู...'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setJoinedRoom('')}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 cursor-pointer"
          >
            ออกห้อง
          </button>
        </div>

        {closedMessage ? (
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
            <p className="text-sm text-slate-300">{closedMessage}</p>
            <Link href="/" className="inline-flex items-center gap-1.5 text-emerald-400 text-sm font-bold">
              <Home className="w-4 h-4" /> กลับหน้าหลัก
            </Link>
          </div>
        ) : !question ? (
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-slate-400 text-sm">
            เชื่อมต่อแล้ว — รอคุณครูกดเปิดโจทย์บนจอทีวีครับ
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {LIVE_POLL_CHOICES.map((ch) => {
                const isSelected = selectedChoice === ch;
                const isCorrect = isRevealed && question.correctChoice === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    disabled={!question.isOpen || isRevealed}
                    onClick={() => handleSubmitChoice(ch)}
                    className={`min-h-[84px] rounded-2xl border-2 text-3xl font-bold transition cursor-pointer disabled:cursor-default ${
                      isCorrect
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : isSelected
                          ? 'bg-sky-500 text-slate-950 border-sky-300'
                          : 'bg-slate-900 hover:bg-slate-800 text-white border-slate-700'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {statusTone === 'correct' && (
              <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> เยี่ยมมาก! คุณตอบถูกข้อ {question.correctChoice}
              </div>
            )}
            {statusTone === 'review' && (
              <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-sm">
                เฉลยคือข้อ <strong>{question.correctChoice}</strong> — ดูวิธีคิดบนจอครูได้เลยครับ
              </div>
            )}
            {!isRevealed && submittedForKey === question.questionKey && (
              <p className="text-center text-xs text-sky-300 font-semibold">
                ส่งคำตอบข้อ {selectedChoice} แล้ว • เปลี่ยนคำตอบได้จนกว่าครูจะกดเฉลย
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function LivePollPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">กำลังโหลดห้องตอบสด...</div>}>
      <LivePollStudentInner />
    </Suspense>
  );
}
