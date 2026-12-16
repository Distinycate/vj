// Per-Classroom Teaching Pacing Store (localStorage-backed with React 19 useSyncExternalStore support)
// ช่วยให้ครูบันทึกความคืบหน้าการสอนแยกตามห้องจริง (เช่น ม.1/1, ม.1/2, ม.2/1) และกดสอนต่อจากคาบที่แล้วได้ทันที

import type { ClassroomTrackId } from './grammarPresentationData.ts';
import { getClassroomTrack } from './teachingCurriculumTracks.ts';

export interface ClassroomPacingEntry {
  trackId: ClassroomTrackId;
  completedUnits: number[];
  lastUnitNumber: number | null;
  updatedAt: string;
}

export interface ClassroomPacingState {
  roomsByTrack: Record<ClassroomTrackId, string[]>;
  activeRoomByTrack: Record<ClassroomTrackId, string>;
  progressByRoom: Record<string, ClassroomPacingEntry>;
}

export const PACING_STORAGE_KEY = 'vj_teacher_classroom_pacing_v1';

export const DEFAULT_ROOMS_BY_TRACK: Record<ClassroomTrackId, string[]> = {
  CORE: ['ม.1/1', 'ม.1/2', 'ม.2/1', 'ม.2/2', 'ม.3/1', 'ม.3/2'],
  M1: ['ม.1/1', 'ม.1/2'],
  M2: ['ม.2/1', 'ม.2/2'],
  M3_ONET: ['ม.3/1', 'ม.3/2'],
  HIGH_SCHOOL_B2: ['ม.ปลาย/1'],
};

export function createDefaultPacingState(): ClassroomPacingState {
  return {
    roomsByTrack: {
      CORE: [...DEFAULT_ROOMS_BY_TRACK.CORE],
      M1: [...DEFAULT_ROOMS_BY_TRACK.M1],
      M2: [...DEFAULT_ROOMS_BY_TRACK.M2],
      M3_ONET: [...DEFAULT_ROOMS_BY_TRACK.M3_ONET],
      HIGH_SCHOOL_B2: [...DEFAULT_ROOMS_BY_TRACK.HIGH_SCHOOL_B2],
    },
    activeRoomByTrack: {
      CORE: DEFAULT_ROOMS_BY_TRACK.CORE[0],
      M1: DEFAULT_ROOMS_BY_TRACK.M1[0],
      M2: DEFAULT_ROOMS_BY_TRACK.M2[0],
      M3_ONET: DEFAULT_ROOMS_BY_TRACK.M3_ONET[0],
      HIGH_SCHOOL_B2: DEFAULT_ROOMS_BY_TRACK.HIGH_SCHOOL_B2[0],
    },
    progressByRoom: {},
  };
}

export function makeRoomKey(trackId: ClassroomTrackId, roomName: string): string {
  return `${trackId}::${roomName.trim()}`;
}

export function getRoomEntry(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  roomName: string,
): ClassroomPacingEntry {
  const key = makeRoomKey(trackId, roomName);
  return (
    state.progressByRoom[key] ?? {
      trackId,
      completedUnits: [],
      lastUnitNumber: null,
      updatedAt: '',
    }
  );
}

export function toggleUnitCompletedInState(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  roomName: string,
  unitNumber: number,
  nowIso = new Date().toISOString(),
): ClassroomPacingState {
  const key = makeRoomKey(trackId, roomName);
  const existing = getRoomEntry(state, trackId, roomName);
  const exists = existing.completedUnits.includes(unitNumber);
  const nextCompleted = exists
    ? existing.completedUnits.filter((n) => n !== unitNumber)
    : [...existing.completedUnits, unitNumber];

  return {
    ...state,
    progressByRoom: {
      ...state.progressByRoom,
      [key]: {
        trackId,
        completedUnits: nextCompleted,
        lastUnitNumber: unitNumber,
        updatedAt: nowIso,
      },
    },
  };
}

export function recordLastTaughtUnitInState(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  roomName: string,
  unitNumber: number,
  nowIso = new Date().toISOString(),
): ClassroomPacingState {
  const key = makeRoomKey(trackId, roomName);
  const existing = getRoomEntry(state, trackId, roomName);
  return {
    ...state,
    progressByRoom: {
      ...state.progressByRoom,
      [key]: {
        ...existing,
        trackId,
        lastUnitNumber: unitNumber,
        updatedAt: nowIso,
      },
    },
  };
}

export function addClassroomRoomInState(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  rawRoomName: string,
): ClassroomPacingState {
  const clean = rawRoomName.trim().slice(0, 24);
  if (!clean) return state;
  const currentRooms = state.roomsByTrack[trackId] ?? [];
  if (currentRooms.includes(clean)) {
    return {
      ...state,
      activeRoomByTrack: { ...state.activeRoomByTrack, [trackId]: clean },
    };
  }
  return {
    ...state,
    roomsByTrack: {
      ...state.roomsByTrack,
      [trackId]: [...currentRooms, clean],
    },
    activeRoomByTrack: {
      ...state.activeRoomByTrack,
      [trackId]: clean,
    },
  };
}

export function removeClassroomRoomInState(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  roomName: string,
): ClassroomPacingState {
  const currentRooms = state.roomsByTrack[trackId] ?? [];
  if (currentRooms.length <= 1) return state;
  const nextRooms = currentRooms.filter((r) => r !== roomName);
  const nextActive =
    state.activeRoomByTrack[trackId] === roomName
      ? nextRooms[0]
      : state.activeRoomByTrack[trackId];
  const nextProgress = { ...state.progressByRoom };
  delete nextProgress[makeRoomKey(trackId, roomName)];
  return {
    ...state,
    roomsByTrack: { ...state.roomsByTrack, [trackId]: nextRooms },
    activeRoomByTrack: { ...state.activeRoomByTrack, [trackId]: nextActive },
    progressByRoom: nextProgress,
  };
}

/**
 * Returns the exact next untaught lesson in the track for a room (so "สอนต่อจากคาบที่แล้ว" always lands cleanly).
 */
export function getRecommendedNextLessonForRoom(
  state: ClassroomPacingState,
  trackId: ClassroomTrackId,
  roomName: string,
): { unitNumber: number; order: number; completedCount: number; total: number; allDone: boolean } {
  const track = getClassroomTrack(trackId);
  const entry = getRoomEntry(state, trackId, roomName);
  const completedSet = new Set(entry.completedUnits);
  const completedCount = track.lessons.filter((l) => completedSet.has(l.unitNumber)).length;
  const firstUntaught = track.lessons.find((l) => !completedSet.has(l.unitNumber));

  if (!firstUntaught) {
    const lastLesson = track.lessons[track.lessons.length - 1];
    return {
      unitNumber: lastLesson.unitNumber,
      order: lastLesson.order,
      completedCount,
      total: track.lessons.length,
      allDone: true,
    };
  }

  return {
    unitNumber: firstUntaught.unitNumber,
    order: firstUntaught.order,
    completedCount,
    total: track.lessons.length,
    allDone: false,
  };
}

// Browser localStorage store compatible with React 19 useSyncExternalStore (hydration-safe)
const SERVER_SNAPSHOT: ClassroomPacingState = createDefaultPacingState();
let cachedRawJson: string | null = null;
let cachedSnapshot: ClassroomPacingState = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function parseStoredPacing(raw: string | null): ClassroomPacingState {
  if (!raw) return SERVER_SNAPSHOT;
  try {
    const parsed = JSON.parse(raw) as Partial<ClassroomPacingState>;
    const defaults = createDefaultPacingState();
    return {
      roomsByTrack: { ...defaults.roomsByTrack, ...(parsed.roomsByTrack ?? {}) },
      activeRoomByTrack: { ...defaults.activeRoomByTrack, ...(parsed.activeRoomByTrack ?? {}) },
      progressByRoom: parsed.progressByRoom ?? {},
    };
  } catch {
    return SERVER_SNAPSHOT;
  }
}

export function getPacingServerSnapshot(): ClassroomPacingState {
  return SERVER_SNAPSHOT;
}

export function getPacingClientSnapshot(): ClassroomPacingState {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(PACING_STORAGE_KEY);
    if (raw === cachedRawJson) return cachedSnapshot;
    cachedRawJson = raw;
    cachedSnapshot = parseStoredPacing(raw);
    return cachedSnapshot;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

export function subscribePacingStore(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === PACING_STORAGE_KEY) {
      listener();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export function updatePacingStore(
  updater: (prev: ClassroomPacingState) => ClassroomPacingState,
): void {
  if (typeof window === 'undefined') return;
  const current = getPacingClientSnapshot();
  const next = updater(current);
  const serialized = JSON.stringify(next);
  try {
    window.localStorage.setItem(PACING_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors gracefully
  }
  cachedRawJson = serialized;
  cachedSnapshot = next;
  listeners.forEach((fn) => fn());
}
