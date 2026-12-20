'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, BarChart3, CheckCircle2, ClipboardList, Gift, Home,
  LogOut, MinusCircle, Package, RefreshCw, Search, ShieldAlert, Sparkles,
  Ticket, Trash2, UserRound, X, Award, BookOpen, Copy, Printer, Check, Filter, Compass, FileText
} from 'lucide-react';
import { supabase } from '@/utils/supabase/client';
import {
  adjustStudentCoins, adjustStudentTickets, BehaviorCategory, removeStudentCard,
} from '@/utils/cardBattle';
import CardWorkflowPanel from './CardWorkflowPanel';

type CardPageTab = 'overview' | 'cards' | 'behavior' | 'workflow' | 'history';

interface StudentSummary {
  id: string;
  student_id: string;
  student_name: string;
  classroom_id: string;
  currentStage: number;
  tickets: number;
  coins: number;
  currentCards: number;
  reservedCards: number;
  cardsReceived: number;
  ticketsAwarded: number;
  ticketsRemoved: number;
  cardsRemoved: number;
  coinsAwarded: number;
  coinsRemoved: number;
  volunteerActions: number;
  responsibilityActions: number;
  disciplineActions: number;
  positiveActions: number;
  ruleViolations: number;
  pretestScore?: number;
  posttestScore?: number;
  accuracy?: number;
  learningGain?: number;
}

const BEHAVIOR_CATEGORIES: Array<{ value: BehaviorCategory; label: string }> = [
  { value: 'POSITIVE_BEHAVIOR', label: 'ความประพฤติเชิงบวก / ซื่อสัตย์' },
  { value: 'RESPONSIBILITY', label: 'ความรับผิดชอบ / มุ่งมั่นทำงาน' },
  { value: 'VOLUNTEER', label: 'จิตอาสา / ช่วยเหลือส่วนรวม' },
  { value: 'DISCIPLINE', label: 'วินัย / เคารพกฎกติกา' },
  { value: 'RULE_VIOLATION', label: 'ไม่ปฏิบัติตามข้อตกลง' },
  { value: 'OTHER', label: 'ใฝ่เรียนรู้ / อื่น ๆ' },
];

const QUICK_REASONS = {
  POSITIVE: [
    { text: '[ใฝ่เรียนรู้] ตั้งใจฝึกศัพท์', category: 'POSITIVE_BEHAVIOR' },
    { text: '[มุ่งมั่น] ส่งงานตรงเวลา', category: 'RESPONSIBILITY' },
    { text: '[มีวินัย] เข้าเรียนตรงเวลา', category: 'DISCIPLINE' },
    { text: '[จิตอาสา] ช่วยเหลือเพื่อน', category: 'VOLUNTEER' },
    { text: '[ซื่อสัตย์] ซื่อสัตย์ในการเล่น', category: 'POSITIVE_BEHAVIOR' },
    { text: '[พอเพียง] ดูแลของส่วนรวม', category: 'RESPONSIBILITY' },
    { text: '[รักไทย] มีสัมมาคารวะ', category: 'POSITIVE_BEHAVIOR' },
    { text: '[รักชาติ] ร่วมกิจกรรมสม่ำเสมอ', category: 'POSITIVE_BEHAVIOR' },
  ],
  NEGATIVE: [
    { text: '[ควรติดตาม] ส่งงานช้า', category: 'RESPONSIBILITY' },
    { text: '[ควรติดตาม] คุยรบกวนในห้อง', category: 'DISCIPLINE' },
    { text: '[ควรติดตาม] ไม่ทำเวร/ขาดความรับผิดชอบ', category: 'RULE_VIOLATION' },
  ]
} as const;

function categoryLabel(value: string) {
  return BEHAVIOR_CATEGORIES.find((category) => category.value === value)?.label || 'อื่น ๆ';
}

function getRelationObject(value: any) {
  return Array.isArray(value) ? value[0] : value;
}

export default function CardManagementDashboard({
  teacher,
  embeddedInAdmin = false,
}: {
  teacher: any;
  embeddedInAdmin?: boolean;
}) {
  const [tab, setTab] = useState<CardPageTab>('overview');
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [classroomId, setClassroomId] = useState('');
  const [students, setStudents] = useState<StudentSummary[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [allCards, setAllCards] = useState<any[]>([]);
  const [actions, setActions] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<StudentSummary | null>(null);
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [behaviorFilter, setBehaviorFilter] = useState<'ALL' | 'POSITIVE' | 'ATTENTION'>('ALL');
  const [copiedNotification, setCopiedNotification] = useState('');
  
  // Custom teacher score overrides for P.P.5 (studentId -> record of scores)

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [reason, setReason] = useState('');
  const [ticketAmount, setTicketAmount] = useState(1);
  const [coinAmount, setCoinAmount] = useState(100);
  const [behaviorCategory, setBehaviorCategory] = useState<BehaviorCategory>('POSITIVE_BEHAVIOR');
  const [teacherMessage, setTeacherMessage] = useState('');
  const [bulkCardId, setBulkCardId] = useState('');
  const [bulkCardAmount, setBulkCardAmount] = useState(1);

  useEffect(() => {
    async function loadClassrooms() {
      const cardsResult = supabase
        .from('cards')
        .select('id, card_code, name, description, rarity, effect_type, image_url, drop_weight, is_active, target_scope')
        .order('rarity', { ascending: false })
        .order('name');
      let query = supabase.from('classrooms').select('id, class_name').order('class_name');
      if (teacher.role === 'TEACHER') query = query.eq('teacher_id', teacher.id);
      const [{ data, error }, { data: cardsData, error: cardsError }] = await Promise.all([query, cardsResult]);
      if (error || cardsError) {
        setMessage(error?.message || cardsError?.message || 'โหลดข้อมูลเริ่มต้นไม่สำเร็จ');
        setLoading(false);
        return;
      }
      const validClasses = (data || []).filter(
        (c: any) =>
          (c.class_name.includes('ม.1') || c.class_name.includes('ม.2') || c.class_name.includes('ม.3')) &&
          !c.class_name.includes('ทดลอง')
      );
      const finalClasses = validClasses.length > 0 ? validClasses : (data || []);
      setAllCards(cardsData || []);
      setClassrooms(finalClasses);
      if (finalClasses[0]) setClassroomId(finalClasses[0].id);
      else setLoading(false);
    }
    loadClassrooms();
  }, [teacher]);

  const loadData = useCallback(async () => {
    if (!classroomId) return;
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch(`/api/admin/cards?classroomId=${classroomId}`);
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || 'Failed to load card management data');
      }
      const data = await res.json();
      const rawStudents = data.students || [];
      if (rawStudents.length === 0) {
        setStudents([]);
        setInventory([]);
        setActions([]);
        setLoading(false);
        return;
      }

      const inventoryRows = data.inventory || [];
      const pullRows = data.pulls || [];
      const actionRows = data.actions || [];
      setInventory(inventoryRows);
      setActions(actionRows);

      setStudents(rawStudents.map((student: any) => {
        const studentInventory = inventoryRows.filter((row: any) => row.student_id === student.id);
        const studentActions = actionRows.filter((action: any) => action.student_id === student.id);
        const countCategory = (cat: string) => studentActions.filter((a: any) => (a.behavior_category || a.category) === cat).length;
        const sumAction = (type: string) => studentActions
          .filter((action: any) => action.action_type === type)
          .reduce((sum: number, action: any) => sum + Number(action.amount || 0), 0);
        
        const stats = getRelationObject(student.analytics_summary);
        const lp = getRelationObject(student.learning_paths);

        return {
          ...student,
          currentStage: lp?.current_stage || 1,
          tickets: lp?.free_pull_tickets || 0,
          coins: lp?.coins || 0,
          currentCards: studentInventory.reduce((sum: number, row: any) => sum + Number(row.quantity || 0), 0),
          reservedCards: studentInventory.reduce((sum: number, row: any) => sum + Number(row.reserved_quantity || 0), 0),
          cardsReceived: pullRows.filter((pull: any) => pull.student_id === student.id).length,
          ticketsAwarded: sumAction('TICKET_AWARD'),
          ticketsRemoved: sumAction('TICKET_REMOVAL'),
          cardsRemoved: sumAction('CARD_REMOVAL'),
          coinsAwarded: sumAction('COIN_AWARD'),
          coinsRemoved: sumAction('COIN_REMOVAL'),
          volunteerActions: countCategory('VOLUNTEER'),
          responsibilityActions: countCategory('RESPONSIBILITY'),
          disciplineActions: countCategory('DISCIPLINE'),
          positiveActions: countCategory('POSITIVE_BEHAVIOR'),
          ruleViolations: countCategory('RULE_VIOLATION'),
          pretestScore: stats?.pretest_score || 0,
          posttestScore: stats?.posttest_score || 0,
          accuracy: stats?.success_rate || 0,
          learningGain: stats?.normalized_gain || stats?.learning_gain || 0,
          worksheetsCompleted: stats?.worksheets_completed || 0,
          worksheetAccuracy: stats?.worksheet_accuracy || 0,
        };
      }));
      setLoading(false);
    } catch (err: any) {
      setMessage(err.message || 'Failed to load');
      setLoading(false);
    }
  }, [classroomId]);

  useEffect(() => {
    loadData();
  }, [loadData]);


  const filteredStudents = useMemo(() => {
    let list = students;
    if (search.trim()) {
      const keyword = search.trim().toLocaleLowerCase('th');
      list = list.filter((s) =>
        s.student_name.toLocaleLowerCase('th').includes(keyword) ||
        s.student_id.toLocaleLowerCase('th').includes(keyword)
      );
    }
    if (behaviorFilter === 'POSITIVE') {
      list = list.filter((s) => (s.ticketsAwarded + s.coinsAwarded) >= (s.ticketsRemoved + s.cardsRemoved + s.coinsRemoved));
    } else if (behaviorFilter === 'ATTENTION') {
      list = list.filter((s) => (s.ticketsRemoved + s.cardsRemoved + s.coinsRemoved) >= 1);
    }
    return list;
  }, [search, behaviorFilter, students]);

  async function adjustTickets(direction: 1 | -1, overrideAmount?: number) {
    const amountToUse = overrideAmount || ticketAmount;
    if (!selectedStudent || !reason.trim() || amountToUse < 1 || busy) return;
    setBusy(true);
    try {
      await adjustStudentTickets(
        teacher.id,
        selectedStudent.id,
        direction * amountToUse,
        reason.trim(),
        behaviorCategory,
      );
      setReason('');
      setMessage(direction > 0 ? `มอบตั๋ว +${amountToUse} ใบ สำเร็จ` : `หักตั๋ว -${amountToUse} ใบ สำเร็จ`);
      await loadData();
      setSelectedStudent(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'ปรับตั๋วไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  }

  async function adjustCoins(direction: 1 | -1, overrideAmount?: number) {
    const amountToUse = overrideAmount || coinAmount;
    if (!selectedStudent || !reason.trim() || amountToUse < 1 || busy) return;
    setBusy(true);
    try {
      await adjustStudentCoins(
        teacher.id,
        selectedStudent.id,
        direction * amountToUse,
        reason.trim(),
        behaviorCategory,
      );
      setReason('');
      setMessage(direction > 0 ? `มอบเหรียญ +${amountToUse} 🪙 สำเร็จ` : `หักเหรียญ -${amountToUse} 🪙 สำเร็จ`);
      await loadData();
      setSelectedStudent(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'ปรับเหรียญไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  }

  async function adjustBulkTickets(direction: 1 | -1) {
    if (selectedStudentIds.size === 0 || !reason.trim() || ticketAmount < 1 || busy) return;
    setBusy(true);
    try {
      const studentIdList = Array.from(selectedStudentIds);
      await Promise.all(
        studentIdList.map((sId) =>
          adjustStudentTickets(
            teacher.id,
            sId,
            direction * ticketAmount,
            reason.trim(),
            behaviorCategory,
          )
        )
      );
      setReason('');
      setMessage(direction > 0 ? `มอบตั๋ว +${ticketAmount} ใบ ให้นักเรียน ${studentIdList.length} คน เรียบร้อยแล้ว` : `หักตั๋ว -${ticketAmount} ใบ จากนักเรียน ${studentIdList.length} คน เรียบร้อยแล้ว`);
      setSelectedStudentIds(new Set());
      setIsBulkModalOpen(false);
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'ดำเนินการไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  }

  async function adjustBulkCoins(direction: 1 | -1) {
    if (selectedStudentIds.size === 0 || !reason.trim() || coinAmount < 1 || busy) return;
    setBusy(true);
    try {
      const studentIdList = Array.from(selectedStudentIds);
      await Promise.all(
        studentIdList.map((sId) =>
          adjustStudentCoins(
            teacher.id,
            sId,
            direction * coinAmount,
            reason.trim(),
            behaviorCategory,
          )
        )
      );
      setReason('');
      setMessage(direction > 0 ? `มอบเหรียญ +${coinAmount} 🪙 ให้นักเรียน ${studentIdList.length} คน เรียบร้อยแล้ว` : `หักเหรียญ -${coinAmount} 🪙 จากนักเรียน ${studentIdList.length} คน เรียบร้อยแล้ว`);
      setSelectedStudentIds(new Set());
      setIsBulkModalOpen(false);
      await loadData();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'ดำเนินการไม่สำเร็จ');
    } finally {
      setBusy(false);
    }
  }

  const toggleSelectStudent = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedStudentIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAllFilteredStudents = () => {
    if (selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0) {
      setSelectedStudentIds(new Set());
    } else {
      setSelectedStudentIds(new Set(filteredStudents.map((s) => s.id)));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-3xl gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center">
              <Ticket className="w-6 h-6 text-fuchsia-400" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Teacher Card & P.P.5 Dashboard</h1>
              <p className="text-slate-400 text-xs">ครูผู้สอน: {teacher.name} • จัดการการ์ด ตั๋วรางวัล และกิจกรรมห้องเรียน (แยกขาดจากคะแนนสอบวิจัย)</p>
            </div>
          </div>
          {!embeddedInAdmin && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => { localStorage.removeItem('vocab_journey_card_teacher'); window.location.href = '/'; }}
                className="px-5 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold rounded-xl flex items-center gap-2 text-sm transition"
              >
                <LogOut className="w-4 h-4" /> ออกจากระบบ
              </button>
            </div>
          )}
        </header>

        {/* Classroom Selector & Search Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
          <div className="flex-1 flex gap-3">
            <select
              value={classroomId}
              onChange={(e) => setClassroomId(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-white font-bold rounded-xl px-4 py-2.5 text-sm focus:border-fuchsia-500 focus:outline-none"
            >
              {classrooms.map((c) => (
                <option key={c.id} value={c.id}>{c.class_name}</option>
              ))}
            </select>
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="ค้นหาชื่อหรือรหัสนักเรียน..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-fuchsia-500"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => loadData()}
              disabled={loading}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs flex items-center gap-2 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> รีเฟรช
            </button>
          </div>
        </div>

        {/* Success / Info Alerts */}
        {copiedNotification && (
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-2xl text-sm flex items-center gap-2 font-bold animate-pulse">
            <Check className="w-5 h-5" /> {copiedNotification}
          </div>
        )}
        {message && (
          <div className="bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-300 px-4 py-3 rounded-2xl text-sm font-bold flex items-center justify-between">
            <span>{message}</span>
            <button onClick={() => setMessage('')}><X className="w-4 h-4" /></button>
          </div>
        )}


        {/* Dashboard Main Tabs */}
        <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setTab('overview')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
              tab === 'overview' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Ticket className="w-4 h-4" /> แจกตั๋ว & เหรียญ
          </button>
          <button
            onClick={() => setTab('cards')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
              tab === 'cards' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" /> คลังการ์ด
          </button>
          <button
            onClick={() => setTab('behavior')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
              tab === 'behavior' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> สถิติเชิงบวก vs ควรติดตาม
          </button>
          <button
            onClick={() => setTab('workflow')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
              tab === 'workflow' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ClipboardList className="w-4 h-4" /> คำขอใช้การ์ด
          </button>
          <button
            onClick={() => setTab('history')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition ${
              tab === 'history' ? 'bg-fuchsia-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> ประวัติการแจกตั๋ว/เหรียญ
          </button>
        </div>

        {/* Tab: Cards Catalog */}
        {tab === 'cards' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-black text-white mb-2">รายการการ์ดทั้งหมดในระบบ</h3>
            <p className="text-xs text-slate-400 mb-6">ภาพรวมการ์ด ความหายาก และน้ำหนักการสุ่ม</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allCards.map((card) => (
                <div key={card.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-sm">{card.name}</h4>
                      <p className="text-xs text-slate-400">{card.card_code}</p>
                    </div>
                    <span className="px-2 py-0.5 bg-fuchsia-500/20 text-fuchsia-300 rounded text-[10px] font-bold">{card.rarity}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">{card.description || 'ไม่มีคำอธิบาย'}</p>
                  <div className="text-[11px] text-indigo-300 mt-3 flex justify-between border-t border-slate-800 pt-2">
                    <span>เป้าหมาย: {card.effect_type === 'ATTACK' ? 'ข้ามห้อง/ทั้งโรงเรียน' : 'ตนเอง/เพื่อน'}</span>
                    <span>Drop weight: {card.drop_weight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Overview (Give Tickets / Coins & Quick Actions) */}
        {tab === 'overview' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <h3 className="text-lg font-black text-white">รายชื่อนักเรียนและยอดคงเหลือ</h3>
                <p className="text-xs text-slate-400">คลิกที่นักเรียนเพื่อมอบ/หักตั๋วหรือเหรียญ หรือติ๊กเลือกหลายคนเพื่อจัดการพร้อมกัน</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={selectAllFilteredStudents}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-fuchsia-400" />
                  {selectedStudentIds.size === filteredStudents.length && filteredStudents.length > 0 ? 'ยกเลิกเลือกทั้งหมด' : 'เลือกทุกคนในห้อง'}
                </button>
                <div className="flex gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                  <button onClick={() => setBehaviorFilter('ALL')} className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${behaviorFilter === 'ALL' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}>ทั้งหมด</button>
                  <button onClick={() => setBehaviorFilter('POSITIVE')} className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${behaviorFilter === 'POSITIVE' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'}`}>เชิงบวก</button>
                  <button onClick={() => setBehaviorFilter('ATTENTION')} className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${behaviorFilter === 'ATTENTION' ? 'bg-rose-500/20 text-rose-300' : 'text-slate-400 hover:text-white'}`}>ควรติดตาม</button>
                </div>
              </div>
            </div>

            {/* Bulk Selection Sticky Action Bar */}
            {selectedStudentIds.size > 0 && (
              <div className="bg-gradient-to-r from-fuchsia-950/80 via-slate-900 to-indigo-950/80 border border-fuchsia-500/50 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 shadow-xl animate-in fade-in duration-200">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-fuchsia-500/20 border border-fuchsia-500/40 flex items-center justify-center text-fuchsia-300 font-black text-sm">
                    {selectedStudentIds.size}
                  </span>
                  <span className="text-sm font-bold text-white">
                    เลือกนักเรียนอยู่ {selectedStudentIds.size} คน
                  </span>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setIsBulkModalOpen(true)}
                    className="flex-1 sm:flex-none px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-950/50 transition"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    ⚡ มอบ / หัก ตั๋ว & เหรียญ ({selectedStudentIds.size} คน)
                  </button>
                  <button
                    onClick={() => setSelectedStudentIds(new Set())}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition"
                  >
                    ล้างการเลือก
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredStudents.map((student) => {
                const isSelected = selectedStudentIds.has(student.id);
                return (
                  <div
                    key={student.id}
                    onClick={() => setSelectedStudent(student)}
                    className={`bg-slate-950 border p-4 rounded-2xl cursor-pointer transition flex justify-between items-center group shadow-md relative ${
                      isSelected
                        ? 'border-fuchsia-500 ring-1 ring-fuchsia-500/50 bg-fuchsia-950/20'
                        : 'border-slate-800 hover:border-fuchsia-500/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => toggleSelectStudent(student.id, e)}
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all ${
                          isSelected
                            ? 'bg-fuchsia-500 border-fuchsia-400 text-white shadow-sm'
                            : 'border-slate-700 bg-slate-900/80 hover:border-slate-500 text-transparent'
                        }`}
                        title="เลือกนักเรียนคนนี้เพื่อแจก/หักหลายคน"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                      <div>
                        <div className="font-bold text-white group-hover:text-fuchsia-300 transition text-sm flex items-center gap-1.5">
                          {student.student_name}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 font-mono">{student.student_id}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <div className="text-xs font-black text-amber-300 flex items-center justify-end gap-1">
                          <Ticket className="w-3.5 h-3.5 text-amber-400" /> {student.tickets}
                        </div>
                        <div className="text-[11px] font-bold text-indigo-300 mt-0.5">{student.coins} 🪙</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab: P.P.5 8 Desirable Characteristics Matrix */}

        {/* Tab: Behavior Analytics (Top Positive vs Needs Attention) */}
        {tab === 'behavior' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-black text-white mb-4">สถิติพฤติกรรมเชิงบวก vs พฤติกรรมที่ต้องติดตาม</h3>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {students.map((student) => {
                const studentActions = actions.filter((a) => a.student_id === student.id);
                const positiveActions = studentActions.filter((a) => ['COIN_AWARD', 'TICKET_AWARD'].includes(a.action_type));
                const correctiveActions = studentActions.filter((a) => ['COIN_REMOVAL', 'TICKET_REMOVAL', 'CARD_REMOVAL'].includes(a.action_type));
                return (
                  <div key={student.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-md">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white text-sm">{student.student_name}</h4>
                        <p className="text-[11px] text-slate-500">{student.student_id}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        positiveActions.length >= correctiveActions.length
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'
                      }`}>
                        {positiveActions.length >= correctiveActions.length ? 'เชิงบวกเด่น' : 'ควรติดตาม'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="bg-emerald-500/10 rounded-xl p-2.5 text-center border border-emerald-500/20">
                        <div className="text-[10px] text-emerald-300 font-bold">เชิงบวก</div>
                        <div className="text-xl font-black text-emerald-400">{positiveActions.length} ครั้ง</div>
                      </div>
                      <div className="bg-rose-500/10 rounded-xl p-2.5 text-center border border-rose-500/20">
                        <div className="text-[10px] text-rose-300 font-bold">ควรติดตาม</div>
                        <div className="text-xl font-black text-rose-400">{correctiveActions.length} ครั้ง</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab: Workflow */}
        {tab === 'workflow' && <CardWorkflowPanel teacher={teacher} classroomId={classroomId} />}

        {/* Tab: History */}
        {tab === 'history' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden p-6">
            <h3 className="text-lg font-black text-white mb-2">ประวัติการมอบตั๋วและเหรียญพฤติกรรม</h3>
            <div className="divide-y divide-slate-800">
              {actions.map((action) => (
                <div key={action.id} className="py-3 grid md:grid-cols-[1.3fr_1fr_2fr_auto] gap-3 text-xs">
                  <div>
                    <div className="font-bold text-white">{action.students?.student_name}</div>
                    <div className="text-slate-500 text-[10px]">{new Date(action.created_at).toLocaleString('th-TH')}</div>
                  </div>
                  <div className={['TICKET_AWARD', 'COIN_AWARD'].includes(action.action_type) ? 'text-emerald-300 font-bold' : 'text-rose-300 font-bold'}>
                    {action.action_type === 'COIN_AWARD' ? `+${action.amount} 🪙` :
                     action.action_type === 'COIN_REMOVAL' ? `-${action.amount} 🪙` :
                     action.action_type === 'TICKET_AWARD' ? `+${action.amount} 🎟️` :
                     `-${action.amount} 🎟️`}
                  </div>
                  <div className="text-slate-300">{action.reason}</div>
                  <div className="text-slate-500 font-mono text-[10px]">{action.balance_before} → {action.balance_after}</div>
                </div>
              ))}
              {actions.length === 0 && <div className="p-8 text-center text-slate-500 text-xs">ยังไม่มีประวัติ</div>}
            </div>
          </div>
        )}

        {/* Modal: Give / Deduct Tickets or Coins for Single Student */}
        {selectedStudent && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 overflow-y-auto flex items-center justify-center">
            <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-fuchsia-500/20 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400">
                    <UserRound className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base">{selectedStudent.student_name}</h3>
                    <p className="text-xs text-slate-400 font-mono">
                      {selectedStudent.student_id} • 🎟️ ตั๋วคงเหลือ: <span className="text-amber-400 font-bold">{selectedStudent.tickets}</span> ใบ | 🪙 เหรียญ: <span className="text-indigo-300 font-bold">{selectedStudent.coins}</span>
                    </p>
                  </div>
                </div>
                <button onClick={() => setSelectedStudent(null)} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition">
                  <X className="w-5 h-5 text-slate-300" />
                </button>
              </div>

              {/* Quick Tags 8 Desirable Characteristics (Positive) */}
              <div>
                <label className="text-xs font-bold text-emerald-400 block mb-2">🏷️ เลือกคุณลักษณะ 8 ประการ (เชิงบวก)</label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REASONS.POSITIVE.map((tag) => (
                    <button
                      key={tag.text}
                      type="button"
                      onClick={() => { setReason(tag.text); setBehaviorCategory(tag.category as BehaviorCategory); }}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition ${
                        reason === tag.text ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {tag.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Tags (Negative) */}
              <div>
                <label className="text-xs font-bold text-rose-400 block mb-2">⚠️ หรือเลือกพฤติกรรมที่ควรติดตาม (เชิงลบ)</label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REASONS.NEGATIVE.map((tag) => (
                    <button
                      key={tag.text}
                      type="button"
                      onClick={() => { setReason(tag.text); setBehaviorCategory(tag.category as BehaviorCategory); }}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition ${
                        reason === tag.text ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {tag.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason Input */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  ระบุเหตุผลประกอบ <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="พิมพ์เหตุผลหรือกดเลือกจาก Tag ด้านบน..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              {/* Section 1: Ticket Controls (มอบตั๋ว / หักตั๋ว) */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                    <Ticket className="w-4 h-4 text-amber-400" /> จัดการตั๋วสุ่มการ์ด (Tickets)
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-bold">จำนวน:</span>
                    <input
                      type="number"
                      min={1}
                      max={999}
                      value={ticketAmount}
                      onChange={(e) => setTicketAmount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 px-3 py-1.5 bg-slate-900 border border-amber-500/40 rounded-xl text-center font-black text-amber-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <span className="text-xs text-slate-400 font-bold">ใบ</span>
                  </div>
                </div>

                {/* Ticket Preset Buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 font-semibold mr-1">กดเลือกด่วน:</span>
                  {[1, 2, 3, 5, 10, 20].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTicketAmount(num)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                        ticketAmount === num ? 'bg-amber-500 text-slate-950 shadow-sm' : 'bg-slate-900 border border-slate-800 text-amber-400/80 hover:bg-slate-800'
                      }`}
                    >
                      {num} ใบ
                    </button>
                  ))}
                </div>

                {/* Ticket Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustTickets(1)}
                    className="py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <Ticket className="w-4 h-4" /> + มอบตั๋ว ({ticketAmount} ใบ)
                  </button>
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustTickets(-1)}
                    className="py-2.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 disabled:opacity-40 text-rose-300 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <MinusCircle className="w-4 h-4 text-rose-400" /> - หักตั๋ว ({ticketAmount} ใบ)
                  </button>
                </div>
              </div>

              {/* Section 2: Coin Controls (มอบเหรียญ / หักเหรียญ) */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300 flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-indigo-400" /> จัดการเหรียญรางวัล (Coins)
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-bold">จำนวน:</span>
                    <input
                      type="number"
                      min={1}
                      step={50}
                      max={99999}
                      value={coinAmount}
                      onChange={(e) => setCoinAmount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-24 px-3 py-1.5 bg-slate-900 border border-indigo-500/40 rounded-xl text-center font-black text-indigo-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    <span className="text-xs text-slate-400 font-bold">🪙</span>
                  </div>
                </div>

                {/* Coin Preset Buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 font-semibold mr-1">กดเลือกด่วน:</span>
                  {[50, 100, 200, 500, 1000].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCoinAmount(num)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                        coinAmount === num ? 'bg-indigo-500 text-white shadow-sm' : 'bg-slate-900 border border-slate-800 text-indigo-300/80 hover:bg-slate-800'
                      }`}
                    >
                      {num} 🪙
                    </button>
                  ))}
                </div>

                {/* Coin Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustCoins(1)}
                    className="py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <Gift className="w-4 h-4" /> + มอบเหรียญ ({coinAmount} 🪙)
                  </button>
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustCoins(-1)}
                    className="py-2.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 disabled:opacity-40 text-rose-300 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <MinusCircle className="w-4 h-4 text-rose-400" /> - หักเหรียญ ({coinAmount} 🪙)
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Modal: Bulk Manage Tickets / Coins for Multiple Selected Students */}
        {isBulkModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 overflow-y-auto flex items-center justify-center">
            <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-5 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-base">จัดการตั๋ว & เหรียญกลุ่ม ({selectedStudentIds.size} คน)</h3>
                    <p className="text-xs text-slate-400">
                      ดำเนินการพร้อมกันให้นักเรียนที่เลือกทั้งหมดในครั้งเดียว
                    </p>
                  </div>
                </div>
                <button onClick={() => setIsBulkModalOpen(false)} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-xl transition">
                  <X className="w-5 h-5 text-slate-300" />
                </button>
              </div>

              {/* Quick Tags 8 Desirable Characteristics (Positive) */}
              <div>
                <label className="text-xs font-bold text-emerald-400 block mb-2">🏷️ เลือกคุณลักษณะ 8 ประการ (เชิงบวก)</label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REASONS.POSITIVE.map((tag) => (
                    <button
                      key={tag.text}
                      type="button"
                      onClick={() => { setReason(tag.text); setBehaviorCategory(tag.category as BehaviorCategory); }}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition ${
                        reason === tag.text ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {tag.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Tags (Negative) */}
              <div>
                <label className="text-xs font-bold text-rose-400 block mb-2">⚠️ หรือเลือกพฤติกรรมที่ควรติดตาม (เชิงลบ)</label>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REASONS.NEGATIVE.map((tag) => (
                    <button
                      key={tag.text}
                      type="button"
                      onClick={() => { setReason(tag.text); setBehaviorCategory(tag.category as BehaviorCategory); }}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg border transition ${
                        reason === tag.text ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {tag.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason Input */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  ระบุเหตุผลประกอบ <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="พิมพ์เหตุผลประกอบการมอบ/หักสำหรับกลุ่มนักเรียนนี้..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              {/* Bulk Section 1: Ticket Controls */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                    <Ticket className="w-4 h-4 text-amber-400" /> ตั๋วสุ่มการ์ดต่อคน
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-bold">จำนวน:</span>
                    <input
                      type="number"
                      min={1}
                      max={999}
                      value={ticketAmount}
                      onChange={(e) => setTicketAmount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-20 px-3 py-1.5 bg-slate-900 border border-amber-500/40 rounded-xl text-center font-black text-amber-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                    <span className="text-xs text-slate-400 font-bold">ใบ</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 font-semibold mr-1">กดเลือกด่วน:</span>
                  {[1, 2, 3, 5, 10, 20].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTicketAmount(num)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                        ticketAmount === num ? 'bg-amber-500 text-slate-950 shadow-sm' : 'bg-slate-900 border border-slate-800 text-amber-400/80 hover:bg-slate-800'
                      }`}
                    >
                      {num} ใบ
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustBulkTickets(1)}
                    className="py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <Ticket className="w-4 h-4" /> + มอบตั๋ว ({ticketAmount} ใบ/คน)
                  </button>
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustBulkTickets(-1)}
                    className="py-2.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 disabled:opacity-40 text-rose-300 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <MinusCircle className="w-4 h-4 text-rose-400" /> - หักตั๋ว ({ticketAmount} ใบ/คน)
                  </button>
                </div>
              </div>

              {/* Bulk Section 2: Coin Controls */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-indigo-300 flex items-center gap-1.5">
                    <Gift className="w-4 h-4 text-indigo-400" /> เหรียญรางวัลต่อคน
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-bold">จำนวน:</span>
                    <input
                      type="number"
                      min={1}
                      step={50}
                      max={99999}
                      value={coinAmount}
                      onChange={(e) => setCoinAmount(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-24 px-3 py-1.5 bg-slate-900 border border-indigo-500/40 rounded-xl text-center font-black text-indigo-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    <span className="text-xs text-slate-400 font-bold">🪙</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-slate-500 font-semibold mr-1">กดเลือกด่วน:</span>
                  {[50, 100, 200, 500, 1000].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCoinAmount(num)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-lg transition ${
                        coinAmount === num ? 'bg-indigo-500 text-white shadow-sm' : 'bg-slate-900 border border-slate-800 text-indigo-300/80 hover:bg-slate-800'
                      }`}
                    >
                      {num} 🪙
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustBulkCoins(1)}
                    className="py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <Gift className="w-4 h-4" /> + มอบเหรียญ ({coinAmount} 🪙/คน)
                  </button>
                  <button
                    disabled={busy || !reason.trim()}
                    onClick={() => adjustBulkCoins(-1)}
                    className="py-2.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 disabled:opacity-40 text-rose-300 font-black rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition"
                  >
                    <MinusCircle className="w-4 h-4 text-rose-400" /> - หักเหรียญ ({coinAmount} 🪙/คน)
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
