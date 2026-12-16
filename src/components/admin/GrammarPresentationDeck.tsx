'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Home,
  Lightbulb,
  Maximize2,
  Minimize2,
  RotateCcw,
  Scissors,
  Search,
  Sparkles,
  Trophy,
  Volume2,
  AlertTriangle,
  SlidersHorizontal,
  X,
  PanelRightOpen,
  PanelRightClose,
} from 'lucide-react';
import {
  GRAMMAR_TEACHING_UNITS,
  ONET_WRITING_BOOSTER_UNITS,
  CEFR_EXTENDED_UNITS,
  SINGLE_TOPIC_MASTERY_UNITS,
  ALL_TEACHING_UNITS,
  getClassroomTrack,
  getTrackStepNeighbors,
  findPrimaryTrackForUnit,
  type ClassroomTrackId,
  type TeachingPedagogyMode,
  type ConceptSlide,
  type GrammarTeachingUnit,
  type TeachingQuestionSlide,
} from '@/data/grammar/grammarPresentationData';
import { QUICK_GRAMMAR_CHEAT_SHEETS } from '@/data/grammar/quickGrammarCheatSheets';
import dynamic from 'next/dynamic';
import GrammarCheatSheetDrawer from './GrammarCheatSheetDrawer';
import { findUnifiedStepByUnitNumber } from '@/lib/grammar/unifiedCourseMeta';
import type { GrammarQuestion } from '@/lib/grammar/types';

const ClassroomKbDrillModal = dynamic(() => import('./ClassroomKbDrillModal'), {
  ssr: false,
});
import { DualModeLessonPanel } from './DualModeLessonPanel';
import IrregularVerbWarmupStage from './IrregularVerbWarmupStage';
import {
  ProductionLiveStage,
  WarmupLiveStage,
  WrapupLiveStage,
} from './Live2W3PStageViews';
import TeachingHomeCleanView from './TeachingHomeCleanView';
import PdfHandoutModal from './PdfHandoutModal';
import SyntaxBreakdownPanel from '@/components/grammar/SyntaxBreakdownPanel';
import {
  getPacingClientSnapshot,
  getPacingServerSnapshot,
  getRoomEntry,
  recordLastTaughtUnitInState,
  subscribePacingStore,
  toggleUnitCompletedInState,
  updatePacingStore,
} from '@/data/grammar/classroomPacingStore';
import { speakWithWebSpeech } from '@/utils/audio';
import ClickableWordText from './ClickableWordText';
import {
  lookupWordLocally,
  translateWordOnline,
  type WordDefinition,
} from '@/data/grammar/dictionaryLookup';
import {
  PEN_COLORS,
  PrintAndLineSummaryModal,
  RandomStudentWheelModal,
  SlideAnnotationCanvas,
  TeacherLiveToolsBar,
  type AnnotationTool,
} from './TeachingClassroomTools';

type TeachingStage =
  | 'verbs'
  | 'warmup'
  | 'concept'
  | 'practice'
  | 'onet'
  | 'production'
  | 'wrapup'
  | 'lesson_plan';

interface GrammarPresentationDeckProps {
  initialUnitNumber?: number;
  onExit?: () => void;
  exitLabel?: string;
}

const CHOICE_LABELS = ['A', 'B', 'C', 'D'] as const;
const ONET_CHOICE_LABELS = ['1', '2', '3', '4'] as const;

/**
 * Splits a dense keyFormula string (often separated by `|`) into readable visual lines.
 */
function parseFormulaLines(rawFormula: string): string[] {
  const parts = rawFormula
    .split(/\s*\|\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [rawFormula];
}

/**
 * Formats a bullet point that may contain `【Heading】` and `→` into structured parts.
 */
function renderFormattedBullet(
  text: string,
  onWordClick?: (wordOrPhrase: string, e?: React.MouseEvent) => void,
) {
  const bracketMatch = text.match(/^【([^】]+)】\s*(.*)$/);
  if (bracketMatch) {
    const [, tag, rest] = bracketMatch;
    return (
      <div className="space-y-1">
        <span className="inline-block px-2.5 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-extrabold mr-2">
          {tag}
        </span>
        <span className="text-slate-100">
          {onWordClick ? <ClickableWordText text={rest} onWordClick={onWordClick} /> : rest}
        </span>
      </div>
    );
  }
  return <span>{onWordClick ? <ClickableWordText text={text} onWordClick={onWordClick} /> : text}</span>;
}

function WordLookupCardContent({
  lookup,
  compact = false,
  onSpeak,
  onClose,
}: {
  lookup: WordDefinition & { loading?: boolean };
  compact?: boolean;
  onSpeak: (word: string) => void;
  onClose: () => void;
}) {
  const isModal = lookup.pos?.toLowerCase().includes('modal');
  const isPhrase =
    lookup.word.includes(' ') ||
    lookup.pos?.toLowerCase().includes('phrasal') ||
    lookup.pos?.toLowerCase().includes('idiom') ||
    lookup.pos?.toLowerCase().includes('collocation');

  return (
    <>
      <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
          <span
            className={`font-black uppercase tracking-wider px-2 py-0.5 rounded-lg border ${
              compact ? 'text-[10px]' : 'text-xs'
            } ${
              isModal
                ? 'bg-purple-500/20 text-purple-300 border-purple-400/40'
                : isPhrase
                  ? 'bg-teal-500/20 text-teal-300 border-teal-400/40'
                  : 'bg-amber-400/15 text-amber-300 border-amber-400/30'
            }`}
          >
            {isModal
              ? '⚙️ Modal'
              : isPhrase
                ? '📌 สำนวน/วลี'
                : '🔍 ศัพท์ด่วน'}
          </span>
          {lookup.pos && (
            <span
              className={`font-bold text-teal-300 bg-teal-400/15 px-1.5 py-0.5 rounded-md border border-teal-400/20 ${
                compact ? 'text-[10px]' : 'text-xs'
              }`}
            >
              {lookup.pos}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onSpeak(lookup.word)}
            className="p-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/30 text-xs font-bold cursor-pointer transition"
            title={`ฟังเสียงอ่าน ${lookup.word}`}
          >
            <Volume2 className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs cursor-pointer transition"
            title="ปิดหน้าต่างแปลศัพท์ (Esc)"
          >
            <X className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          </button>
        </div>
      </div>

      <div className={`${compact ? 'pt-2 space-y-1.5' : 'pt-3 space-y-2'}`}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-black text-white tracking-wide break-words ${
              compact ? 'text-lg leading-tight' : 'text-2xl'
            }`}
          >
            {lookup.word}
          </span>
          {lookup.loading && (
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 font-bold shrink-0">
              <span className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              ค้นหา...
            </span>
          )}
        </div>
        <div
          className={`font-extrabold text-amber-300 leading-snug ${
            compact ? 'text-sm' : 'text-lg'
          }`}
        >
          🇹🇭 {lookup.meaning}
        </div>
        {lookup.note && (
          <div
            className={`text-slate-300 leading-relaxed border-t border-slate-800/80 bg-slate-950/50 rounded-xl ${
              compact ? 'text-[11px] p-2' : 'text-xs pt-2 p-2.5'
            }`}
          >
            {lookup.note}
          </div>
        )}
        <div className="text-[10px] text-slate-500 pt-0.5 flex items-center justify-between gap-2">
          <span className="truncate">
            {lookup.source === 'local' ? 'คลังศัพท์ O-NET ม.3' : 'แปลภาษาออนไลน์'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-amber-400/80 hover:text-amber-300 underline cursor-pointer shrink-0"
          >
            ปิด (Esc)
          </button>
        </div>
      </div>
    </>
  );
}

export default function GrammarPresentationDeck({
  initialUnitNumber,
  onExit,
  exitLabel,
}: GrammarPresentationDeckProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);

  // Start on the clean 3-Pillar Home screen by default unless a specific initialUnitNumber was requested
  const [showTopicHub, setShowTopicHub] = useState<boolean>(
    initialUnitNumber === undefined,
  );
  const [activeTrackId, setActiveTrackId] = useState<ClassroomTrackId>(
    () => findPrimaryTrackForUnit(initialUnitNumber ?? 317) ?? 'CORE',
  );

  const [unitNumber, setUnitNumber] = useState<number>(initialUnitNumber ?? 317);
  const [stage, setStage] = useState<TeachingStage>('concept');
  const [pedagogyMode, setPedagogyMode] = useState<TeachingPedagogyMode>('2w3p');
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [projectorLargeText, setProjectorLargeText] = useState<boolean>(false);

  // Quick Grammar Cheat Sheet Side-by-Side Drawer State
  const [showCheatSheet, setShowCheatSheet] = useState<boolean>(false);
  const [showKbDrill, setShowKbDrill] = useState<boolean>(false);
  const [kbDrillLoading, setKbDrillLoading] = useState<boolean>(false);
  const [kbDrillQuestions, setKbDrillQuestions] = useState<GrammarQuestion[]>([]);
  const currentUnifiedStep = useMemo(
    () => findUnifiedStepByUnitNumber(unitNumber),
    [unitNumber],
  );

  const openKbDrillModal = useCallback(async () => {
    setKbDrillLoading(true);
    try {
      const { getKbQuestionsForTeachUnit } = await import('@/lib/grammar/unifiedCoursePath');
      setKbDrillQuestions(getKbQuestionsForTeachUnit(unitNumber));
      setShowKbDrill(true);
    } finally {
      setKbDrillLoading(false);
    }
  }, [unitNumber]);
  const [activeCheatSheetId, setActiveCheatSheetId] = useState<string>(
    QUICK_GRAMMAR_CHEAT_SHEETS[0].id,
  );

  // Clean lightweight classroom countdown timer (no studio soundboard chrome)
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const toggleClassroomTimer = useCallback((seconds: number) => {
    setTimerSeconds((prev) => (prev !== null ? null : seconds));
  }, []);

  useEffect(() => {
    if (timerSeconds === null) return;
    if (timerSeconds <= 0) {
      const clearId = window.setTimeout(() => setTimerSeconds(null), 1500);
      return () => window.clearTimeout(clearId);
    }
    const tickId = window.setTimeout(() => {
      setTimerSeconds((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(tickId);
  }, [timerSeconds]);

  // Collapsible classroom toolbar so the main header stays ultra-clean
  const [showClassroomTools, setShowClassroomTools] = useState<boolean>(false);

  // Teacher classroom controls
  const [showTranslation, setShowTranslation] = useState<boolean>(false);
  const [showClue, setShowClue] = useState<boolean>(false);
  const [showApproach, setShowApproach] = useState<boolean>(false);
  const [showMustKnow, setShowMustKnow] = useState<boolean>(false);
  const [showVocab, setShowVocab] = useState<boolean>(false);
  const [showEliminated, setShowEliminated] = useState<boolean>(false);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  // Click-to-Translate & Instant Dictionary State
  const [wordLookupState, setWordLookupState] = useState<(WordDefinition & { loading?: boolean }) | null>(null);
  const [quickSearchWord, setQuickSearchWord] = useState<string>('');
  const [floatingSelection, setFloatingSelection] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);

  const handleWordClick = useCallback(async (rawWord: string) => {
    // Preserve spaces for multi-word phrases and phrasal verbs
    const clean = rawWord.replace(/[^a-zA-Z\s-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return;

    // Check local dictionary cache first (< 1ms instant)
    const local = lookupWordLocally(clean);
    if (local) {
      setWordLookupState({ ...local, loading: false });
      return;
    }

    // Show loading state and fetch translation online
    setWordLookupState({
      word: clean,
      meaning: 'กำลังค้นหาคำแปล...',
      loading: true,
    });

    const res = await translateWordOnline(clean);
    setWordLookupState({
      ...res,
      loading: false,
    });
  }, []);

  // Listen to mouseup for drag-to-translate anywhere on screen
  useEffect(() => {
    const handleMouseUp = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        setFloatingSelection(null);
        return;
      }
      const rawText = sel.toString().trim();
      if (rawText.length >= 2 && rawText.length <= 60 && /[a-zA-Z]/.test(rawText)) {
        try {
          const range = sel.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setFloatingSelection({
            text: rawText,
            x: Math.max(20, rect.left + rect.width / 2),
            y: Math.max(20, rect.top - 8),
          });
        } catch {
          setFloatingSelection(null);
        }
      } else {
        setFloatingSelection(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  // Live classroom annotation, wheel & summary tools
  const [annotationTool, setAnnotationTool] = useState<AnnotationTool>('none');
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [clearCanvasSignal, setClearCanvasSignal] = useState<number>(0);
  const [showWheelModal, setShowWheelModal] = useState<boolean>(false);
  const [showSummaryModal, setShowSummaryModal] = useState<boolean>(false);

  // PDF Handout & Exam Paper Live Locator Modal State
  const [showHandoutModal, setShowHandoutModal] = useState<boolean>(false);
  const [zoomedChartUrl, setZoomedChartUrl] = useState<string | null>(null);

  // Per-Classroom Pacing Tracker (syncs seamlessly with TeachingHomeCleanView)
  const pacingState = useSyncExternalStore(
    subscribePacingStore,
    getPacingClientSnapshot,
    getPacingServerSnapshot,
  );
  const activeRoomName =
    pacingState.activeRoomByTrack[activeTrackId] ??
    pacingState.roomsByTrack[activeTrackId]?.[0] ??
    'ห้องหลัก';
  const isCurrentUnitCompleted = useMemo(() => {
    const entry = getRoomEntry(pacingState, activeTrackId, activeRoomName);
    return entry.completedUnits.includes(unitNumber);
  }, [pacingState, activeTrackId, activeRoomName, unitNumber]);

  // Ordered active classroom track & sequential neighbors (Easy → Hard)
  const activeTrack = useMemo(() => getClassroomTrack(activeTrackId), [activeTrackId]);
  const trackNav = useMemo(
    () => getTrackStepNeighbors(activeTrackId, unitNumber),
    [activeTrackId, unitNumber],
  );

  // Categorized Unit Groups for quick dropdown fallback
  const boosterCoreUnits = useMemo(
    () => ONET_WRITING_BOOSTER_UNITS.filter((u) => u.unitNumber >= 101 && u.unitNumber <= 105),
    [],
  );

  // Ordered newest exam year first: 2568 (109) -> 2567 (108) -> 2566 (107) -> 2565 (106)
  const pastExamUnits = useMemo(
    () =>
      ONET_WRITING_BOOSTER_UNITS.filter((u) => u.unitNumber >= 106 && u.unitNumber <= 109).sort(
        (a, b) => b.unitNumber - a.unitNumber,
      ),
    [],
  );

  const currentUnit: GrammarTeachingUnit = useMemo(() => {
    return (
      ALL_TEACHING_UNITS.find((u) => u.unitNumber === unitNumber) ??
      ONET_WRITING_BOOSTER_UNITS[0]
    );
  }, [unitNumber]);

  const activePool = useMemo(() => {
    if (unitNumber >= 301) return SINGLE_TOPIC_MASTERY_UNITS;
    if (unitNumber >= 201) return CEFR_EXTENDED_UNITS;
    return unitNumber >= 101 ? ONET_WRITING_BOOSTER_UNITS : GRAMMAR_TEACHING_UNITS;
  }, [unitNumber]);

  // Auto-link matching Grammar Bible chapter from active track or unit metadata
  useEffect(() => {
    if (unitNumber === 109 && stage === 'onet') {
      const qNum = 24 + slideIndex;
      if (qNum === 24) setActiveCheatSheetId('tenses');
      else if (qNum === 25) setActiveCheatSheetId('comparisons');
      else if (qNum === 26 || qNum === 30) setActiveCheatSheetId('connectors');
      else if (qNum === 27) setActiveCheatSheetId('prepositions-collocations');
      else if (qNum === 28) setActiveCheatSheetId('relative-pronouns');
      else if (qNum === 29) setActiveCheatSheetId('parts-of-speech');
      else if (qNum === 31) setActiveCheatSheetId('adjective-order');
      else if (qNum === 32) setActiveCheatSheetId('passive-voice');
    } else if (trackNav.current?.grammarBibleIds?.[0]) {
      setActiveCheatSheetId(trackNav.current.grammarBibleIds[0]);
    } else if (unitNumber === 101) setActiveCheatSheetId('connectors');
    else if (unitNumber === 102) setActiveCheatSheetId('comparisons');
    else if (unitNumber === 103) setActiveCheatSheetId('passive-voice');
    else if (unitNumber === 104) setActiveCheatSheetId('parts-of-speech');
    else if (unitNumber === 105) setActiveCheatSheetId('adjective-order');
    else if (currentUnit.dualModePlan?.recommendedCheatSheetId) {
      setActiveCheatSheetId(currentUnit.dualModePlan.recommendedCheatSheetId);
    }
  }, [unitNumber, stage, slideIndex, trackNav.current, currentUnit.dualModePlan?.recommendedCheatSheetId]);

  const slidesCount = useMemo(() => {
    if (
      stage === 'verbs' ||
      stage === 'warmup' ||
      stage === 'production' ||
      stage === 'wrapup' ||
      stage === 'lesson_plan'
    ) {
      return 1;
    }
    if (stage === 'concept') return currentUnit.conceptSlides.length;
    if (stage === 'practice') return currentUnit.practiceQuestions.length;
    return currentUnit.realOnetQuestions.length;
  }, [currentUnit, stage]);

  const openCheatSheetTopic = useCallback((sheetId: string) => {
    setActiveCheatSheetId(sheetId);
    setShowCheatSheet(true);
  }, []);

  const resetQuestionReveals = useCallback(() => {
    setShowTranslation(false);
    setShowClue(false);
    setShowApproach(false);
    setShowMustKnow(false);
    setShowVocab(false);
    setShowEliminated(false);
    setShowAnswer(false);
    setSelectedChoice(null);
    setClearCanvasSignal((s) => s + 1);
  }, []);

  const revealAllDeepAnalysis = useCallback(() => {
    setShowTranslation(true);
    setShowClue(true);
    setShowApproach(true);
    setShowMustKnow(true);
    setShowVocab(true);
    setShowEliminated(true);
    setShowAnswer(true);
  }, []);

  const selectUnit = useCallback(
    (
      num: number,
      nextStage?: TeachingStage,
      nextSlideIndex = 0,
      modeOverride?: TeachingPedagogyMode,
      trackOverride?: ClassroomTrackId,
    ) => {
      // Past exam units (106-109) default directly to 'onet' stage
      const resolvedStage: TeachingStage =
        nextStage ?? (num >= 106 && num <= 109 ? 'onet' : 'concept');
      const targetUnit = ALL_TEACHING_UNITS.find((u) => u.unitNumber === num);
      let resolvedTrackId = activeTrackId;
      if (trackOverride) {
        resolvedTrackId = trackOverride;
        setActiveTrackId(trackOverride);
      } else {
        const isInActiveTrack = getClassroomTrack(activeTrackId).lessons.some(
          (l) => l.unitNumber === num,
        );
        if (!isInActiveTrack) {
          const matchedTrack = findPrimaryTrackForUnit(num);
          if (matchedTrack) {
            resolvedTrackId = matchedTrack;
            setActiveTrackId(matchedTrack);
          }
        }
      }
      updatePacingStore((prev) => {
        const room =
          prev.activeRoomByTrack[resolvedTrackId] ??
          prev.roomsByTrack[resolvedTrackId]?.[0] ??
          'ห้องหลัก';
        return recordLastTaughtUnitInState(prev, resolvedTrackId, room, num);
      });
      setPedagogyMode(modeOverride ?? targetUnit?.dualModePlan?.defaultMode ?? '2w3p');
      setUnitNumber(num);
      setStage(resolvedStage);
      setSlideIndex(nextSlideIndex);
      setShowTopicHub((wasHub) => {
        if (wasHub && typeof window !== 'undefined') {
          window.history.pushState({ teachView: 'lesson', unitNumber: num }, '', window.location.href);
        }
        return false;
      });
      resetQuestionReveals();
    },
    [activeTrackId, resetQuestionReveals],
  );

  const returnToTopicHub = useCallback(() => {
    setShowTopicHub(true);
    if (typeof window !== 'undefined' && window.history.state?.teachView === 'lesson') {
      window.history.back();
    }
  }, []);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const state = event.state as { teachView?: string } | null;
      if (state?.teachView !== 'lesson') {
        setShowTopicHub(true);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const selectStage = useCallback(
    (nextStage: TeachingStage) => {
      setStage(nextStage);
      setSlideIndex(0);
      resetQuestionReveals();
    },
    [resetQuestionReveals],
  );

  const goToNextOrderedLesson = useCallback(
    (preferredStage?: TeachingStage) => {
      const nav = getTrackStepNeighbors(activeTrackId, unitNumber);
      if (nav.current) {
        if (nav.next) {
          selectUnit(nav.next.unitNumber, preferredStage, 0);
        }
        return;
      }
      const idxInPool = activePool.findIndex((u) => u.unitNumber === unitNumber);
      if (idxInPool >= 0 && idxInPool < activePool.length - 1) {
        selectUnit(activePool[idxInPool + 1].unitNumber, preferredStage, 0);
      }
    },
    [activeTrackId, activePool, unitNumber, selectUnit],
  );

  const goToPrevOrderedLesson = useCallback(
    (preferredStage?: TeachingStage) => {
      const nav = getTrackStepNeighbors(activeTrackId, unitNumber);
      if (nav.current) {
        if (nav.prev) {
          selectUnit(nav.prev.unitNumber, preferredStage, 0);
        }
        return;
      }
      const idxInPool = activePool.findIndex((u) => u.unitNumber === unitNumber);
      if (idxInPool > 0) {
        selectUnit(activePool[idxInPool - 1].unitNumber, preferredStage, 0);
      }
    },
    [activeTrackId, activePool, unitNumber, selectUnit],
  );

  const goNext = useCallback(() => {
    if (slideIndex < slidesCount - 1) {
      setSlideIndex((prev) => prev + 1);
      resetQuestionReveals();
      return;
    }
    if (stage === 'verbs') {
      selectStage('warmup');
    } else if (stage === 'warmup' || stage === 'lesson_plan') {
      if (currentUnit.conceptSlides.length > 0) {
        selectStage('concept');
      } else if (currentUnit.practiceQuestions.length > 0) {
        selectStage('practice');
      } else if (currentUnit.realOnetQuestions.length > 0) {
        selectStage('onet');
      }
    } else if (stage === 'concept') {
      if (currentUnit.practiceQuestions.length > 0) {
        selectStage('practice');
      } else if (currentUnit.realOnetQuestions.length > 0) {
        selectStage('onet');
      } else if (currentUnit.dualModePlan) {
        selectStage('production');
      } else {
        goToNextOrderedLesson();
      }
    } else if (stage === 'practice') {
      if (currentUnit.realOnetQuestions.length > 0) {
        selectStage('onet');
      } else if (currentUnit.dualModePlan) {
        selectStage('production');
      } else {
        goToNextOrderedLesson();
      }
    } else if (stage === 'onet') {
      if (currentUnit.dualModePlan && !(unitNumber >= 106 && unitNumber <= 109)) {
        selectStage('production');
      } else {
        goToNextOrderedLesson();
      }
    } else if (stage === 'production') {
      selectStage('wrapup');
    } else {
      goToNextOrderedLesson();
    }
  }, [
    slideIndex,
    slidesCount,
    stage,
    unitNumber,
    currentUnit,
    resetQuestionReveals,
    selectStage,
    goToNextOrderedLesson,
  ]);

  const goPrev = useCallback(() => {
    if (slideIndex > 0) {
      setSlideIndex((prev) => prev - 1);
      resetQuestionReveals();
      return;
    }
    if (stage === 'wrapup') {
      selectStage('production');
    } else if (stage === 'production') {
      if (currentUnit.realOnetQuestions.length > 0) {
        setStage('onet');
        setSlideIndex(currentUnit.realOnetQuestions.length - 1);
        resetQuestionReveals();
      } else if (currentUnit.practiceQuestions.length > 0) {
        setStage('practice');
        setSlideIndex(currentUnit.practiceQuestions.length - 1);
        resetQuestionReveals();
      } else {
        selectStage('concept');
      }
    } else if (stage === 'onet') {
      if (currentUnit.practiceQuestions.length > 0) {
        setStage('practice');
        setSlideIndex(currentUnit.practiceQuestions.length - 1);
        resetQuestionReveals();
      } else if (currentUnit.conceptSlides.length > 0) {
        setStage('concept');
        setSlideIndex(currentUnit.conceptSlides.length - 1);
        resetQuestionReveals();
      } else {
        goToPrevOrderedLesson();
      }
    } else if (stage === 'practice') {
      if (currentUnit.conceptSlides.length > 0) {
        setStage('concept');
        setSlideIndex(currentUnit.conceptSlides.length - 1);
        resetQuestionReveals();
      } else {
        goToPrevOrderedLesson();
      }
    } else if (stage === 'concept') {
      selectStage('warmup');
    } else if (stage === 'warmup') {
      selectStage('verbs');
    } else if (stage === 'verbs' || stage === 'lesson_plan') {
      goToPrevOrderedLesson();
    }
  }, [
    slideIndex,
    stage,
    currentUnit,
    resetQuestionReveals,
    selectStage,
    goToPrevOrderedLesson,
  ]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (showKbDrill) {
        if (e.key === 'Escape') setShowKbDrill(false);
        return;
      }
      if (!showTopicHub && e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (!showTopicHub && e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'g' || e.key === 'G') {
        setShowCheatSheet((v) => !v);
      } else if (e.key === 'p' || e.key === 'P') {
        setShowHandoutModal((v) => !v);
      } else if (e.key === 'Escape') {
        setWordLookupState(null);
        setZoomedChartUrl(null);
        setShowHandoutModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, showTopicHub, showKbDrill]);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && deckRef.current) {
        await deckRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on unsupported browsers
    }
  };

  const currentConcept: ConceptSlide | null =
    stage === 'concept' ? currentUnit.conceptSlides[slideIndex] ?? null : null;

  const currentQuestion: TeachingQuestionSlide | null =
    stage === 'practice'
      ? currentUnit.practiceQuestions[slideIndex] ?? null
      : stage === 'onet'
        ? currentUnit.realOnetQuestions[slideIndex] ?? null
        : null;

  // Compute exact synced PDF page & highlight coordinates for the printed worksheet / exam sheet
  const worksheetSyncInfo = useMemo(() => {
    if (unitNumber >= 101 && unitNumber <= 105) {
      const uIdx = unitNumber - 100; // 1..5
      if (stage === 'concept') {
        const page = (uIdx - 1) * 2 + 1; // 1, 3, 5, 7, 9
        return {
          docType: 'content' as const,
          docTitle: 'เอกสารใบความรู้ (เนื้อหา.pdf)',
          page,
          totalPages: 10,
          pageImage: `/pdfs/pages/content-p${page}.jpg`,
          pdfUrl: `/pdfs/onet-content.pdf#page=${page}`,
          buttonLabel: `📄 ดูใบงาน (หน้า ${page}/10 • เนื้อหา Unit ${uIdx})`,
          positionTitle: `ใบความรู้ หน้า ${page}/10 — Unit ${uIdx}: Part 1 (สรุปโครงสร้าง & จุดหลอก)`,
          highlightTop: 21,
          highlightHeight: 74,
        };
      }
      // Practice Quiz TRY IT 1..5
      const page = (uIdx - 1) * 2 + 2; // 2, 4, 6, 8, 10
      const qNum = slideIndex + 1;
      return {
        docType: 'content' as const,
        docTitle: 'เอกสารใบความรู้ (เนื้อหา.pdf)',
        page,
        totalPages: 10,
        pageImage: `/pdfs/pages/content-p${page}.jpg`,
        pdfUrl: `/pdfs/onet-content.pdf#page=${page}`,
        buttonLabel: `📄 ดูใบงาน (หน้า ${page}/10 • TRY IT ข้อ ${qNum})`,
        positionTitle: `ใบความรู้ หน้า ${page}/10 — Unit ${uIdx}: ส่วนที่ 1. TRY IT ข้อที่ ${qNum}/5`,
        highlightTop: 18 + slideIndex * 6.5,
        highlightHeight: 7.2,
      };
    }

    if (unitNumber >= 106 && unitNumber <= 109) {
      const examIdx = unitNumber - 105; // 1=2565, 2=2566, 3=2567, 4=2568
      const year = 2564 + examIdx;
      const qNum = 24 + slideIndex;
      const isPart1 = qNum <= 27;
      const page = (examIdx - 1) * 2 + (isPart1 ? 1 : 2); // 1..8
      let highlightTop = 48 + (qNum - 24) * 11;
      let highlightHeight = 10;
      if (page === 7) {
        // 2568 Part 1 has the bar chart at the top
        highlightTop = 62 + (qNum - 24) * 8;
        highlightHeight = 8;
      } else if (!isPart1) {
        highlightTop = 43 + (qNum - 28) * 10.2;
        highlightHeight = 9.5;
      }
      return {
        docType: 'exam' as const,
        docTitle: 'เอกสารชุดข้อสอบจริง (ข้อสอบ.pdf)',
        page,
        totalPages: 8,
        pageImage: `/pdfs/pages/exam-p${page}.jpg`,
        pdfUrl: `/pdfs/onet-exam.pdf#page=${page}`,
        buttonLabel: `📄 ดูใบข้อสอบ (หน้า ${page}/8 • O-NET ${year} ข้อ ${qNum})`,
        positionTitle: `ชุดข้อสอบจริง หน้า ${page}/8 — O-NET ปี ${year} ข้อที่ ${qNum}`,
        highlightTop,
        highlightHeight,
      };
    }

    return {
      docType: 'content' as const,
      docTitle: 'เอกสารใบความรู้ (เนื้อหา.pdf)',
      page: 1,
      totalPages: 10,
      pageImage: '/pdfs/pages/content-p1.jpg',
      pdfUrl: '/pdfs/onet-content.pdf#page=1',
      buttonLabel: '📄 เปิดดูไฟล์ใบงาน & ข้อสอบ PDF',
      positionTitle: 'เอกสารใบความรู้และข้อสอบ O-NET ม.3',
      highlightTop: 20,
      highlightHeight: 60,
    };
  }, [unitNumber, stage, slideIndex, currentQuestion]);

  return (
    <div
      ref={deckRef}
      className={`flex flex-row bg-slate-950 text-slate-100 border border-slate-800/90 shadow-2xl overflow-hidden ${
        isFullscreen ? 'h-screen rounded-none' : 'h-[calc(100vh-1.5rem)] rounded-3xl'
      }`}
    >
      {/* LEFT TEACHING AREA: Header + Main Workspace + Drawer + Footer */}
      <div className="flex-1 min-w-0 flex flex-col min-h-0">
      {/* ═══════════════════════════════════════════════════════════════════════
          CLEAN CLASSROOM TOP BAR (Focus 100% on Teaching Grammar & Exam Techniques)
          ═══════════════════════════════════════════════════════════════════════ */}
      <header className="shrink-0 bg-slate-900/95 border-b border-slate-800 px-4 md:px-6 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Back / Home / Track Context & Ordered Lesson Picker */}
          <div className="flex items-center gap-2 flex-wrap">
            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 hover:text-white border border-indigo-500/35 transition cursor-pointer"
              >
                ← {exitLabel || 'กลับหน้าแอดมิน'}
              </button>
            )}

            {!showTopicHub && (
              <button
                type="button"
                onClick={returnToTopicHub}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                ย้อนกลับหน้าเลือกบท
              </button>
            )}

            <button
              type="button"
              onClick={returnToTopicHub}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                showTopicHub
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-500/10'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              เลือกห้อง/บทเรียน
            </button>

            {!showTopicHub && trackNav.current && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-200 text-xs font-black">
                {activeTrack.shortLabel} • บทที่ {trackNav.current.order}/{trackNav.total}
              </span>
            )}

            {!showTopicHub && (
              <select
                aria-label="เลือกบทเรียน"
                value={unitNumber}
                onChange={(e) => selectUnit(Number(e.target.value))}
                className="bg-slate-950 border border-slate-700 text-slate-100 text-xs font-bold rounded-xl px-3 py-1.5 max-w-[230px] sm:max-w-[320px] focus:outline-none focus:border-amber-400"
              >
                <optgroup label={`📘 เส้นทางหลัก ${activeTrack.shortLabel} (เรียงง่าย → ยาก)`}>
                  {activeTrack.lessons.map((lesson) => {
                    const u = ALL_TEACHING_UNITS.find((item) => item.unitNumber === lesson.unitNumber);
                    if (!u) return null;
                    return (
                      <option key={`track-${lesson.unitNumber}`} value={lesson.unitNumber}>
                        บทที่ {lesson.order}: {u.title}
                      </option>
                    );
                  })}
                </optgroup>
                {(() => {
                  const seen = new Set(activeTrack.lessons.map((l) => l.unitNumber));
                  const extraPast = pastExamUnits.filter((u) => !seen.has(u.unitNumber));
                  extraPast.forEach((u) => seen.add(u.unitNumber));
                  const extraBooster = boosterCoreUnits.filter((u) => !seen.has(u.unitNumber));
                  extraBooster.forEach((u) => seen.add(u.unitNumber));
                  const extraArchive = [
                    ...GRAMMAR_TEACHING_UNITS,
                    ...SINGLE_TOPIC_MASTERY_UNITS,
                    ...CEFR_EXTENDED_UNITS,
                  ].filter((u) => !seen.has(u.unitNumber));

                  return (
                    <>
                      {extraPast.length > 0 && (
                        <optgroup label="🏆 ข้อสอบจริง O-NET รายปี (2568–2565)">
                          {extraPast.map((u) => (
                            <option key={u.id} value={u.unitNumber}>
                              {u.title}
                            </option>
                          ))}
                        </optgroup>
                      )}
                      {extraBooster.length > 0 && (
                        <optgroup label="🎯 O-NET Writing Booster (อื่นๆ)">
                          {extraBooster.map((u) => (
                            <option key={u.id} value={u.unitNumber}>
                              {u.title}
                            </option>
                          ))}
                        </optgroup>
                      )}
                      {extraArchive.length > 0 && (
                        <optgroup label="📚 คลังบทเรียนอื่นๆ (ม.1–ม.ปลาย/B2)">
                          {extraArchive.map((u) => (
                            <option key={u.id} value={u.unitNumber}>
                              [Unit {u.unitNumber}] {u.title}
                            </option>
                          ))}
                        </optgroup>
                      )}
                    </>
                  );
                })()}
              </select>
            )}
          </div>

          {/* Center: Clean Sequential Classroom Stages */}
          {!showTopicHub && (
            <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => selectStage('verbs')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  stage === 'verbs'
                    ? 'bg-rose-400 text-slate-950 shadow-sm'
                    : 'text-rose-200 hover:bg-slate-800'
                }`}
                title="ท่องกริยา 3 ช่องเปิดคาบ"
              >
                🔥 กริยา 3 ช่อง
              </button>
              <button
                type="button"
                onClick={() => selectStage('warmup')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  stage === 'warmup'
                    ? 'bg-cyan-400 text-slate-950 shadow-sm'
                    : 'text-cyan-200 hover:bg-slate-800'
                }`}
                title="นำเข้าสู่บทเรียน (Warm-up)"
              >
                ⚡ นำเข้า
              </button>
              {currentUnit.conceptSlides.length > 0 && (
                <button
                  type="button"
                  onClick={() => selectStage('concept')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    stage === 'concept'
                      ? 'bg-sky-400 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  สอนเนื้อหา ({currentUnit.conceptSlides.length})
                </button>
              )}
              {currentUnit.practiceQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => selectStage('practice')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    stage === 'practice'
                      ? 'bg-emerald-400 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  ฝึกทำ ({currentUnit.practiceQuestions.length})
                </button>
              )}
              {currentUnit.realOnetQuestions.length > 0 && (
                <button
                  type="button"
                  onClick={() => selectStage('onet')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    stage === 'onet'
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  {unitNumber >= 201 ? 'ข้อสอบประยุกต์' : 'ข้อสอบ O-NET'} ({currentUnit.realOnetQuestions.length})
                </button>
              )}
              {currentUnit.dualModePlan && (
                <>
                  <button
                    type="button"
                    onClick={() => selectStage('production')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      stage === 'production'
                        ? 'bg-teal-400 text-slate-950 shadow-sm'
                        : 'text-teal-200 hover:bg-slate-800'
                    }`}
                  >
                    🎯 ชิ้นงาน
                  </button>
                  <button
                    type="button"
                    onClick={() => selectStage('wrapup')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      stage === 'wrapup'
                        ? 'bg-violet-400 text-slate-950 shadow-sm'
                        : 'text-violet-200 hover:bg-slate-800'
                    }`}
                  >
                    🏁 สรุป
                  </button>
                </>
              )}
            </div>
          )}

          {/* Right: Clean Grammar Bible Drawer + Compact Classroom Tools Toggle + Fullscreen */}
          <div className="flex items-center gap-2 flex-wrap">
            {timerSeconds !== null && (
              <button
                type="button"
                onClick={() => setTimerSeconds(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-black tabular-nums cursor-pointer shadow"
                title="คลิกเพื่อหยุดจับเวลา"
              >
                <Clock className="w-3.5 h-3.5" />
                {Math.floor(timerSeconds / 60)}:{String(timerSeconds % 60).padStart(2, '0')}
              </button>
            )}

            <button
              type="button"
              disabled={kbDrillLoading}
              onClick={openKbDrillModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer bg-sky-500/20 hover:bg-sky-500/30 disabled:opacity-60 text-sky-200 border-sky-400/50"
              title="เปิดโจทย์ฝึกทำร่วมกันทั้งห้องแบบจอใหญ่จากคลัง Grammar KB"
            >
              <span>{kbDrillLoading ? 'กำลังโหลดโจทย์...' : '🎯 ครูพาทำโจทย์ (จอใหญ่)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCheatSheet((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                showCheatSheet
                  ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow'
                  : 'bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border-emerald-500/40'
              }`}
              title="เปิด/ปิด คัมภีร์แกรมม่าข้างกาย (G)"
            >
              {showCheatSheet ? (
                <PanelRightClose className="w-4 h-4" />
              ) : (
                <PanelRightOpen className="w-4 h-4" />
              )}
              คัมภีร์แกรมม่า
            </button>

            <button
              type="button"
              onClick={() => setProjectorLargeText((v) => !v)}
              aria-pressed={projectorLargeText}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                projectorLargeText
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title="ขยายขนาดตัวอักษร 120% สำหรับฉายขึ้นโปรเจกเตอร์ให้นักเรียนหลังห้องอ่านชัด"
            >
              <span>A+</span>
              <span className="hidden sm:inline">{projectorLargeText ? 'จอใหญ่ (เปิด)' : 'จอโปรเจกเตอร์'}</span>
            </button>

            {!showTopicHub && (
              <button
                type="button"
                onClick={() => setShowClassroomTools((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  showClassroomTools || annotationTool !== 'none'
                    ? 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                }`}
                title="เครื่องมือช่วยสอน (ปากกา วงล้อสุ่มชื่อ ค้นศัพท์ พิมพ์ A4 PDF แผน 2W3P)"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                เครื่องมือสอน
              </button>
            )}

            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              title={isFullscreen ? 'ย่อจอ' : 'ขยายเต็มจอ'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean Collapsible Classroom Tools Bar (Pen, Wheel, Timer, Word Lookup, PDF Handout, Lesson Plan) */}
        {!showTopicHub && (showClassroomTools || annotationTool !== 'none') && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <TeacherLiveToolsBar
                tool={annotationTool}
                penColor={penColor}
                onChangeTool={setAnnotationTool}
                onChangeColor={setPenColor}
                onClear={() => setClearCanvasSignal((s) => s + 1)}
                onOpenWheel={() => setShowWheelModal(true)}
                onOpenSummary={() => setShowSummaryModal(true)}
                lessonTitle={currentUnit.title}
              />

              <button
                type="button"
                onClick={() => toggleClassroomTimer(60)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-bold cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5" />
                {timerSeconds !== null ? 'หยุดเวลา' : 'จับเวลา 1 นาที'}
              </button>

              <button
                type="button"
                onClick={() => setShowHandoutModal(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/35 text-xs font-bold cursor-pointer"
              >
                {worksheetSyncInfo.buttonLabel}
              </button>

              {currentUnit.dualModePlan && (
                <button
                  type="button"
                  onClick={() => selectStage('lesson_plan')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    stage === 'lesson_plan'
                      ? 'bg-indigo-400 text-slate-950 border-indigo-300'
                      : 'bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 border-indigo-400/35'
                  }`}
                >
                  📋 แผนสอน 2W3P/TBL
                </button>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickSearchWord.trim()) {
                  handleWordClick(quickSearchWord.trim());
                }
              }}
              className="relative flex items-center"
            >
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
              <input
                type="text"
                value={quickSearchWord}
                onChange={(e) => setQuickSearchWord(e.target.value)}
                placeholder="ค้นคำศัพท์ด่วน..."
                className="pl-8 pr-2.5 py-1.5 w-40 sm:w-48 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </form>
          </div>
        )}
      </header>

      {/* ═══════════════════════════════════════════════════════════════════════
          MAIN WORKSPACE (SUPPORTS SIDE-BY-SIDE GRAMMAR CHEAT SHEET DRAWER)
          ═══════════════════════════════════════════════════════════════════════ */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden relative">
        {/* PRIMARY CONTENT AREA */}
        <main
          className={`relative flex-1 min-h-0 p-4 sm:p-6 md:p-8 overflow-y-auto ${
            projectorLargeText ? 'text-[1.18em] leading-relaxed' : ''
          }`}
        >
          {!showTopicHub && (
            <SlideAnnotationCanvas
              tool={annotationTool}
              penColor={penColor}
              clearSignal={clearCanvasSignal}
            />
          )}

          {/* ───────────────────────────────────────────────────────────────────
              VIEW 1: CLEAN TEACHING HOME SCREEN (หน้าแรกเลือกเนื้อหาที่จะสอน)
              ─────────────────────────────────────────────────────────────────── */}
          {showTopicHub ? (
            <TeachingHomeCleanView
              activeTrackId={activeTrackId}
              onSelectTrack={(trackId) => setActiveTrackId(trackId)}
              onStartTrackLesson={(trackId, targetUnitNumber, nextStage) => {
                selectUnit(targetUnitNumber, nextStage, 0, undefined, trackId);
              }}
              onOpenUnitDirect={(targetUnitNumber, nextStage) => {
                selectUnit(targetUnitNumber, nextStage, 0);
              }}
              onOpenPdfModal={() => setShowHandoutModal(true)}
            />
          ) : (
            /* ───────────────────────────────────────────────────────────────────
               VIEW 2: FULL-SCREEN READABLE CLASSROOM TEACHING VIEW (โหมดกำลังสอน)
               ─────────────────────────────────────────────────────────────────── */
            <div className="max-w-[1440px] mx-auto space-y-5">
              {/* Unit Title & Quick Slide/Question Number Bar */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-lg bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs font-black">
                        {currentUnit.gradeLabel || 'O-NET Writing Booster'}
                      </span>
                      {currentUnit.cefrBand && (
                        <span className="px-2.5 py-0.5 rounded-lg bg-violet-500/20 text-violet-200 border border-violet-400/35 text-xs font-black">
                          CEFR {currentUnit.cefrBand}
                        </span>
                      )}
                      {currentUnit.thaiStandards && currentUnit.thaiStandards.length > 0 && (
                        <span className="px-2.5 py-0.5 rounded-lg bg-sky-500/15 text-sky-200 border border-sky-400/30 text-xs font-bold">
                          {currentUnit.thaiStandards.join(' • ')}
                        </span>
                      )}
                      <h1 className="text-lg sm:text-xl font-black text-white">
                        {currentUnit.title}
                      </h1>
                    </div>
                  </div>

                  {/* Quick Jump Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {stage === 'concept' &&
                      currentUnit.conceptSlides.map((_, sIdx) => (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() => {
                            setSlideIndex(sIdx);
                            resetQuestionReveals();
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                            slideIndex === sIdx
                              ? 'bg-sky-400 text-slate-950 shadow'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          สไลด์ {sIdx + 1}
                        </button>
                      ))}
                    {(stage === 'practice' || stage === 'onet') &&
                      Array.from({ length: slidesCount }).map((_, qIdx) => {
                        const pillLabel =
                          stage === 'onet' && unitNumber >= 106 && unitNumber <= 109
                            ? 24 + qIdx
                            : qIdx + 1;
                        return (
                          <button
                            key={qIdx}
                            type="button"
                            onClick={() => {
                              setSlideIndex(qIdx);
                              resetQuestionReveals();
                            }}
                            className={`w-9 h-9 rounded-xl text-xs font-black transition cursor-pointer flex items-center justify-center ${
                              slideIndex === qIdx
                                ? stage === 'onet'
                                  ? 'bg-amber-400 text-slate-950 shadow'
                                  : 'bg-emerald-400 text-slate-950 shadow'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            {pillLabel}
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Subtle Golden Trick Banner */}
                <div className="px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[11px] shrink-0">
                      สูตรลัดประจำบท
                    </span>
                    <span className="text-amber-100 font-semibold leading-relaxed">
                      {currentUnit.goldenTrick}
                    </span>
                  </div>
                </div>

                {trackNav.current && (
                  <div className="px-3.5 py-2 rounded-xl bg-slate-950/60 border border-slate-800/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                    <span className="min-w-0">
                      <strong className="text-sky-400 mr-1">เชื่อมเนื้อหา:</strong>
                      {trackNav.current.prerequisiteNote}
                    </span>
                    <span className="text-emerald-300 font-semibold">
                      → {trackNav.current.nextLinkNote}
                    </span>
                  </div>
                )}
              </div>

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 0A: DAILY 3-COLUMN IRREGULAR VERBS WARM-UP DRILL
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'verbs' && (
                <IrregularVerbWarmupStage
                  onStartTimer={(seconds) => toggleClassroomTimer(seconds)}
                  onProceedNext={() => selectStage('warmup')}
                  nextLabel="ไปขั้น Warm-up ของบทนี้ →"
                />
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 0B: LIVE 2W3P WARM-UP PROJECTOR SLIDE
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'warmup' && (
                <WarmupLiveStage
                  unit={currentUnit}
                  onStartTimer={(seconds) => toggleClassroomTimer(seconds)}
                  onOpenWheel={() => setShowWheelModal(true)}
                  onProceedPresent={() =>
                    selectStage(currentUnit.conceptSlides.length > 0 ? 'concept' : 'practice')
                  }
                  onWordClick={handleWordClick}
                />
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 0C: DUAL-MODE LESSON PLAN (2W3P / TBL SWITCHER)
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'lesson_plan' && (
                <DualModeLessonPanel
                  unit={currentUnit}
                  mode={pedagogyMode}
                  onChangeMode={setPedagogyMode}
                  onJumpToStage={(next) => selectStage(next)}
                  onOpenCheatSheet={(sheetId) => {
                    if (sheetId) setActiveCheatSheetId(sheetId);
                    setShowCheatSheet(true);
                  }}
                  onOpenWheel={() => setShowWheelModal(true)}
                  onOpenPrintModal={() => setShowSummaryModal(true)}
                  onStartTimer={(seconds) => toggleClassroomTimer(seconds)}
                  onWordClick={handleWordClick}
                />
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 4: LIVE 2W3P PRODUCTION & MINI-PROJECT STAGE
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'production' && (
                <ProductionLiveStage
                  unit={currentUnit}
                  onStartTimer={(seconds) => toggleClassroomTimer(seconds)}
                  onOpenWheel={() => setShowWheelModal(true)}
                  onOpenPrintModal={() => setShowSummaryModal(true)}
                  onProceedWrapup={() => selectStage('wrapup')}
                />
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 5: LIVE 2W3P WRAP-UP & EXIT TICKET STAGE
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'wrapup' && (
                <WrapupLiveStage
                  unit={currentUnit}
                  onStartTimer={(seconds) => toggleClassroomTimer(seconds)}
                  onOpenWheel={() => setShowWheelModal(true)}
                  onBackHome={() => setShowTopicHub(true)}
                  onNextUnit={() => {
                    if (trackNav.next) {
                      selectUnit(trackNav.next.unitNumber, 'verbs', 0);
                    } else if (!trackNav.current) {
                      const idxInPool = activePool.findIndex((u) => u.unitNumber === unitNumber);
                      if (idxInPool >= 0 && idxInPool < activePool.length - 1) {
                        selectUnit(activePool[idxInPool + 1].unitNumber, 'verbs', 0);
                        return;
                      }
                      setShowTopicHub(true);
                    } else {
                      setShowTopicHub(true);
                    }
                  }}
                />
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 1: CONCEPT & TRICK SLIDES (ตัวหนังสือใหญ่ เต็มจอ อ่านง่าย ไม่ฉีกคำ)
                  ═══════════════════════════════════════════════════════════════ */}
              {stage === 'concept' && currentConcept && (
                <div className="space-y-6">
                  {/* Slide Heading (top-right kept empty for clean fullscreen view) */}
                  <div className="px-1">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug">
                      {currentConcept.slideTitle}
                    </h2>
                  </div>

                  {/* Key Formula Card */}
                  <div className="p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-sky-950/60 via-slate-900 to-indigo-950/50 border-l-4 border-sky-400 border-t border-r border-b border-sky-400/25 space-y-3 shadow-lg">
                    <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      แกนหลักที่ต้องจำให้ได้
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {parseFormulaLines(currentConcept.keyFormula).map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className="px-5 py-3.5 rounded-2xl bg-slate-950/85 border border-sky-500/25 text-lg sm:text-xl md:text-2xl font-extrabold text-white whitespace-pre-line leading-relaxed"
                        >
                          <ClickableWordText text={line} onWordClick={handleWordClick} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Plain-Thai Intro & Thai-vs-English Contrast Card (Contrastive Analysis) */}
                  {(currentConcept.thaiContrastIntro ||
                    (currentConcept.thaiVsEnglishPairs && currentConcept.thaiVsEnglishPairs.length > 0)) && (
                    <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-emerald-950/45 via-slate-900 to-slate-900 border border-emerald-500/35 space-y-4 shadow-lg">
                      <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                        <Lightbulb className="w-4 h-4" />
                        เข้าใจที่มาแบบคนไทย (เทียบวิธีคิดไทย vs โครงสร้างอังกฤษ)
                      </div>
                      {currentConcept.thaiContrastIntro && (
                        <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                          {currentConcept.thaiContrastIntro}
                        </p>
                      )}
                      {currentConcept.thaiVsEnglishPairs && currentConcept.thaiVsEnglishPairs.length > 0 && (
                        <div className="grid grid-cols-1 gap-3 pt-1">
                          {currentConcept.thaiVsEnglishPairs.map((pair, pIdx) => (
                            <div
                              key={pIdx}
                              className="rounded-2xl bg-slate-950/80 border border-slate-800 p-4 space-y-2.5"
                            >
                              <div className="text-xs sm:text-sm font-black text-amber-300">
                                จุดต่างที่ {pIdx + 1}: {pair.thaiHabit}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                <div className="p-3 rounded-xl bg-rose-950/35 border border-rose-500/30 text-sm sm:text-base text-rose-200">
                                  <span className="font-black text-rose-400 mr-1.5">✗ มักแปลผิดเป็น:</span>
                                  <span className="line-through decoration-rose-400/70">{pair.wrongLiteral}</span>
                                </div>
                                <div className="p-3 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-sm sm:text-base text-emerald-100 font-bold flex items-start justify-between gap-2">
                                  <span>
                                    <span className="font-black text-emerald-400 mr-1.5">✓ ที่ถูกต้อง:</span>
                                    <ClickableWordText text={pair.correctEnglish} onWordClick={handleWordClick} />
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => speakWithWebSpeech(pair.correctEnglish)}
                                    className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/30 shrink-0 cursor-pointer"
                                    title="ฟังเสียงอ่าน"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                                <strong className="text-sky-300 mr-1">เหตุผล:</strong>
                                {pair.explanation}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Interactive Color-Coded Visual Syntax Dissector (when slide has syntaxBreakdowns) */}
                  {currentConcept.syntaxBreakdowns && currentConcept.syntaxBreakdowns.length > 0 && (
                    <SyntaxBreakdownPanel
                      key={`${currentUnit.id}-syntax-${slideIndex}`}
                      examples={currentConcept.syntaxBreakdowns}
                      projectorMode
                    />
                  )}

                  {/* Core Bullet Points (Only shown for legacy units that still use bulletPoints) */}
                  {currentConcept.bulletPoints.length > 0 && (
                    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-md">
                      <div className="text-sm font-black text-amber-300 uppercase tracking-wider">
                        📌 สรุปประเด็นสำคัญ (เข้าใจง่ายทีละขั้น)
                      </div>
                      <ul className="space-y-3">
                        {currentConcept.bulletPoints.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-base sm:text-lg text-slate-100 leading-relaxed"
                          >
                            <span className="mt-0.5 w-7 h-7 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-black flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div className="flex-1">
                              {renderFormattedBullet(point, handleWordClick)}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Color-Coded Academic Categories Grid / Table */}
                  {currentConcept.signalTable && currentConcept.signalTable.length > 0 && (
                    <div className="bg-slate-900/95 border border-slate-800 rounded-3xl overflow-hidden shadow-lg">
                      <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                          📚 แยกหมวดหมู่ชัดเจน • แตะคำศัพท์ภาษาอังกฤษเพื่อแปล (กด 🔊 ฟังเสียง)
                        </span>
                      </div>
                      <div
                        className={`p-4 sm:p-6 grid gap-5 ${
                          currentConcept.signalTable.length === 1
                            ? 'grid-cols-1'
                            : 'grid-cols-1 lg:grid-cols-2'
                        }`}
                      >
                      {currentConcept.signalTable.map((row, idx) => {
                        const fallbackThemes = ['blue', 'emerald', 'amber', 'purple', 'rose'] as const;
                        const themeKey = row.colorTheme || fallbackThemes[idx % fallbackThemes.length];
                        const themeStyles = {
                          blue: {
                            card: 'bg-sky-950/35 border-sky-500/35 border-l-4 border-l-sky-400',
                            badge: 'bg-sky-400 text-slate-950',
                            signal: 'text-sky-100 bg-sky-950/75 border-sky-400/30',
                            btn: 'bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border-sky-400/30',
                          },
                          emerald: {
                            card: 'bg-emerald-950/35 border-emerald-500/35 border-l-4 border-l-emerald-400',
                            badge: 'bg-emerald-400 text-slate-950',
                            signal: 'text-emerald-100 bg-emerald-950/75 border-emerald-400/30',
                            btn: 'bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border-emerald-400/30',
                          },
                          amber: {
                            card: 'bg-amber-950/35 border-amber-500/35 border-l-4 border-l-amber-400',
                            badge: 'bg-amber-400 text-slate-950',
                            signal: 'text-amber-100 bg-amber-950/75 border-amber-400/30',
                            btn: 'bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 border-amber-400/30',
                          },
                          purple: {
                            card: 'bg-violet-950/35 border-violet-500/35 border-l-4 border-l-violet-400',
                            badge: 'bg-violet-400 text-slate-950',
                            signal: 'text-violet-100 bg-violet-950/75 border-violet-400/30',
                            btn: 'bg-violet-500/20 hover:bg-violet-500/35 text-violet-200 border-violet-400/30',
                          },
                          rose: {
                            card: 'bg-rose-950/35 border-rose-500/35 border-l-4 border-l-rose-400',
                            badge: 'bg-rose-400 text-slate-950',
                            signal: 'text-rose-100 bg-rose-950/75 border-rose-400/30',
                            btn: 'bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border-rose-400/30',
                          },
                        }[themeKey];

                        return (
                          <div
                            key={idx}
                            className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition ${themeStyles.card}`}
                          >
                            <div className="space-y-3.5">
                              {row.categoryBadge && (
                                <span
                                  className={`inline-block px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black tracking-wide ${themeStyles.badge}`}
                                >
                                  {row.categoryBadge}
                                </span>
                              )}

                              <div
                                className={`p-4 rounded-xl border font-sans text-base sm:text-lg font-extrabold whitespace-pre-line break-normal leading-relaxed ${themeStyles.signal}`}
                              >
                                <ClickableWordText text={row.signal} onWordClick={handleWordClick} />
                              </div>

                              <div className="text-base sm:text-lg text-slate-100 whitespace-pre-line break-normal leading-relaxed font-medium">
                                <ClickableWordText
                                  text={row.ruleOrMeaning}
                                  onWordClick={handleWordClick}
                                />
                              </div>
                            </div>

                            <div className="pt-3.5 border-t border-slate-800/80 space-y-3">
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1.5">
                                  <div className="text-lg sm:text-xl font-black text-white leading-snug">
                                    ตัวอย่าง:{' '}
                                    <ClickableWordText text={row.example} onWordClick={handleWordClick} />
                                  </div>
                                  <div className="text-sm sm:text-base text-amber-200/90 font-medium leading-relaxed">
                                    แปลว่า: {row.exampleTranslation}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakWithWebSpeech(row.example)}
                                  className={`p-2.5 rounded-xl border shrink-0 transition cursor-pointer ${themeStyles.btn}`}
                                  title="ฟังเสียงอ่านตัวอย่าง"
                                >
                                  <Volume2 className="w-5 h-5" />
                                </button>
                              </div>

                              {row.extraExamples && row.extraExamples.length > 0 && (
                                <div className="space-y-2 pt-2 border-t border-slate-800/60">
                                  {row.extraExamples.map((ex, eIdx) => (
                                    <div
                                      key={eIdx}
                                      className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start justify-between gap-2.5"
                                    >
                                      <div className="space-y-1">
                                        <div className="text-sm sm:text-base font-bold text-slate-100 leading-snug">
                                          ตัวอย่างเพิ่ม {eIdx + 2}:{' '}
                                          <ClickableWordText text={ex.sentence} onWordClick={handleWordClick} />
                                        </div>
                                        <div className="text-xs sm:text-sm text-amber-200/85">
                                          แปลว่า: {ex.translation}
                                        </div>
                                        {ex.note && (
                                          <div className="text-xs text-sky-300/95 font-medium">
                                            💡 {ex.note}
                                          </div>
                                        )}
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => speakWithWebSpeech(ex.sentence)}
                                        className={`p-2 rounded-lg border shrink-0 transition cursor-pointer ${themeStyles.btn}`}
                                        title="ฟังเสียงอ่านตัวอย่างเพิ่ม"
                                      >
                                        <Volume2 className="w-4 h-4" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  )}

                  {/* Graded Real-Life Thai Context Examples (3 Tiers: Basic → Intermediate → Applied) */}
                  {currentConcept.gradedExamples && currentConcept.gradedExamples.length > 0 && (
                    <div className="bg-slate-900/95 border border-sky-500/35 rounded-3xl overflow-hidden shadow-lg">
                      <div className="px-6 py-4 bg-sky-950/40 border-b border-sky-500/25 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-base sm:text-lg font-black text-sky-200">
                          🌟 คลังตัวอย่างประโยคจากชีวิตจริง ไล่ระดับง่าย → กลาง → ประยุกต์ ({currentConcept.gradedExamples.length} ประโยค)
                        </span>
                      </div>
                      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {currentConcept.gradedExamples.map((ex, gIdx) => {
                          const badgeStyle =
                            ex.level === 'basic'
                              ? { label: '🟢 ระดับพื้นฐาน', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35' }
                              : ex.level === 'intermediate'
                                ? { label: '🟡 ระดับกลาง', cls: 'bg-amber-500/20 text-amber-300 border-amber-400/35' }
                                : { label: '🔵 ระดับประยุกต์', cls: 'bg-sky-500/20 text-sky-300 border-sky-400/35' };
                          return (
                            <div
                              key={gIdx}
                              className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5 flex flex-col justify-between"
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border ${badgeStyle.cls}`}>
                                    {badgeStyle.label}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => speakWithWebSpeech(ex.sentence)}
                                    className="p-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 border border-sky-400/30 cursor-pointer"
                                    title="ฟังเสียงอ่านตัวอย่าง"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="text-base sm:text-lg font-black text-white leading-snug">
                                  <ClickableWordText text={ex.sentence} onWordClick={handleWordClick} />
                                </div>
                                <div className="text-sm text-amber-200/90 font-medium leading-relaxed">
                                  แปลว่า: {ex.translation}
                                </div>
                              </div>
                              <div className="pt-2 border-t border-slate-800/80 text-xs sm:text-sm text-sky-200/90 leading-relaxed">
                                💡 {ex.note}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Step-by-Step Worked Examples (Sweller Worked Example Effect) */}
                  {currentConcept.workedExamples && currentConcept.workedExamples.length > 0 && (
                    <div className="bg-slate-900/95 border border-violet-500/35 rounded-3xl overflow-hidden shadow-lg">
                      <div className="px-6 py-4 bg-violet-950/45 border-b border-violet-500/25">
                        <span className="text-base sm:text-lg font-black text-violet-200">
                          🧭 ตัวอย่างวิธีคิดทีละก้าว (Worked Examples — ฝึกไล่ตามทีละขั้นก่อนทำโจทย์จริง)
                        </span>
                      </div>
                      <div className="p-4 sm:p-6 space-y-4">
                        {currentConcept.workedExamples.map((w, wIdx) => (
                          <div
                            key={wIdx}
                            className="p-5 rounded-2xl bg-slate-950/85 border border-violet-500/25 space-y-3"
                          >
                            <div className="text-base sm:text-lg font-black text-violet-300">
                              {w.title}
                            </div>
                            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm sm:text-base text-amber-200 font-bold">
                              {w.thaiPrompt}
                            </div>
                            <ol className="space-y-2">
                              {w.steps.map((step, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200 leading-relaxed"
                                >
                                  <span className="mt-0.5 w-6 h-6 rounded-lg bg-violet-500/25 text-violet-200 border border-violet-400/35 text-xs font-black flex items-center justify-center shrink-0">
                                    {sIdx + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/35 flex items-start justify-between gap-3">
                              <div>
                                <div className="text-xs font-black text-emerald-400 uppercase">คำตอบที่สมบูรณ์</div>
                                <div className="text-base sm:text-lg font-black text-white mt-0.5">
                                  <ClickableWordText text={w.finalAnswer} onWordClick={handleWordClick} />
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => speakWithWebSpeech(w.finalAnswer)}
                                className="p-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/30 shrink-0 cursor-pointer"
                                title="ฟังเสียงคำตอบ"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="text-xs sm:text-sm text-sky-300 font-semibold">
                              🎯 สรุปจำให้แม่น: {w.takeaway}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Spot the Difference (เปรียบเทียบถูก vs ผิด อย่างชัดเจน) */}
                  {currentConcept.spotDifferences && currentConcept.spotDifferences.length > 0 && (
                    <div className="bg-slate-900/95 border border-slate-800 rounded-3xl overflow-hidden shadow-md">
                      <div className="px-6 py-4 bg-slate-950/70 border-b border-slate-800">
                        <span className="text-base sm:text-lg font-black text-amber-300">
                          🔎 จุดที่ต้องระวัง (เทียบประโยคที่ถูก ✓ กับประโยคที่ผิด ✗)
                        </span>
                      </div>
                      <div className="divide-y divide-slate-800/80">
                        {currentConcept.spotDifferences.map((diff, dIdx) => (
                          <div
                            key={dIdx}
                            className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                          >
                            <div className="lg:col-span-4 space-y-1.5">
                              <span className="inline-block px-3 py-1 rounded-lg bg-amber-400/15 text-amber-300 border border-amber-400/30 text-xs sm:text-sm font-black">
                                {diff.topic}
                              </span>
                              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                                {diff.summary}
                              </p>
                            </div>
                            <div className="lg:col-span-4 p-4 rounded-2xl bg-emerald-950/35 border border-emerald-500/35 text-base sm:text-lg font-bold text-emerald-100 leading-relaxed">
                              ✓ <ClickableWordText text={diff.correct} onWordClick={handleWordClick} />
                            </div>
                            <div className="lg:col-span-4 p-4 rounded-2xl bg-rose-950/35 border border-rose-500/35 text-base sm:text-lg font-bold text-rose-200 line-through decoration-rose-400/70 leading-relaxed">
                              ✗ <ClickableWordText text={diff.wrong} onWordClick={handleWordClick} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Exam Scan Steps (ขั้นตอนการมองข้อสอบตามใบความรู้) */}
                  {currentConcept.examScanSteps && currentConcept.examScanSteps.length > 0 && (
                    <div className="bg-gradient-to-br from-indigo-950/40 via-slate-900 to-slate-900 border border-indigo-400/30 rounded-3xl p-5 sm:p-7 space-y-4 shadow-md">
                      <div className="text-base sm:text-lg font-black text-indigo-300">
                        🎯 ขั้นตอนการมองโจทย์ทีละขั้นก่อนทำ Quiz
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {currentConcept.examScanSteps.map((stepText, sIdx) => (
                          <div
                            key={sIdx}
                            className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-950/80 border border-indigo-500/25"
                          >
                            <span className="w-8 h-8 rounded-xl bg-indigo-400 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <span className="text-base sm:text-lg text-slate-100 font-semibold leading-relaxed">
                              {stepText}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Common O-NET Trap — Clean 2-Column Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-rose-950/30 border border-rose-500/30 p-5 sm:p-6 space-y-2">
                      <div className="flex items-center gap-2 text-rose-300 font-black text-sm sm:text-base">
                        <AlertTriangle className="w-5 h-5" />
                        ❌ จุดหลอกที่นักเรียนมักพลาด
                      </div>
                      <p className="text-slate-100 text-base sm:text-lg leading-relaxed">
                        {currentConcept.commonTrap.trap}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/30 p-5 sm:p-6 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-300 font-black text-sm sm:text-base">
                        <CheckCircle2 className="w-5 h-5" />
                        ✅ วิธีแก้และเทคนิคจำง่าย
                      </div>
                      <p className="text-emerald-100 text-base sm:text-lg leading-relaxed">
                        {currentConcept.commonTrap.howToFix}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ═══════════════════════════════════════════════════════════════
                  STAGE 2 & 3: PRACTICE & REAL O-NET QUESTIONS (อ่านง่าย ไม่รก)
                  ═══════════════════════════════════════════════════════════════ */}
              {(stage === 'practice' || stage === 'onet') && currentQuestion && (
                <div className="space-y-5">
                  {/* Question Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black ${
                          stage === 'onet'
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-emerald-400 text-slate-950'
                        }`}
                      >
                        {stage === 'onet' ? '🏆 ข้อสอบจริง O-NET' : '✍️ โจทย์ซ้อมมือ'}{' '}
                        {stage === 'onet' && unitNumber >= 106 && unitNumber <= 109
                          ? `ข้อที่ ${24 + slideIndex} (จากข้อ 24–32)`
                          : `ข้อที่ ${currentQuestion.questionNumber} / ${slidesCount}`}
                      </span>
                      {currentQuestion.sourceTag && (
                        <span className="text-xs sm:text-sm text-slate-300 font-semibold bg-slate-900 px-3 py-1 rounded-xl border border-slate-800">
                          {currentQuestion.sourceTag}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() =>
                          speakWithWebSpeech(currentQuestion.prompt.replace(/_+/g, ' blank '))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-500/30 transition cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        ฟังเสียงโจทย์
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowTranslation((v) => !v)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          showTranslation
                            ? 'bg-sky-400 text-slate-950 border-sky-300'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                        }`}
                      >
                        {showTranslation ? 'ซ่อนคำแปลไทย' : '🇹🇭 แปลโจทย์'}
                      </button>
                      <button
                        type="button"
                        onClick={resetQuestionReveals}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        รีเซ็ต
                      </button>
                    </div>
                  </div>

                  {/* Responsive Split Grid when Passage Exists */}
                  <div
                    className={`grid grid-cols-1 gap-5 items-start ${
                      (currentQuestion.passageContext || currentQuestion.passageImage) && !showCheatSheet
                        ? 'xl:grid-cols-12'
                        : ''
                    }`}
                  >
                    {/* LEFT COLUMN: Reading Passage & Chart Image (if present) */}
                    {(currentQuestion.passageContext || currentQuestion.passageImage) && (
                      <div
                        className={`${
                          !showCheatSheet ? 'xl:col-span-5 xl:sticky xl:top-4' : ''
                        } rounded-3xl bg-slate-900/95 border border-amber-400/30 p-5 sm:p-6 space-y-3.5 shadow-lg`}
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                          <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                            📄 {currentQuestion.passageImage ? 'แผนภูมิ & บทอ่าน (Chart & Passage)' : 'บทอ่าน (Passage Context)'}
                          </span>
                          {currentQuestion.passageContext && (
                            <button
                              type="button"
                              onClick={() =>
                                speakWithWebSpeech(currentQuestion.passageContext || '')
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 border border-amber-400/30 text-xs font-bold cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              ฟังบทอ่าน
                            </button>
                          )}
                        </div>

                        {currentQuestion.passageImage && (
                          <div className="space-y-1.5">
                            <div
                              onClick={() => setZoomedChartUrl(currentQuestion.passageImage || null)}
                              className="relative group rounded-2xl overflow-hidden bg-white p-2 border-2 border-amber-400/40 cursor-zoom-in shadow-md"
                              title="คลิกเพื่อขยายแผนภูมิใหญ่เต็มจอ"
                            >
                              <img
                                src={currentQuestion.passageImage}
                                alt={currentQuestion.passageImageCaption || 'แผนภูมิประกอบข้อสอบ'}
                                className="w-full h-auto object-contain rounded-xl"
                              />
                              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/85 text-amber-300 text-[11px] font-black opacity-90 group-hover:opacity-100 transition">
                                🔍 คลิกขยายดูชัดๆ
                              </span>
                            </div>
                            {currentQuestion.passageImageCaption && (
                              <p className="text-[11px] text-amber-200/80 font-semibold text-center">
                                {currentQuestion.passageImageCaption}
                              </p>
                            )}
                          </div>
                        )}

                        {currentQuestion.passageContext && (
                          <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium whitespace-pre-line">
                            <ClickableWordText
                              text={currentQuestion.passageContext}
                              onWordClick={handleWordClick}
                              activeBlankNumber={
                                stage === 'onet' && unitNumber >= 106 && unitNumber <= 109
                                  ? 24 + slideIndex
                                  : undefined
                              }
                            />
                          </p>
                        )}
                        {showTranslation && currentQuestion.passageContextTranslation && (
                          <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-amber-400/20 text-sm sm:text-base text-amber-200/95 leading-relaxed">
                            <span className="font-bold text-amber-300 mr-1">🇹🇭 คำแปลบทอ่าน:</span>
                            {currentQuestion.passageContextTranslation}
                          </div>
                        )}
                      </div>
                    )}

                    {/* RIGHT COLUMN (or Full Width): Choices + Step-by-Step Analysis */}
                    <div
                      className={`${
                        (currentQuestion.passageContext || currentQuestion.passageImage) && !showCheatSheet
                          ? 'xl:col-span-7'
                          : ''
                      } space-y-5`}
                    >
                      {/* Only show Target Question Prompt Box when there is NO Passage Context (avoids repeating O-NET text twice!) */}
                      {!currentQuestion.passageContext ? (
                        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 shadow-lg">
                          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-sky-400">
                            โจทย์คำถาม (Question)
                          </div>
                          <p className="text-2xl sm:text-3xl font-bold text-white whitespace-pre-line break-normal leading-relaxed tracking-wide">
                            <ClickableWordText
                              text={currentQuestion.prompt}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          {showTranslation && (
                            <div className="p-4 rounded-2xl bg-sky-950/40 border border-sky-500/30 text-base sm:text-lg text-sky-200 leading-relaxed whitespace-pre-line">
                              <span className="font-bold text-sky-300 mr-1.5">คำแปลโจทย์:</span>
                              {currentQuestion.promptTranslation}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-slate-900/90 border border-sky-400/30 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 shadow">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="px-3 py-1 rounded-xl bg-amber-400 text-slate-950 text-xs sm:text-sm font-black">
                              🎯 กำลังทำช่องว่าง ({24 + slideIndex})
                            </span>
                            <span className="text-sm sm:text-base font-bold text-slate-200">
                              ดูประโยคที่มีแถบสีเหลืองทางซ้าย แล้วเลือกคำตอบ 1–4 ด้านล่างเลยครับ
                            </span>
                          </div>
                        </div>
                      )}

                      {/* 4 Choices Grid — Larger, Clean & Anti-Word-Tear */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {currentQuestion.choices.map((choice, idx) => {
                          const isCorrect = idx === currentQuestion.correctIndex;
                          const isEliminated =
                            showEliminated && currentQuestion.eliminatedIndices.includes(idx);
                          const isSelected = selectedChoice === idx;

                          let cardClass =
                            'bg-slate-900/95 border-slate-700/90 hover:border-sky-400/70 text-slate-100';
                          let badgeClass = 'bg-slate-800 border-slate-700 text-slate-200';

                          if (showAnswer && isCorrect) {
                            cardClass =
                              'bg-emerald-950/50 border-emerald-400 text-emerald-50 ring-2 ring-emerald-400/40';
                            badgeClass = 'bg-emerald-400 border-emerald-300 text-slate-950';
                          } else if (showAnswer && isSelected && !isCorrect) {
                            cardClass = 'bg-rose-950/40 border-rose-400 text-rose-100';
                            badgeClass = 'bg-rose-500 border-rose-400 text-white';
                          } else if (isEliminated) {
                            cardClass =
                              'bg-slate-900/30 border-slate-800/60 text-slate-500 line-through opacity-50';
                          } else if (isSelected) {
                            cardClass =
                              'bg-sky-950/50 border-sky-400 text-white ring-2 ring-sky-400/30';
                            badgeClass = 'bg-sky-400 border-sky-300 text-slate-950';
                          }

                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedChoice(idx)}
                              className={`text-left p-5 sm:p-6 rounded-2xl border transition flex items-start gap-4 cursor-pointer shadow-sm ${cardClass}`}
                            >
                              <span
                                className={`w-10 h-10 rounded-xl border flex items-center justify-center font-black text-base shrink-0 transition ${badgeClass}`}
                              >
                                {stage === 'onet' ? ONET_CHOICE_LABELS[idx] : CHOICE_LABELS[idx]}
                              </span>
                              <div className="space-y-2 flex-1 min-w-0">
                                <div className="text-xl sm:text-2xl font-bold leading-snug break-normal">
                                  <ClickableWordText
                                    text={choice}
                                    onWordClick={handleWordClick}
                                  />
                                </div>
                                {showAnswer && (
                                  <div className="text-sm sm:text-base text-slate-200/95 leading-relaxed pt-2 border-t border-slate-700/60">
                                    {currentQuestion.choiceBreakdowns[idx]}
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Step-by-Step Teaching Control Bar */}
                      <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 space-y-3 shadow-md">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-slate-300 uppercase tracking-wider">
                            🎯 ลำดับการสอนเจาะลึก (กดเปิดทีละขั้น หรือเปิดใบสรุปแกรมม่าเทียบ):
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setShowCheatSheet((v) => !v)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-black cursor-pointer"
                            >
                              📖 {showCheatSheet ? 'ซ่อนใบสรุปข้างกาย' : 'เปิดใบสรุปแกรมม่าเทียบ'}
                            </button>
                            <button
                              type="button"
                              onClick={revealAllDeepAnalysis}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 text-xs font-black shadow cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              เปิดครบทุกขั้น (1–6)
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setShowClue((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                              showClue
                                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                                : 'bg-slate-950 hover:bg-slate-800 text-amber-300 border-amber-500/40'
                            }`}
                          >
                            <Lightbulb className="w-4 h-4" />
                            1. จุดสังเกต
                          </button>

                          {currentQuestion.howToApproach &&
                            currentQuestion.howToApproach.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setShowApproach((v) => !v)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                                  showApproach
                                    ? 'bg-sky-400 text-slate-950 border-sky-300 shadow'
                                    : 'bg-slate-950 hover:bg-slate-800 text-sky-300 border-sky-500/40'
                                }`}
                              >
                                🧠 2. วิธีมองโจทย์
                              </button>
                            )}

                          {currentQuestion.mustKnowRule && (
                            <button
                              type="button"
                              onClick={() => setShowMustKnow((v) => !v)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                                showMustKnow
                                  ? 'bg-violet-400 text-slate-950 border-violet-300 shadow'
                                  : 'bg-slate-950 hover:bg-slate-800 text-violet-300 border-violet-500/40'
                              }`}
                            >
                              📌 3. กฎที่ต้องรู้
                            </button>
                          )}

                          {currentQuestion.essentialVocab &&
                            currentQuestion.essentialVocab.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setShowVocab((v) => !v)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                                  showVocab
                                    ? 'bg-teal-400 text-slate-950 border-teal-300 shadow'
                                    : 'bg-slate-950 hover:bg-slate-800 text-teal-300 border-teal-500/40'
                                }`}
                              >
                                🔤 4. คำศัพท์ ({currentQuestion.essentialVocab.length})
                              </button>
                            )}

                          <button
                            type="button"
                            onClick={() => setShowEliminated((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                              showEliminated
                                ? 'bg-rose-500 text-white border-rose-400 shadow'
                                : 'bg-slate-950 hover:bg-slate-800 text-rose-300 border-rose-500/40'
                            }`}
                          >
                            <Scissors className="w-4 h-4" />
                            5. ตัดช้อยส์หลอก
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowAnswer((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                              showAnswer
                                ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow'
                                : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            6. เฉลยละเอียด
                          </button>
                        </div>
                      </div>

                      {/* REVEALED EXPLANATION CARDS */}
                      <div className="space-y-3.5">
                        {/* 1. Spot Clue */}
                        {showClue && (
                          <div className="rounded-2xl bg-amber-950/30 border border-amber-400/40 p-5 space-y-1.5">
                            <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                              🔍 1. จุดสังเกตในโจทย์ข้อนี้ (Spot Clue)
                            </div>
                            <p className="text-base sm:text-lg font-bold text-amber-50 leading-relaxed">
                              {currentQuestion.clueText}
                            </p>
                          </div>
                        )}

                        {/* 2. Step-by-Step Thinking Process */}
                        {showApproach &&
                          currentQuestion.howToApproach &&
                          currentQuestion.howToApproach.length > 0 && (
                            <div className="rounded-2xl bg-sky-950/30 border border-sky-400/40 p-5 space-y-3">
                              <div className="text-xs font-black uppercase tracking-wider text-sky-300">
                                🧠 2. วิธีมองโจทย์ทีละขั้น (How to Approach)
                              </div>
                              <ul className="space-y-2.5">
                                {currentQuestion.howToApproach.map((stepText, sIdx) => (
                                  <li
                                    key={sIdx}
                                    className="flex items-start gap-3 text-sm sm:text-base text-sky-50 leading-relaxed"
                                  >
                                    <span className="mt-0.5 w-6 h-6 rounded-lg bg-sky-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                                      {sIdx + 1}
                                    </span>
                                    <span>{stepText}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                        {/* 3. Must-Know Grammar Rule */}
                        {showMustKnow && currentQuestion.mustKnowRule && (
                          <div className="rounded-2xl bg-violet-950/30 border border-violet-400/40 p-5 space-y-2">
                            <div className="text-xs font-black uppercase tracking-wider text-violet-300">
                              📌 3. กฎไวยากรณ์ / โครงสร้างที่ต้องรู้ในข้อนี้
                            </div>
                            <div className="space-y-1.5">
                              {parseFormulaLines(currentQuestion.mustKnowRule).map(
                                (line, rIdx) => (
                                  <p
                                    key={rIdx}
                                    className="text-base sm:text-lg text-violet-50 font-semibold leading-relaxed"
                                  >
                                    {line}
                                  </p>
                                ),
                              )}
                            </div>
                          </div>
                        )}

                        {/* 4. Essential Vocabulary */}
                        {showVocab &&
                          currentQuestion.essentialVocab &&
                          currentQuestion.essentialVocab.length > 0 && (
                            <div className="rounded-2xl bg-teal-950/25 border border-teal-400/40 p-5 space-y-3">
                              <div className="text-xs font-black uppercase tracking-wider text-teal-300">
                                🔤 4. คำศัพท์และวลีสำคัญประจำข้อ (กด 🔊 เพื่อฟังเสียง)
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {currentQuestion.essentialVocab.map((vItem, vIdx) => (
                                  <div
                                    key={vIdx}
                                    className="rounded-xl bg-slate-950/90 border border-teal-500/30 p-3.5 flex items-start justify-between gap-2"
                                  >
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-base font-extrabold text-teal-200">
                                          {vItem.term}
                                        </span>
                                        {vItem.partOfSpeech && (
                                          <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[11px] font-bold">
                                            {vItem.partOfSpeech}
                                          </span>
                                        )}
                                      </div>
                                      <div className="text-sm font-semibold text-white">
                                        {vItem.meaning}
                                      </div>
                                      {vItem.usageNote && (
                                        <div className="text-xs text-slate-400 leading-relaxed">
                                          💡 {vItem.usageNote}
                                        </div>
                                      )}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        speakWithWebSpeech(
                                          vItem.term.replace(/\+.*$/g, '').replace(/→/g, ', '),
                                        )
                                      }
                                      className="p-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 text-teal-200 border border-teal-400/30 shrink-0 cursor-pointer"
                                      title={`ฟังเสียงอ่าน ${vItem.term}`}
                                    >
                                      <Volume2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                        {/* 5. Elimination Reason */}
                        {showEliminated && (
                          <div className="rounded-2xl bg-rose-950/30 border border-rose-400/40 px-5 py-4 text-rose-100 text-base leading-relaxed">
                            <span className="font-black text-rose-300 mr-2">
                              ✂️ 5. วิธีตัดช้อยส์หลอก:
                            </span>
                            {currentQuestion.eliminationReason}
                          </div>
                        )}

                        {/* 6. Full Answer Explanation + Key Takeaway */}
                        {showAnswer && (
                          <div className="rounded-2xl bg-emerald-950/35 border border-emerald-400/40 p-5 space-y-3.5">
                            <div className="text-sm font-black text-emerald-300">
                              ✅ สรุปเฉลยข้อ {(stage === 'onet' ? ONET_CHOICE_LABELS : CHOICE_LABELS)[currentQuestion.correctIndex]}
                            </div>
                            <p className="text-base sm:text-lg text-white leading-relaxed">
                              {currentQuestion.explanation}
                            </p>
                            {(currentQuestion.keyTakeaway || currentQuestion.mustKnowRule || currentQuestion.clueText) && (
                              <div className="p-3.5 rounded-xl bg-amber-400/15 border-2 border-amber-400/50 space-y-1">
                                <div className="text-xs font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                                  💡 ทริคช่วยจำ (Key Takeaway — จดลงสมุดได้เลย!)
                                </div>
                                <p className="text-sm sm:text-base font-extrabold text-amber-100 leading-relaxed">
                                  {currentQuestion.keyTakeaway || currentQuestion.mustKnowRule || currentQuestion.clueText}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* ═════════════════════════════════════════════════════════════════════
            MODULAR QUICK GRAMMAR CHEAT SHEET DRAWER (คัมภีร์แกรมม่าข้างกาย)
            ═════════════════════════════════════════════════════════════════════ */}
        <GrammarCheatSheetDrawer
          open={showCheatSheet}
          activeSheetId={activeCheatSheetId}
          onChangeActiveSheetId={setActiveCheatSheetId}
          onClose={() => setShowCheatSheet(false)}
          onGoToUnit={(uNum) => selectUnit(uNum, 'concept', 0)}
          onWordClick={handleWordClick}
        />

        {showKbDrill && (
          <ClassroomKbDrillModal
            open={showKbDrill}
            titleTh={
              currentUnifiedStep
                ? `บทที่ ${currentUnifiedStep.order}: ${currentUnifiedStep.titleTh}`
                : currentUnit.title
            }
            questions={kbDrillQuestions}
            onClose={() => setShowKbDrill(false)}
          />
        )}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          BOTTOM SLIDE NAVIGATION + TRACK LESSON CONTINUITY
          ═══════════════════════════════════════════════════════════════════════ */}
      {!showTopicHub && (
        <footer className="shrink-0 bg-slate-900 border-t border-slate-800 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-bold text-slate-100 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              ก่อนหน้า (←)
            </button>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm font-black text-slate-950 transition cursor-pointer shadow"
            >
              ถัดไป (→)
              <ChevronRight className="w-4 h-4" />
            </button>

            {trackNav.prev && (
              <button
                type="button"
                onClick={() => selectUnit(trackNav.prev!.unitNumber, undefined, 0)}
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] font-bold text-slate-300 transition cursor-pointer"
                title={`กลับไปบทที่ ${trackNav.prev.order} ในเส้นทาง ${activeTrack.shortLabel}`}
              >
                ← บทที่ {trackNav.prev.order}
              </button>
            )}
            {trackNav.current && (
              <button
                type="button"
                onClick={() =>
                  updatePacingStore((prev) =>
                    toggleUnitCompletedInState(prev, activeTrackId, activeRoomName, unitNumber),
                  )
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                  isCurrentUnitCompleted
                    ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                }`}
                title={`บันทึกความคืบหน้าของห้อง ${activeRoomName}`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isCurrentUnitCompleted
                  ? `สอนแล้ว (${activeRoomName})`
                  : `ติ๊กสอนแล้ว (${activeRoomName})`}
              </button>
            )}

            {trackNav.next && (
              <button
                type="button"
                onClick={() => selectUnit(trackNav.next!.unitNumber, undefined, 0)}
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-[11px] font-black text-emerald-300 transition cursor-pointer"
                title={`ไปต่อบทที่ ${trackNav.next.order} ในเส้นทาง ${activeTrack.shortLabel}`}
              >
                บทถัดไป ({trackNav.next.order}/{trackNav.total}) →
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap justify-end">
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {Array.from({ length: slidesCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSlideIndex(idx);
                    resetQuestionReveals();
                  }}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIndex
                      ? 'w-8 bg-amber-400'
                      : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                  }`}
                  aria-label={`ไปยังสไลด์ ${idx + 1}`}
                />
              ))}
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-black tabular-nums">
              {stage === 'verbs'
                ? 'กริยา 3 ช่อง'
                : stage === 'warmup'
                  ? 'นำเข้า (Warm-up)'
                  : stage === 'production'
                    ? 'ชิ้นงาน (Production)'
                    : stage === 'wrapup'
                      ? 'สรุป (Wrap-up)'
                      : stage === 'lesson_plan'
                        ? `แผนสอน ${pedagogyMode === '2w3p' ? '2W3P' : 'TBL'}`
                        : stage === 'concept'
                          ? `สไลด์ ${slideIndex + 1} / ${slidesCount}`
                          : stage === 'onet' && unitNumber >= 106 && unitNumber <= 109
                            ? `ข้อ ${24 + slideIndex} (24–32)`
                            : `ข้อ ${slideIndex + 1} / ${slidesCount}`}
            </span>
          </div>
        </footer>
      )}
      </div>

      <RandomStudentWheelModal
        open={showWheelModal}
        onClose={() => setShowWheelModal(false)}
      />

      <PrintAndLineSummaryModal
        open={showSummaryModal}
        unit={currentUnit}
        onClose={() => setShowSummaryModal(false)}
      />

      {/* ═════════════════════════════════════════════════════════════════════
          FLOATING DRAG-TO-TRANSLATE BUTTON (ไฮไลต์ลากคลุมข้อความเพื่อแปลทั้งก้อน)
          ═════════════════════════════════════════════════════════════════════ */}
      {floatingSelection && (
        <div
          style={{ left: floatingSelection.x, top: floatingSelection.y }}
          className="fixed z-50 -translate-x-1/2 -translate-y-full mb-1 animate-in fade-in zoom-in-95 duration-150 pointer-events-auto shadow-2xl"
        >
          <button
            type="button"
            onClick={() => {
              handleWordClick(floatingSelection.text);
              setFloatingSelection(null);
              window.getSelection()?.removeAllRanges();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-black text-xs shadow-2xl border border-teal-300 cursor-pointer transition transform active:scale-95"
          >
            <span>✨ แปลทั้งก้อน:</span>
            <span className="truncate max-w-[130px] font-bold">"{floatingSelection.text}"</span>
          </button>
        </div>
      )}

      {/* ═════════════════════════════════════════════════════════════════════
          FLOATING INSTANT TRANSLATION CARD
          ═════════════════════════════════════════════════════════════════════ */}
      {wordLookupState && (
        <aside
          aria-label="การแปลคำศัพท์ด่วน"
          className="fixed bottom-16 left-4 sm:left-8 z-50 max-w-sm w-full bg-slate-900/98 border-2 border-amber-400/60 rounded-3xl p-5 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <WordLookupCardContent
            lookup={wordLookupState}
            onSpeak={speakWithWebSpeech}
            onClose={() => setWordLookupState(null)}
          />
        </aside>
      )}

      {/* ═════════════════════════════════════════════════════════════════════
          ZOOMED CHART MODAL (ขยายแผนภูมิข้อสอบ O-NET เต็มจอ)
          ═════════════════════════════════════════════════════════════════════ */}
      {zoomedChartUrl && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomedChartUrl(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-amber-400"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedChartUrl(null)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-rose-500 hover:bg-rose-400 text-white font-black shadow-lg flex items-center justify-center cursor-pointer"
              title="ปิดภาพขยาย (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomedChartUrl}
              alt="แผนภูมิประกอบข้อสอบขยายใหญ่"
              className="w-full max-h-[82vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}

      <PdfHandoutModal
        open={showHandoutModal}
        onClose={() => setShowHandoutModal(false)}
        worksheetSyncInfo={worksheetSyncInfo}
      />
    </div>
  );
}
