'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, EyeOff, Lock, Radio, Send, Star } from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  BOSS_IMAGE_SRC,
  CLOZE_COLORS,
  CLOZE_FIGHTERS,
  COLOR_ORDER,
  DEFAULT_GROUP_FIGHTERS,
  getClozeFighter,
  GROUPS,
  type ChoiceKey,
  type ClozeColor,
  type ClozeFighterId,
  type GroupId,
} from '@/data/clozeDetective/clozeDetectiveData';
import { getClozeMission } from '@/data/clozeDetective/missions';
import {
  buildDetectiveChannel,
  normalizeShortRoomCode,
  type DetectiveSyncState,
  type GroupAnswerPayload,
  type PeerVoteChecks,
  type PeerVotePayload,
  type ProductionCardPayload,
  type ProductionToken,
} from '@/lib/clozeDetective/protocol';

const CHOICES: ChoiceKey[] = ['A', 'B', 'C', 'D'];

const MIN_TOKENS = 3;
const MAX_TOKENS = 8;

function buildShuffled24(colors: typeof CLOZE_COLORS): { word: string; meaningTh: string; color: ClozeColor }[] {
  const mixed: { word: string; meaningTh: string; color: ClozeColor }[] = [];
  for (let i = 0; i < 6; i++) {
    for (const cid of ['orange', 'red', 'green', 'blue'] as ClozeColor[]) {
      const item = colors[cid].vocabPreview[i];
      if (item) mixed.push({ word: item.word, meaningTh: item.meaningTh, color: cid });
    }
  }
  return mixed;
}

export default function StudentClozeDetective() {
  const params = useSearchParams();
  const [roomInput, setRoomInput] = useState(() => normalizeShortRoomCode(params?.get('room') || ''));
  const [joinedRoom, setJoinedRoom] = useState('');
  const [groupId, setGroupId] = useState<GroupId | null>(null);
  const [fighterId, setFighterId] = useState<ClozeFighterId>('striker');
  const [state, setState] = useState<DetectiveSyncState | null>(null);

  // Per-item selections
  const [selColor, setSelColor] = useState<ClozeColor | null>(null);
  const [selChoice, setSelChoice] = useState<ChoiceKey | null>(null);
  const [selWord, setSelWord] = useState<string | null>(null);
  const [submittedKey, setSubmittedKey] = useState('');

  // Tab 4 Production builder — Fully flexible 3–8 word sentence builder (NO fixed "The" / NO color hints!)
  const [placedTokens, setPlacedTokens] = useState<ProductionToken[]>([]);
  const [hiddenIndex, setHiddenIndex] = useState<number>(0);
  const [customWord, setCustomWord] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [cardSent, setCardSent] = useState(false);

  // Tab 4B Peer Assessment Sync (PA 1.8.2)
  const [peerChecks, setPeerChecks] = useState<PeerVoteChecks>({
    colorOrder: false,
    matchesScene: false,
    clearExplanation: false,
  });
  const [peerVotedTargets, setPeerVotedTargets] = useState<Partial<Record<GroupId, boolean>>>({});

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);
  const lastItemKeyRef = useRef('');
  const lastFocusedRef = useRef<GroupId | null>(null);

  useEffect(() => {
    if (!joinedRoom || !groupId) return;
    const channel = supabase.channel(buildDetectiveChannel(joinedRoom), {
      config: { broadcast: { self: false }, presence: { key: `g-${groupId}` } },
    });

    channel
      .on('broadcast', { event: 'det_state' }, ({ payload }) => {
        const next = payload as DetectiveSyncState;
        if (!next?.tab) return;
        setState(next);
        if (next.activeItemKey !== lastItemKeyRef.current) {
          lastItemKeyRef.current = next.activeItemKey;
          setSelColor(null);
          setSelChoice(null);
          setSelWord(null);
          setSubmittedKey('');
        }
        if (next.focusedGroupId !== lastFocusedRef.current) {
          lastFocusedRef.current = next.focusedGroupId ?? null;
          setPeerChecks({ colorOrder: false, matchesScene: false, clearExplanation: false });
        }
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          channel.track({ role: 'group', groupId, fighterId }).catch(() => undefined);
          channel.send({ type: 'broadcast', event: 'det_fighter', payload: { groupId, fighterId } }).catch(() => undefined);
          channel.send({ type: 'broadcast', event: 'det_ping', payload: { groupId } }).catch(() => undefined);
        }
      });

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [joinedRoom, groupId, fighterId]);

  const sendAnswer = (payload: Omit<GroupAnswerPayload, 'groupId' | 'at'>) => {
    if (!channelRef.current || !groupId) return;
    channelRef.current
      .send({
        type: 'broadcast',
        event: 'det_answer',
        payload: { ...payload, groupId, fighterId, at: Date.now() } satisfies GroupAnswerPayload,
      })
      .catch(() => undefined);
    setSubmittedKey(payload.itemKey);
  };

  const placeWordInTray = (tok: ProductionToken) => {
    setPlacedTokens((prev) => {
      if (prev.length >= MAX_TOKENS) return prev;
      return [...prev, tok];
    });
    setCardSent(false);
  };

  const removeWordAt = (idx: number) => {
    setPlacedTokens((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (hiddenIndex >= next.length) {
        setHiddenIndex(Math.max(0, next.length - 1));
      }
      return next;
    });
    setCardSent(false);
  };

  const sendProductionCard = () => {
    if (!channelRef.current || !groupId) return;
    if (placedTokens.length < MIN_TOKENS) return;
    const tokens = placedTokens;
    const safeHiddenIdx = Math.min(hiddenIndex, tokens.length - 1);
    const byColor = (c: ClozeColor) => tokens.find((t) => t.color === c)?.word ?? '';
    const hiddenColor: ClozeColor = tokens[safeHiddenIdx]?.color ?? 'orange';
    const payload: ProductionCardPayload = {
      groupId,
      green: byColor('green'),
      blue: byColor('blue'),
      red: byColor('red'),
      orange: byColor('orange'),
      hiddenSlot: hiddenColor,
      tokens,
      hiddenIndex: safeHiddenIdx,
      fighterId,
      submittedAt: Date.now(),
    };
    channelRef.current
      .send({ type: 'broadcast', event: 'det_card', payload })
      .catch(() => undefined);
    setCardSent(true);
  };

  const sendPeerVote = (targetGroupId: GroupId) => {
    if (!channelRef.current || !groupId || targetGroupId === groupId) return;
    if (peerVotedTargets[targetGroupId]) return;
    const payload: PeerVotePayload = {
      targetGroupId,
      fromGroupId: groupId,
      checks: peerChecks,
      starred: true,
      submittedAt: Date.now(),
    };
    channelRef.current
      .send({
        type: 'broadcast',
        event: 'det_peer_vote',
        payload,
      })
      .catch(() => undefined);
    setPeerVotedTargets((prev) => ({ ...prev, [targetGroupId]: true }));
  };

  // Join screen (NO login required)
  if (!joinedRoom || !groupId) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#E6EEF7] text-[#1E4D7B]">
              <Radio className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black">Detective Cloze</h1>
              <p className="text-xs text-slate-500">เลือกกลุ่มและใส่รหัส 4 ตัวจากหน้าจอครู</p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">รหัสห้อง 4 ตัว</label>
            <input
              type="text"
              value={roomInput}
              onChange={(e) => setRoomInput(normalizeShortRoomCode(e.target.value))}
              placeholder="เช่น D4K8"
              maxLength={4}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 text-center font-mono text-3xl font-black tracking-[0.3em] uppercase focus:outline-none focus:border-[#1E4D7B]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">เลือกกลุ่มของคุณ</label>
            <div className="grid grid-cols-5 gap-2">
              {GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => { setGroupId(g); setFighterId(DEFAULT_GROUP_FIGHTERS[g]); }}
                  className={`min-h-14 rounded-xl border-2 font-black text-lg cursor-pointer transition ${
                    groupId === g
                      ? 'bg-[#1E4D7B] text-white border-[#1E4D7B]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#1E4D7B]'
                  }`}
                >
                  G{g}
                </button>
              ))}
            </div>
          </div>


          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">เลือกตัวละครประจำกลุ่ม</label>
            <div className="grid grid-cols-2 gap-2">
              {CLOZE_FIGHTERS.map((f) => {
                const active = fighterId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFighterId(f.id)}
                    className={`flex items-center gap-2 p-2 rounded-xl border-2 text-left cursor-pointer transition ${
                      active ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-800 border-slate-200'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.spriteSrc} alt={f.name} className="w-10 h-10 object-contain shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-black truncate">{f.name}</div>
                      <div className={`text-[10px] truncate ${active ? 'text-amber-300' : 'text-slate-500'}`}>{f.titleTh}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={normalizeShortRoomCode(roomInput).length !== 4 || !groupId}
            onClick={() => setJoinedRoom(normalizeShortRoomCode(roomInput))}
            className="w-full min-h-12 rounded-xl bg-[#1E4D7B] disabled:opacity-40 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" /> เข้าห้องทันที
          </button>
        </div>
      </div>
    );
  }

  const header = (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={getClozeFighter(fighterId).spriteSrc} alt="" className="w-7 h-7 object-contain" />
        <span className="px-2.5 py-1 rounded-lg bg-[#1E4D7B] text-white font-black text-sm">
          Group {groupId}
        </span>
        <span className="font-mono text-xs font-bold text-slate-500">ห้อง {joinedRoom}</span>
      </div>
      <button
        type="button"
        onClick={() => setJoinedRoom('')}
        className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
      >
        เปลี่ยนกลุ่ม
      </button>
    </div>
  );

  if (!state) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
        {header}
        <div className="flex-1 flex items-center justify-center p-6 text-center text-slate-500 text-sm">
          เชื่อมต่อสำเร็จแล้ว — รอคุณครูเริ่มกิจกรรมบนหน้าจอทีวีครับ
        </div>
      </div>
    );
  }

  const mission = getClozeMission(state.missionId);
  const activeBoss = { nameTh: mission.bossName, imageSrc: mission.bossImage };
  const missionCards24 = buildShuffled24(mission.colors);
  const isSubmitted = submittedKey === state.activeItemKey;

  // TAB 1: WARM-UP
  if (state.tab === 'warmup') {
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
        {header}
        <main className="flex-1 p-4 flex flex-col justify-center gap-4 max-w-md mx-auto w-full">
          {state.warmupSub === 'intro' ? (
            <div className="rounded-3xl bg-slate-900 text-white p-6 text-center space-y-3 border-2 border-amber-400/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activeBoss.imageSrc} alt="Boss" className="w-36 h-36 mx-auto object-contain" />
              <h2 className="text-2xl font-black text-amber-300">{activeBoss.nameTh} ท้าทาย O-NET Writing!</h2>
              <p className="text-sm text-slate-200">
                เทคนิค: ไม่ต้องแปลทุกคำ แค่วิเคราะห์คำหน้า-หลังช่องว่าง แล้วมาล่า{activeBoss.nameTh}ท้ายคาบ!
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={getClozeFighter(fighterId).spriteSrc} alt="" className="w-6 h-6 object-contain" />
                พร้อมรบ: Group {groupId} • {getClozeFighter(fighterId).name}
              </div>
            </div>
          ) : state.warmupSub === 'mystery' ? (
            <>
              <div className="text-center space-y-1">
                <h2 className="text-lg font-black">O-NET Mystery Box</h2>
                <p className="text-xs text-slate-500">ดูโจทย์บนหน้าจอทีวี แล้วเลือก A–D</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {CHOICES.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    disabled={state.warmupLocked}
                    onClick={() => {
                      setSelChoice(ch);
                      sendAnswer({ itemKey: state.activeItemKey, choice: ch });
                    }}
                    className={`min-h-24 rounded-2xl border-2 text-4xl font-black cursor-pointer disabled:opacity-50 ${
                      selChoice === ch
                        ? 'bg-[#1E4D7B] text-white border-[#1E4D7B]'
                        : 'bg-white text-slate-900 border-slate-300'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
              {state.warmupLocked && (
                <div className="p-3 rounded-xl bg-slate-100 text-center text-sm font-semibold text-slate-700 flex items-center justify-center gap-1.5">
                  <Lock className="w-4 h-4" /> ครูล็อกคำตอบแล้ว — เฉลยช่วง Wrap-up!
                </div>
              )}
              {isSubmitted && !state.warmupLocked && (
                <p className="text-center text-xs font-bold text-[#2A5E32]">ส่งคำตอบ {selChoice} แล้ว</p>
              )}
            </>
          ) : (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center space-y-2">
              <h2 className="text-lg font-black">Thai-Eng Crash!</h2>
              <p className="text-sm text-slate-600">ดูหน้าจอทีวีและช่วยกันหาจุดผิดทั้ง 3 ประโยคครับ</p>
            </div>
          )}
        </main>
      </div>
    );
  }

  // TAB 2: PRESENTATION (Read-only 4-Color Reference Card)
  if (state.tab === 'presentation') {
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
        {header}
        <main className="flex-1 p-4 max-w-md mx-auto w-full space-y-3">
          <div className="text-center pb-1">
            <h2 className="text-base font-black">การ์ดอ้างอิง 4 สี (ดูหน้าจอครูควบคู่)</h2>
          </div>
          {COLOR_ORDER.map((cid) => {
            const meta = mission.colors[cid];
            return (
              <div
                key={cid}
                className="rounded-2xl border-2 p-4 space-y-1"
                style={{ borderColor: meta.hex, backgroundColor: meta.bgHex }}
              >
                <div className="font-black text-lg" style={{ color: meta.hex }}>
                  {meta.labelEn} — {meta.labelTh} ({meta.roleTh})
                </div>
                <p className="text-xs text-slate-800">{meta.clues[0]}</p>
                <p className="text-xs text-slate-600">{meta.clues[1]}</p>
              </div>
            );
          })}
        </main>
      </div>
    );
  }

  // TAB 3: PRACTICE (Rounds 1, 2, 3)
  if (state.tab === 'practice') {
    const activeWfSet = mission.practiceRound2Sets.find((s) =>
      s.blanks.some((b) => b.id === state.activeItemKey)
    );
    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
        {header}
        <main className="flex-1 p-4 max-w-md mx-auto w-full flex flex-col justify-center gap-4">
          <div className="text-center">
            <span className="text-xs font-bold text-[#1E4D7B] uppercase">
              Practice Round {state.practiceRound}
            </span>
            <h2 className="text-lg font-black">
              {state.practiceRound === 1
                ? 'เลือกสีของช่องว่าง'
                : state.practiceRound === 2
                  ? 'แตะเลือกคำใน Word Family'
                  : 'เลือกสี + ตัวเลือก A–D'}
            </h2>
          </div>

          {state.practiceRound === 1 && (
            <div className="grid grid-cols-2 gap-3">
              {COLOR_ORDER.map((cid) => {
                const meta = CLOZE_COLORS[cid];
                return (
                  <button
                    key={cid}
                    type="button"
                    disabled={!state.itemOpen || state.itemRevealed}
                    onClick={() => {
                      setSelColor(cid);
                      sendAnswer({ itemKey: state.activeItemKey, color: cid });
                    }}
                    className="min-h-24 rounded-2xl border-2 font-black text-base p-2 cursor-pointer disabled:opacity-50"
                    style={{
                      backgroundColor: selColor === cid ? meta.hex : meta.bgHex,
                      borderColor: meta.hex,
                      color: selColor === cid ? '#FFFFFF' : meta.hex,
                    }}
                  >
                    <div>{meta.labelEn}</div>
                    <div className="text-xs font-bold opacity-90">{meta.labelTh}</div>
                  </button>
                );
              })}
            </div>
          )}

          {state.practiceRound === 2 && activeWfSet && (
            <div className="space-y-2.5">
              {activeWfSet.blanks
                .filter((b) => b.id === state.activeItemKey)
                .map((b) => (
                  <p key={b.id} className="text-center text-sm font-semibold text-slate-600">
                    {b.label} ดูประโยคบนทีวี
                  </p>
                ))}
              {activeWfSet.words.map((w) => {
                const meta = CLOZE_COLORS[w.color];
                return (
                  <button
                    key={w.word}
                    type="button"
                    disabled={!state.itemOpen || state.itemRevealed}
                    onClick={() => {
                      setSelWord(w.word);
                      setSelColor(w.color);
                      sendAnswer({ itemKey: state.activeItemKey, word: w.word, color: w.color });
                    }}
                    className="w-full min-h-16 rounded-2xl border-2 text-xl font-black cursor-pointer disabled:opacity-50"
                    style={{
                      backgroundColor: selWord === w.word ? meta.hex : meta.bgHex,
                      borderColor: meta.hex,
                      color: selWord === w.word ? '#FFFFFF' : meta.hex,
                    }}
                  >
                    {w.word} ({meta.shortEn})
                  </button>
                );
              })}
            </div>
          )}

          {state.practiceRound === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {COLOR_ORDER.map((cid) => {
                  const meta = CLOZE_COLORS[cid];
                  return (
                    <button
                      key={cid}
                      type="button"
                      disabled={!state.itemOpen || state.itemRevealed}
                      onClick={() => setSelColor(cid)}
                      className="min-h-14 rounded-xl border-2 text-sm font-black cursor-pointer disabled:opacity-50"
                      style={{
                        backgroundColor: selColor === cid ? meta.hex : meta.bgHex,
                        borderColor: meta.hex,
                        color: selColor === cid ? '#FFFFFF' : meta.hex,
                      }}
                    >
                      {meta.shortEn} {meta.labelTh}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {CHOICES.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    disabled={!state.itemOpen || state.itemRevealed}
                    onClick={() => setSelChoice(ch)}
                    className={`min-h-16 rounded-xl border-2 text-2xl font-black cursor-pointer disabled:opacity-50 ${
                      selChoice === ch
                        ? 'bg-[#1E4D7B] text-white border-[#1E4D7B]'
                        : 'bg-white text-slate-900 border-slate-300'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={!selColor || !selChoice || !state.itemOpen || state.itemRevealed}
                onClick={() =>
                  selColor && selChoice && sendAnswer({ itemKey: state.activeItemKey, color: selColor, choice: selChoice })
                }
                className="w-full min-h-12 rounded-xl bg-slate-900 disabled:opacity-40 text-white font-bold cursor-pointer"
              >
                ส่งคำตอบ ({selColor ? CLOZE_COLORS[selColor].shortEn : '?'} + {selChoice ?? '?'})
              </button>
            </div>
          )}

          {isSubmitted && (
            <div className="rounded-xl bg-[#E8F3E8] border border-[#2A5E32]/40 p-3 text-center text-sm font-bold text-[#2A5E32] flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> ส่งคำตอบแล้ว รอครูเฉลย!
            </div>
          )}
        </main>
      </div>
    );
  }

  // TAB 4B: PEER EVALUATION PANEL (auto-switches non-presenting groups when a card is focused on TV)
  if (state.tab === 'production' && state.focusedGroupId && state.focusedGroupId !== groupId) {
    const targetG = state.focusedGroupId;
    const alreadyVoted = Boolean(peerVotedTargets[targetG]);
    const checklistItems: { key: keyof PeerVoteChecks; th: string; en: string }[] = [
      { key: 'colorOrder', th: 'เรียงสี 4 สีถูกตำแหน่ง', en: '4-Color Order' },
      { key: 'matchesScene', th: 'ประโยคตรงกับภาพบอร์ด', en: 'Matches Scene' },
      { key: 'clearExplanation', th: 'อธิบายเหตุผลชัดเจน', en: 'Clear Explanation' },
    ];
    return (
      <div className="min-h-screen bg-[#F6F3EC] text-slate-900 flex flex-col">
        {header}
        <main className="flex-1 p-4 max-w-md mx-auto w-full flex flex-col justify-center space-y-4">
          <div className="rounded-3xl bg-white border-2 border-[#9A5113]/40 p-5 shadow-md space-y-4">
            <div className="text-center space-y-1">
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#FCF0E2] text-[#9A5113] text-[11px] font-black">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> PA 1.8.2 • Peer Evaluation
              </span>
              <h2 className="text-xl font-black text-[#1E4D7B]">
                ประเมินผลงาน Group {targetG}
              </h2>
              <p className="text-xs text-slate-500">
                ติ๊กเช็กลิสต์ที่เพื่อนทำได้ครบ แล้วกดส่งดาวให้กำลังใจ!
              </p>
            </div>

            <div className="space-y-2.5">
              {checklistItems.map((ci) => {
                const checked = peerChecks[ci.key];
                return (
                  <button
                    key={ci.key}
                    type="button"
                    disabled={alreadyVoted}
                    onClick={() =>
                      setPeerChecks((prev) => ({ ...prev, [ci.key]: !prev[ci.key] }))
                    }
                    className={`w-full rounded-2xl border-2 px-4 py-3 text-left flex items-center justify-between gap-2 cursor-pointer transition disabled:opacity-75 ${
                      checked
                        ? 'bg-[#E8F3E8] border-[#2A5E32] text-[#2A5E32]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-black">{ci.th}</div>
                      <div className="text-[11px] opacity-80">{ci.en}</div>
                    </div>
                    <CheckCircle2
                      className={`w-6 h-6 shrink-0 ${checked ? 'text-[#2A5E32]' : 'text-slate-300'}`}
                    />
                  </button>
                );
              })}
            </div>

            {alreadyVoted ? (
              <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113]/50 p-4 text-center space-y-1">
                <div className="text-lg font-black text-[#9A5113]">★ ส่งดาวให้ Group {targetG} แล้ว!</div>
                <div className="text-xs font-semibold text-slate-600">
                  รอครูเปลี่ยนไปกลุ่มถัดไปหรือปิดหน้าต่างนำเสนอ
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => sendPeerVote(targetG)}
                className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-base font-black shadow-md inline-flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <Star className="w-5 h-5 fill-slate-950" /> Send Star ★ (โหวตดาวให้เพื่อน)
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  // TAB 4: PRODUCTION (Flexible 3–8 Word Sentence Builder — Articles + Helpers + 24 Cards!)
  if (state.tab === 'production') {
    const count = placedTokens.length;
    const isMyTurnToPresent = state.focusedGroupId === groupId;
    const isComplete = count >= MIN_TOKENS;
    const isFull = count >= MAX_TOKENS;
    const safeHidden = count > 0 ? Math.min(hiddenIndex, count - 1) : 0;

    return (
      <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
        {header}
        <main className="flex-1 p-3.5 max-w-md mx-auto w-full space-y-3.5">
          {isMyTurnToPresent && (
            <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113] p-3 text-center text-sm font-black text-[#9A5113]">
              ถึงคิว Group {groupId} นำเสนอแล้ว! พูดอธิบายเหตุผลตาม Sentence Frame บนจอได้เลย
            </div>
          )}
          <div className="text-center space-y-0.5">
            <h2 className="text-base font-black">แต่งประโยคท่าไม้ตาย (อิสระ {MIN_TOKENS}–{MAX_TOKENS} คำ!)</h2>
            <p className="text-xs text-slate-500">เลือกคำเชื่อม (a / the / is / in...) + บัตรคำ 24 ใบ • กด × ลบได้ทีละคำ</p>
          </div>

          {/* Flexible Sentence Tray */}
          <div className="rounded-2xl bg-white border-2 border-slate-300 p-3 space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
              <span>ประโยคของคุณ ({count}/{MAX_TOKENS} คำ — ขั้นต่ำ {MIN_TOKENS} คำ)</span>
              {count > 0 && (
                <button
                  type="button"
                  onClick={() => { setPlacedTokens([]); setHiddenIndex(0); setCardSent(false); }}
                  className="text-[#8C2D23] underline cursor-pointer"
                >
                  ล้างทั้งหมด
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 min-h-[54px]">
              {count === 0 ? (
                <span className="text-xs text-slate-400 italic py-2">
                  แตะคำด้านล่างเพื่อเริ่มแต่งประโยค เช่น The helpful student cleans the yard neatly.
                </span>
              ) : (
                <>
                  {placedTokens.map((tok, idx) => {
                    const isHid = safeHidden === idx;
                    return (
                      <div
                        key={`${tok.word}-${idx}`}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border-2 text-sm font-black ${
                          isHid
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-900 border-slate-400'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => { setHiddenIndex(idx); setCardSent(false); }}
                          className="cursor-pointer inline-flex items-center gap-1"
                          title="แตะคำนี้เพื่อซ่อนเป็น [ ? ]"
                        >
                          {isHid && <span>🙈</span>}
                          <span>{tok.word}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeWordAt(idx)}
                          className={`ml-0.5 px-1 rounded text-xs font-black cursor-pointer ${
                            isHid ? 'hover:bg-white/20 text-amber-300' : 'hover:bg-slate-200 text-slate-500'
                          }`}
                          title="ลบคำนี้"
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                  <span className="font-black text-lg px-1">.</span>
                </>
              )}
            </div>

            {count > 0 && (
              <div className="pt-2 border-t border-slate-100 text-[11px] font-bold text-slate-600 flex items-center gap-1">
                <EyeOff className="w-3.5 h-3.5 shrink-0" />
                <span>แตะคำในกล่องด้านบนเพื่อเลือกซ่อน 1 ตำแหน่ง (กำลังซ่อนคำที่ {safeHidden + 1}: &ldquo;{placedTokens[safeHidden]?.word}&rdquo;)</span>
              </div>
            )}
          </div>

          {/* Helper Words (Articles / Verbs / Prepositions) */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-black text-slate-600">
              คำเชื่อม / คำนำหน้านาม (a, the, is, can, in...) — กดใช้ซ้ำได้!
            </div>
            <div className="flex flex-wrap gap-1.5">
              {mission.helperWords.map((h) => (
                <button
                  key={h.word}
                  type="button"
                  disabled={isFull}
                  onClick={() => placeWordInTray({ word: h.word })}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 disabled:opacity-35 text-xs font-black text-slate-800 cursor-pointer active:scale-95"
                  title={h.meaningTh}
                >
                  {h.word}
                </button>
              ))}
            </div>
          </div>

          {/* Shuffled Neutral 24-Word Pool (NO POS colors, NO stars) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-black text-slate-600">
              <span>บัตรคำหลัก 24 ใบ (คละไม่แยกสี)</span>
              <button
                type="button"
                onClick={() => setShowCustom((v) => !v)}
                className="text-[#1E4D7B] underline cursor-pointer"
              >
                {showCustom ? 'ปิดพิมพ์เอง' : '+ พิมพ์คำเอง'}
              </button>
            </div>

            {showCustom && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customWord}
                  onChange={(e) => setCustomWord(e.target.value.slice(0, 24))}
                  placeholder="พิมพ์คำภาษาอังกฤษ"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                />
                <button
                  type="button"
                  disabled={isFull || !customWord.trim()}
                  onClick={() => {
                    placeWordInTray({ word: customWord.trim() });
                    setCustomWord('');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 disabled:opacity-40 text-white text-sm font-bold cursor-pointer"
                >
                  วาง
                </button>
              </div>
            )}

            <div className="grid grid-cols-3 gap-1.5">
              {missionCards24.map((card) => (
                <button
                  key={card.word}
                  type="button"
                  disabled={isFull}
                  onClick={() => placeWordInTray({ word: card.word, color: card.color })}
                  className="rounded-xl border-2 bg-white border-slate-300 hover:border-slate-900 disabled:opacity-35 px-2 py-2 text-center transition cursor-pointer active:scale-95"
                >
                  <div className="text-sm font-black text-slate-900 leading-tight">{card.word}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">{card.meaningTh}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            disabled={!isComplete}
            onClick={sendProductionCard}
            className="w-full min-h-12 rounded-xl bg-[#2A5E32] disabled:opacity-40 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {cardSent ? 'ส่งใหม่ (อัปเดตการ์ดบนจอ)' : isComplete ? 'ส่งขึ้นกระดานครู' : `เพิ่มอีกอย่างน้อย ${MIN_TOKENS - count} คำ`}
          </button>

          {cardSent && (
            <p className="text-center text-xs font-bold text-[#2A5E32]">
              ส่งการ์ดของ Group {groupId} ขึ้นจอทีวีแล้ว!
            </p>
          )}
        </main>
      </div>
    );
  }

  // TAB 5: WRAP-UP BOSS RAID
  const lockedForTicket = state.bossStage === 'ticket';
  const revealedBoss = state.bossStage === 'revealed';
  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col">
      {header}
      <main className="flex-1 p-4 max-w-md mx-auto w-full flex flex-col justify-center gap-4">
        <div className="text-center">
          <span className="text-xs font-bold text-[#8C2D23] uppercase">Co-op Boss Raid</span>
          <h2 className="text-xl font-black">
            {lockedForTicket ? 'เขียนลง Boss Raid Ticket ก่อน!' : revealedBoss ? 'ดูเฉลยบนจอทีวี' : 'เลือกสี + A–D เพื่อโจมตีบอส!'}
          </h2>
        </div>

        {lockedForTicket ? (
          <div className="rounded-2xl bg-[#FCF0E2] border-2 border-[#9A5113] p-8 text-center space-y-2">
            <Lock className="w-10 h-10 text-[#9A5113] mx-auto" />
            <p className="font-bold text-[#9A5113]">
              เขียนคำตอบลงกระดาษ Boss Raid Ticket ของตัวเองก่อน!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {COLOR_ORDER.map((cid) => {
                const meta = CLOZE_COLORS[cid];
                return (
                  <button
                    key={cid}
                    type="button"
                    disabled={revealedBoss}
                    onClick={() => setSelColor(cid)}
                    className="min-h-14 rounded-xl border-2 text-sm font-black cursor-pointer disabled:opacity-50"
                    style={{
                      backgroundColor: selColor === cid ? meta.hex : meta.bgHex,
                      borderColor: meta.hex,
                      color: selColor === cid ? '#FFFFFF' : meta.hex,
                    }}
                  >
                    {meta.shortEn} {meta.labelTh}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {CHOICES.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  disabled={revealedBoss}
                  onClick={() => setSelChoice(ch)}
                  className={`min-h-16 rounded-xl border-2 text-2xl font-black cursor-pointer disabled:opacity-50 ${
                    selChoice === ch
                      ? 'bg-[#8C2D23] text-white border-[#8C2D23]'
                      : 'bg-white text-slate-900 border-slate-300'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={!selColor || !selChoice || revealedBoss}
              onClick={() =>
                selColor && selChoice && sendAnswer({ itemKey: state.activeItemKey, color: selColor, choice: selChoice })
              }
              className="w-full min-h-14 rounded-xl bg-[#8C2D23] disabled:opacity-40 text-white font-black text-lg cursor-pointer"
            >
              ⚔️ โจมตีบอส! ({selColor ? CLOZE_COLORS[selColor].shortEn : '?'} + {selChoice ?? '?'})
            </button>

            {isSubmitted && (
              <p className="text-center text-sm font-bold text-[#2A5E32]">ส่งพลังโจมตีแล้ว!</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
