'use client';

import { motion } from 'framer-motion';
import { Trophy, RotateCcw, ArrowLeft, Flame, Zap, Target } from 'lucide-react';
import {
  getFighterPreset,
  type BattleMatchSummary,
  type BattleSideSummary,
} from '@/lib/battle/battleTypes';

interface BattleVictoryOverlayProps {
  summary: BattleMatchSummary;
  isLoadingRematch?: boolean;
  onRematch: () => void;
  onBackToLobby: () => void;
}

function SideStatCard({
  sideSummary,
  isWinner,
}: {
  sideSummary: BattleSideSummary;
  isWinner: boolean;
}) {
  const lead = sideSummary.players[0];
  const preset = getFighterPreset(
    lead?.fighterId ?? (sideSummary.side === 'left' ? 'striker' : 'brawler'),
  );
  const isSquad = sideSummary.players.length > 1;
  const sideLabel = isSquad
    ? sideSummary.side === 'left'
      ? `TEAM 1 (${sideSummary.players.length} คน)`
      : `TEAM 2 (${sideSummary.players.length} คน)`
    : sideSummary.side === 'left'
    ? 'ฝั่งซ้าย (P1)'
    : 'ฝั่งขวา (P2)';

  return (
    <div
      className={`rounded-3xl p-4 sm:p-5 border-2 transition-all ${
        isWinner
          ? 'bg-gradient-to-b from-amber-500/20 via-slate-900/95 to-slate-950 border-amber-400 shadow-[0_0_30px_rgba(250,204,21,0.3)]'
          : 'bg-slate-900/85 border-slate-700/80'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-16 h-16 rounded-2xl border-2 bg-slate-950/80 overflow-hidden shrink-0 flex items-center justify-center"
          style={{ borderColor: preset.accentHex }}
        >
          <img
            src={preset.spriteSrc}
            alt={preset.name}
            className={`w-full h-full object-contain ${
              sideSummary.side === 'right' ? '-scale-x-100' : ''
            }`}
          />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
              {sideLabel}
            </span>
            {isWinner && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                🏆 WINNER
              </span>
            )}
          </div>
          <div className="text-lg sm:text-xl font-black text-white truncate">
            {isSquad ? sideLabel : lead?.name || sideLabel}
          </div>
          <div className="text-xs text-slate-400">
            {isSquad && lead
              ? `👑 MVP: ${lead.name} (${lead.totalDamage} DMG)`
              : `${preset.name} • ${preset.titleTh}`}
          </div>
        </div>
      </div>

      {/* Key Metrics Requested by User: Total Answered, Correct Count, Accuracy % */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-2.5 text-center">
          <div className="text-[10px] font-bold text-slate-400">ตอบทั้งหมด</div>
          <div className="text-xl sm:text-2xl font-black text-white font-mono">
            {sideSummary.totalAnswered}
          </div>
          <div className="text-[10px] text-slate-500">ข้อ</div>
        </div>
        <div className="rounded-2xl bg-slate-950/80 border border-emerald-500/30 p-2.5 text-center">
          <div className="text-[10px] font-bold text-emerald-300">ตอบถูก</div>
          <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
            {sideSummary.correctCount}
          </div>
          <div className="text-[10px] text-slate-500">ข้อ</div>
        </div>
        <div className="rounded-2xl bg-slate-950/80 border border-amber-500/30 p-2.5 text-center">
          <div className="text-[10px] font-bold text-amber-300 flex items-center justify-center gap-0.5">
            <Target className="w-3 h-3" /> ความแม่นยำ
          </div>
          <div className="text-xl sm:text-2xl font-black text-amber-300 font-mono">
            {sideSummary.accuracyPercent}%
          </div>
          <div className="text-[10px] text-slate-500">เปอร์เซ็นต์</div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-950/60 rounded-xl px-3 py-2 border border-slate-800/80">
        <span className="inline-flex items-center gap-1 font-bold text-orange-300">
          <Flame className="w-3.5 h-3.5" /> Combo สูงสุด: {sideSummary.maxCombo}
        </span>
        <span className="inline-flex items-center gap-1 font-bold text-amber-300">
          <Zap className="w-3.5 h-3.5" /> Ultimate: {sideSummary.ultimatesLanded} ครั้ง
        </span>
        <span className="font-mono font-bold text-sky-300">
          DMG: {sideSummary.totalDamage}
        </span>
      </div>

      {/* Per-Player Squad Breakdown Table (for 2v2..10v10 matches) */}
      {isSquad && (
        <div className="mt-3 max-h-40 overflow-y-auto space-y-1.5 pr-1">
          {sideSummary.players.map((p, idx) => {
            const pPreset = getFighterPreset(p.fighterId);
            return (
              <div
                key={p.playerId}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] font-black text-amber-300 w-5 shrink-0">
                    {idx === 0 ? '👑' : `#${idx + 1}`}
                  </span>
                  <img
                    src={pPreset.spriteSrc}
                    alt={pPreset.name}
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <span className="font-bold text-white truncate">{p.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
                  <span className="text-emerald-300 font-bold">
                    {p.correctCount}/{p.totalAnswered} ({p.accuracyPercent}%)
                  </span>
                  <span className="text-sky-300 font-black">{p.totalDamage}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function BattleVictoryOverlay({
  summary,
  isLoadingRematch = false,
  onRematch,
  onBackToLobby,
}: BattleVictoryOverlayProps) {
  const winnerSide = summary.winner;
  const isSquadMatch = summary.left.players.length > 1 || summary.right.players.length > 1;
  const winnerLead =
    winnerSide === 'left'
      ? summary.left.players[0]
      : winnerSide === 'right'
      ? summary.right.players[0]
      : null;
  const winnerTitle = isSquadMatch
    ? winnerSide === 'left'
      ? 'TEAM 1 WINS!'
      : winnerSide === 'right'
      ? 'TEAM 2 WINS!'
      : 'จบการแข่งขัน!'
    : winnerLead
    ? `${winnerLead.name} WINS!`
    : 'จบการแข่งขัน!';

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-4xl w-full rounded-3xl bg-slate-900 border-2 border-amber-400/70 p-5 sm:p-7 shadow-[0_0_60px_rgba(250,204,21,0.25)] my-auto"
      >
        {/* K.O. Banner */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-300 text-xs font-black tracking-widest mb-2">
            <Trophy className="w-4 h-4" />
            MATCH RESULT • ใช้เวลา {summary.durationSeconds} วินาที
          </div>
          <h2 className="text-4xl sm:text-6xl font-black italic tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-orange-500 drop-shadow">
            K.O.! {winnerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            สรุปผลการตอบคำถามทั้งสองฝั่ง (โหมดเล่นสนุกในห้องเรียน ไม่มีการบันทึกคะแนน)
          </p>
        </div>

        {/* Two-sided Stat Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <SideStatCard sideSummary={summary.left} isWinner={winnerSide === 'left'} />
          <SideStatCard sideSummary={summary.right} isWinner={winnerSide === 'right'} />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            disabled={isLoadingRematch}
            onClick={onRematch}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{isLoadingRematch ? 'กำลังสุ่มคำถามใหม่...' : 'แข่งรอบใหม่ (สุ่มโจทย์ใหม่)'}</span>
          </button>

          <button
            type="button"
            onClick={onBackToLobby}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>กลับหน้าล็อบบี้เปลี่ยนผู้เล่น</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
