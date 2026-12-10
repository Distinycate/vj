'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/utils/supabase/client';
import { toast } from 'sonner';
import { 
  Users, AlertTriangle, Shield, ShieldAlert, CheckCircle2, Eye, GraduationCap, Search,
  Trophy, BookOpen, Activity, TrendingUp, Sparkles, User, BrainCircuit, X, Download, RefreshCw, Home, Star, Target, ChevronDown, ChevronUp, ArrowLeft, ChevronRight
} from 'lucide-react';
import { ConfirmDialog } from '@/components/ui/AlertDialog';
import { Badge } from '@/components/ui/Badge';
import { TableSkeleton } from '@/components/ui/Skeleton';
import { InfoHint } from '@/components/ui/Tooltip';
import { 
  BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { calculateLearningGain, calculateRiskScore, getRiskLevel, getProgressTrend, calculateClassroomWeakestSkill, calculateStudentSkillRadar } from '@/utils/analyticsUtils';
import { generateStudentInsight } from '@/utils/aiTeacherInsight';

import TeamLeaderboard from '@/components/TeamLeaderboard';
import SeasonManager from '@/components/admin/SeasonManager';
import SchoolLevelDashboard from '@/components/admin/SchoolLevelDashboard';
import ClassLevelAnalytics from '@/components/admin/ClassLevelAnalytics';
import IndividualStudentProfile from '@/components/admin/IndividualStudentProfile';
import EventAnalyticsTab from '@/components/admin/EventAnalyticsTab';
import SettingsTab from '@/components/admin/SettingsTab';
import EditStudentModal from '@/components/admin/EditStudentModal';
import IndividualComparisonTable from '@/components/admin/IndividualComparisonTable';
import TermArchiveTab from '@/components/admin/TermArchiveTab';
import OnetAnalyticsManager from '@/components/admin/OnetAnalyticsManager';
import AdminSidebar, { adminSectionLabel, type AdminSection } from '@/components/admin/AdminSidebar';
import { buildAdminHref, buildAdminSubpageHref, parseAdminLocationState } from '@/lib/adminNavigation';

type AdminTab = 'school-overview' | 'overview' | 'students' | 'assessments' | 'teams' | 'events' | 'term-archive' | 'weak-words' | 'risks' | 'settings';
type AnalyticsDataStatus = 'IDLE' | 'LOADING' | 'LOADED' | 'ERROR';

import { getAdminInitialData, getAdminClassroomStats, getAdminAnalyticsDatasets } from './actions';

export default function AdminPage() {
  const [teacher, setTeacher] = useState<any>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDeletingUnplayed, setIsDeletingUnplayed] = useState(false);
  const [isRandomizingTeams, setIsRandomizingTeams] = useState(false);
  const [isResettingAll, setIsResettingAll] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('school-overview');
  const [assessmentSubTab, setAssessmentSubTab] = useState<'onet' | 'pre-post'>('onet');
  const [sectionHistory, setSectionHistory] = useState<AdminSection[]>([]);
  const currentSection = activeTab === 'assessments' ? assessmentSubTab : activeTab;
  const currentSectionRef = useRef<AdminSection>('school-overview');
  currentSectionRef.current = currentSection;
  const sectionHeading = useRef<HTMLHeadingElement>(null);
  const requestedClassroomRef = useRef<string | null>(null);
  const isClassroomSection = ['students', 'overview', 'weak-words', 'risks', 'pre-post', 'teams'].includes(currentSection);

  function applySectionState(section: AdminSection) {
    if (section === 'onet' || section === 'pre-post') {
      setAssessmentSubTab(section);
      setActiveTab('assessments');
    } else {
      setActiveTab(section);
    }
  }

  function selectSection(section: AdminSection, options?: { pushHistory?: boolean }) {
    const pushHistory = options?.pushHistory !== false;
    if (section === currentSection && !selectedStudent && !editingStudent) {
      return;
    }
    setSelectedStudent(null);
    setEditingStudent(null);
    if (pushHistory && section !== currentSection) {
      setSectionHistory(prev => [...prev.slice(-19), currentSection]);
      if (typeof window !== 'undefined') {
        const nextUrl = buildAdminHref(section, selectedClassroom || requestedClassroomRef.current);
        window.history.pushState(
          { adminSection: section, classroomId: selectedClassroom || requestedClassroomRef.current || null },
          '',
          nextUrl,
        );
      }
    }
    applySectionState(section);
    requestAnimationFrame(() => sectionHeading.current?.focus());
  }

  function handleAdminBack() {
    if (selectedStudent || editingStudent) {
      closeStudentModals();
      return;
    }
    if (sectionHistory.length > 0 && typeof window !== 'undefined') {
      window.history.back();
      requestAnimationFrame(() => sectionHeading.current?.focus());
      return;
    }
    if (currentSection !== 'school-overview') {
      selectSection('school-overview');
    }
  }

  function openStudentProfile(student: any) {
    setSelectedStudent(student);
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { adminSection: currentSection, classroomId: selectedClassroom || null, modal: 'profile' },
        '',
        window.location.href,
      );
    }
  }

  function openEditStudent(student: any) {
    setEditingStudent(student);
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { adminSection: currentSection, classroomId: selectedClassroom || null, modal: 'edit' },
        '',
        window.location.href,
      );
    }
  }

  function closeStudentModals() {
    setSelectedStudent(null);
    setEditingStudent(null);
    if (typeof window !== 'undefined' && window.history.state?.modal) {
      window.history.back();
    }
  }
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [selectedClassroom, setSelectedClassroom] = useState<string>('');
  const [roomsStatus, setRoomsStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [classroomStatus, setClassroomStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [loadedClassroom, setLoadedClassroom] = useState('');
  const [classroomReload, setClassroomReload] = useState(0);
  const needsClassroomData = isClassroomSection && currentSection !== 'teams';
  const showClassroomContent = !needsClassroomData || (loadedClassroom === selectedClassroom && classroomStatus === 'ready');
  
  // Student table visibility & search/filter
  const [showStudentTable, setShowStudentTable] = useState(true);
  const [studentSearch, setStudentSearch] = useState('');
  const [studentFilter, setStudentFilter] = useState<'all' | 'unverified' | 'risk' | 'special'>('all');

  // Data
  const [analyticsDataStatus, setAnalyticsDataStatus] = useState<AnalyticsDataStatus>('IDLE');
  const [studentsList, setStudentsList] = useState<any[]>([]);
  const [vocabList, setVocabList] = useState<any[]>([]);
  const [itemAnalysis, setItemAnalysis] = useState<any[]>([]);
  const [wrongWords, setWrongWords] = useState<any[]>([]);
  const [totalStars, setTotalStars] = useState(0);
  const [totalThefts, setTotalThefts] = useState(0);
  
  // Student Detail Modal
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [studentTab, setStudentTab] = useState<'overview' | 'skills' | 'wrong-words'>('overview');
  const [isPurging, setIsPurging] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    variant?: 'default' | 'danger';
    requireText?: string;
    onConfirm: (typedValue?: string) => void | Promise<void>;
  } | null>(null);

  useEffect(() => {
    if (!selectedClassroom) return;
    requestedClassroomRef.current = selectedClassroom;
    if (typeof window !== 'undefined') {
      const nextUrl = buildAdminHref(currentSectionRef.current, selectedClassroom);
      window.history.replaceState(
        { ...(window.history.state || {}), adminSection: currentSectionRef.current, classroomId: selectedClassroom },
        '',
        nextUrl,
      );
    }
  }, [selectedClassroom]);

  useEffect(() => {
    async function verifyTeacherSession() {
      const saved = localStorage.getItem('vocab_journey_teacher');
      if (!saved) return;
      try {
        const parsed = JSON.parse(saved);
        if (parsed.role !== 'ADMIN' && parsed.role !== 'TEACHER') {
          localStorage.setItem('vocab_journey_card_teacher', JSON.stringify(parsed));
          window.location.href = '/card-teacher/dashboard';
          return;
        }
        const meRes = await fetch('/api/auth/me');
        if (meRes.ok) {
          const meJson = await meRes.json();
          if (meJson.authenticated && (meJson.role === 'ADMIN' || meJson.role === 'TEACHER')) {
            setTeacher({ ...parsed, ...meJson.user, role: meJson.role });
            return;
          }
        }
        // Session cookie missing or expired -> clear stale localStorage so teacher logs in cleanly
        localStorage.removeItem('vocab_journey_teacher');
        setTeacher(null);
      } catch {
        setTeacher(null);
      }
    }
    verifyTeacherSession();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return setLoginError('กรุณากรอก Username และ Password');
    setIsLoading(true); setLoginError('');
    try {
      const loginRes = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: 'TEACHER',
          username: username.trim(),
          password: password.trim(),
        }),
      });
      const loginJson = await loginRes.json();
      if (!loginRes.ok || !loginJson.user) {
        throw new Error(loginJson.error || 'ชื่อผู้ใช้หรือรหัสผ่านแอดมินไม่ถูกต้อง');
      }
      const data = { ...loginJson.user, role: loginJson.role || loginJson.user.role };
      if (data.role !== 'ADMIN' && data.role !== 'TEACHER') {
        if (data.role === 'CARD_TEACHER') {
          localStorage.setItem('vocab_journey_card_teacher', JSON.stringify(data));
          window.location.href = '/card-teacher/dashboard';
          return;
        }
        throw new Error('บัญชีนี้ไม่มีสิทธิ์เข้าใช้ระบบแอดมิน');
      }
      setTeacher(data);
      localStorage.setItem('vocab_journey_teacher', JSON.stringify(data));
    } catch (err: any) {
      setLoginError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
      if (!res.ok) {
        toast.error('ออกจากระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
        return;
      }
    } catch {
      toast.error('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์เพื่อออกจากระบบได้ กรุณาลองใหม่อีกครั้ง');
      return;
    }
    localStorage.removeItem('vocab_journey_teacher');
    window.location.reload();
  };

  const executePurgeUnverified = async () => {
    if (!teacher || !selectedClassroom) return;
    setIsPurging(true);
    try {
      const res = await fetch('/api/admin/system', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'purge_unverified',
          classroomId: selectedClassroom,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.error || 'ไม่สามารถลบบัญชีได้');
      toast.success(`ลบบัญชีที่ยังไม่ยืนยันตัวตนแล้ว ${json.deletedCount} บัญชี`);
      setClassroomReload(value => value + 1);
    } catch (err: any) {
      toast.error('เกิดข้อผิดพลาดในการลบข้อมูล: ' + err.message);
    } finally {
      setIsPurging(false);
    }
  };

  const handlePurgeUnverified = () => {
    if (!teacher || !selectedClassroom) return;
    setConfirmState({
      open: true,
      title: 'ลบบัญชีที่ยังไม่ยืนยันตัวตนทั้งหมด?',
      description: 'บัญชีนักเรียนที่ยังไม่ยืนยันตัวตนในห้องนี้จะถูกลบถาวรและไม่สามารถกู้คืนได้',
      confirmLabel: 'ลบบัญชีที่ไม่ยืนยัน',
      variant: 'danger',
      onConfirm: executePurgeUnverified,
    });
  };

  const executeRandomizeTeams = async (confirmation = 'SHUFFLE') => {
    setIsRandomizingTeams(true);
    try {
      const res = await fetch('/api/admin/seasons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'shuffle_teams', confirmation }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'สุ่มทีมไม่สำเร็จ');
      toast.success('สุ่มทีมใหม่ทั้งหมดเรียบร้อยแล้ว');
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการสุ่มทีม กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsRandomizingTeams(false);
    }
  };

  const handleRandomizeTeams = () => {
    if (teacher?.role !== 'ADMIN') return;
    setConfirmState({
      open: true,
      title: 'สุ่มทีมระดับโรงเรียนและห้องเรียนใหม่ทั้งหมด?',
      description: 'การจัดทีมใหม่จะมีผลกับนักเรียนทุกคนทันทีและไม่สามารถย้อนกลับได้',
      confirmLabel: 'สุ่มทีมใหม่ทั้งหมด',
      variant: 'danger',
      requireText: 'SHUFFLE',
      onConfirm: (typed) => executeRandomizeTeams(typed || 'SHUFFLE'),
    });
  };

  const executeResetAllStudents = async (confirmation = 'RESET ALL') => {
    setIsResettingAll(true);
    try {
      const res = await fetch('/api/admin/system', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reset_all_students',
          confirmation,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.error || 'ไม่สามารถรีเซ็ตข้อมูลได้');
      toast.success('รีเซ็ตข้อมูลนักเรียนทุกคนเรียบร้อยแล้ว');
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการรีเซ็ตข้อมูล');
    } finally {
      setIsResettingAll(false);
    }
  };

  const handleResetAllStudents = () => {
    if (teacher?.role !== 'ADMIN') return;
    setConfirmState({
      open: true,
      title: 'รีเซ็ตข้อมูลนักเรียนทุกคนทั้งระบบ?',
      description: 'การดำเนินการนี้จะล้างข้อมูลการผ่านด่าน เหรียญ ตั๋วสุ่ม และการ์ดทั้งหมดของนักเรียนทุกคน ไม่สามารถกู้คืนได้',
      confirmLabel: 'รีเซ็ตทุกคน',
      variant: 'danger',
      requireText: 'RESET ALL',
      onConfirm: (typed) => executeResetAllStudents(typed || 'RESET ALL'),
    });
  };

  const executeDeleteStudent = async (studentId: string, studentName: string) => {
    try {
      const res = await fetch(`/api/admin/students?studentId=${studentId}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to delete student');
      setStudentsList(prev => prev.filter(s => s.id !== studentId));
      toast.success(`ลบข้อมูลนักเรียน ${studentName} เรียบร้อยแล้ว`);
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการลบข้อมูล');
    }
  };

  const handleDeleteStudent = (studentId: string, studentName: string) => {
    setConfirmState({
      open: true,
      title: `ลบข้อมูลนักเรียน ${studentName}?`,
      description: 'ข้อมูลบัญชีและประวัติการเรียนรู้ของนักเรียนคนนี้จะถูกลบถาวรและไม่สามารถกู้คืนได้',
      confirmLabel: 'ลบนักเรียน',
      variant: 'danger',
      onConfirm: () => executeDeleteStudent(studentId, studentName),
    });
  };

  const executeVerifyStudent = async (studentId: string, studentName: string) => {
    try {
      const res = await fetch('/api/admin/students', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, updates: { is_verified: true } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to verify student');
      setStudentsList(prev => prev.map(s => s.id === studentId ? { ...s, is_verified: true } : s));
      toast.success(`ยืนยันตัวตนนักเรียน ${studentName} เรียบร้อยแล้ว`);
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการยืนยันตัวตน');
    }
  };

  const handleVerifyStudent = (studentId: string, studentName: string) => {
    setConfirmState({
      open: true,
      title: `ยืนยันตัวตนให้ ${studentName}?`,
      description: 'เมื่อยืนยันแล้ว บัญชีนี้จะถูกทำเครื่องหมายว่าตรวจสอบโดยครูแล้ว',
      confirmLabel: 'ยืนยันตัวตน',
      onConfirm: () => executeVerifyStudent(studentId, studentName),
    });
  };

  const handleToggleSkull = async (studentId: string, studentName: string, currentSkull: boolean) => {
    const nextVal = !currentSkull;
    try {
      const res = await fetch('/api/admin/students', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, updates: { is_skull: nextVal } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to update skull mode');
      setStudentsList(prev => prev.map(s => s.id === studentId ? { ...s, is_skull: nextVal } : s));
      toast.success(
        `${nextVal ? 'เปิดโหมดเด็กพิเศษ (ข้อสอบปรนัย 100%)' : 'ปิดโหมดเด็กพิเศษ'} ให้ ${studentName} เรียบร้อยแล้ว`,
      );
    } catch (err: any) {
      toast.error(err.message || 'เกิดข้อผิดพลาดในการเปลี่ยนโหมดเด็กพิเศษ');
    }
  };


  // Sync URL query params (?section=...&classroom=...) and browser Back/Forward
  useEffect(() => {
    const initial = parseAdminLocationState(window.location.search);
    requestedClassroomRef.current = initial.classroomId;
    applySectionState(initial.section);
    window.history.replaceState(
      { adminSection: initial.section, classroomId: initial.classroomId },
      '',
      buildAdminHref(initial.section, initial.classroomId),
    );

    const onPopState = (event: PopStateEvent) => {
      const state = event.state as { adminSection?: AdminSection; classroomId?: string | null; modal?: string } | null;
      if (!state?.modal) {
        setSelectedStudent(null);
        setEditingStudent(null);
      }
      const parsed = parseAdminLocationState(window.location.search);
      const nextSection = state?.adminSection || parsed.section;
      const sectionChanged = nextSection !== currentSectionRef.current;
      applySectionState(nextSection);
      const nextClassroom = state?.classroomId ?? parsed.classroomId;
      if (nextClassroom) {
        requestedClassroomRef.current = nextClassroom;
        setSelectedClassroom(nextClassroom);
      }
      if (sectionChanged) {
        setSectionHistory(prev => (prev.length > 0 ? prev.slice(0, -1) : prev));
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!teacher) return;
    async function loadInitialData() {
      try {
        const data = await getAdminInitialData();
        
        if (data.validClasses.length > 0) {
          setClassrooms(data.validClasses);
          const preferred = requestedClassroomRef.current;
          const matched = preferred ? data.validClasses.find((c: any) => c.id === preferred) : null;
          setSelectedClassroom(matched ? matched.id : data.validClasses[0].id);

        } else {
          setClassrooms([]);
          setSelectedClassroom('');
        }
        setRoomsStatus('ready');
      } catch (err) {
        console.error("Failed to load initial admin data", err);
        setRoomsStatus('error');
      }
    }
    loadInitialData();
  }, [teacher]);

  const loadAnalyticsDatasets = async () => {
    setAnalyticsDataStatus('LOADING');
    try {
      const data = await getAdminAnalyticsDatasets();
      setVocabList(data.vocabList || []);
      setItemAnalysis(data.itemAnalysis || []);
      setAnalyticsDataStatus('LOADED');
    } catch (err) {
      console.error("Failed to load analytics datasets", err);
      setAnalyticsDataStatus('ERROR');
    }
  };

  useEffect(() => {
    if (activeTab === 'overview' && analyticsDataStatus === 'IDLE') {
      loadAnalyticsDatasets();
    }
  }, [activeTab, analyticsDataStatus]);

  useEffect(() => {
    if (!teacher || !selectedClassroom) return;
    let isCancelled = false;

    async function loadClassroomData() {
      setClassroomStatus('loading');
      // Clear classroom-scoped data immediately on classroom switch to prevent stale presentation
      setStudentsList([]);
      setWrongWords([]);
      setTotalStars(0);
      setTotalThefts(0);

      let students: any[] = [];
      try {
        const res = await fetch(`/api/admin/students?classroomId=${selectedClassroom}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Classroom roster unavailable');
        const json = await res.json();
        if (!Array.isArray(json.students)) throw new Error('Invalid classroom roster');
        students = json.students;
      } catch (e) {
        console.error("Failed to load classroom students", e);
        if (!isCancelled) setClassroomStatus('error');
        return;
      }
      
      if (isCancelled) return;

      const studentIds = students?.map(s => s.id) || [];
      let stats: { wrongWords: any[]; totalStars: number; totalThefts: number } = { wrongWords: [], totalStars: 0, totalThefts: 0 };
      if (studentIds.length > 0) {
        try {
          stats = await getAdminClassroomStats(studentIds);
        } catch (err) {
          console.error("Failed to load classroom stats", err);
          if (!isCancelled) setClassroomStatus('error');
          return;
        }
      }

      if (isCancelled) return;

      setStudentsList(students);
      setWrongWords(stats.wrongWords || []);
      setTotalStars(stats.totalStars || 0);
      setTotalThefts(stats.totalThefts || 0);
      setLoadedClassroom(selectedClassroom);
      setClassroomStatus('ready');
    }
    loadClassroomData();

    return () => {
      isCancelled = true;
    };
  }, [teacher, selectedClassroom, classroomReload]);

  const groupedClassrooms = useMemo(() => {
    return classrooms.reduce<Record<string, any[]>>((acc, c) => {
      const grade = c.grade_level || (c.class_name.includes('/') ? c.class_name.split('/')[0] : 'อื่นๆ');
      if (!acc[grade]) acc[grade] = [];
      acc[grade].push(c);
      return acc;
    }, {});
  }, [classrooms]);

  const classroomMetrics = useMemo(() => {
    if (studentsList.length === 0) return null;
    
    let totalPre = 0, totalPost = 0, totalGain = 0, totalAcc = 0;
    let preCount = 0, postCount = 0, gainCount = 0, accCount = 0;
    let highRiskCount = 0;
    
    const processedStudents = studentsList.map(s => {
      const stats = (Array.isArray(s.analytics_summary) ? s.analytics_summary[0] : s.analytics_summary) || {};
      const pre = s.assessmentEvidence?.preScore ?? null;
      const post = s.assessmentEvidence?.postScore ?? null;
      const gainPercent = pre !== null && post !== null ? calculateLearningGain(pre, post, 25).normalizedGain : null;
      const attempts = stats.attempt_count || 0;
      const acc = attempts > 0 || stats.success_rate > 0 ? Number(stats.success_rate ?? 0) : null;
      
      const wwCount = wrongWords.filter(w => w.student_id === s.id).reduce((sum, w) => sum + (w.error_count || 1), 0);
      
      const lp = Array.isArray(s.learning_paths) ? s.learning_paths[0] : s.learning_paths;
      const lastActive = lp?.last_active_date ? new Date(lp.last_active_date) : null;
      const now = new Date();
      const daysInactive = lastActive ? Math.floor((now.getTime() - lastActive.getTime()) / (1000 * 3600 * 24)) : 999;
      
      let riskLevel = 'No Data';
      if (acc !== null) {
        const riskScore = calculateRiskScore({ accuracy: acc, reviewWords: wwCount, daysInactive: lastActive ? daysInactive : 0, stageStagnationDays: 0 });
        riskLevel = getRiskLevel(riskScore);
        if (riskLevel === 'High' || riskLevel === 'Critical') highRiskCount++;
      }

      if (pre !== null) { totalPre += pre; preCount++; }
      if (post !== null) { totalPost += post; postCount++; }
      if (gainPercent !== null) { totalGain += gainPercent; gainCount++; }
      if (acc !== null) { totalAcc += acc; accCount++; }
      
      return { ...s, pre, post, gainPercent, acc, attempts, reviewWordsCount: wwCount, daysInactive, riskLevel, trend: gainPercent === null ? null : getProgressTrend(gainPercent, riskLevel) };
    });

    const activeToday = processedStudents.filter(s => s.daysInactive === 0).length;
    const weakestSkill = analyticsDataStatus === 'LOADED' 
      ? calculateClassroomWeakestSkill(itemAnalysis, vocabList)
      : null;

    return {
      students: processedStudents,
      avgPre: (preCount > 0 ? totalPre / preCount : 0).toFixed(1),
      avgPost: (postCount > 0 ? totalPost / postCount : 0).toFixed(1),
      avgGain: gainCount ? (totalGain / gainCount).toFixed(1) + '%' : 'ยังไม่มีผลเปรียบเทียบ',
      avgAcc: accCount ? (totalAcc / accCount).toFixed(1) + '%' : 'ยังไม่มีผลการเล่น',
      activeToday,
      highRiskCount,
      weakestSkill
    };
  }, [studentsList, wrongWords, itemAnalysis, vocabList, analyticsDataStatus]);

  const aggregatedWeakWords = useMemo(() => {
    if (!wrongWords || wrongWords.length === 0) return [];
    const map = new Map();
    wrongWords.forEach(w => {
      if (!w.vocabulary) return;
      const word = w.vocabulary.word;
      if (!map.has(word)) {
        map.set(word, {
          word,
          meaning: w.vocabulary.meaning_th || w.vocabulary.meaning || '',
          partOfSpeech: w.vocabulary.part_of_speech,
          totalErrors: 0,
          studentIds: new Set()
        });
      }
      const entry = map.get(word);
      entry.totalErrors += (w.error_count || 1);
      entry.studentIds.add(w.student_id);
    });
    return Array.from(map.values())
      .map(entry => ({ ...entry, studentCount: entry.studentIds.size }))
      .sort((a, b) => b.totalErrors - a.totalErrors);
  }, [wrongWords]);

  const atRiskStudents = useMemo(() => {
    if (!classroomMetrics) return [];
    return classroomMetrics.students
      .filter(s => s.riskLevel === 'Critical' || s.riskLevel === 'High' || s.riskLevel === 'Medium')
      .sort((a, b) => {
        const riskScore = { 'Critical': 3, 'High': 2, 'Medium': 1, 'Low': 0, 'No Data': -1 };
        const scoreA = riskScore[a.riskLevel as keyof typeof riskScore] || -1;
        const scoreB = riskScore[b.riskLevel as keyof typeof riskScore] || -1;
        if (scoreA !== scoreB) return scoreB - scoreA;
        return (a.acc ?? Infinity) - (b.acc ?? Infinity);
      });
  }, [classroomMetrics]);

  const filteredStudents = useMemo(() => {
    const base = classroomMetrics?.students || [];
    const q = studentSearch.trim().toLowerCase();
    return base.filter((s) => {
      if (studentFilter === 'unverified' && s.is_verified) return false;
      if (studentFilter === 'risk' && s.riskLevel !== 'Critical' && s.riskLevel !== 'High') return false;
      if (studentFilter === 'special' && !s.is_skull) return false;
      if (!q) return true;
      return (
        String(s.student_name || '').toLowerCase().includes(q) ||
        String(s.first_name || '').toLowerCase().includes(q) ||
        String(s.last_name || '').toLowerCase().includes(q) ||
        String(s.student_id || '').toLowerCase().includes(q) ||
        String(s.username || '').toLowerCase().includes(q)
      );
    });
  }, [classroomMetrics, studentSearch, studentFilter]);

  if (!teacher) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl w-full max-w-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-9 h-9 text-indigo-400" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-white">ระบบจัดการครูผู้สอน</h1>
            <p className="text-sm text-slate-400 mt-1">Vocab Journey · พื้นที่ครูและแอดมิน</p>
          </div>
          {loginError && <div role="alert" className="bg-rose-500/10 border border-rose-500/30 text-rose-300 p-3 rounded-xl text-sm font-medium mb-4">{loginError}</div>}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="text-slate-200 text-sm font-bold block mb-1.5">ชื่อผู้ใช้ (Username)</label>
              <input id="admin-username" type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full min-h-11 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30" />
            </div>
            <div>
              <label htmlFor="admin-password" className="text-slate-200 text-sm font-bold block mb-1.5">รหัสผ่าน (Password)</label>
              <input id="admin-password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full min-h-11 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30" />
            </div>
            <button type="submit" disabled={isLoading} className="w-full min-h-12 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-sm transition-colors cursor-pointer mt-2">
              {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </button>
            <button type="button" onClick={() => window.location.href = '/'} className="w-full min-h-11 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Home className="w-4 h-4" aria-hidden="true" /> กลับหน้าเข้าใช้งาน
            </button>
          </form>
        </div>
      </div>
    );
  }

  const previousSection = sectionHistory.length > 0 ? sectionHistory[sectionHistory.length - 1] : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans safe-bottom lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
      <AdminSidebar current={currentSection} classroomId={selectedClassroom} onSelect={selectSection} onLogout={handleLogout} />
      <main className="min-w-0 w-full max-w-[1600px] mx-auto px-4 py-5 sm:px-6 sm:py-6">
        {(previousSection || currentSection !== 'school-overview') && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAdminBack}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-2 text-xs sm:text-sm font-bold text-indigo-200 hover:bg-indigo-500/25 hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {previousSection
                    ? `ย้อนกลับ (${adminSectionLabel(previousSection)})`
                    : 'กลับหน้าหลักแอดมิน'}
                </span>
              </button>
              {previousSection && currentSection !== 'school-overview' && previousSection !== 'school-overview' && (
                <button
                  type="button"
                  onClick={() => selectSection('school-overview')}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>หน้าหลักแอดมิน</span>
                </button>
              )}
            </div>
            <nav aria-label="เส้นทางหน้าปัจจุบัน" className="hidden sm:flex items-center gap-1.5 text-sm text-slate-400">
              <button
                type="button"
                onClick={() => selectSection('school-overview')}
                className="hover:text-white transition-colors font-medium cursor-pointer"
              >
                ศูนย์ครูและแอดมิน
              </button>
              <ChevronRight className="w-4 h-4 text-slate-600" aria-hidden="true" />
              <span className="font-bold text-slate-100">{adminSectionLabel(currentSection)}</span>
            </nav>
          </div>
        )}
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge variant="success">ภาคเรียนปัจจุบัน</Badge>
              <span className="text-sm text-slate-400 break-words">
                {teacher.role === 'ADMIN' ? 'แอดมิน' : 'ครู'}{teacher.name ? ' · ' + teacher.name : ''}
              </span>
            </div>
            <h1 ref={sectionHeading} tabIndex={-1} className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{adminSectionLabel(currentSection)}</h1>
          </div>
          <div className="flex flex-wrap items-end gap-3 w-full sm:w-auto">
            {isClassroomSection && classrooms.length > 0 && (
              <label className="flex flex-1 min-w-0 flex-col gap-1 text-sm font-semibold text-slate-300 sm:flex-none">
                ห้องเรียน
                <select value={selectedClassroom} onChange={e => setSelectedClassroom(e.target.value)}
                  className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-white font-semibold focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 sm:min-w-48">
                  {Object.entries(groupedClassrooms).map(([grade, rooms]) => (
                    <optgroup key={grade} label={grade}>
                      {rooms.map(room => <option key={room.id} value={room.id}>{room.class_name}</option>)}
                    </optgroup>
                  ))}
                </select>
              </label>
            )}
            <Link
              href={buildAdminSubpageHref('/admin/teach', currentSection, selectedClassroom)}
              prefetch={false}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition-colors"
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>เปิดโหมดสอน</span>
            </Link>
          </div>
        </header>

        {isClassroomSection && !selectedClassroom && <div role="status" className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300">
          {roomsStatus === 'loading' ? <TableSkeleton rows={3} /> : roomsStatus === 'error' ? 'โหลดห้องเรียนไม่สำเร็จ กรุณาโหลดหน้าใหม่' : 'ไม่พบห้องเรียนที่พร้อมใช้งาน'}
        </div>}
        {needsClassroomData && selectedClassroom && !showClassroomContent && (
          <div role="status" className="mb-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300">
            {classroomStatus === 'error' ? (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-rose-300">โหลดข้อมูลห้องเรียนไม่สำเร็จ</span>
                <button type="button" className="min-h-11 rounded-xl bg-indigo-600 px-4 font-bold text-white hover:bg-indigo-500 cursor-pointer" onClick={() => setClassroomReload(value => value + 1)}>ลองใหม่</button>
              </div>
            ) : classroomStatus === 'loading' || loadedClassroom !== selectedClassroom ? (
              <TableSkeleton rows={5} />
            ) : null}
          </div>
        )}
        {needsClassroomData && showClassroomContent && studentsList.length === 0 && currentSection === 'overview' && (
          <p role="status" className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-slate-300">ยังไม่มีข้อมูลนักเรียนในห้องนี้</p>
        )}
        {showClassroomContent && <AnimatePresence mode="wait">
          
          {/* TAB: SCHOOL OVERVIEW */}
          {activeTab === 'school-overview' && (
            <motion.div key="school-overview" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <SchoolLevelDashboard studentsList={classroomMetrics?.students || []} wrongWords={wrongWords} />
            </motion.div>
          )}

          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && classroomMetrics && (
            <motion.div key="overview" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              
              {/* Tier 1: Primary 4 KPI Cards (F-pattern, generous spacing, high contrast) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-400">นักเรียนทั้งหมด</p>
                    <p className="mt-1.5 text-3xl font-bold text-white">{classroomMetrics.students.length} <span className="text-sm font-normal text-slate-400">คน</span></p>
                  </div>
                  <div className="h-11 w-11 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-400">เข้าเรียนวันนี้</p>
                    <p className="mt-1.5 text-3xl font-bold text-emerald-300">{classroomMetrics.activeToday} <span className="text-sm font-normal text-slate-400">คน</span></p>
                  </div>
                  <div className="h-11 w-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300 shrink-0">
                    <Activity className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-400">ความแม่นยำเฉลี่ย</p>
                    <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">{classroomMetrics.avgAcc}</p>
                  </div>
                  <div className="h-11 w-11 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
                    <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => selectSection('risks')}
                  className="bg-slate-900 hover:bg-slate-800/80 border border-rose-500/30 p-5 rounded-2xl flex items-start justify-between gap-3 text-left transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-400">กลุ่มเสี่ยงที่ต้องติดตาม</p>
                    <p className="mt-1.5 text-3xl font-bold text-rose-300">{classroomMetrics.highRiskCount} <span className="text-sm font-normal text-slate-400">คน</span></p>
                  </div>
                  <div className="h-11 w-11 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-300 shrink-0">
                    <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Tier 2: Secondary 4 Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-slate-900/60 border border-slate-800/90 px-4 py-3.5 rounded-2xl flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Learning Gain</p>
                    <p className="text-base font-bold text-white truncate">{classroomMetrics.avgGain}</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/90 px-4 py-3.5 rounded-2xl flex items-center gap-3">
                  <BrainCircuit className="w-5 h-5 text-indigo-300 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">จุดอ่อนของห้อง</p>
                    {analyticsDataStatus === 'LOADING' || analyticsDataStatus === 'IDLE' ? (
                      <p className="text-xs text-slate-400 mt-0.5">กำลังวิเคราะห์...</p>
                    ) : analyticsDataStatus === 'ERROR' ? (
                      <button type="button" onClick={() => loadAnalyticsDatasets()} className="text-xs text-rose-300 underline font-bold cursor-pointer">
                        โหลดไม่สำเร็จ · ลองใหม่
                      </button>
                    ) : (
                      <p className="text-base font-bold text-indigo-200 uppercase truncate">{classroomMetrics.weakestSkill || 'ยังไม่มีข้อมูล'}</p>
                    )}
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/90 px-4 py-3.5 rounded-2xl flex items-center gap-3">
                  <Star className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">ดาวสะสมรวม</p>
                    <p className="text-base font-bold text-amber-300">{totalStars}</p>
                  </div>
                </div>
                <div className="bg-slate-900/60 border border-slate-800/90 px-4 py-3.5 rounded-2xl flex items-center gap-3">
                  <Shield className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">กิจกรรมขโมยการ์ด</p>
                    <p className="text-base font-bold text-sky-300">{totalThefts} ครั้ง</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white">อันดับ Team Battle</h3>
                      <p className="text-xs text-slate-400">คะแนนการแข่งขันในห้องเรียน</p>
                    </div>
                  </div>
                  <TeamLeaderboard scope="class" classroomId={selectedClassroom} />
                </div>
                
                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-3xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-indigo-500/20 p-2 rounded-xl"><Sparkles className="w-5 h-5 text-indigo-400" /></div>
                    <h3 className="text-lg font-black text-white">AI Teacher Insight</h3>
                  </div>
                  
                  <div className="bg-slate-900/60 rounded-2xl p-4 mb-3 border border-slate-800">
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">💡 ข้อค้นพบหลัก</span>
                    {analyticsDataStatus === 'LOADING' || analyticsDataStatus === 'IDLE' ? (
                      <div className="flex items-center gap-2 text-sm text-slate-400 py-1">
                        <div className="w-4 h-4 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
                        <span>กำลังวิเคราะห์ข้อมูลทักษะและคำศัพท์...</span>
                      </div>
                    ) : analyticsDataStatus === 'ERROR' ? (
                      <div className="flex items-center justify-between text-sm text-rose-300 py-1">
                        <span>ไม่สามารถโหลดข้อมูลทักษะจุดอ่อนได้</span>
                        <button 
                          onClick={() => loadAnalyticsDatasets()}
                          className="text-xs text-indigo-400 underline hover:text-indigo-300 font-bold"
                        >
                          ลองโหลดใหม่
                        </button>
                      </div>
                    ) : (
                      <p className="text-sm text-indigo-200">
                        พัฒนาการเฉลี่ย: {classroomMetrics.avgGain} · ทักษะที่ควรเสริม: <strong className="text-fuchsia-400">{classroomMetrics.weakestSkill || 'ยังไม่มีข้อมูล'}</strong>
                      </p>
                    )}
                  </div>
                  
                  <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-800">
                    <span className="text-xs font-bold text-slate-400 uppercase block mb-1">🎯 สิ่งที่ควรทำ</span>
                    {analyticsDataStatus === 'LOADING' || analyticsDataStatus === 'IDLE' ? (
                      <p className="text-sm text-slate-400 py-1">รอการวิเคราะห์จุดอ่อนเพื่อสร้างคำแนะนำ...</p>
                    ) : analyticsDataStatus === 'ERROR' ? (
                      <p className="text-sm text-slate-400 py-1">ติดตามนักเรียนกลุ่มเสี่ยง {classroomMetrics.highRiskCount} คนอย่างใกล้ชิด</p>
                    ) : (
                      <p className="text-sm text-indigo-200">
                        ควรเน้นจัดกิจกรรมกลุ่มหรือมอบหมายใบงานเสริมในทักษะ {classroomMetrics.weakestSkill || 'N/A'} และติดตามนักเรียนกลุ่มเสี่ยง {classroomMetrics.highRiskCount} คนอย่างใกล้ชิด
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <ClassLevelAnalytics studentsList={classroomMetrics.students} weakestSkill={classroomMetrics.weakestSkill ?? undefined} />
              </div>
            </motion.div>
          )}

          {/* TAB: STUDENTS */}
          {activeTab === 'students' && (
            <motion.div key="students" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-4">
              
              {/* Compact Desktop Control Strip */}
              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-3 sm:p-4 shadow-lg backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base sm:text-lg font-bold text-white">รายชื่อนักเรียน / ไอดี แยกตามห้อง</h2>
                      <InfoHint text="ปุ่ม 'พิเศษ' ใช้เปิดโหมดข้อสอบปรนัยเลือกตอบ 100% สำหรับนักเรียนที่ต้องการความช่วยเหลือพิเศษ และปุ่ม 'ยืนยัน' ใช้รับรองบัญชีที่ครูตรวจสอบแล้ว" />
                      <Badge variant="primary">
                        ห้อง {classrooms.find((r) => r.id === selectedClassroom)?.class_name || '-'}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      นักเรียนทั้งหมด <strong className="text-emerald-400 font-bold">{studentsList.length}</strong> คน
                      {studentsList.filter(s => !s.is_verified).length > 0 ? (
                        <span className="text-amber-400 font-bold ml-2">• ยังไม่ยืนยัน {studentsList.filter(s => !s.is_verified).length} คน</span>
                      ) : (
                        <span className="text-slate-500 ml-2">• ยืนยันครบทุกบัญชีแล้ว</span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={handlePurgeUnverified}
                      disabled={isPurging || !selectedClassroom || studentsList.filter(s => !s.is_verified).length === 0}
                      className="min-h-10 px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
                    >
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      {isPurging ? 'กำลังลบข้อมูล...' : 'ล้างบัญชีที่ยังไม่ยืนยัน'}
                    </button>
                  </div>
                </div>

                {/* Search + Quick Filter Strip */}
                <div className="flex flex-col md:flex-row md:items-center gap-3 pt-3 border-t border-slate-800">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder="ค้นหาชื่อ, รหัสนักเรียน หรือ Username..."
                      className="w-full min-h-11 rounded-xl border border-slate-700 bg-slate-950 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {([
                      { id: 'all', label: `ทั้งหมด (${studentsList.length})` },
                      { id: 'unverified', label: `ยังไม่ยืนยัน (${studentsList.filter(s => !s.is_verified).length})` },
                      { id: 'risk', label: `กลุ่มเสี่ยง (${classroomMetrics?.highRiskCount ?? 0})` },
                      { id: 'special', label: `เด็กพิเศษ (${studentsList.filter(s => s.is_skull).length})` },
                    ] as const).map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setStudentFilter(pill.id)}
                        className={`min-h-10 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          studentFilter === pill.id
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        {pill.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Users className="w-4 h-4 text-indigo-400" />
                    <span>รายชื่อนักเรียน ({studentsList.length} คน)</span>
                  </div>
                  {studentsList.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowStudentTable(!showStudentTable)}
                      className="px-3.5 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{showStudentTable ? 'ซ่อนตาราง' : 'แสดงรายชื่อ'}</span>
                      {showStudentTable ? <ChevronUp className="w-3.5 h-3.5 text-indigo-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                    </button>
                  )}
                </div>

              {studentsList.length === 0 ? (
                <div className="p-12 text-center">
                  <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">ยังไม่มีนักเรียนในห้องนี้</h3>
                  <p className="text-slate-400 text-sm">เมื่อมีนักเรียนลงทะเบียนเข้าห้องนี้ รายชื่อและไอดีจะปรากฏที่นี่ทันที</p>
                </div>
              ) : !showStudentTable ? (
                <div className="p-8 text-center bg-slate-950/30">
                  <Users className="w-10 h-10 text-slate-600 mx-auto mb-2 opacity-50" />
                  <p className="text-xs text-slate-400 mb-3">
                    ซ่อนตารางเพื่อความรวดเร็วในการแสดงผล (มีนักเรียนทั้งหมด {studentsList.length} คน)
                  </p>
                    <button
                      type="button"
                      onClick={() => setShowStudentTable(true)}
                      className="inline-flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors shadow-sm cursor-pointer keep-white"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>แสดงรายชื่อนักเรียน</span>
                    </button>
                  <div className="hidden">
                    <span>รหัสนักเรียน</span>
                    <span>Username</span>
                    {(classroomMetrics?.students || []).map(s => (
                      <span key={s.id}>{s.student_id}{s.username}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[860px] text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 border-b border-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-2.5 px-3">นักเรียน</th>
                        <th className="py-2.5 px-3">ห้อง</th>
                        <th className="py-2.5 px-3">รหัสนักเรียน</th>
                        <th className="py-2.5 px-3">Username</th>
                        <th className="py-2.5 px-3 text-center">ด่าน / Rank</th>
                        <th className="py-2.5 px-3 text-center">Acc</th>
                        <th className="py-2.5 px-3 text-center">Risk</th>
                        <th className="py-2.5 px-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70 text-sm text-slate-200">
                      {filteredStudents.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="py-10 px-4 text-center text-slate-400">
                            <p className="font-semibold text-slate-200 mb-2">ไม่พบนักเรียนที่ตรงกับเงื่อนไข</p>
                            <button
                              type="button"
                              onClick={() => { setStudentSearch(''); setStudentFilter('all'); }}
                              className="inline-flex min-h-10 items-center px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer"
                            >
                              ล้างตัวกรองทั้งหมด
                            </button>
                          </td>
                        </tr>
                      ) : filteredStudents.map(s => (
                        <tr key={s.id} className="hover:bg-slate-900/35 transition-colors">
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-white flex items-center gap-1.5">
                              {s.student_name}
                              {s.is_verified && (
                                <span title="ยืนยันตัวตนแล้ว" className="text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                </span>
                              )}
                              {s.is_skull && (
                                <Badge variant="danger" title="โหมดเด็กพิเศษ: ข้อสอบปรนัยเลือกตอบ 100%">
                                  <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                                  พิเศษ
                                </Badge>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500">{s.first_name} {s.last_name}</div>
                          </td>
                          <td className="py-2.5 px-3 text-slate-300 font-bold text-xs">
                            {s.classrooms?.class_name || `${s.grade_level || '-'}${s.room_number ? `/${s.room_number}` : ''}`}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="font-mono text-xs bg-slate-950 border border-slate-800 rounded-lg px-2 py-0.5 text-slate-300">
                              {s.student_id || '-'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="font-mono text-xs bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-2 py-0.5 text-indigo-300">
                              {s.username || '-'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center">
                            <div className="font-bold text-indigo-400">{(Array.isArray(s.learning_paths) ? s.learning_paths[0] : s.learning_paths)?.current_stage || 1}</div>
                            <div className="text-[10px] text-slate-500 font-bold">R{((Array.isArray(s.learning_paths) ? s.learning_paths[0] : s.learning_paths)?.current_rank || 1)}</div>
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold">{s.acc === null ? '—' : Math.round(s.acc) + '%'}</td>
                          <td className="py-2.5 px-3 text-center">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              s.riskLevel === 'Critical' || s.riskLevel === 'High' ? 'text-rose-400 bg-rose-500/10 border border-rose-500/20' : 
                              s.riskLevel === 'Medium' ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20' : 
                              'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                            }`}>{s.riskLevel}</span>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <div className="flex justify-end gap-1.5 items-center">
                            <button
                              type="button"
                              onClick={() => handleToggleSkull(s.id, s.student_name, Boolean(s.is_skull))}
                              className={`min-h-10 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors border flex items-center gap-1.5 cursor-pointer ${
                                s.is_skull
                                  ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border-rose-500/40'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
                              }`}
                              title={s.is_skull ? 'คลิกเพื่อปิดโหมดเด็กพิเศษ' : 'คลิกเพื่อเปิดโหมดเด็กพิเศษ (ปรนัยล้วน 100%)'}
                            >
                              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{s.is_skull ? 'พิเศษ (เปิด)' : 'พิเศษ'}</span>
                            </button>
                            <button onClick={() => openEditStudent(s)} className="px-2.5 py-1 bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold transition-all shadow-sm">
                              แก้ไข
                            </button>
                            <button onClick={() => openStudentProfile(s)} className="px-2.5 py-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-bold transition-all shadow-sm">
                              ดูข้อมูล
                            </button>
                            {!s.is_verified && (
                              <button onClick={() => handleVerifyStudent(s.id, s.student_name)} className="px-2.5 py-1 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold transition-all shadow-sm">
                                ยืนยัน
                              </button>
                            )}
                            <button onClick={() => handleDeleteStudent(s.id, s.student_name)} className="px-2.5 py-1 bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-bold transition-all shadow-sm">
                              ลบ
                            </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              </div>
            </motion.div>
          )}

          {/* TAB: ASSESSMENTS (POST-TEST & O-NET) */}
          {activeTab === 'assessments' && (
            <motion.div key="assessments" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-4">

              {assessmentSubTab === 'onet' ? (
                <OnetAnalyticsManager />
              ) : (
                <>
              {/* Compact Desktop Control Strip for Pre/Post */}
              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-3 sm:p-4 mb-4 shadow-lg backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                      <Target className="w-5 h-5 text-indigo-400" /> ตารางพัฒนาการ (Pre-test vs Post-test)
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      เปรียบเทียบคะแนนก่อนเรียนและหลังเรียน • กำลังแสดงห้อง <strong className="text-emerald-400">{classrooms.find(r => r.id === selectedClassroom)?.class_name || '-'}</strong>
                    </p>
                  </div>
                </div>

              </div>

              <IndividualComparisonTable studentsList={classroomMetrics?.students || []} />
                </>
              )}
            </motion.div>
          )}

          {/* TAB: WEAK WORDS */}
          {activeTab === 'weak-words' && (
            <motion.div key="weak-words" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-900">
                <h2 className="text-xl font-black text-white flex items-center gap-2"><BookOpen className="text-fuchsia-400"/> คำศัพท์ที่ผิดบ่อยในห้องเรียน</h2>
                <p className="text-slate-400 text-sm mt-1">รายการคำศัพท์ที่นักเรียนในห้องมักตอบผิดบ่อยที่สุด</p>
              </div>

              {aggregatedWeakWords.length === 0 ? (
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">ยังไม่มีข้อมูลคำผิด</h3>
                  <p className="text-slate-400 text-sm">นักเรียนในห้องยังไม่มีการตอบผิดที่ถูกบันทึกไว้ในระบบ</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {aggregatedWeakWords.map((item, index) => (
                    <div key={item.word} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 relative overflow-hidden group hover:border-fuchsia-500/30 transition-colors">
                      <div className="absolute -right-4 -top-4 w-16 h-16 bg-fuchsia-500/10 rounded-full blur-xl group-hover:bg-fuchsia-500/20 transition-colors"></div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-black text-white flex items-center gap-2">
                            {item.word}
                            {index < 3 && <span className="bg-rose-500/20 text-rose-400 text-[10px] px-2 py-0.5 rounded-full uppercase">Top {index + 1}</span>}
                          </h3>
                          <p className="text-slate-400 text-sm mt-1">{item.meaning} <span className="text-slate-500">({item.partOfSpeech})</span></p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-slate-800/50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-rose-400" />
                          <span className="text-sm font-bold text-white">{item.totalErrors} ครั้ง</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Users className="w-4 h-4" />
                          <span className="text-xs">{item.studentCount} คนที่ผิด</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB: RISKS */}
          {activeTab === 'risks' && (
            <motion.div key="risks" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-900">
                <h2 className="text-xl font-black text-white flex items-center gap-2"><AlertTriangle className="text-rose-400"/> นักเรียนกลุ่มเสี่ยง</h2>
                <p className="text-slate-400 text-sm mt-1">รายชื่อนักเรียนที่มีความเสี่ยงในการเรียนรู้ (ประเมินจากความแม่นยำและการหายไปจากระบบ)</p>
              </div>

              {atRiskStudents.length === 0 ? (
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">ไม่มีนักเรียนกลุ่มเสี่ยง</h3>
                  <p className="text-slate-400 text-sm">นักเรียนในห้องเรียนนี้มีผลการเรียนและการเข้าใช้งานที่อยู่ในเกณฑ์ดี</p>
                </div>
              ) : (
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-950 border-b border-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider">
                          <th className="p-4">นักเรียน</th>
                          <th className="p-4 text-center">ระดับความเสี่ยง</th>
                          <th className="p-4 text-center">ความแม่นยำ (Acc)</th>
                          <th className="p-4 text-center">ไม่ได้เข้าใช้งาน</th>
                          <th className="p-4"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900/50 text-sm text-slate-200">
                        {atRiskStudents.map(s => (
                          <tr key={s.id} className="hover:bg-slate-900/35 transition-colors">
                            <td className="p-4">
                              <div className="font-bold text-white flex items-center gap-2">
                                {s.student_name}
                                {s.is_verified && (
                                  <span title="ยืนยันตัวตนแล้ว" className="text-emerald-400">
                                    <CheckCircle2 className="w-4 h-4" />
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 font-mono">{s.student_id}</div>
                            </td>
                            <td className="p-4 text-center">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                s.riskLevel === 'Critical' ? 'text-rose-400 bg-rose-500/10 border border-rose-500/20' :
                                s.riskLevel === 'High' ? 'text-orange-400 bg-orange-500/10 border border-orange-500/20' :
                                s.riskLevel === 'Medium' ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20' : ''
                              }`}>
                                {s.riskLevel}
                              </span>
                            </td>
                            <td className="p-4 text-center font-bold">
                              {Math.round(s.acc)}%
                            </td>
                            <td className="p-4 text-center">
                              {s.daysInactive >= 999 ? 'ยังไม่เคยเข้าใช้งาน' : `${s.daysInactive} วัน`}
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex justify-end gap-2">
                              <button onClick={() => openStudentProfile(s)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
                                ดูข้อมูล
                              </button>
                              {!s.is_verified && (
                                <button onClick={() => handleVerifyStudent(s.id, s.student_name)} className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all shadow-md">
                                  ยืนยัน
                                </button>
                              )}
                              <button onClick={() => handleDeleteStudent(s.id, s.student_name)} className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-bold transition-all shadow-md">
                                ลบ
                              </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* TAB: TEAMS */}
          {activeTab === 'teams' && (
            <motion.div key="teams" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-white flex items-center gap-2"><Trophy className="text-amber-400"/> Cross-Class Team Battle</h2>
                  <p className="text-slate-400 text-sm mt-1">อันดับทีมข้ามห้องเรียนระดับโรงเรียน</p>
                </div>
                {teacher?.role === 'ADMIN' && (
                  <button
                    onClick={handleRandomizeTeams}
                    disabled={isRandomizingTeams}
                    className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 border border-rose-500/30 px-4 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-2"
                  >
                    <RefreshCw className={`w-4 h-4 ${isRandomizingTeams ? 'animate-spin' : ''}`} />
                    {isRandomizingTeams ? 'กำลังสุ่มทีม...' : 'สุ่มทีมใหม่ทั้งหมด'}
                  </button>
                )}
              </div>
              
              {teacher.role === 'ADMIN' && (
                <div className="mb-6">
                  <SeasonManager />
                </div>
              )}

              <div className="grid xl:grid-cols-2 gap-6 items-start">
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5">
                  <div className="mb-4">
                    <h3 className="font-black text-white text-base">ผล Team Battle รายห้อง</h3>
                    <p className="text-xs text-slate-500">
                      ห้อง {classrooms.find((room) => room.id === selectedClassroom)?.class_name || 'ที่เลือก'}
                    </p>
                  </div>
                  <TeamLeaderboard scope="class" classroomId={selectedClassroom} />
                </div>

                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5">
                  <div className="mb-4">
                    <h3 className="font-black text-white text-base">ผล Team Battle ระดับโรงเรียน</h3>
                    <p className="text-xs text-slate-500">รวมทีมข้ามห้องทุกระดับ</p>
                  </div>
                  <TeamLeaderboard scope="school" />
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB: EVENTS */}
          {activeTab === 'events' && (
            <motion.div key="events" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
               <EventAnalyticsTab teacher={teacher} />
            </motion.div>
          )}

          {/* TAB: TERM ARCHIVE & REPORTS */}
          {activeTab === 'term-archive' && (
            <motion.div key="term-archive" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <TermArchiveTab classrooms={classrooms} />
            </motion.div>
          )}
        </AnimatePresence>}

        <AnimatePresence mode="wait">
          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className="space-y-6">
              <SettingsTab teacher={teacher} />
              {teacher.role === 'ADMIN' && <details className="bg-slate-900/40 border border-rose-500/20 rounded-3xl p-6">
                <summary className="cursor-pointer font-bold text-rose-300">คำสั่งที่กระทบข้อมูลทั้งระบบ</summary>
                
                <div className="mt-4 bg-slate-800/50 p-5 rounded-2xl border border-rose-500/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">รีเซ็ตข้อมูลนักเรียนทุกคน (Reset All Students)</h4>
                    <p className="text-slate-400 text-sm">การดำเนินการนี้จะล้างข้อมูลการผ่านด่าน, เหรียญ, ตั๋วสุ่ม และการ์ดทั้งหมดของนักเรียนทุกคนในระบบ ข้อมูลจะไม่สามารถกู้คืนได้</p>
                  </div>
                  <button 
                    onClick={handleResetAllStudents}
                    disabled={isResettingAll}
                    className="w-full sm:w-auto whitespace-nowrap px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-rose-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isResettingAll ? <RefreshCw className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
                    รีเซ็ตทุกคน
                  </button>
                </div>
              </details>}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* STUDENT DETAIL MODAL */}
      <AnimatePresence>
        {selectedStudent && (
          <IndividualStudentProfile student={selectedStudent} onClose={closeStudentModals} />
        )}
        {editingStudent && (
          <EditStudentModal
            student={editingStudent}
            onClose={closeStudentModals}
            onSave={(updatedStudent) => {
              setStudentsList(prev => prev.map(s => s.id === updatedStudent.id ? { ...s, ...updatedStudent } : s));
              closeStudentModals();
            }}
          />
        )}
      </AnimatePresence>
      {/* SHARED CONFIRMATION DIALOG */}
      {confirmState && (
        <ConfirmDialog
          open={confirmState.open}
          onOpenChange={(open) => {
            if (!open) setConfirmState(null);
          }}
          title={confirmState.title}
          description={confirmState.description}
          confirmLabel={confirmState.confirmLabel}
          variant={confirmState.variant}
          requireText={confirmState.requireText}
          onConfirm={confirmState.onConfirm}
        />
      )}
    </div>
  );
}
