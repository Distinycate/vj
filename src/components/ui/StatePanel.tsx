'use client';

import React from 'react';
import { AlertTriangle, CheckCircle2, Inbox, RotateCcw } from 'lucide-react';

interface StatePanelProps {
  variant: 'loading' | 'empty' | 'error' | 'success';
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  skeletonCount?: number;
}

/**
 * Standardized UI State Panel (Loading Skeleton, Empty, Error with Retry, Success).
 * Ensures every page across Vocab Journey communicates state clearly in Thai.
 */
export function StatePanel({
  variant,
  title,
  description,
  actionLabel,
  onAction,
  skeletonCount = 4,
}: StatePanelProps) {
  if (variant === 'loading') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label={title || 'กำลังโหลดข้อมูล'}
        className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
      >
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <div
            key={idx}
            className="vj-surface p-4 space-y-3 animate-pulse"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-24 rounded-md bg-slate-800/80" />
                <div className="h-4 w-3/4 rounded-md bg-slate-700/70" />
              </div>
            </div>
            <div className="h-3 w-5/6 rounded-md bg-slate-800/60" />
            <div className="flex gap-2 pt-1">
              <div className="h-10 flex-1 rounded-xl bg-slate-800/80" />
              <div className="h-10 w-24 rounded-xl bg-slate-800/60" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'empty') {
    return (
      <div className="vj-surface p-8 sm:p-10 text-center space-y-3 border-dashed border-slate-700/80">
        <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700 mx-auto flex items-center justify-center text-slate-400">
          <Inbox className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="vj-heading text-base sm:text-lg font-bold text-white">
          {title || 'ยังไม่มีรายการในหมวดนี้'}
        </h3>
        {description && (
          <p className="vj-body text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            {description}
          </p>
        )}
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="vj-focus min-h-11 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-black transition cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    );
  }

  if (variant === 'error') {
    return (
      <div
        role="alert"
        className="rounded-2xl bg-rose-950/30 border border-rose-500/35 p-6 sm:p-8 text-center space-y-3"
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 mx-auto flex items-center justify-center text-rose-400">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="vj-heading text-base sm:text-lg font-bold text-rose-100">
          {title || 'เชื่อมต่อข้อมูลไม่สำเร็จ'}
        </h3>
        <p className="vj-body text-xs sm:text-sm text-rose-200/80 max-w-md mx-auto">
          {description || 'อินเทอร์เน็ตอาจสะดุดชั่วคราว ลองกดโหลดใหม่อีกครั้งได้เลยครับ'}
        </p>
        {onAction && (
          <button
            type="button"
            onClick={onAction}
            className="vj-focus min-h-11 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs sm:text-sm font-black transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{actionLabel || 'ลองใหม่อีกครั้ง'}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl bg-emerald-950/30 border border-emerald-500/40 p-6 sm:p-8 text-center space-y-3"
    >
      <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 mx-auto flex items-center justify-center text-emerald-300">
        <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="vj-heading text-base sm:text-lg font-bold text-emerald-100">
        {title || 'ทำภารกิจสำเร็จแล้ว!'}
      </h3>
      {description && (
        <p className="vj-body text-xs sm:text-sm text-emerald-200/85 max-w-md mx-auto">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="vj-focus min-h-11 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black transition cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
