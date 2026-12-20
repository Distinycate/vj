'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { toast } from 'sonner';
import TermOneReport from './TermOneReport';
import CampaignArchiveReport from './CampaignArchiveReport';
import {
  Download,
  Search,
  RefreshCw,
  FileSpreadsheet,
  TrendingUp,
  Users,
  Target,
  AlertCircle,
  BookOpen,
} from 'lucide-react';

interface TermArchiveTabProps {
  classrooms: any[];
}

export default function TermArchiveTab({ classrooms }: TermArchiveTabProps) {
  const [showTermOne, setShowTermOne] = useState(true);
  const [selectedTerm, setSelectedTerm] = useState<string>('2568-T2');
  const [selectedClassroom, setSelectedClassroom] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const loadTermStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      let url = `/api/admin/students?includeInactive=true`;
      if (selectedTerm && selectedTerm !== 'all') {
        url += `&academicYear=${encodeURIComponent(selectedTerm)}`;
      }
      if (selectedClassroom) {
        url += `&classroomId=${encodeURIComponent(selectedClassroom)}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error('โหลดข้อมูลนักเรียนประจำภาคเรียนไม่สำเร็จ');
      const json = await res.json();
      if (json.success) {
        setStudents(json.students || []);
      } else {
        throw new Error(json.error || 'เกิดข้อผิดพลาดในการโหลดข้อมูล');
      }
    } catch (err: any) {
      console.error('Failed to load term students:', err);
      setError(err.message || 'ไม่สามารถโหลดข้อมูลได้');
    } finally {
      setLoading(false);
    }
  }, [selectedTerm, selectedClassroom]);

  useEffect(() => {
    if (!showTermOne) loadTermStudents();
  }, [loadTermStudents, showTermOne]);

  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    const q = searchQuery.toLowerCase().trim();
    return students.filter((s) => {
      const name = (s.student_name || '').toLowerCase();
      const code = (s.student_id || '').toLowerCase();
      const username = (s.username || '').toLowerCase();
      return name.includes(q) || code.includes(q) || username.includes(q);
    });
  }, [students, searchQuery]);

  // Keep missing data explicitly as null — NEVER coerce missing scores to 0!
  const academicRows = useMemo(() => {
    return filteredStudents.map((s) => {
      const lp = s.learning_paths || {};
      const an = s.analytics_summary || {};
      const ev = s.assessmentEvidence || {};
      const pretestScore: number | null =
        ev.preScore ?? (an.pretest_score !== null && an.pretest_score !== undefined ? Number(an.pretest_score) : null);
      const posttestScore: number | null =
        ev.postScore ?? (an.posttest_score !== null && an.posttest_score !== undefined ? Number(an.posttest_score) : null);
      const accuracy: number | null =
        an.success_rate !== null && an.success_rate !== undefined ? Number(an.success_rate) : null;
      const learningGain: number | null =
        an.normalized_gain !== null && an.normalized_gain !== undefined
          ? Number(an.normalized_gain)
          : an.learning_gain !== null && an.learning_gain !== undefined
            ? Number(an.learning_gain)
            : null;
      return {
        ...s,
        academic: {
          currentStage: lp.current_stage ?? 1,
          pretestScore,
          posttestScore,
          accuracy,
          learningGain,
          attempts: an.attempt_count ?? 0,
        },
      };
    });
  }, [filteredStudents]);

  const metrics = useMemo(() => {
    const preVals = academicRows.map((r) => r.academic.pretestScore).filter((v): v is number => v !== null);
    const postVals = academicRows.map((r) => r.academic.posttestScore).filter((v): v is number => v !== null);
    const accVals = academicRows.map((r) => r.academic.accuracy).filter((v): v is number => v !== null);
    const gainVals = academicRows.map((r) => r.academic.learningGain).filter((v): v is number => v !== null);
    const avg = (arr: number[]) => (arr.length > 0 ? Number((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1)) : null);
    return {
      total: academicRows.length,
      preCount: preVals.length,
      postCount: postVals.length,
      avgPre: avg(preVals),
      avgPost: avg(postVals),
      avgGain: avg(gainVals),
      avgAcc: avg(accVals),
    };
  }, [academicRows]);

  const handleExportAcademicCSV = () => {
    if (!academicRows.length) {
      toast.error('ไม่มีข้อมูลสำหรับส่งออก');
      return;
    }

    const headers = [
      'ลำดับ',
      'รหัสประจำตัวนักเรียน',
      'ชื่อ-สกุล',
      'ระดับชั้น/ห้อง',
      'ภาคเรียน',
      'สถานะ',
      'คะแนน Pre-test (ว่าง=Missing)',
      'คะแนน Post-test (ว่าง=Missing)',
      'Normalized Gain (ว่าง=Missing)',
      'ความแม่นยำ Accuracy % (ว่าง=Missing)',
      'ด่านปัจจุบัน',
      'จำนวนครั้งที่ทำ (Attempts)',
    ];

    const rows = academicRows.map((r, idx) => [
      idx + 1,
      r.student_id || r.username || '-',
      r.student_name || 'ไม่ระบุชื่อ',
      r.classrooms?.class_name || 'ไม่ระบุ',
      r.academic_year || selectedTerm,
      r.is_active ? 'กำลังศึกษา' : 'คลังย้อนหลัง',
      r.academic.pretestScore === null ? '' : r.academic.pretestScore,
      r.academic.posttestScore === null ? '' : r.academic.posttestScore,
      r.academic.learningGain === null ? '' : r.academic.learningGain,
      r.academic.accuracy === null ? '' : r.academic.accuracy,
      r.academic.currentStage,
      r.academic.attempts,
    ]);

    const csvContent =
      '\uFEFF' +
      [headers.join(','), ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `VJ_Academic_Evidence_${selectedTerm}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    toast.success('ส่งออกหลักฐานเชิงวิชาการแล้ว (แยก Missing Data ออกจาก 0)');
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Toggle */}
      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>คลังผลย้อนหลังและหลักฐานเชิงวิชาการ</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            ส่งออกข้อมูลวิชาการและผล Pre-Test / Post-Test สำหรับงานวิจัย โดยแยก Missing Data ออกจากคะแนน 0 อย่างเคร่งครัด
            (ตัดการให้คะแนนคุณลักษณะ 1–2–3 อัตโนมัติออกแล้ว)
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowTermOne(true)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              showTermOne ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            สรุปเทอม 1 &amp; Archive
          </button>
          <button
            type="button"
            onClick={() => setShowTermOne(false)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
              !showTermOne ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            ตารางข้อมูลวิจัยรายคน
          </button>
        </div>
      </div>

      {showTermOne ? (
        <div className="space-y-6">
          <TermOneReport classrooms={classrooms} />
          <CampaignArchiveReport />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Filters */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-sm font-semibold"
            >
              <option value="2569-T2">2569 ภาคเรียนที่ 2</option>
              <option value="2568-T2">2568 ภาคเรียนที่ 2</option>
              <option value="all">ทุกภาคเรียน</option>
            </select>

            <select
              value={selectedClassroom}
              onChange={(e) => setSelectedClassroom(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-sm font-semibold"
            >
              <option value="">ทุกห้องเรียน</option>
              {classrooms.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.class_name}
                </option>
              ))}
            </select>

            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อหรือรหัสนักเรียน..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
              />
            </div>

            <button
              type="button"
              onClick={loadTermStudents}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              รีเฟรช
            </button>

            <button
              type="button"
              onClick={handleExportAcademicCSV}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Export หลักฐานเชิงวิชาการ (.csv)
            </button>
          </div>

          {/* KPI Summary (Missing != 0) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Users className="w-4 h-4 text-sky-400" /> นักเรียนทั้งหมด
              </div>
              <div className="text-2xl font-bold text-white mt-1">{metrics.total} คน</div>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Target className="w-4 h-4 text-amber-400" /> เฉลี่ย Pre-Test (n={metrics.preCount})
              </div>
              <div className="text-2xl font-bold text-amber-300 mt-1">
                {metrics.avgPre === null ? 'ไม่มีข้อมูล' : metrics.avgPre}
              </div>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> เฉลี่ย Post-Test (n={metrics.postCount})
              </div>
              <div className="text-2xl font-bold text-emerald-300 mt-1">
                {metrics.avgPost === null ? 'ไม่มีข้อมูล' : metrics.avgPost}
              </div>
            </div>
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <TrendingUp className="w-4 h-4 text-indigo-400" /> Normalized Gain เฉลี่ย
              </div>
              <div className="text-2xl font-bold text-indigo-300 mt-1">
                {metrics.avgGain === null ? 'ไม่มีข้อมูล' : metrics.avgGain}
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Academic Evidence Table */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 text-xs">
                    <th className="py-3 px-4">รหัส</th>
                    <th className="py-3 px-4">ชื่อ-สกุล</th>
                    <th className="py-3 px-3">ห้อง</th>
                    <th className="py-3 px-3 text-center">ด่าน</th>
                    <th className="py-3 px-3 text-center">Pre-Test</th>
                    <th className="py-3 px-3 text-center">Post-Test</th>
                    <th className="py-3 px-3 text-center">Accuracy</th>
                    <th className="py-3 px-3 text-center">Gain</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {loading ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-slate-400">
                        กำลังโหลดข้อมูลหลักฐานเชิงวิชาการ...
                      </td>
                    </tr>
                  ) : academicRows.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-slate-500">
                        ไม่พบข้อมูลนักเรียนตามเงื่อนไขที่เลือก
                      </td>
                    </tr>
                  ) : (
                    academicRows.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-800/30">
                        <td className="py-2.5 px-4 font-mono text-xs text-slate-300">{r.student_id || r.username || '-'}</td>
                        <td className="py-2.5 px-4 font-semibold text-white">{r.student_name}</td>
                        <td className="py-2.5 px-3 text-xs text-slate-400">{r.classrooms?.class_name || '-'}</td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs text-sky-300">{r.academic.currentStage}</td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs">
                          {r.academic.pretestScore === null ? (
                            <span className="text-slate-500">Missing</span>
                          ) : (
                            <span className="text-amber-300 font-bold">{r.academic.pretestScore}</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs">
                          {r.academic.posttestScore === null ? (
                            <span className="text-slate-500">Missing</span>
                          ) : (
                            <span className="text-emerald-300 font-bold">{r.academic.posttestScore}</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs">
                          {r.academic.accuracy === null ? (
                            <span className="text-slate-500">Missing</span>
                          ) : (
                            <span className="text-slate-200">{r.academic.accuracy}%</span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-xs">
                          {r.academic.learningGain === null ? (
                            <span className="text-slate-500">Missing</span>
                          ) : (
                            <span className="text-indigo-300 font-bold">{r.academic.learningGain}</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
