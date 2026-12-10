'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FolderKanban,
  Printer,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CLASSROOM_PROJECT_TASKS,
  type ClassroomProjectTask,
} from '@/data/skills/projectTasks';
import type { CefrBand } from '@/data/grammar/types';
import { CEFR_BAND_ORDER } from '@/lib/skills/cefrProgress';

const STORAGE_KEY = 'vj_classroom_projects_v1';
const emptySubscribe = () => () => {};

interface SavedProjectDraft {
  studentName: string;
  answers: Record<number, string>;
  rubricChecks: Record<number, boolean>;
  updatedAt: string;
}

type SavedProjectsMap = Record<string, SavedProjectDraft>;

function loadSavedProjects(): SavedProjectsMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as SavedProjectsMap) : {};
  } catch {
    return {};
  }
}

function saveProjectDraft(projectId: string, draft: SavedProjectDraft): SavedProjectsMap {
  const existing = loadSavedProjects();
  const next: SavedProjectsMap = { ...existing, [projectId]: draft };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }
  return next;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const BAND_COLORS: Record<CefrBand, string> = {
  'Pre-A1': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  A1: 'bg-sky-100 text-sky-800 border-sky-200',
  A2: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  B1: 'bg-amber-100 text-amber-900 border-amber-200',
  B2: 'bg-rose-100 text-rose-800 border-rose-200',
  C1: 'bg-violet-100 text-violet-900 border-violet-200',
  C2: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-200',
};

export default function ClassroomProjectsPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [bandFilter, setBandFilter] = useState<'ALL' | CefrBand>('ALL');
  const [selectedId, setSelectedId] = useState<string>(CLASSROOM_PROJECT_TASKS[0].id);
  const [sessionDrafts, setSessionDrafts] = useState<SavedProjectsMap>({});
  const [notice, setNotice] = useState<string | null>(null);

  const allDrafts = useMemo(() => {
    const persisted = isClient ? loadSavedProjects() : {};
    return { ...persisted, ...sessionDrafts };
  }, [isClient, sessionDrafts]);

  const filteredProjects = useMemo(
    () =>
      bandFilter === 'ALL'
        ? CLASSROOM_PROJECT_TASKS
        : CLASSROOM_PROJECT_TASKS.filter((p) => p.cefrBand === bandFilter),
    [bandFilter],
  );

  const currentProject: ClassroomProjectTask = useMemo(
    () =>
      filteredProjects.find((p) => p.id === selectedId) ??
      filteredProjects[0] ??
      CLASSROOM_PROJECT_TASKS[0],
    [filteredProjects, selectedId],
  );

  const currentDraft: SavedProjectDraft = useMemo(
    () =>
      allDrafts[currentProject.id] ?? {
        studentName: '',
        answers: {},
        rubricChecks: {},
        updatedAt: '',
      },
    [allDrafts, currentProject.id],
  );

  const updateCurrentDraft = (patch: Partial<SavedProjectDraft>) => {
    const updated: SavedProjectDraft = {
      ...currentDraft,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    saveProjectDraft(currentProject.id, updated);
    setSessionDrafts((prev) => ({ ...prev, [currentProject.id]: updated }));
  };

  const completedProjectCount = useMemo(() => {
    return CLASSROOM_PROJECT_TASKS.filter((proj) => {
      const d = allDrafts[proj.id];
      if (!d) return false;
      const filledSteps = proj.milestones.filter(
        (m) => (d.answers[m.stepNumber] ?? '').trim().length >= 10,
      ).length;
      return filledSteps === proj.milestones.length;
    }).length;
  }, [allDrafts]);

  const checkedRubricPoints = currentProject.rubric.reduce(
    (sum, item, idx) => sum + (currentDraft.rubricChecks[idx] ? item.maxPoints : 0),
    0,
  );
  const totalRubricPoints = currentProject.rubric.reduce((sum, item) => sum + item.maxPoints, 0);

  const handlePrintA4 = () => {
    if (typeof window === 'undefined') return;
    const win = window.open('', '_blank', 'width=900,height=1100');
    if (!win) {
      setNotice('เบราว์เซอร์บล็อกหน้าต่างพิมพ์ กรุณาอนุญาต Pop-up แล้วลองใหม่อีกครั้ง');
      return;
    }

    const milestonesHtml = currentProject.milestones
      .map((m) => {
        const studentText = (currentDraft.answers[m.stepNumber] ?? '').trim();
        return `
          <div style="border:1px solid #cbd5e1;border-radius:10px;padding:12px;margin-bottom:10px;">
            <div style="font-weight:700;font-size:13px;color:#0f172a;">ขั้นที่ ${m.stepNumber}: ${escapeHtml(m.titleTh)}</div>
            <div style="font-size:12px;color:#475569;margin-top:2px;">${escapeHtml(m.instructionTh)}</div>
            <div style="font-size:11px;color:#4338ca;background:#eef2ff;padding:6px 8px;border-radius:6px;margin-top:6px;">
              โครงเริ่มต้น: ${escapeHtml(m.starterEn)}
            </div>
            <div style="min-height:62px;border:1px dashed #94a3b8;border-radius:6px;padding:8px;margin-top:8px;font-size:12px;white-space:pre-wrap;color:#0f172a;">${
              studentText ? escapeHtml(studentText) : ''
            }</div>
          </div>
        `;
      })
      .join('');

    const rubricHtml = currentProject.rubric
      .map(
        (r, idx) => `
          <tr>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;font-size:11px;">${idx + 1}. ${escapeHtml(r.criterionTh)}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;font-size:11px;">${escapeHtml(r.descriptorTh)}</td>
            <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-size:11px;font-weight:700;">/ ${r.maxPoints}</td>
          </tr>
        `,
      )
      .join('');

    const html = `<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(currentProject.title)} — A4 Worksheet</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Sarabun", sans-serif; color: #0f172a; line-height: 1.45; }
  </style>
</head>
<body>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:12px;">
    <div>
      <div style="font-size:11px;font-weight:700;color:#4338ca;">VOCAB JOURNEY • PRODUCTION &amp; MINI-PROJECT SHEET (${escapeHtml(currentProject.cefrBand)} • ${escapeHtml(currentProject.thaiStandards.join(', '))})</div>
      <h1 style="margin:4px 0 2px;font-size:18px;">${escapeHtml(currentProject.title)}</h1>
      <div style="font-size:12px;color:#475569;">${escapeHtml(currentProject.subtitle)}</div>
    </div>
    <div style="text-align:right;font-size:11px;">
      <div>ชื่อ-สกุล: ${escapeHtml(currentDraft.studentName || '_______________________')}</div>
      <div style="margin-top:4px;">ชั้น/เลขที่: ____________ วันที่: ___________</div>
    </div>
  </div>
  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;font-size:12px;margin-bottom:12px;">
    <strong>เป้าหมายชิ้นงาน:</strong> ${escapeHtml(currentProject.realWorldGoalTh)}<br/>
    <strong>ผลลัพธ์ที่ส่ง:</strong> ${escapeHtml(currentProject.deliverableTh)}
  </div>
  ${milestonesHtml}
  <h3 style="font-size:13px;margin:14px 0 6px;">เกณฑ์ประเมินชิ้นงาน (Rubric รวม ${totalRubricPoints} คะแนน)</h3>
  <table style="width:100%;border-collapse:collapse;">
    <thead>
      <tr style="background:#f1f5f9;">
        <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;font-size:11px;">เกณฑ์การประเมิน</th>
        <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:left;font-size:11px;">คำอธิบายระดับดีเยี่ยม</th>
        <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-size:11px;width:65px;">คะแนน</th>
      </tr>
    </thead>
    <tbody>${rubricHtml}</tbody>
  </table>
  <script>window.onload = function(){ window.print(); };</script>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  };

  const handleCopySubmission = async () => {
    const lines = [
      `📌 ชิ้นงาน/Mini-Project: ${currentProject.title} (${currentProject.cefrBand})`,
      `👤 ผู้จัดทำ: ${currentDraft.studentName || '(ยังไม่ระบุชื่อ)'}`,
      `🎯 มาตรฐาน: ${currentProject.thaiStandards.join(', ')}`,
      '',
      ...currentProject.milestones.map(
        (m) =>
          `[ขั้นที่ ${m.stepNumber}: ${m.titleTh}]\n${
            (currentDraft.answers[m.stepNumber] ?? '').trim() || '(ยังไม่ได้กรอก)'
          }`,
      ),
      '',
      `✅ ประเมินตนเองตาม Rubric: ${checkedRubricPoints}/${totalRubricPoints} คะแนน`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setNotice('คัดลอกรายงานส่งครูเรียบร้อยแล้ว — นำไปวางส่งใน LINE / Google Classroom ได้เลยครับ');
    } catch {
      setNotice('ไม่สามารถคัดลอกอัตโนมัติได้ กรุณากดปุ่มพิมพ์ใบงาน A4 แทนครับ');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-indigo-700 bg-slate-100 hover:bg-indigo-50 px-3 py-1.5 rounded-xl transition"
            >
              <ArrowLeft className="w-4 h-4" />
              หน้าหลัก
            </Link>
            <div>
              <h1 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <FolderKanban className="w-5 h-5 text-indigo-600" />
                Mini-Project &amp; Production Studio (Pre-A1 → ม.ปลาย / B2)
              </h1>
              <p className="text-xs text-slate-500">
                คลังชิ้นงานสร้างองค์ความรู้ประจำบท ทำในระบบ พิมพ์ใบงาน A4 พร้อม Rubric หรือคัดลอกส่งครูได้ทันที
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            ทำครบแล้ว {completedProjectCount}/{CLASSROOM_PROJECT_TASKS.length} ชิ้นงาน
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        {/* CEFR Band Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setBandFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              bandFilter === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ทุกระดับ ({CLASSROOM_PROJECT_TASKS.length})
          </button>
          {CEFR_BAND_ORDER.map((band) => {
            const count = CLASSROOM_PROJECT_TASKS.filter((p) => p.cefrBand === band).length;
            return (
              <button
                key={band}
                type="button"
                onClick={() => {
                  setBandFilter(band);
                  const first = CLASSROOM_PROJECT_TASKS.find((p) => p.cefrBand === band);
                  if (first) {
                    setSelectedId(first.id);
                    setNotice(null);
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  bandFilter === band
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {band} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Project List */}
          <aside className="lg:col-span-4 space-y-2.5">
            {filteredProjects.map((proj) => {
              const isSelected = proj.id === currentProject.id;
              const draft = allDrafts[proj.id];
              const filledCount = draft
                ? proj.milestones.filter(
                    (m) => (draft.answers[m.stepNumber] ?? '').trim().length >= 10,
                  ).length
                : 0;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(proj.id);
                    setNotice(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-400 shadow-sm ring-2 ring-indigo-100'
                      : 'bg-white border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-black px-2 py-0.5 rounded-md border ${BAND_COLORS[proj.cefrBand]}`}
                    >
                      {proj.cefrBand} • {proj.gradeTag}
                    </span>
                    {filledCount === proj.milestones.length && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-sm font-extrabold text-slate-900 leading-snug">{proj.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{proj.subtitle}</p>
                  <p className="text-[11px] font-semibold text-indigo-700 mt-1.5">
                    {proj.groupingLabel} • {proj.durationLabel}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Active Project Workspace */}
          <section className="lg:col-span-8 space-y-5">
            {/* Project Overview Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-black px-2.5 py-1 rounded-lg border ${BAND_COLORS[currentProject.cefrBand]}`}
                  >
                    CEFR {currentProject.cefrBand}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {currentProject.groupingLabel}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                    {currentProject.thaiStandards.join(' • ')}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrintA4}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    พิมพ์ใบงาน A4 + Rubric
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySubmission}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    คัดลอกส่งครู
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-black text-slate-900">{currentProject.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{currentProject.realWorldGoalTh}</p>
                <p className="text-xs font-bold text-emerald-700 mt-2">
                  🎯 ชิ้นงานปลายทาง: {currentProject.deliverableTh}
                </p>
              </div>

              {notice && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-extrabold text-emerald-800">
                  ✓ {notice}
                </div>
              )}

              {/* Useful Language Bank */}
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-2">
                <p className="text-xs font-black text-amber-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  คลังประโยคช่วยสร้างชิ้นงาน (Useful Language Bank)
                </p>
                <div className="space-y-1.5">
                  {currentProject.usefulLanguage.map((item, idx) => (
                    <div key={idx} className="text-xs sm:text-sm">
                      <span className="font-bold text-slate-900">{item.phrase}</span>{' '}
                      <span className="text-slate-600">— {item.meaningTh}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Builder */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-black text-slate-900">
                  ลงมือสร้างชิ้นงานทีละขั้น (บันทึกอัตโนมัติลงเครื่อง)
                </h3>
                <input
                  type="text"
                  value={currentDraft.studentName}
                  onChange={(e) => updateCurrentDraft({ studentName: e.target.value })}
                  placeholder="ชื่อ-สกุล / ชื่อกลุ่ม / ชั้น..."
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 w-56"
                />
              </div>

              <div className="space-y-4">
                {currentProject.milestones.map((m) => {
                  const val = currentDraft.answers[m.stepNumber] ?? '';
                  return (
                    <div
                      key={m.stepNumber}
                      className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-black text-indigo-700">
                            ขั้นที่ {m.stepNumber}: {m.titleTh}
                          </span>
                          <p className="text-xs text-slate-600 mt-0.5">{m.instructionTh}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateCurrentDraft({
                              answers: {
                                ...currentDraft.answers,
                                [m.stepNumber]: val ? `${val} ${m.starterEn}` : m.starterEn,
                              },
                            })
                          }
                          className="px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 text-xs font-bold cursor-pointer"
                        >
                          + แทรกโครงเริ่มต้น
                        </button>
                      </div>

                      <textarea
                        rows={3}
                        value={val}
                        onChange={(e) =>
                          updateCurrentDraft({
                            answers: { ...currentDraft.answers, [m.stepNumber]: e.target.value },
                          })
                        }
                        placeholder={m.starterEn}
                        className="w-full rounded-xl border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 p-3 text-sm bg-white text-slate-900 outline-none"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    updateCurrentDraft({ answers: {}, rubricChecks: {} });
                    setNotice('ล้างร่างชิ้นงานนี้แล้ว');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  ล้างร่างชิ้นงานนี้
                </button>
              </div>
            </div>

            {/* Rubric Self-Assessment */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4 text-emerald-600" />
                  เกณฑ์ประเมินชิ้นงาน (Project Rubric — {totalRubricPoints} คะแนน)
                </h3>
                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  เช็กผ่านแล้ว {checkedRubricPoints}/{totalRubricPoints} คะแนน
                </span>
              </div>

              <div className="space-y-2">
                {currentProject.rubric.map((r, idx) => (
                  <label
                    key={idx}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={Boolean(currentDraft.rubricChecks[idx])}
                        onChange={(e) =>
                          updateCurrentDraft({
                            rubricChecks: {
                              ...currentDraft.rubricChecks,
                              [idx]: e.target.checked,
                            },
                          })
                        }
                        className="mt-0.5 w-4 h-4 accent-emerald-600"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900">{r.criterionTh}</p>
                        <p className="text-xs text-slate-600">{r.descriptorTh}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-black text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                      {r.maxPoints} คะแนน
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
