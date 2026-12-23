'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Home, Lock, Radio, Send } from 'lucide-react';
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
  const [guestName, setGuestName] = useState('');
  const [authName, setAuthName] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [joinedRoom, setJoinedRoom] = useState('');
  const [question, setQuestion] = useState<LivePollQuestionState | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<LivePollChoice | null>(null);
  const [submittedForKey, setSubmittedForKey] = useState<string>('');
  const [closedMessage, setClosedMessage] = useState('');

  const voterIdRef = useRef('');
  useEffect(() => {
    const savedId = window.sessionStorage.getItem('vj_live_voter_id');
    if (savedId) {
      voterIdRef.current = savedId;
    } else {
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      voterIdRef.current = id;
      window.sessionStorage.setItem('vj_live_voter_id', id);
    }
    const savedGuest = window.sessionStorage.getItem('vj_live_guest_name');
    if (savedGuest) setGuestName(savedGuest);

    // Check if student is already logged into VJ — lock real name automatically
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user) {
          const fullName =
            data.user.student_name ||
            data.user.name ||
            [data.user.first_name, data.user.last_name].filter(Boolean).join(' ') ||
            '';
          if (fullName.trim()) {
            setAuthName(fullName.trim());
            if (data.user.id) {
              voterIdRef.current = `u-${data.user.id}`;
            }
          }
        }
      })
      .catch(() => undefined)
      .finally(() => setAuthChecked(true));
  }, []);

  const displayName = (authName ?? guestName).trim() || 'ผู้เรียน';
  const isAuthenticated = Boolean(authName);

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    if (!joinedRoom) return;
    setClosedMessage('');
    const channel = supabase.channel(buildLivePollChannelName(joinedRoom), {
      config: {
        broadcast: { self: false },
        presence: { key: voterIdRef.current || `guest-${Date.now()}` },
      },
    });

    channel
      .on('broadcast', { event: 'poll_question' }, ({ payload }) => {
        const next = payload as LivePollQuestionState;
        if (!next?.questionKey) return;
        setClosedMessage('');
        setQuestion((prev) => {
          if (prev?.questionKey !== next.questionKey) {
            setSelectedChoice(null);
            setSubmittedForKey('');
          }
          return next;
        });
      })
      .on('broadcast', { event: 'poll_reset' }, ({ payload }) => {
        const next = payload as LivePollQuestionState | undefined;
        setSelectedChoice(null);
        setSubmittedForKey('');
        setClosedMessage('');
        if (next?.questionKey) {
          setQuestion(next);
        }
      })
      .on('broadcast', { event: 'poll_close' }, () => {
        setClosedMessage('ครูจบช่วงรับคำตอบสดแล้ว');
        setQuestion(null);
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          channel.track({ role: 'student', voterName: displayName, isAuthenticated }).catch(() => undefined);
          channel.send({ type: 'broadcast', event: 'poll_request_state', payload: {} }).catch(() => undefined);
        }
      });

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [joinedRoom, displayName, isAuthenticated]);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalizeRoomCode(roomInput);
    if (code.length !== 6) return;
    if (!isAuthenticated) {
      const clean = guestName.trim();
      if (!clean) return;
      window.sessionStorage.setItem('vj_live_guest_name', clean);
    }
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
        voterName: displayName,
        nickname: displayName,
        isAuthenticated,
        choice,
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
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">ตอบคำถามสดหน้าห้องเรียน</h1>
              <p className="text-xs text-slate-500">กรอกรหัสห้อง 6 หลักจากหน้าจอครู</p>
            </div>
          </div>

          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">รหัสห้อง 6 หลัก</label>
              <input
                type="text"
                value={roomInput}
                onChange={(e) => setRoomInput(normalizeRoomCode(e.target.value))}
                placeholder="เช่น AB12CD"
                maxLength={6}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono text-2xl text-center tracking-[0.25em] focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {isAuthenticated ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-2 text-sm text-emerald-800">
                <Lock className="w-4 h-4 shrink-0" />
                <span>
                  เข้าสู่ระบบในชื่อ: <strong>{authName}</strong>
                </span>
              </div>
            ) : (
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  ชื่อของคุณ {authChecked ? '(ไม่ได้ล็อกอิน — ตั้งชื่อก่อนตอบ)' : ''}
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value.slice(0, 32))}
                  placeholder="เช่น ด.ช.ก้อง หรือ น้องฟ้า ม.2/1"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={normalizeRoomCode(roomInput).length !== 6 || (!isAuthenticated && !guestName.trim())}
              className="w-full min-h-12 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              เข้าร่วมห้องตอบสด
            </button>
          </form>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 text-xs text-slate-500 hover:text-slate-800 pt-1"
          >
            <Home className="w-3.5 h-3.5" /> กลับหน้าหลัก VJ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold">
              <span className="font-mono font-bold">ห้อง {joinedRoom}</span>
              <span>•</span>
              <span className="truncate">{displayName}</span>
            </div>
            <h1 className="text-lg font-bold text-slate-900 mt-0.5">
              {question ? question.label : 'กำลังรอโจทย์จากครู...'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setJoinedRoom('')}
            className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
          >
            ออกห้อง
          </button>
        </div>

        {closedMessage ? (
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
            <p className="text-sm text-slate-600">{closedMessage}</p>
            <Link href="/" className="inline-flex items-center gap-1.5 text-blue-700 text-sm font-bold">
              <Home className="w-4 h-4" /> กลับหน้าหลัก
            </Link>
          </div>
        ) : !question ? (
          <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 text-center text-slate-500 text-sm">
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
                    className={`min-h-[88px] rounded-2xl border-2 text-3xl font-bold transition cursor-pointer disabled:cursor-default ${
                      isCorrect
                        ? 'bg-green-600 text-white border-green-700'
                        : isSelected
                          ? 'bg-blue-700 text-white border-blue-800'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-900 border-slate-300'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {statusTone === 'correct' && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> เยี่ยมมาก! คุณตอบถูกข้อ {question.correctChoice}
              </div>
            )}
            {statusTone === 'review' && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">
                เฉลยคือข้อ <strong>{question.correctChoice}</strong> — ดูคำอธิบายบนจอครูได้เลยครับ
              </div>
            )}
            {!isRevealed && submittedForKey === question.questionKey && (
              <p className="text-center text-xs text-blue-700 font-semibold">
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
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 text-slate-500 flex items-center justify-center">
          กำลังโหลดห้องตอบสด...
        </div>
      }
    >
      <LivePollStudentInner />
    </Suspense>
  );
}
