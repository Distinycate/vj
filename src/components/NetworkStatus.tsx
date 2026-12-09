'use client';
import { useState, useEffect, useCallback } from 'react';
import { WifiOff, RefreshCw, CheckCircle2, CloudUpload } from 'lucide-react';
import {
  flushOfflineSyncQueue,
  getOfflineQueueCount,
  getOfflineQueueEventName,
} from '@/lib/offline/syncQueue';

export default function NetworkStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const refreshQueueCount = useCallback(() => {
    setPendingCount(getOfflineQueueCount());
  }, []);

  const triggerSync = useCallback(async () => {
    const count = getOfflineQueueCount();
    if (count === 0 || typeof navigator === 'undefined' || !navigator.onLine) {
      setPendingCount(count);
      return;
    }

    setSyncing(true);
    try {
      const result = await flushOfflineSyncQueue();
      setPendingCount(result.remaining);
      if (result.synced > 0) {
        setSyncNotice(`ซิงก์คะแนนที่ค้างอยู่สำเร็จ ${result.synced} รายการแล้ว`);
        setTimeout(() => setSyncNotice(null), 4000);
      }
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    refreshQueueCount();
    if (navigator.onLine && getOfflineQueueCount() > 0) {
      triggerSync();
    }

    const handleOnline = () => {
      setIsOnline(true);
      triggerSync();
    };
    const handleOffline = () => {
      setIsOnline(false);
      refreshQueueCount();
    };
    const queueEvent = getOfflineQueueEventName();

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener(queueEvent, refreshQueueCount);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener(queueEvent, refreshQueueCount);
    };
  }, [refreshQueueCount, triggerSync]);

  if (!isOnline) {
    return (
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-rose-600/90 backdrop-blur-xl border border-rose-400/30 text-white text-xs sm:text-sm font-bold py-2 px-5 rounded-full flex items-center gap-2 shadow-[0_8px_32px_rgba(244,63,94,0.4)]">
        <WifiOff className="w-4 h-4 shrink-0" />
        <span>
          ออฟไลน์ — Study Camp &amp; Grammar Bible ยังเปิดอ่านได้
          {pendingCount > 0 ? ` • รอซิงก์ ${pendingCount} รายการ` : ''}
        </span>
      </div>
    );
  }

  if (syncNotice) {
    return (
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-emerald-600/95 backdrop-blur-xl border border-emerald-400/30 text-white text-xs sm:text-sm font-bold py-2 px-5 rounded-full flex items-center gap-2 shadow-lg">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{syncNotice}</span>
      </div>
    );
  }

  if (pendingCount > 0) {
    return (
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-amber-600/95 backdrop-blur-xl border border-amber-300/40 text-white text-xs sm:text-sm font-bold py-2 px-4 rounded-full flex items-center gap-2.5 shadow-lg">
        {syncing ? (
          <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
        ) : (
          <CloudUpload className="w-4 h-4 shrink-0" />
        )}
        <span>{syncing ? 'กำลังซิงก์คะแนนที่ค้างอยู่...' : `มีคะแนนรอซิงก์ ${pendingCount} รายการ`}</span>
        {!syncing && (
          <button
            type="button"
            onClick={triggerSync}
            className="bg-white/20 hover:bg-white/30 px-2.5 py-0.5 rounded-full text-xs font-black transition"
          >
            ซิงก์ตอนนี้
          </button>
        )}
      </div>
    );
  }

  return null;
}
