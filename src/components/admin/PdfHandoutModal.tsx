'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';

export interface WorksheetSyncInfo {
  buttonLabel: string;
  positionTitle: string;
  pageImage: string;
  pdfUrl: string;
  highlightTop: number;
  highlightHeight: number;
}

interface PdfHandoutModalProps {
  open: boolean;
  onClose: () => void;
  worksheetSyncInfo: WorksheetSyncInfo;
}

export default function PdfHandoutModal({
  open,
  onClose,
  worksheetSyncInfo,
}: PdfHandoutModalProps) {
  const [handoutDocTab, setHandoutDocTab] = useState<'auto' | 'content' | 'exam' | 'key'>('auto');
  const [customHandoutPage, setCustomHandoutPage] = useState<number>(1);
  const [showHandoutHighlight, setShowHandoutHighlight] = useState<boolean>(true);
  const [showPdfIframe, setShowPdfIframe] = useState<boolean>(false);

  if (!open) return null;

  const activePdfUrl =
    handoutDocTab === 'auto'
      ? worksheetSyncInfo.pdfUrl
      : handoutDocTab === 'content'
        ? `/pdfs/onet-content.pdf#page=${customHandoutPage}`
        : handoutDocTab === 'exam'
          ? `/pdfs/onet-exam.pdf#page=${customHandoutPage}`
          : `/api/admin/onet-key?type=pdf#page=${customHandoutPage}`;

  const activeImageUrl =
    handoutDocTab === 'auto'
      ? worksheetSyncInfo.pageImage
      : handoutDocTab === 'content'
        ? `/pdfs/pages/content-p${customHandoutPage}.jpg`
        : handoutDocTab === 'exam'
          ? `/pdfs/pages/exam-p${customHandoutPage}.jpg`
          : `/api/admin/onet-key?type=page&page=${customHandoutPage}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[92vh] bg-slate-900 border-2 border-sky-400/50 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:px-6 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg bg-sky-400 text-slate-950 text-xs font-black">
                📄 เอกสารนักเรียน (PDF Viewer)
              </span>
              <h3 className="text-base sm:text-lg font-black text-white">
                {handoutDocTab === 'auto'
                  ? worksheetSyncInfo.positionTitle
                  : handoutDocTab === 'content'
                    ? `ใบความรู้ O-NET Writing Booster (หน้า ${customHandoutPage} / 10)`
                    : handoutDocTab === 'exam'
                      ? `ชุดข้อสอบจริง O-NET (หน้า ${customHandoutPage} / 8)`
                      : `เฉลยข้อสอบ O-NET (หน้า ${customHandoutPage} / 4)`}
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              เปิดให้นักเรียนดูเทียบกับชีทที่ปริ้นไว้ได้เลยว่าตอนนี้กำลังสอนอยู่หน้าไหน ข้อไหน
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPdfIframe((v) => !v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                showPdfIframe
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
            >
              {showPdfIframe ? '🖼️ กลับโหมดภาพคมชัด' : '📑 เปิดโหมด PDF เต็มฉบับ'}
            </button>
            <a
              href={activePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
            >
              ↗️ เปิดแท็บใหม่
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-slate-700 cursor-pointer"
              title="ปิด (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Document Switcher & Page Selector */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: 'auto', label: '🎯 ตำแหน่งที่สอนอยู่ตอนนี้' },
              { key: 'content', label: '📘 ใบความรู้ (10 หน้า)' },
              { key: 'exam', label: '📝 ชุดข้อสอบ (8 หน้า)' },
              { key: 'key', label: '✅ เฉลย (4 หน้า)' },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setHandoutDocTab(t.key as 'auto' | 'content' | 'exam' | 'key');
                  setCustomHandoutPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  handoutDocTab === t.key
                    ? 'bg-sky-400 text-slate-950 shadow'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {handoutDocTab === 'auto' && !showPdfIframe && (
              <button
                type="button"
                onClick={() => setShowHandoutHighlight((v) => !v)}
                className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  showHandoutHighlight
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {showHandoutHighlight ? '✨ ซ่อนกรอบชี้จุด' : '✨ แสดงกรอบชี้จุด'}
              </button>
            )}

            {handoutDocTab !== 'auto' && (
              <div className="flex items-center gap-1 flex-wrap">
                <span className="text-xs text-slate-400 font-bold mr-1">หน้า:</span>
                {Array.from({
                  length: handoutDocTab === 'content' ? 10 : handoutDocTab === 'exam' ? 8 : 4,
                }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCustomHandoutPage(idx + 1)}
                    className={`w-7 h-7 rounded-lg text-xs font-black transition cursor-pointer ${
                      customHandoutPage === idx + 1
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Body: High-Resolution Rendered Page Image with Auto-Spotlight OR Native PDF Iframe */}
        <div className="flex-1 overflow-y-auto bg-slate-950 p-4 sm:p-6 flex justify-center items-start">
          {showPdfIframe ? (
            <iframe
              src={activePdfUrl}
              className="w-full h-full min-h-[70vh] rounded-2xl border border-slate-800 bg-white"
              title="PDF Handout Viewer"
            />
          ) : (
            <div className="relative max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700 bg-white">
              <img
                src={activeImageUrl}
                alt="เอกสารประกอบการเรียน"
                className="w-full h-auto block"
              />

              {handoutDocTab === 'auto' && showHandoutHighlight && (
                <div
                  style={{
                    top: `${worksheetSyncInfo.highlightTop}%`,
                    height: `${worksheetSyncInfo.highlightHeight}%`,
                  }}
                  className="absolute left-[2.5%] right-[2.5%] rounded-xl border-4 border-amber-400 bg-amber-400/15 shadow-[0_0_0_9999px_rgba(2,6,23,0.42)] pointer-events-none transition-all duration-300"
                >
                  <span className="absolute -top-7 left-0 px-2.5 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-black shadow">
                    📍 ตอนนี้ถึงตรงนี้แล้วครับ
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
