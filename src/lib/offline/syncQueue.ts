export type OfflineQueueItemKind = 'skill_progress' | 'worksheet_submit';

export interface OfflineQueueItem {
  id: string;
  kind: OfflineQueueItemKind;
  dedupeKey: string;
  endpoint: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

const SYNC_QUEUE_PREFIX = 'vj_offline_sync_queue_v1:';
const STUDY_CAMP_CACHE_KEY = 'vj_offline_study_camp_v1';
const MAX_CACHED_STAGES = 20;
const QUEUE_EVENT_NAME = 'vj-offline-queue-changed';

export function resolveActiveStudentId(explicitAccountId?: string | null): string | null {
  if (explicitAccountId && explicitAccountId.trim()) return explicitAccountId.trim();
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('vocab_journey_student');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed?.id === 'string' && parsed.id.trim() ? parsed.id.trim() : null;
  } catch {
    return null;
  }
}

function getQueueStorageKey(accountId?: string | null): string | null {
  const id = resolveActiveStudentId(accountId);
  return id ? `${SYNC_QUEUE_PREFIX}${id}` : null;
}

function notifyQueueChanged(): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(QUEUE_EVENT_NAME));
  }
}

export function getOfflineQueueEventName(): string {
  return QUEUE_EVENT_NAME;
}

export function loadOfflineQueue(accountId?: string | null): OfflineQueueItem[] {
  if (typeof window === 'undefined') return [];
  const key = getQueueStorageKey(accountId);
  if (!key) return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OfflineQueueItem[]) : [];
  } catch {
    return [];
  }
}

function saveOfflineQueue(items: OfflineQueueItem[], accountId?: string | null): void {
  if (typeof window === 'undefined') return;
  const key = getQueueStorageKey(accountId);
  if (!key) return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(items));
    }
    notifyQueueChanged();
  } catch {
    // Ignore storage quota errors
  }
}

export function getOfflineQueueCount(accountId?: string | null): number {
  return loadOfflineQueue(accountId).length;
}

export function enqueueOfflineSubmission(
  input: Omit<OfflineQueueItem, 'id' | 'createdAt'>,
  accountId?: string | null
): OfflineQueueItem[] {
  const existing = loadOfflineQueue(accountId);
  const nextItem: OfflineQueueItem = {
    ...input,
    id: `${input.kind}:${input.dedupeKey}:${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  // Deduplicate by (kind, dedupeKey): keep latest payload (or highest scorePercent for skill_progress)
  const prev = existing.find((item) => item.kind === input.kind && item.dedupeKey === input.dedupeKey);
  if (prev && input.kind === 'skill_progress') {
    const prevScore = Number(prev.payload?.scorePercent ?? 0);
    const nextScore = Number(input.payload?.scorePercent ?? 0);
    if (prevScore > nextScore) {
      nextItem.payload = { ...input.payload, scorePercent: prevScore };
    }
  }

  const filtered = existing.filter(
    (item) => !(item.kind === input.kind && item.dedupeKey === input.dedupeKey)
  );
  const updated = [...filtered, nextItem];
  saveOfflineQueue(updated, accountId);
  return updated;
}

export async function flushOfflineSyncQueue(
  accountId?: string | null,
  fetchImpl?: typeof fetch
): Promise<{ synced: number; remaining: number; authRequired: boolean }> {
  const queue = loadOfflineQueue(accountId);
  if (queue.length === 0) {
    return { synced: 0, remaining: 0, authRequired: false };
  }

  const fetcher = fetchImpl ?? (typeof fetch === 'function' ? fetch : null);
  if (!fetcher) {
    return { synced: 0, remaining: queue.length, authRequired: false };
  }

  let synced = 0;
  let authRequired = false;
  const remaining: OfflineQueueItem[] = [];

  for (let i = 0; i < queue.length; i += 1) {
    const item = queue[i];
    if (authRequired) {
      remaining.push(item);
      continue;
    }

    try {
      const res = await fetcher(item.endpoint, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.payload),
      });

      if (res.ok) {
        synced += 1;
      } else if (res.status === 401 || res.status === 403) {
        authRequired = true;
        remaining.push(item);
      } else if (res.status === 400 || res.status === 409) {
        // Drop malformed or already-submitted payload so it doesn't stall the queue
        continue;
      } else {
        // Transient 5xx — retry later
        remaining.push(item);
      }
    } catch {
      // Offline / network error — keep this and subsequent items queued
      remaining.push(...queue.slice(i));
      break;
    }
  }

  saveOfflineQueue(remaining, accountId);
  return { synced, remaining: remaining.length, authRequired };
}

export function cacheStudyCampWords(cacheKey: string, words: unknown[]): void {
  if (typeof window === 'undefined' || !cacheKey || !Array.isArray(words) || words.length === 0) return;
  try {
    const raw = window.localStorage.getItem(STUDY_CAMP_CACHE_KEY);
    const store: Record<string, { words: unknown[]; cachedAt: number }> = raw ? JSON.parse(raw) : {};
    store[cacheKey] = { words, cachedAt: Date.now() };

    const entries = Object.entries(store);
    if (entries.length > MAX_CACHED_STAGES) {
      entries.sort((a, b) => b[1].cachedAt - a[1].cachedAt);
      const trimmed = Object.fromEntries(entries.slice(0, MAX_CACHED_STAGES));
      window.localStorage.setItem(STUDY_CAMP_CACHE_KEY, JSON.stringify(trimmed));
      return;
    }
    window.localStorage.setItem(STUDY_CAMP_CACHE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCachedStudyCampWords<T = any>(cacheKey: string): T[] {
  if (typeof window === 'undefined' || !cacheKey) return [];
  try {
    const raw = window.localStorage.getItem(STUDY_CAMP_CACHE_KEY);
    if (!raw) return [];
    const store = JSON.parse(raw);
    const entry = store?.[cacheKey];
    return Array.isArray(entry?.words) ? (entry.words as T[]) : [];
  } catch {
    return [];
  }
}
