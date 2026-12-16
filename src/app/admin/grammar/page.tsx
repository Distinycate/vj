'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileJson,
  GraduationCap,
  Upload,
} from 'lucide-react';
import { getAllKbLessons } from '@/data/grammar/kb/index';
import { validatePublishedLesson } from '@/lib/grammar/validation';
import type { ContentStatus, GrammarLesson } from '@/lib/grammar/types';

interface TeacherAnalytics {
  customLessons: Array<{
    id: string;
    curriculum: string;
    module_id: string;
    status: ContentStatus;
    version: number;
    updated_at: string;
  }>;
  lessonStats: Record<string, { attempts: number; avgScore: number }>;
  topMissedItems: Array<{ questionId: string; missCount: number }>;
}

export default function AdminGrammarStudioPage() {
  const [analytics, setAnalytics] = useState<TeacherAnalytics | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<ContentStatus>('draft');

  const lessons = getAllKbLessons(true);

  useEffect(() => {
    fetch('/api/grammar/teacher/lessons')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success) {
          setAnalytics({
            customLessons: data.customLessons ?? [],
            lessonStats: data.lessonStats ?? {},
            topMissedItems: data.topMissedItems ?? [],
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleExportSampleJson = () => {
    const sample = lessons[0];
    if (!sample) return;
    setJsonInput(JSON.stringify(sample, null, 2));
    setStatusMessage(`โหลดตัวอย่าง JSON จาก ${sample.id} แล้ว สามารถแก้ไขและบันทึกเป็นบทใหม่หรือเวอร์ชันใหม่ได้`);
    setErrorMessage(null);
  };

  const handleImportSubmit = async () => {
    setStatusMessage(null);
    setErrorMessage(null);
    let parsed: GrammarLesson;
    try {
      parsed = JSON.parse(jsonInput) as GrammarLesson;
    } catch {
      setErrorMessage('รูปแบบ JSON ไม่ถูกต้อง กรุณาตรวจสอบเครื่องหมายปีกกาและคอมมา');
      return;
    }

    parsed.status = selectedStatus;
    if (selectedStatus === 'published') {
      const val = validatePublishedLesson(parsed);
      if (!val.valid) {
        setErrorMessage(`ไม่ผ่านการตรวจสอบ 17 องค์ประกอบ: ${val.errors.join(' | ')}`);
        return;
      }
    }

    const res = await fetch('/api/grammar/teacher/lessons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lesson: parsed, status: selectedStatus }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMessage(data.error || 'บันทึกไม่สำเร็จ');
      return;
    }
    setStatusMessage(`บันทึกบทเรียน ${data.lessonId} (สถานะ: ${data.status}) เรียบร้อยแล้ว`);
  };

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>กลับหน้า Admin</span>
            </Link>
            <h1 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
              <span>Grammar Knowledge Base Studio</span>
            </h1>
          </div>
          <Link
            href="/grammar"
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
          >
            ดูหน้าหลักสูตรนักเรียน →
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Summary Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-xs text-slate-400">บทเรียนในคลังกลาง (Published)</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">
              {lessons.filter((l) => l.status === 'published').length} บท
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-xs text-slate-400">บทเรียนที่ครูเพิ่ม/ปรับปรุงใน DB</p>
            <p className="text-2xl font-black text-sky-400 mt-1">
              {analytics?.customLessons.length ?? 0} บท
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4">
            <p className="text-xs text-slate-400">ข้อคำถามที่นักเรียนตอบผิดบ่อย</p>
            <p className="text-2xl font-black text-rose-400 mt-1">
              {analytics?.topMissedItems.length ?? 0} รายการ
            </p>
          </div>
        </section>

        {/* Teacher No-Code JSON Import / Draft-Review-Publish */}
        <section className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-white flex items-center gap-2">
                <FileJson className="w-5 h-5 text-sky-400" />
                <span>เพิ่ม/แก้ไขบทเรียนด้วย JSON (ไม่ต้องแก้โค้ด)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                รองรับ Workflow: Draft → Reviewed → Published → Archived พร้อมตรวจสอบมาตรฐาน 17 องค์ประกอบอัตโนมัติ
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportSampleJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-300 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>ดึงตัวอย่าง JSON</span>
            </button>
          </div>

          <textarea
            rows={10}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="วาง JSON ของบทเรียน (GrammarLesson) ที่นี่..."
            aria-label="JSON บทเรียนไวยากรณ์"
            className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-700 text-xs font-mono text-emerald-200 focus:outline-none focus:border-sky-400"
          />

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="เลือกสถานะการเผยแพร่"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as ContentStatus)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white"
            >
              <option value="draft">Draft (ฉบับร่าง)</option>
              <option value="reviewed">Reviewed (ตรวจทานแล้ว)</option>
              <option value="published">Published (เผยแพร่ให้นักเรียน)</option>
              <option value="archived">Archived (เก็บถาวร)</option>
            </select>

            <button
              type="button"
              onClick={handleImportSubmit}
              disabled={!jsonInput.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>ตรวจสอบและบันทึกบทเรียน</span>
            </button>
          </div>

          {statusMessage && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </section>

        {/* Item-Level Error Analytics */}
        {analytics && analytics.topMissedItems.length > 0 && (
          <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-black text-white">ข้อคำถามที่นักเรียนในห้องตอบผิดบ่อยที่สุด</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {analytics.topMissedItems.map((item) => (
                <div
                  key={item.questionId}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <span className="font-mono font-bold text-slate-200">{item.questionId}</span>
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-black">
                    ผิด {item.missCount} ครั้ง
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
