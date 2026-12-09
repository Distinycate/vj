'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  FolderKanban,
  Laptop,
  Lightbulb,
  NotebookPen,
  Printer,
  Sparkles,
  Users,
} from 'lucide-react';
import type { GrammarTeachingUnit } from '@/data/grammar/grammarPresentationData';
import { CLASSROOM_PROJECT_TASKS } from '@/data/skills/projectTasks';
import ClickableWordText from './ClickableWordText';

interface WarmupLiveStageProps {
  unit: GrammarTeachingUnit;
  onStartTimer: (seconds: number) => void;
  onOpenWheel: () => void;
  onProceedPresent: () => void;
  onWordClick: (word: string, e?: React.MouseEvent) => void;
}

export function WarmupLiveStage({
  unit,
  onStartTimer,
  onOpenWheel,
  onProceedPresent,
  onWordClick,
}: WarmupLiveStageProps) {
  const warmUp = unit.dualModePlan?.twoW3P.warmUp;
  const minutes = unit.dualModePlan?.twoW3P.timeBudget.warmUpMinutes ?? 5;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-sky-950/70 via-slate-900 to-indigo-950/60 border border-sky-400/35 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/20 border border-sky-400/40 text-sky-200 text-xs font-black">
              ⚡ ขั้นที่ 1 (2W3P): WARM-UP — นำเข้าสู่บทเรียน ({minutes} นาที)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              คำถามเปิดประเด็น &amp; เช็กความรู้เดิม
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onStartTimer(minutes * 60)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-extrabold cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              จับเวลา {minutes} นาที
            </button>
            <button
              type="button"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-400/40 text-xs font-extrabold cursor-pointer"
            >
              🎡 สุ่มชื่อนักเรียนตอบ
            </button>
            <button
              type="button"
              onClick={onProceedPresent}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs sm:text-sm font-black cursor-pointer shadow"
            >
              ไปขั้น Present (สอนเนื้อหา)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Big Hook Card */}
        <div className="rounded-2xl bg-slate-950/90 border border-amber-400/40 p-5 sm:p-6 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-amber-300">
            🎤 กิจกรรมนำเข้าสู่บทเรียน (Hook Prompt)
          </div>
          <p className="text-lg sm:text-2xl font-black text-white leading-relaxed">
            <ClickableWordText
              text={warmUp?.hookPrompt ?? unit.overview}
              onWordClick={onWordClick}
            />
          </p>
          {warmUp?.activityNote && (
            <p className="text-xs sm:text-sm text-slate-300 pt-1">💡 แนวทางครู: {warmUp.activityNote}</p>
          )}
        </div>

        {/* Quick Check Questions */}
        {warmUp && warmUp.quickCheckQuestions.length > 0 && (
          <div className="space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-sky-300">
              ❓ คำถามเช็กความเข้าใจก่อนเริ่มสอน (ถามตอบปากเปล่า 1–2 นาที)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {warmUp.quickCheckQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-900 border border-slate-700/80 p-4 flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-xl bg-sky-400 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-100 leading-relaxed">
                    <ClickableWordText text={q} onWordClick={onWordClick} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface ProductionLiveStageProps {
  unit: GrammarTeachingUnit;
  onStartTimer: (seconds: number) => void;
  onOpenWheel: () => void;
  onOpenPrintModal: () => void;
  onProceedWrapup: () => void;
}

export function ProductionLiveStage({
  unit,
  onStartTimer,
  onOpenWheel,
  onOpenPrintModal,
  onProceedWrapup,
}: ProductionLiveStageProps) {
  const [channel, setChannel] = useState<'notebook' | 'paper' | 'system'>('notebook');
  const production = unit.dualModePlan?.twoW3P.production;
  const minutes = unit.dualModePlan?.twoW3P.timeBudget.productionMinutes ?? 15;

  const matchingProjects = CLASSROOM_PROJECT_TASKS.filter(
    (p) =>
      p.relatedUnitNumbers.includes(unit.unitNumber) ||
      (unit.cefrBand && p.cefrBand === unit.cefrBand),
  ).slice(0, 2);

  const activeTask = production?.channels[channel];

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950/70 via-slate-900 to-teal-950/60 border border-emerald-400/35 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-200 text-xs font-black">
              🎯 ขั้นที่ 4 (2W3P): PRODUCTION &amp; MINI-PROJECT — สร้างองค์ความรู้เอง ({minutes} นาที)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              ภารกิจลงมือปฏิบัติจริง &amp; ชิ้นงานนักเรียน
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onStartTimer(minutes * 60)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-extrabold cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              จับเวลา {minutes} นาที
            </button>
            <button
              type="button"
              onClick={onOpenPrintModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/40 text-xs font-extrabold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              พิมพ์ใบงาน A4
            </button>
            <button
              type="button"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-400/40 text-xs font-extrabold cursor-pointer"
            >
              🎡 สุ่มผู้นำเสนอ
            </button>
            <button
              type="button"
              onClick={onProceedWrapup}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs sm:text-sm font-black cursor-pointer shadow"
            >
              ไปขั้น Wrap-up (สรุปร่วมกัน)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Production Goal */}
        <div className="rounded-2xl bg-slate-950/90 border border-emerald-400/35 p-5 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-emerald-300">
            ✨ โจทย์สร้างองค์ความรู้ประจำคาบ
          </div>
          <p className="text-lg sm:text-xl font-black text-white leading-relaxed">
            {production?.productionGoal ?? 'ให้นักเรียนแต่งประโยคและสร้างชิ้นงานประยุกต์จากโครงสร้างที่เรียนวันนี้'}
          </p>
        </div>

        {/* 3-Channel Selector */}
        {activeTask && (
          <div className="rounded-2xl bg-slate-950/85 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-300">
                เลือกช่องทางทำงานของห้องนี้:
              </span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'notebook', label: '📓 ทำลงสมุด', icon: NotebookPen },
                    { key: 'paper', label: '📄 ทำบนใบงานกระดาษ', icon: FileText },
                    { key: 'system', label: '💻 ทำผ่านระบบ VJ', icon: Laptop },
                  ] as const
                ).map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <button
                      key={ch.key}
                      type="button"
                      onClick={() => setChannel(ch.key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer transition ${
                        channel === ch.key
                          ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                          : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {ch.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">{activeTask.title}</h3>
                {activeTask.resourceRef && activeTask.resourceRef.startsWith('/') && (
                  <Link
                    href={activeTask.resourceRef}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-200 text-xs font-extrabold"
                  >
                    เปิดหน้าฝึกนักเรียน ({activeTask.resourceRef}) ↗
                  </Link>
                )}
              </div>

              <ol className="space-y-2">
                {activeTask.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm sm:text-base text-slate-100"
                  >
                    <span className="w-6 h-6 rounded-lg bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs sm:text-sm font-bold text-emerald-300">
                <span>✅ ผลลัพธ์ที่ส่ง: {activeTask.deliverable}</span>
              </div>
            </div>
          </div>
        )}

        {/* Peer Check + Recommended Mini-Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {production?.peerCheckPrompt && (
            <div className="rounded-2xl bg-indigo-950/40 border border-indigo-400/35 p-4 space-y-1.5">
              <div className="text-xs font-black text-indigo-300 flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                คู่หูช่วยตรวจ (Peer Check)
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">{production.peerCheckPrompt}</p>
            </div>
          )}

          {matchingProjects.length > 0 && (
            <div className="rounded-2xl bg-violet-950/40 border border-violet-400/35 p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black text-violet-200 flex items-center gap-1.5">
                  <FolderKanban className="w-4 h-4" />
                  ต่อยอดเป็นคาบ Mini-Project (มี Rubric + พิมพ์ A4)
                </span>
                <Link
                  href="/challenge/projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-violet-300 hover:underline"
                >
                  เปิดคลัง Project ↗
                </Link>
              </div>
              <div className="space-y-1.5">
                {matchingProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="text-xs text-slate-200 bg-slate-950/70 rounded-xl px-3 py-2 border border-violet-500/25"
                  >
                    <span className="font-black text-white">{proj.title}</span> — {proj.subtitle}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface WrapupLiveStageProps {
  unit: GrammarTeachingUnit;
  onStartTimer: (seconds: number) => void;
  onOpenWheel: () => void;
  onNextUnit?: () => void;
  onBackHome: () => void;
}

export function WrapupLiveStage({
  unit,
  onStartTimer,
  onOpenWheel,
  onNextUnit,
  onBackHome,
}: WrapupLiveStageProps) {
  const wrapUp = unit.dualModePlan?.twoW3P.wrapUp;
  const minutes = unit.dualModePlan?.twoW3P.timeBudget.wrapUpMinutes ?? 5;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-violet-950/70 via-slate-900 to-amber-950/40 border border-violet-400/35 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-400/20 border border-violet-400/40 text-violet-200 text-xs font-black">
              🏁 ขั้นที่ 5 (2W3P): WRAP-UP — สรุปองค์ความรู้ร่วมกัน &amp; Exit Ticket ({minutes} นาที)
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              สรุปหัวใจสำคัญก่อนจบคาบ
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onStartTimer(minutes * 60)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-violet-300 border border-slate-700 text-xs font-extrabold cursor-pointer"
            >
              <Clock className="w-4 h-4" />
              จับเวลา {minutes} นาที
            </button>
            <button
              type="button"
              onClick={onOpenWheel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-400/40 text-xs font-extrabold cursor-pointer"
            >
              🎡 สุ่มสรุปหน้าชั้น
            </button>
          </div>
        </div>

        {/* Golden Takeaway */}
        <div className="rounded-2xl bg-slate-950/90 border border-amber-400/40 p-5 sm:p-6 space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            ⭐ สูตรจำขึ้นใจประจำบท (Core Takeaway)
          </div>
          <p className="text-lg sm:text-2xl font-black text-amber-100 leading-relaxed">
            {wrapUp?.summaryTakeaway ?? unit.goldenTrick}
          </p>
        </div>

        {/* Exit Ticket */}
        <div className="rounded-2xl bg-emerald-950/40 border border-emerald-400/40 p-5 sm:p-6 space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            🎫 Exit Ticket ก่อนออกจากห้อง (ตรวจความเข้าใจทุกคนใน 2 นาที)
          </div>
          <p className="text-base sm:text-xl font-bold text-white leading-relaxed">
            {wrapUp?.exitTicketPrompt ?? 'เขียนประโยคสรุปความรู้ที่ได้วันนี้ 1 ประโยคพร้อมตัวอย่างลงสมุดส่งครูก่อนหมดคาบ'}
          </p>
        </div>

        {/* Thai L1 Watchlist Recap */}
        {unit.l1InterferenceFocus && unit.l1InterferenceFocus.length > 0 && (
          <div className="rounded-2xl bg-rose-950/30 border border-rose-400/30 p-4 space-y-2">
            <div className="text-xs font-black text-rose-300 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" />
              ⚠️ ย้ำจุดระวังที่เด็กไทยห้ามพลาดอีก
            </div>
            <ul className="space-y-1 text-sm text-rose-100">
              {unit.l1InterferenceFocus.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onBackHome}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-extrabold cursor-pointer"
          >
            ← กลับหน้าแรกเลือกบทเรียน
          </button>
          {onNextUnit && (
            <button
              type="button"
              onClick={onNextUnit}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-black cursor-pointer shadow"
            >
              จบบทนี้ — ไปบทถัดไป
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
