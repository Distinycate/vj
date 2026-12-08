'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Laptop,
  NotebookPen,
  Printer,
  Sparkles,
  Timer,
  Trophy,
  Users,
} from 'lucide-react';
import {
  COURSE_TRACKS,
  type ActiveChannelTask,
  type CourseTrackDefinition,
  type CourseTrackSession,
  type GrammarTeachingUnit,
  type TeachingPedagogyMode,
  type ThreeChannelActivities,
} from '@/data/grammar/grammarPresentationData';
import ClickableWordText from './ClickableWordText';

type ChannelKey = 'system' | 'paper' | 'notebook';

const CHANNEL_META: Array<{
  key: ChannelKey;
  label: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}> = [
  {
    key: 'system',
    label: '💻 ผ่านระบบ VJ',
    badge: 'มือถือ / คอมพ์',
    icon: Laptop,
    accent: 'border-sky-400/50 bg-sky-500/15 text-sky-200',
  },
  {
    key: 'paper',
    label: '📄 ในกระดาษ',
    badge: 'ใบงาน / PDF',
    icon: FileText,
    accent: 'border-amber-400/50 bg-amber-500/15 text-amber-200',
  },
  {
    key: 'notebook',
    label: '📓 ลงสมุด',
    badge: 'ไม่ต้องใช้อุปกรณ์',
    icon: NotebookPen,
    accent: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
  },
];

const TBL_TASK_LABELS: Record<string, string> = {
  listing_sorting: 'Listing & Sorting (จัดกลุ่ม/เรียงลำดับ)',
  comparing: 'Comparing (เปรียบเทียบ/หาจุดต่าง)',
  problem_solving: 'Problem-Solving (สืบสวน/แก้ปัญหา)',
  information_gap: 'Information Gap (เติมข้อมูลที่ขาดระหว่างคู่)',
  sharing_experience: 'Sharing Experience (แลกเปลี่ยนประสบการณ์)',
  creative_task: 'Creative Task (สร้างชิ้นงาน/บทสนทนา)',
};

function ChannelActivityBox({
  channels,
  activeChannel,
  onSelectChannel,
}: {
  channels: ThreeChannelActivities;
  activeChannel: ChannelKey;
  onSelectChannel: (key: ChannelKey) => void;
}) {
  const current: ActiveChannelTask = channels[activeChannel];

  return (
    <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black uppercase tracking-wider text-slate-300">
          🎯 เลือกช่องทางให้นักเรียนลงมือปฏิบัติจริง
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CHANNEL_META.map((ch) => {
            const selected = activeChannel === ch.key;
            return (
              <button
                key={ch.key}
                type="button"
                onClick={() => onSelectChannel(ch.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  selected
                    ? ch.accent
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-black text-white">{current.title}</div>
          {current.resourceRef && (
            current.resourceRef.startsWith('/') ? (
              <Link
                href={current.resourceRef}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-0.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-[11px] font-bold transition"
              >
                เปิดลิงก์: {current.resourceRef} ↗
              </Link>
            ) : (
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-sky-300 text-[11px] font-bold">
                {current.resourceRef}
              </span>
            )
          )}
        </div>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
          {current.steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-md bg-slate-800 text-amber-300 text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <div className="pt-2 border-t border-slate-800/90 text-xs text-emerald-300 font-bold">
          ✅ ผลลัพธ์ท้ายกิจกรรม: {current.deliverable}
        </div>
      </div>
    </div>
  );
}

interface DualModeLessonPanelProps {
  unit: GrammarTeachingUnit;
  mode: TeachingPedagogyMode;
  onChangeMode: (mode: TeachingPedagogyMode) => void;
  onJumpToStage: (stage: 'concept' | 'practice' | 'onet') => void;
  onOpenCheatSheet: (sheetId?: string) => void;
  onOpenWheel: () => void;
  onOpenPrintModal: () => void;
  onStartTimer: (seconds: number) => void;
  onWordClick: (word: string) => void;
}

export function DualModeLessonPanel({
  unit,
  mode,
  onChangeMode,
  onJumpToStage,
  onOpenCheatSheet,
  onOpenWheel,
  onOpenPrintModal,
  onStartTimer,
  onWordClick,
}: DualModeLessonPanelProps) {
  const [channel, setChannel] = useState<ChannelKey>('notebook');
  const plan = unit.dualModePlan;

  if (!plan) {
    return (
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 text-center text-slate-300">
        ยังไม่มีแผนการสอนแบบ Dual-Mode สำหรับบทเรียนนี้
      </div>
    );
  }

  const { twoW3P, tbl } = plan;

  return (
    <div className="space-y-5">
      {/* Top Dual-Mode Selector & Quick Classroom Actions */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 border border-slate-800 p-5 space-y-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-black">
                Dual-Mode Pedagogy • 50 นาที / คาบ
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                ค่าแนะนำบทนี้: {plan.defaultMode === '2w3p' ? '2W3P' : 'TBL'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white mt-1.5">
              {mode === '2w3p'
                ? 'แผนสอน 2W3P: Warm-up → Present → Practice → Production → Wrap-up'
                : 'แผนสอน TBL (Willis & Ellis): Pre-task → Task Cycle → Language Focus'}
            </h2>
          </div>

          {/* Mode Toggle Pills */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => onChangeMode('2w3p')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                mode === '2w3p'
                  ? 'bg-sky-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              📘 โหมด 2W3P
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('tbl')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                mode === 'tbl'
                  ? 'bg-emerald-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              🎯 โหมด TBL
            </button>
          </div>
        </div>

        {/* Action Shortcuts Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          {unit.conceptSlides.length > 0 && (
            <button
              type="button"
              onClick={() => onJumpToStage('concept')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/30 text-xs font-extrabold cursor-pointer transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              เปิดสไลด์เนื้อหา ({unit.conceptSlides.length})
            </button>
          )}
          {unit.practiceQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onJumpToStage('practice')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 border border-emerald-400/30 text-xs font-extrabold cursor-pointer transition"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              เปิดโจทย์ฝึกทำ ({unit.practiceQuestions.length})
            </button>
          )}
          {unit.realOnetQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onJumpToStage('onet')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/30 text-xs font-extrabold cursor-pointer transition"
            >
              <Trophy className="w-3.5 h-3.5" />
              เปิดข้อสอบ O-NET ({unit.realOnetQuestions.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenCheatSheet(plan.recommendedCheatSheetId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/15 hover:bg-teal-500/25 text-teal-200 border border-teal-400/30 text-xs font-extrabold cursor-pointer transition"
          >
            📖 เปิดใบสรุปแกรมม่าคู่กัน
          </button>
          <button
            type="button"
            onClick={onOpenWheel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 border border-indigo-400/30 text-xs font-extrabold cursor-pointer transition"
          >
            <Users className="w-3.5 h-3.5" />
            วงล้อสุ่มชื่อ
          </button>
          <button
            type="button"
            onClick={onOpenPrintModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer transition"
          >
            <Printer className="w-3.5 h-3.5" />
            พิมพ์ใบกิจกรรม / ส่ง LINE
          </button>
        </div>
      </div>

      {mode === '2w3p' ? (
        /* ═══════════════════════════════════════════════════════════════
           MODE A: 2W3P (Warm-up → Present → Practice → Production → Wrap-up)
           ═══════════════════════════════════════════════════════════════ */
        <div className="space-y-4">
          {/* 5-Step Time Budget Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {[
              { label: '1. Warm-up', mins: twoW3P.timeBudget.warmUpMinutes, color: 'border-amber-400/40 bg-amber-400/10 text-amber-200' },
              { label: '2. Present', mins: twoW3P.timeBudget.presentMinutes, color: 'border-sky-400/40 bg-sky-400/10 text-sky-200' },
              { label: '3. Practice', mins: twoW3P.timeBudget.practiceMinutes, color: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-200' },
              { label: '4. Production', mins: twoW3P.timeBudget.productionMinutes, color: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' },
              { label: '5. Wrap-up', mins: twoW3P.timeBudget.wrapUpMinutes, color: 'border-rose-400/40 bg-rose-400/10 text-rose-200' },
            ].map((step) => (
              <button
                key={step.label}
                type="button"
                onClick={() => onStartTimer(step.mins * 60)}
                title="คลิกเพื่อจับเวลาช่วงนี้"
                className={`rounded-2xl border p-3 text-left transition hover:brightness-110 cursor-pointer ${step.color}`}
              >
                <div className="text-xs font-black">{step.label}</div>
                <div className="text-xs opacity-90 flex items-center gap-1 mt-0.5">
                  <Timer className="w-3.5 h-3.5" /> {step.mins} นาที (คลิกจับเวลา)
                </div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* W1: Warm-up */}
            <div className="rounded-3xl bg-slate-900 border border-amber-400/30 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 text-xs font-black">
                  W1 • WARM-UP ({twoW3P.timeBudget.warmUpMinutes} นาที)
                </span>
                <span className="text-xs text-slate-400">ปลุกความสนใจ</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                <ClickableWordText text={twoW3P.warmUp.hookPrompt} onWordClick={onWordClick} />
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                {twoW3P.warmUp.quickCheckQuestions.map((q, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-black">?</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
              <div className="text-xs text-amber-200/80 bg-slate-950/70 rounded-xl p-2.5 border border-slate-800">
                💡 {twoW3P.warmUp.activityNote}
              </div>
            </div>

            {/* P1: Present */}
            <div className="rounded-3xl bg-slate-900 border border-sky-400/30 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-sky-400/20 text-sky-300 text-xs font-black">
                  P1 • PRESENTATION ({twoW3P.timeBudget.presentMinutes} นาที)
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToStage('concept')}
                  className="text-xs font-black text-sky-300 hover:underline cursor-pointer"
                >
                  ไปสไลด์เนื้อหา →
                </button>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">
                {twoW3P.present.focusSlideHint}
              </p>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-sky-500/20 text-xs sm:text-sm text-sky-200">
                <span className="font-black text-sky-300">📓 สิ่งที่ให้นักเรียนจดลงสมุด: </span>
                {twoW3P.present.notebookSummaryTarget}
              </div>
            </div>
          </div>

          {/* P2: Practice */}
          <div className="rounded-3xl bg-slate-900 border border-indigo-400/30 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-indigo-400/20 text-indigo-300 text-xs font-black">
                P2 • PRACTICE — ฝึกแบบมีครูประคอง ({twoW3P.timeBudget.practiceMinutes} นาที)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onJumpToStage('practice')}
                  className="text-xs font-black text-emerald-300 hover:underline cursor-pointer"
                >
                  เปิด 2. ฝึกทำ →
                </button>
                {unit.realOnetQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onJumpToStage('onet')}
                    className="text-xs font-black text-amber-300 hover:underline cursor-pointer"
                  >
                    เปิด 3. O-NET →
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm text-slate-200">{twoW3P.practice.guidedModeTip}</p>
            <ChannelActivityBox
              channels={twoW3P.practice.channels}
              activeChannel={channel}
              onSelectChannel={setChannel}
            />
          </div>

          {/* P3: Production */}
          <div className="rounded-3xl bg-slate-900 border border-emerald-400/40 p-5 space-y-3 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 text-emerald-300 text-xs font-black">
                P3 • PRODUCTION — ลงมือผลิตผลงานจริง ({twoW3P.timeBudget.productionMinutes} นาที)
              </span>
              <span className="text-xs text-emerald-300 font-bold">
                จุดตรวจคู่หู: {twoW3P.production.peerCheckPrompt}
              </span>
            </div>
            <p className="text-sm sm:text-base font-bold text-white">
              🎯 {twoW3P.production.productionGoal}
            </p>
            <ChannelActivityBox
              channels={twoW3P.production.channels}
              activeChannel={channel}
              onSelectChannel={setChannel}
            />
          </div>

          {/* W2: Wrap-up */}
          <div className="rounded-3xl bg-slate-900 border border-rose-400/30 p-5 space-y-2.5">
            <span className="px-2.5 py-1 rounded-lg bg-rose-400/20 text-rose-300 text-xs font-black">
              W2 • WRAP-UP — สรุป &amp; Exit Ticket ({twoW3P.timeBudget.wrapUpMinutes} นาที)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-100">
                <strong className="text-rose-300">🎫 Exit Ticket ก่อนจบคาบ:</strong> {twoW3P.wrapUp.exitTicketPrompt}
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-amber-200">
                <strong className="text-amber-300">⭐ สรุปรวบยอด:</strong> {twoW3P.wrapUp.summaryTakeaway}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ═══════════════════════════════════════════════════════════════
           MODE B: TBL (Willis 1996 + Ellis 2003 — Task-First, Form-After)
           ═══════════════════════════════════════════════════════════════ */
        <div className="space-y-4">
          {/* TBL Theory & Time Budget Strip */}
          <div className="rounded-2xl bg-slate-900 border border-emerald-400/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 text-emerald-300 font-black">
                  ประเภท Task: {TBL_TASK_LABELS[tbl.taskType] || tbl.taskType}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 font-bold">
                  {tbl.focusType === 'focused' ? 'Focused Task (ป้อนบริบทหาโครงสร้างเป้าหมาย)' : 'Unfocused Task (เน้นสื่อสารคล่อง)'}
                </span>
              </div>
              <span className="text-slate-300 font-semibold">
                🌍 บริบทจริง: {tbl.realWorldContext}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {[
                { label: 'Pre-task', mins: tbl.timeBudget.preTaskMinutes, color: 'border-sky-400/40 bg-sky-400/10 text-sky-200' },
                { label: 'Task', mins: tbl.timeBudget.taskMinutes, color: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' },
                { label: 'Planning', mins: tbl.timeBudget.planningMinutes, color: 'border-teal-400/40 bg-teal-400/10 text-teal-200' },
                { label: 'Report', mins: tbl.timeBudget.reportMinutes, color: 'border-amber-400/40 bg-amber-400/10 text-amber-200' },
                { label: 'Analysis', mins: tbl.timeBudget.analysisMinutes, color: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-200' },
                { label: 'Practice', mins: tbl.timeBudget.practiceMinutes, color: 'border-purple-400/40 bg-purple-400/10 text-purple-200' },
              ].map((step) => (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => onStartTimer(step.mins * 60)}
                  className={`rounded-xl border p-2.5 text-left transition hover:brightness-110 cursor-pointer ${step.color}`}
                >
                  <div className="text-xs font-black">{step.label}</div>
                  <div className="text-[11px] opacity-90 flex items-center gap-1 mt-0.5">
                    <Timer className="w-3 h-3" /> {step.mins} น.
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Phase 1: Pre-task */}
          <div className="rounded-3xl bg-slate-900 border border-sky-400/30 p-5 space-y-3">
            <span className="px-2.5 py-1 rounded-lg bg-sky-400/20 text-sky-300 text-xs font-black">
              PHASE 1 • PRE-TASK — กระตุ้น Schema &amp; ปูคลังคำตั้งต้น ({tbl.timeBudget.preTaskMinutes} นาที)
            </span>
            <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
              <ClickableWordText text={tbl.preTask.hookPrompt} onWordClick={onWordClick} />
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                <div className="text-xs font-black text-sky-300">💬 คำถามนำก่อนทำภารกิจ:</div>
                {tbl.preTask.schemaQuestions.map((q, i) => (
                  <div key={i} className="text-xs sm:text-sm text-slate-200">• {q}</div>
                ))}
                <div className="pt-2 border-t border-slate-800 text-xs text-amber-200 font-bold">
                  🎯 {tbl.preTask.taskFraming}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="text-xs font-black text-emerald-300">🗣️ คลังวลีตั้งต้น (Useful Phrases — คลิกคำเพื่อแปล/ฟัง):</div>
                <div className="space-y-1.5">
                  {tbl.preTask.usefulLanguage.map((item, i) => (
                    <div key={i} className="text-xs sm:text-sm flex flex-wrap justify-between gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      <span className="font-bold text-white">
                        <ClickableWordText text={item.phrase} onWordClick={onWordClick} />
                      </span>
                      <span className="text-amber-300">{item.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Phase 2: Task Cycle (Task -> Planning -> Report) */}
          <div className="rounded-3xl bg-slate-900 border border-emerald-400/40 p-5 space-y-4 shadow-lg">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 text-emerald-300 text-xs font-black">
              PHASE 2 • TASK CYCLE — Task ({tbl.timeBudget.taskMinutes} น.) → Planning ({tbl.timeBudget.planningMinutes} น.) → Report ({tbl.timeBudget.reportMinutes} น.)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="font-black text-emerald-300 mb-1">🎯 เป้าหมายภารกิจ</div>
                <div className="text-slate-200">{tbl.taskCycle.taskGoal}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="font-black text-amber-300 mb-1">🧩 ช่องว่างสื่อสาร (Gap)</div>
                <div className="text-slate-200">{tbl.taskCycle.communicationGap}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <div className="font-black text-sky-300 mb-1">📦 ผลลัพธ์ปลายทาง (Outcome)</div>
                <div className="text-slate-200">{tbl.taskCycle.outcome}</div>
              </div>
            </div>

            <ChannelActivityBox
              channels={tbl.taskCycle.channels}
              activeChannel={channel}
              onSelectChannel={setChannel}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="font-black text-teal-300">📝 Planning Checklist (เตรียมตัวก่อนรายงาน):</div>
                {tbl.taskCycle.planningChecklist.map((c, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                <div className="font-black text-amber-300">🎤 Report &amp; บทบาทครู:</div>
                <div className="text-slate-200">{tbl.taskCycle.reportFormat}</div>
                <div className="text-amber-200/90 text-xs">💬 โฟกัสฟีดแบ็ก: {tbl.taskCycle.teacherFeedbackFocus}</div>
              </div>
            </div>
          </div>

          {/* Phase 3: Language Focus (Analysis -> Practice) */}
          <div className="rounded-3xl bg-slate-900 border border-indigo-400/30 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-indigo-400/20 text-indigo-300 text-xs font-black">
                PHASE 3 • LANGUAGE FOCUS — Analysis ({tbl.timeBudget.analysisMinutes} น.) → Practice ({tbl.timeBudget.practiceMinutes} น.)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onJumpToStage('concept')}
                  className="text-xs font-black text-sky-300 hover:underline cursor-pointer"
                >
                  เปิดสไลด์วิเคราะห์โครงสร้าง →
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToStage('practice')}
                  className="text-xs font-black text-emerald-300 hover:underline cursor-pointer"
                >
                  เปิดโจทย์ย้ำความแม่น →
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="font-black text-indigo-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> คำถามชวนสังเกตรูปประโยค (Noticing):
                </div>
                {tbl.languageFocus.noticingPrompts.map((p, i) => (
                  <div key={i} className="text-slate-200">• {p}</div>
                ))}
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                <div className="font-black text-emerald-300">🏠 งานต่อยอดท้ายคาบ / การบ้าน:</div>
                <div className="text-slate-200">{tbl.languageFocus.followUpHomework}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CourseTracksHomeView({
  onSelectSession,
}: {
  onSelectSession: (unitNumber: number, mode: TeachingPedagogyMode) => void;
}) {
  const [activeTrackId, setActiveTrackId] = useState<CourseTrackDefinition['id']>('M3_ONET');
  const track = COURSE_TRACKS.find((t) => t.id === activeTrackId) ?? COURSE_TRACKS[0];

  // Group 18 sessions into 6 weeks of 3 periods
  const weeks = [1, 2, 3, 4, 5, 6].map((w) => ({
    week: w,
    items: track.sessions.filter((s) => s.week === w),
  }));

  return (
    <section className="space-y-5">
      <div className="rounded-3xl bg-slate-900/95 border border-indigo-400/30 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-indigo-400" />
              📅 กำหนดการสอน 3 คาบ/สัปดาห์ (1 คาบ = 1 เรื่อง + ปฏิบัติจริง)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{track.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {COURSE_TRACKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTrackId(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black border transition cursor-pointer ${
                  t.id === activeTrackId
                    ? 'bg-indigo-400 text-slate-950 border-indigo-300 shadow'
                    : 'bg-slate-950 text-slate-300 border-slate-700 hover:bg-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weeks.map((wk) => (
            <div
              key={wk.week}
              className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sm font-black text-amber-300">สัปดาห์ที่ {wk.week}</span>
                <span className="text-[11px] text-slate-400 font-bold">3 คาบ • 50 นาที/คาบ</span>
              </div>
              <div className="space-y-2.5">
                {wk.items.map((session: CourseTrackSession) => (
                  <div
                    key={`${session.week}-${session.period}`}
                    className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap mb-1">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] font-black">
                            คาบ {session.period}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-black ${
                              session.defaultMode === '2w3p'
                                ? 'bg-sky-500/20 text-sky-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {session.defaultMode === '2w3p' ? '2W3P' : 'TBL'}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 text-[10px] font-bold">
                            ใบงาน: {session.primaryWorksheetId}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {session.title}
                        </div>
                      </div>
                      {session.unitNumber !== undefined && (
                        <button
                          type="button"
                          onClick={() => onSelectSession(session.unitNumber!, session.defaultMode)}
                          className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer transition"
                        >
                          สอนคาบนี้ →
                        </button>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-500 shrink-0" />
                      <span>{session.activitySummary}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
