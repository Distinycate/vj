'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  buildNetworkSummaryCsv,
  CHECKPOINT_KEYS,
  type NetworkSummaryRow,
  type NetworkSummaryStats,
} from '@/lib/network/summaryLite';

const EMPTY_STATS: NetworkSummaryStats = {
  totalStudents: 0,
  preTestReportedCount: 0,
  preTestMissingCount: 0,
  avgPreTest: null,
  avgCurrentStage: null,
  checkpointReportedCount: 0,
  avgLatestCheckpoint: null,
};

export default function NetworkSummaryLitePanel() {
  const [academicYear, setAcademicYear] = useState('2569');
  const [rows, setRows] = useState<NetworkSummaryRow[]>([]);
  const [stats, setStats] = useState<NetworkSummaryStats>(EMPTY_STATS);
  const [storageMode, setStorageMode] = useState<'loading' | 'db' | 'fallback'>('loading');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  // Upsert form (strictly anonymized code — zero PII)
  const [schoolCode, setSchoolCode] = useState('SCH02');
  const [studentCode, setStudentCode] = useState('SCH02-M1-01');
  const [gradeLevel, setGradeLevel] = useState<'M1' | 'M2' | 'M3'>('M1');
  const [preTestInput, setPreTestInput] = useState('');
  const [currentStageInput, setCurrentStageInput] = useState('1');
  const [checkpointStage, setCheckpointStage] = useState<(typeof CHECKPOINT_KEYS)[number]>('10');
  const [checkpointScoreInput, setCheckpointScoreInput] = useState('');

  const loadSummary = useCallback(async (year: string) => {
    setError('');
    try {
      const res = await fetch(`/api/network/summary?academicYear=${encodeURIComponent(year)}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'โหลดข้อมูลสรุปโหมด B ไม่สำเร็จ');
      }
      setRows((data.rows ?? []) as NetworkSummaryRow[]);
      setStats((data.stats ?? EMPTY_STATS) as NetworkSummaryStats);
      setStorageMode(data.storageMode === 'db' ? 'db' : 'fallback');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการโหลด');
      setStorageMode('fallback');
    }
  }, []);

  useEffect(() => {
    loadSummary(academicYear);
  }, [academicYear, loadSummary]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    try {
      const trimmedPre = preTestInput.trim();
      const preTestScore = trimmedPre === '' ? null : Number(trimmedPre);
      const currentStage = Number(currentStageInput);
      const trimmedCp = checkpointScoreInput.trim();
      const checkpointScores: Record<string, number> = {};
      if (trimmedCp !== '') {
        checkpointScores[checkpointStage] = Number(trimmedCp);
      }

      // Preserve existing checkpoints when updating same student code
      const existing = rows.find((r) => r.studentCode === studentCode.trim().toUpperCase());
      const mergedCheckpoints = {
        ...(existing?.checkpointScores ?? {}),
        ...checkpointScores,
      };

      const res = await fetch('/api/network/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolCode: schoolCode.trim().toUpperCase(),
          studentCode: studentCode.trim().toUpperCase(),
          gradeLevel,
          academicYear,
          preTestScore,
          currentStage,
          checkpointScores: mergedCheckpoints,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'บันทึกข้อมูลไม่สำเร็จ');
      }
      if (data.persisted === false && data.reason === 'migration_pending') {
        setStorageMode('fallback');
        setNotice('ยังไม่พบตาราง network_student_summary ในฐานข้อมูล — กรุณารัน SQL migration ก่อนบันทึกจริง');
      } else {
        setNotice(`บันทึกรหัสย่อ ${studentCode.trim().toUpperCase()} สำเร็จ (1 แถว/คน • ไม่มี PII)`);
        setPreTestInput('');
        setCheckpointScoreInput('');
        await loadSummary(academicYear);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, code: string) => {
    setError('');
    try {
      const res = await fetch(`/api/network/summary?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'ลบรายการไม่สำเร็จ');
      }
      setNotice(`ลบรหัสย่อ ${code} แล้ว`);
      await loadSummary(academicYear);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ลบรายการไม่สำเร็จ');
    }
  };

  const handleExportCsv = () => {
    const csv = buildNetworkSummaryCsv(rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vj_network_summary_${academicYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-label="รายงานสรุปโรงเรียนเครือข่าย โหมด B"
      className="bg-slate-900/90 border border-emerald-500/35 rounded-3xl p-5 sm:p-6 space-y-5 shadow-xl"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              โหมด B • สรุปพัฒนาการ 1 แถว/รหัสย่อ (0 PII)
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                storageMode === 'db'
                  ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                  : 'bg-amber-500/15 border-amber-400/35 text-amber-200'
              }`}
            >
              <Database className="w-3 h-3" aria-hidden="true" />
              {storageMode === 'db'
                ? 'เชื่อมต่อตาราง network_student_summary แล้ว'
                : storageMode === 'loading'
                  ? 'กำลังตรวจสอบตาราง...'
                  : 'รอรัน SQL migration'}
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-white">
            สรุปรายงานขยายผลรายปี (ไม่เก็บชื่อจริง • ไม่เก็บ Log รายคำ)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            ใช้รหัสย่อ เช่น <code className="px-1.5 py-0.5 rounded bg-slate-950 text-emerald-300">SCH02-M1-01</code> เพื่อเก็บเฉพาะ Pre-Test, ด่านปัจจุบัน และคะแนน Checkpoint สำหรับรายงานผลระดับเครือข่าย (เว้นว่าง = Missing Data ไม่แปลงเป็น 0)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            ปีการศึกษา
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="w-20 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-bold text-white text-center"
            />
          </label>
          <button
            type="button"
            disabled={rows.length === 0}
            onClick={handleExportCsv}
            className="min-h-10 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export CSV (แยก Missing)</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5">
          <div className="text-[11px] text-slate-400">จำนวนรหัสย่อ</div>
          <div className="text-2xl font-black text-white tabular-nums">{stats.totalStudents}</div>
        </div>
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5">
          <div className="text-[11px] text-slate-400">
            เฉลี่ย Pre-Test (Missing {stats.preTestMissingCount})
          </div>
          <div className="text-2xl font-black text-sky-300 tabular-nums">
            {stats.avgPreTest !== null ? `${stats.avgPreTest}%` : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5">
          <div className="text-[11px] text-slate-400">ด่านเฉลี่ย (เต็ม 100)</div>
          <div className="text-2xl font-black text-amber-300 tabular-nums">
            {stats.avgCurrentStage !== null ? stats.avgCurrentStage : '—'}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5">
          <div className="text-[11px] text-slate-400">
            เฉลี่ย Checkpoint ล่าสุด ({stats.checkpointReportedCount} คน)
          </div>
          <div className="text-2xl font-black text-emerald-300 tabular-nums">
            {stats.avgLatestCheckpoint !== null ? `${stats.avgLatestCheckpoint}%` : '—'}
          </div>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-rose-500/15 border border-rose-400/40 px-3.5 py-2.5 text-xs font-bold text-rose-200">
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-3.5 py-2.5 text-xs font-bold text-emerald-200 inline-flex items-center gap-1.5 w-full">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {/* Upsert 1-row form */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-slate-950/90 border border-slate-800 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-end"
      >
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">รหัสโรงเรียน</label>
          <input
            type="text"
            required
            value={schoolCode}
            onChange={(e) => setSchoolCode(e.target.value.toUpperCase())}
            placeholder="SCH02"
            className="w-full min-h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">รหัสย่อนักเรียน (ไม่ใส่ชื่อ)</label>
          <input
            type="text"
            required
            value={studentCode}
            onChange={(e) => setStudentCode(e.target.value.toUpperCase())}
            placeholder="SCH02-M1-01"
            className="w-full min-h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">ชั้นเรียน</label>
          <select
            value={gradeLevel}
            onChange={(e) => setGradeLevel(e.target.value as 'M1' | 'M2' | 'M3')}
            className="w-full min-h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          >
            <option value="M1">ม.1</option>
            <option value="M2">ม.2</option>
            <option value="M3">ม.3</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">Pre-Test % (เว้น=Missing)</label>
          <input
            type="number"
            min={0}
            max={100}
            value={preTestInput}
            onChange={(e) => setPreTestInput(e.target.value)}
            placeholder="เช่น 45"
            className="w-full min-h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">ด่านปัจจุบัน (1–100)</label>
          <input
            type="number"
            min={1}
            max={100}
            required
            value={currentStageInput}
            onChange={(e) => setCurrentStageInput(e.target.value)}
            className="w-full min-h-10 px-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-slate-400 mb-1">Checkpoint / คะแนน%</label>
          <div className="flex gap-1.5">
            <select
              value={checkpointStage}
              onChange={(e) => setCheckpointStage(e.target.value as (typeof CHECKPOINT_KEYS)[number])}
              className="w-16 min-h-10 px-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
            >
              {CHECKPOINT_KEYS.map((k) => (
                <option key={k} value={k}>
                  ด.{k}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={0}
              max={100}
              value={checkpointScoreInput}
              onChange={(e) => setCheckpointScoreInput(e.target.value)}
              placeholder="%"
              className="flex-1 min-w-0 min-h-10 px-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-white"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="min-h-10 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{saving ? 'กำลังบันทึก...' : 'บันทึก/อัปเดต'}</span>
        </button>
      </form>

      {/* Summary table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
            <tr>
              <th className="px-3.5 py-2.5 font-bold">รหัสย่อ</th>
              <th className="px-3.5 py-2.5 font-bold">ชั้น</th>
              <th className="px-3.5 py-2.5 font-bold text-right">Pre-Test</th>
              <th className="px-3.5 py-2.5 font-bold text-right">ด่านปัจจุบัน</th>
              <th className="px-3.5 py-2.5 font-bold">Checkpoint Scores</th>
              <th className="px-3.5 py-2.5 font-bold text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 bg-slate-900/50">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                  ยังไม่มีข้อมูลรหัสย่อในปีการศึกษา {academicYear}
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40">
                  <td className="px-3.5 py-2.5 font-mono font-bold text-white">{r.studentCode}</td>
                  <td className="px-3.5 py-2.5 text-slate-300">
                    {r.gradeLevel === 'M1' ? 'ม.1' : r.gradeLevel === 'M2' ? 'ม.2' : 'ม.3'}
                  </td>
                  <td className="px-3.5 py-2.5 text-right tabular-nums text-sky-300">
                    {r.preTestScore !== null ? `${r.preTestScore}%` : <span className="text-slate-500">Missing</span>}
                  </td>
                  <td className="px-3.5 py-2.5 text-right tabular-nums text-amber-300 font-bold">
                    {r.currentStage}/100
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-300">
                    {Object.keys(r.checkpointScores).length === 0 ? (
                      <span className="text-slate-500">—</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(r.checkpointScores).map(([k, v]) => (
                          <span
                            key={k}
                            className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-[10px] font-bold tabular-nums"
                          >
                            ด.{k}: {v}%
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-3.5 py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(r.id, r.studentCode)}
                      aria-label={`ลบ ${r.studentCode}`}
                      className="min-h-8 min-w-8 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 inline-flex items-center justify-center cursor-pointer transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
