'use client';

import { motion } from 'framer-motion';

/**
 * Modular, GPU-composited (pointer-events-none) mobile disruption overlays
 * exclusively for Special Teacher Bosses in Boss Raid mode.
 * Mounted strictly while the matching Boss Skill is active (zero idle overhead).
 */

// ── 1. KRU CHON: CANE SLASH LINE ─────────────────────────────────────────────
export function CaneSplitOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: [0.95, 0.55, 0.9], scaleX: 1 }}
        transition={{ duration: 0.45, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute left-[-15%] right-[-15%] top-[24%] h-1.5 -rotate-6 bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_18px_#f59e0b]"
      />
      <motion.div
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: [0.85, 0.45, 0.85], scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.15, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute left-[-15%] right-[-15%] top-[62%] h-1.5 rotate-3 bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_18px_#ef4444]"
      />
    </div>
  );
}

// ── 2. KRU CHON: WALKING CHICKEN SWARM (ปล่อยไก่!) ───────────────────────────
const CHICKEN_LANES = [
  { id: 'c1', top: '12%', fromLeft: true, duration: 2.6, delay: 0, scale: 1.08, quote: 'กุ๊กๆ!' },
  { id: 'c2', top: '26%', fromLeft: false, duration: 2.3, delay: 0.35, scale: 0.95, quote: 'เอ้กอี๊เอ้ก!' },
  { id: 'c3', top: '44%', fromLeft: true, duration: 2.1, delay: 0.15, scale: 1.15, quote: 'กะต๊าก!' },
  { id: 'c4', top: '58%', fromLeft: false, duration: 2.5, delay: 0.6, scale: 1.05, quote: 'กุ๊กๆ!' },
  { id: 'c5', top: '72%', fromLeft: true, duration: 2.2, delay: 0.45, scale: 1.12, quote: 'ไก่มาแล้ว!' },
  { id: 'c6', top: '82%', fromLeft: false, duration: 2.4, delay: 0.85, scale: 0.98, quote: 'กะต๊าก!' },
] as const;

function AnimatedCartoonChicken({ flip }: { flip: boolean }) {
  return (
    <svg
      viewBox="0 0 120 110"
      className="w-20 h-20 drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      {/* Tail feathers */}
      <path d="M26 52 Q6 24 14 60 Q4 66 24 72 Z" fill="#dc2626" stroke="#18181b" strokeWidth="4" />
      {/* Plump body */}
      <ellipse cx="58" cy="64" rx="34" ry="26" fill="#fef3c7" stroke="#18181b" strokeWidth="4" />
      {/* Flapping wing */}
      <motion.path
        d="M44 54 Q66 36 80 62 Q64 76 46 68 Z"
        fill="#f59e0b"
        stroke="#18181b"
        strokeWidth="4"
        animate={{ rotate: [-14, 18, -14] }}
        transition={{ duration: 0.26, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '48px', originY: '58px' }}
      />
      {/* Head */}
      <circle cx="84" cy="40" r="19" fill="#fffbeb" stroke="#18181b" strokeWidth="4" />
      {/* Red Comb */}
      <path d="M72 22 Q78 4 86 16 Q94 6 96 24 Z" fill="#ef4444" stroke="#18181b" strokeWidth="3.5" />
      {/* Beak & Goofy Fierce Eye */}
      <polygon points="101,38 118,44 100,50" fill="#f59e0b" stroke="#18181b" strokeWidth="3" />
      <circle cx="89" cy="36" r="4" fill="#18181b" />
      {/* Walking Feet */}
      <motion.path
        d="M48 88 L42 104 M42 104 L34 106 M42 104 L50 106"
        stroke="#d97706"
        strokeWidth="4.5"
        strokeLinecap="round"
        animate={{ rotate: [-18, 22, -18] }}
        transition={{ duration: 0.24, repeat: Infinity }}
        style={{ originX: '48px', originY: '88px' }}
      />
      <motion.path
        d="M68 88 L74 104 M74 104 L66 106 M74 104 L82 106"
        stroke="#d97706"
        strokeWidth="4.5"
        strokeLinecap="round"
        animate={{ rotate: [22, -18, 22] }}
        transition={{ duration: 0.24, repeat: Infinity }}
        style={{ originX: '68px', originY: '88px' }}
      />
    </svg>
  );
}

export function ChickenSwarmOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {CHICKEN_LANES.map((c) => (
        <motion.div
          key={c.id}
          initial={{ x: c.fromLeft ? '-28vw' : '112vw', y: 0 }}
          animate={{
            x: c.fromLeft ? ['0vw', '115vw'] : ['105vw', '-28vw'],
            y: [0, -10, 4, -8, 0],
          }}
          transition={{
            x: { duration: c.duration, delay: c.delay, repeat: Infinity, ease: 'linear' },
            y: { duration: 0.45, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ top: c.top, scale: c.scale }}
          className="absolute left-0 flex flex-col items-center will-change-transform"
        >
          <span className="px-2 py-0.5 rounded-full bg-amber-300 text-slate-950 text-[10px] font-black shadow border border-amber-600 -mb-2">
            {c.quote}
          </span>
          <AnimatedCartoonChicken flip={!c.fromLeft} />
        </motion.div>
      ))}
    </div>
  );
}

// ── 3. KRU JAMES: TRASH STORM (เก็บขยะ!) ─────────────────────────────────────
const TRASH_ITEMS = [
  { id: 't1', left: '6%', top: '42%', size: 'text-5xl', icon: '🗑️', rot: [-16, 12, -16], dur: 2.1 },
  { id: 't2', left: '54%', top: '46%', size: 'text-5xl', icon: '🗑️', rot: [14, -18, 14], dur: 2.3 },
  { id: 't3', left: '22%', top: '56%', size: 'text-4xl', icon: '🗞️', rot: [-25, 25, -25], dur: 1.8 },
  { id: 't4', left: '72%', top: '58%', size: 'text-4xl', icon: '🥤', rot: [20, -24, 20], dur: 1.9 },
  { id: 't5', left: '12%', top: '74%', size: 'text-5xl', icon: '🛍️', rot: [-12, 18, -12], dur: 2.2 },
  { id: 't6', left: '40%', top: '70%', size: 'text-5xl', icon: '🗑️', rot: [10, -14, 10], dur: 2.0 },
  { id: 't7', left: '68%', top: '78%', size: 'text-4xl', icon: '🍌', rot: [-28, 22, -28], dur: 1.7 },
  { id: 't8', left: '34%', top: '48%', size: 'text-4xl', icon: '📄', rot: [18, -22, 18], dur: 1.6 },
  { id: 't9', left: '80%', top: '42%', size: 'text-4xl', icon: '🥫', rot: [-20, 20, -20], dur: 2.4 },
  { id: 't10', left: '16%', top: '22%', size: 'text-4xl', icon: '🗞️', rot: [-18, 18, -18], dur: 2.0 },
  { id: 't11', left: '72%', top: '20%', size: 'text-4xl', icon: '🥤', rot: [16, -20, 16], dur: 2.1 },
] as const;

export function TrashStormOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Subtle dusty orange trash-pile tint over the answer area */}
      <div className="absolute inset-x-0 bottom-0 h-[66%] bg-gradient-to-t from-amber-950/65 via-orange-950/35 to-transparent" />
      {TRASH_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: -40, opacity: 0 }}
          animate={{
            y: [0, 14, -8, 10, 0],
            x: [0, 8, -10, 6, 0],
            rotate: [...item.rot],
            opacity: 0.96,
          }}
          transition={{
            duration: item.dur,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: item.left, top: item.top }}
          className={`absolute ${item.size} drop-shadow-[0_8px_12px_rgba(0,0,0,0.85)] select-none will-change-transform`}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
}

// ── 4. KRU JAMES: MEGA SHOUT DANMAKU (ตะโกนคำติดปาก!) ────────────────────────
const SHOUT_STREAMS = [
  {
    id: 's1',
    text: '📢 ผมบอกพวกคุณแล้ว!!',
    top: '10%',
    fromX: '105vw',
    toX: '-120vw',
    fromY: '0vh',
    toY: '6vh',
    rot: -4,
    dur: 2.7,
    delay: 0,
    cls: 'bg-orange-600/95 border-yellow-300 text-white text-xl',
  },
  {
    id: 's2',
    text: '💢 นักเรียนครับ!!',
    top: '28%',
    fromX: '-95vw',
    toX: '115vw',
    fromY: '0vh',
    toY: '-4vh',
    rot: 5,
    dur: 2.2,
    delay: 0.25,
    cls: 'bg-rose-600/95 border-white text-yellow-200 text-2xl',
  },
  {
    id: 's3',
    text: '🔥 คุณไม่ให้เกียรติผม ผมก็จะไม่ให้เกียรติคุณ!!',
    top: '46%',
    fromX: '110vw',
    toX: '-155vw',
    fromY: '-3vh',
    toY: '5vh',
    rot: -2,
    dur: 3.3,
    delay: 0.1,
    cls: 'bg-red-700/95 border-amber-300 text-white text-lg',
  },
  {
    id: 's4',
    text: '📢 ผมบอกพวกคุณแล้ว!!',
    top: '63%',
    fromX: '-115vw',
    toX: '115vw',
    fromY: '4vh',
    toY: '-5vh',
    rot: 4,
    dur: 2.5,
    delay: 0.65,
    cls: 'bg-amber-500/95 border-slate-950 text-slate-950 text-xl',
  },
  {
    id: 's5',
    text: '💢 นักเรียนครับ!!',
    top: '78%',
    fromX: '105vw',
    toX: '-110vw',
    fromY: '0vh',
    toY: '-8vh',
    rot: -6,
    dur: 2.1,
    delay: 0.45,
    cls: 'bg-orange-700/95 border-yellow-200 text-white text-2xl',
  },
  {
    id: 's6',
    text: '🔥 คุณไม่ให้เกียรติผม ผมก็จะไม่ให้เกียรติคุณ!!',
    top: '36%',
    fromX: '-150vw',
    toX: '120vw',
    fromY: '12vh',
    toY: '-14vh',
    rot: -7,
    dur: 3.4,
    delay: 1.0,
    cls: 'bg-slate-950/95 border-orange-400 text-orange-300 text-base',
  },
] as const;

export function TeacherShoutOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {SHOUT_STREAMS.map((s) => (
        <motion.div
          key={s.id}
          initial={{ x: s.fromX, y: s.fromY }}
          animate={{ x: [s.fromX, s.toX], y: [s.fromY, s.toY] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'linear' }}
          style={{ top: s.top, rotate: s.rot }}
          className={`absolute left-0 whitespace-nowrap px-4 py-1.5 rounded-2xl border-2 font-black shadow-[0_8px_24px_rgba(0,0,0,0.85)] will-change-transform ${s.cls}`}
        >
          {s.text}
        </motion.div>
      ))}
    </div>
  );
}

// ── 5. KRU JIN: SILENT WHITE MIST (หมอกขาวเสียงเบา) ──────────────────────────
export function WhiteMistOverlay() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2.5px]" />
      <motion.div
        animate={{ x: ['-12%', '12%', '-12%'], opacity: [0.68, 0.88, 0.68] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-x-16 top-[8%] h-[42%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.92),rgba(241,245,249,0.58)_55%,transparent_80%)]"
      />
      <motion.div
        animate={{ x: ['12%', '-12%', '12%'], opacity: [0.72, 0.9, 0.72] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-x-16 bottom-[6%] h-[52%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9),rgba(226,232,240,0.6)_55%,transparent_80%)]"
      />
    </div>
  );
}

// ── 6. FINAL BOSS KRU TAE: ICE FROST FRAME & DELAY OVERLAY ───────────────────
export function IceFrostOverlay({ delayRemainingMs }: { delayRemainingMs: number }) {
  return (
    <>
      {/* Persistent icy frost rim while Ice Skill is active */}
      <div className="absolute inset-0 z-25 pointer-events-none rounded-2xl border-[6px] border-sky-300/80 shadow-[inset_0_0_45px_rgba(56,189,248,0.65)]">
        <div className="absolute top-0 inset-x-0 flex justify-around text-sky-200/90 text-xl select-none">
          <span>❄️</span>
          <span>🧊</span>
          <span>❄️</span>
          <span>🧊</span>
          <span>❄️</span>
        </div>
      </div>

      {/* Frost Cooldown Veil between questions (triggers on BOTH correct & wrong answers!) */}
      {delayRemainingMs > 0 && (
        <div className="absolute inset-0 z-35 rounded-2xl bg-sky-950/88 backdrop-blur-md border-2 border-sky-300 flex flex-col items-center justify-center p-6 text-center space-y-2.5">
          <div className="text-4xl animate-bounce">❄️🧊</div>
          <div className="px-3 py-1 rounded-full bg-sky-400/25 border border-sky-300 text-sky-200 text-xs font-black tracking-widest">
            FROST DELAY • ธาตุน้ำแข็งครูเต้
          </div>
          <div className="text-xl font-black text-white">
            น้ำแข็งเกาะ! โจทย์ข้อต่อไปมาช้าลง...
          </div>
          <div className="text-base font-mono font-black text-sky-300">
            ละลายใน {(delayRemainingMs / 1000).toFixed(1)} วินาที
          </div>
        </div>
      )}
    </>
  );
}

// ── 7. FINAL BOSS KRU TAE: WIND GALE STREAKS ─────────────────────────────────
export function WindGustOverlay() {
  return (
    <div className="absolute inset-0 z-25 pointer-events-none overflow-hidden">
      {[18, 45, 68, 84].map((topPct, i) => (
        <motion.div
          key={topPct}
          animate={{ x: i % 2 === 0 ? ['-100%', '120%'] : ['120%', '-100%'] }}
          transition={{ duration: 1.15 + i * 0.15, repeat: Infinity, ease: 'linear' }}
          style={{ top: `${topPct}%` }}
          className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-transparent via-emerald-300/75 to-transparent blur-[1px]"
        />
      ))}
    </div>
  );
}

// ── 8. FINAL BOSS KRU TAE: RISING EARTH / MUDSLIDE CURTAIN ───────────────────
export function EarthBuryCurtain({ progress }: { progress: number }) {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= 0.01) return null;
  const pct = `${Math.round(clamped * 100)}%`;

  return (
    <div
      style={{ height: pct }}
      className="absolute inset-x-0 bottom-0 z-20 pointer-events-none transition-[height] duration-100 ease-linear overflow-hidden rounded-b-2xl"
    >
      {/* Jagged muddy crest at top of rising earth */}
      <div className="w-full h-3 bg-gradient-to-r from-amber-800 via-stone-700 to-amber-900 border-t-2 border-amber-500/80" />
      {/* Thick opaque soil layer burying text */}
      <div className="w-full h-full bg-gradient-to-b from-[#6b3e1b] via-[#4a2910] to-[#2b1708] flex items-center justify-center">
        {clamped > 0.45 && (
          <span className="text-[11px] font-black text-amber-200/85 tracking-wider px-2 text-center">
            🪨 ดินกำลังถม ({Math.round(clamped * 100)}%) — รีบตอบก่อนมิด!
          </span>
        )}
      </div>
    </div>
  );
}
