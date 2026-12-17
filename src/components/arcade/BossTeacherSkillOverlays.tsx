'use client';

import { motion } from 'framer-motion';

/**
 * High-impact, GPU-composited (pointer-events-none) mobile disruption overlays
 * exclusively for Special Teacher Bosses in Boss Raid mode.
 * Engineered to genuinely challenge student focus & reading speed while staying 60fps.
 */

// ── 1. KRU CHON: FIERY RATTAN CANE SLASH OVERLAY ─────────────────────────────
export function CaneSplitOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Animated whipping cane flashes slashing across question & choices */}
      <motion.div
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0.1, 1.15, 1], opacity: [1, 0.95, 0.65, 1] }}
        transition={{ duration: 0.7, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute left-[-15%] right-[-15%] top-[18%] h-2.5 -rotate-6 bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_24px_#f59e0b]"
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0.15, 1.15, 1], opacity: [0.95, 0.55, 1] }}
        transition={{ duration: 0.65, delay: 0.2, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute left-[-15%] right-[-15%] top-[53%] h-2.5 rotate-3 bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_24px_#ef4444]"
      />
      <motion.div
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0.1, 1.1, 1], opacity: [0.9, 0.5, 0.95] }}
        transition={{ duration: 0.6, delay: 0.35, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute left-[-15%] right-[-15%] top-[80%] h-2 -rotate-3 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_20px_#f59e0b]"
      />
    </div>
  );
}

// ── 2. KRU CHON: MASSIVE WALKING CHICKEN SWARM (ปล่อยไก่เต็มจอ!) ─────────────
const CHICKEN_LANES = [
  { id: 'c1', top: '6%', fromLeft: true, duration: 2.3, delay: 0, scale: 1.28, quote: 'กุ๊กๆ!!' },
  { id: 'c2', top: '14%', fromLeft: false, duration: 2.0, delay: 0.2, scale: 1.22, quote: 'เอ้กอี๊เอ้กๆ!' },
  { id: 'c3', top: '28%', fromLeft: true, duration: 1.9, delay: 0.45, scale: 1.35, quote: 'กะต๊าก!!' },
  { id: 'c4', top: '38%', fromLeft: false, duration: 2.2, delay: 0.1, scale: 1.3, quote: 'ไก่ครูชล!' },
  { id: 'c5', top: '48%', fromLeft: true, duration: 1.85, delay: 0.3, scale: 1.38, quote: 'กุ๊กๆ!!' },
  { id: 'c6', top: '56%', fromLeft: false, duration: 2.1, delay: 0.55, scale: 1.32, quote: 'บังคำตอบ!' },
  { id: 'c7', top: '66%', fromLeft: true, duration: 2.0, delay: 0.15, scale: 1.35, quote: 'เอ้กอี๊เอ้ก!' },
  { id: 'c8', top: '74%', fromLeft: false, duration: 1.9, delay: 0.4, scale: 1.28, quote: 'กะต๊าก!!' },
  { id: 'c9', top: '82%', fromLeft: true, duration: 2.15, delay: 0.7, scale: 1.25, quote: 'กุ๊กๆ!!' },
  { id: 'c10', top: '44%', fromLeft: false, duration: 1.65, delay: 0.85, scale: 1.45, quote: 'หนีไป!!' },
] as const;

function AnimatedCartoonChicken({ flip }: { flip: boolean }) {
  return (
    <svg
      viewBox="0 0 120 110"
      className="w-28 h-28 drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)]"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      {/* Tail feathers */}
      <path d="M26 52 Q4 20 12 60 Q2 68 24 74 Z" fill="#dc2626" stroke="#18181b" strokeWidth="4.5" />
      {/* Plump body */}
      <ellipse cx="58" cy="64" rx="35" ry="27" fill="#fef3c7" stroke="#18181b" strokeWidth="4.5" />
      {/* Flapping wing */}
      <motion.path
        d="M44 54 Q66 34 82 62 Q64 78 46 68 Z"
        fill="#f59e0b"
        stroke="#18181b"
        strokeWidth="4.5"
        animate={{ rotate: [-22, 26, -22] }}
        transition={{ duration: 0.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '48px', originY: '58px' }}
      />
      {/* Head */}
      <circle cx="84" cy="40" r="20" fill="#fffbeb" stroke="#18181b" strokeWidth="4.5" />
      {/* Red Comb */}
      <path d="M72 22 Q78 2 86 16 Q94 4 98 24 Z" fill="#ef4444" stroke="#18181b" strokeWidth="3.5" />
      {/* Beak & Fierce Eye */}
      <polygon points="101,37 120,44 100,51" fill="#f59e0b" stroke="#18181b" strokeWidth="3" />
      <circle cx="89" cy="36" r="4.5" fill="#18181b" />
      {/* Rapidly striding feet */}
      <motion.path
        d="M48 88 L40 105 M40 105 L31 107 M40 105 L49 107"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
        animate={{ rotate: [-26, 28, -26] }}
        transition={{ duration: 0.2, repeat: Infinity }}
        style={{ originX: '48px', originY: '88px' }}
      />
      <motion.path
        d="M68 88 L76 105 M76 105 L67 107 M76 105 L85 107"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
        animate={{ rotate: [28, -26, 28] }}
        transition={{ duration: 0.2, repeat: Infinity }}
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
          initial={{ x: c.fromLeft ? '-35vw' : '115vw', y: 0 }}
          animate={{
            x: c.fromLeft ? ['-30vw', '115vw'] : ['110vw', '-35vw'],
            y: [0, -14, 6, -12, 0],
          }}
          transition={{
            x: { duration: c.duration, delay: c.delay, repeat: Infinity, ease: 'linear' },
            y: { duration: 0.36, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ top: c.top, scale: c.scale }}
          className="absolute left-0 flex flex-col items-center will-change-transform"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-amber-300 text-slate-950 text-xs font-black shadow-lg border-2 border-amber-700 -mb-3">
            {c.quote}
          </span>
          <AnimatedCartoonChicken flip={!c.fromLeft} />
        </motion.div>
      ))}
    </div>
  );
}

// ── 3. KRU JAMES: DENSE OVERFLOWING TRASH STORM (ถังขยะ & เศษขยะท่วมคำตอบ!) ─
const TRASH_ITEMS = [
  { id: 't1', left: '2%', top: '34%', size: 'text-7xl', icon: '🗑️', rot: [-18, 16, -18], dur: 1.7 },
  { id: 't2', left: '34%', top: '38%', size: 'text-7xl', icon: '🗑️', rot: [16, -20, 16], dur: 1.9 },
  { id: 't3', left: '66%', top: '35%', size: 'text-7xl', icon: '🗑️', rot: [-14, 20, -14], dur: 1.8 },
  { id: 't4', left: '12%', top: '48%', size: 'text-6xl', icon: '🛍️', rot: [-25, 25, -25], dur: 1.5 },
  { id: 't5', left: '48%', top: '50%', size: 'text-7xl', icon: '🗞️', rot: [22, -26, 22], dur: 1.6 },
  { id: 't6', left: '78%', top: '52%', size: 'text-6xl', icon: '🥤', rot: [-24, 20, -24], dur: 1.7 },
  { id: 't7', left: '4%', top: '64%', size: 'text-7xl', icon: '🗞️', rot: [18, -22, 18], dur: 1.8 },
  { id: 't8', left: '28%', top: '62%', size: 'text-7xl', icon: '🗑️', rot: [-16, 18, -16], dur: 1.6 },
  { id: 't9', left: '56%', top: '66%', size: 'text-7xl', icon: '🛍️', rot: [20, -18, 20], dur: 1.7 },
  { id: 't10', left: '80%', top: '68%', size: 'text-6xl', icon: '🍌', rot: [-30, 28, -30], dur: 1.5 },
  { id: 't11', left: '14%', top: '78%', size: 'text-7xl', icon: '🥫', rot: [24, -24, 24], dur: 1.65 },
  { id: 't12', left: '42%', top: '80%', size: 'text-7xl', icon: '🗞️', rot: [-22, 22, -22], dur: 1.55 },
  { id: 't13', left: '68%', top: '79%', size: 'text-7xl', icon: '🗑️', rot: [16, -18, 16], dur: 1.75 },
  { id: 't14', left: '22%', top: '44%', size: 'text-6xl', icon: '📄', rot: [-28, 28, -28], dur: 1.4 },
  { id: 't15', left: '60%', top: '44%', size: 'text-6xl', icon: '📦', rot: [14, -16, 14], dur: 1.85 },
  { id: 't16', left: '8%', top: '12%', size: 'text-5xl', icon: '🗞️', rot: [-20, 22, -20], dur: 1.7 },
  { id: 't17', left: '74%', top: '10%', size: 'text-5xl', icon: '🥤', rot: [20, -20, 20], dur: 1.8 },
  { id: 't18', left: '38%', top: '56%', size: 'text-6xl', icon: '📦', rot: [-15, 15, -15], dur: 1.6 },
] as const;

export function TrashStormOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Dense dirty amber/slate garbage haze specifically obscuring the answer grid */}
      <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-stone-950/88 via-amber-950/65 to-transparent backdrop-blur-[1.5px]" />
      {TRASH_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: -30, opacity: 0.9 }}
          animate={{
            y: [0, 20, -14, 16, 0],
            x: [0, 14, -16, 10, 0],
            rotate: [...item.rot],
            opacity: 1,
          }}
          transition={{
            duration: item.dur,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: item.left, top: item.top }}
          className={`absolute ${item.size} drop-shadow-[0_10px_14px_rgba(0,0,0,0.95)] select-none will-change-transform`}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
}

// ── 4. KRU JAMES: ALL-DIRECTION MEGA SHOUT DANMAKU (ตะโกนคำติดปากทุกทิศ!) ──
const SHOUT_STREAMS = [
  {
    id: 's1',
    text: '📢 ผมบอกพวกคุณแล้ว!!',
    top: '8%',
    fromX: '105vw',
    toX: '-130vw',
    fromY: '0vh',
    toY: '8vh',
    rot: -5,
    dur: 2.3,
    delay: 0,
    cls: 'bg-orange-600 border-yellow-300 text-white text-2xl',
  },
  {
    id: 's2',
    text: '💢 นักเรียนครับ!!',
    top: '20%',
    fromX: '-105vw',
    toX: '120vw',
    fromY: '0vh',
    toY: '-5vh',
    rot: 6,
    dur: 1.9,
    delay: 0.15,
    cls: 'bg-rose-600 border-white text-yellow-200 text-3xl',
  },
  {
    id: 's3',
    text: '🔥 คุณไม่ให้เกียรติผม ผมก็จะไม่ให้เกียรติคุณ!!',
    top: '36%',
    fromX: '110vw',
    toX: '-175vw',
    fromY: '-4vh',
    toY: '8vh',
    rot: -3,
    dur: 2.9,
    delay: 0.05,
    cls: 'bg-red-700 border-amber-300 text-white text-xl',
  },
  {
    id: 's4',
    text: '📢 ผมบอกพวกคุณแล้ว!!',
    top: '50%',
    fromX: '-125vw',
    toX: '125vw',
    fromY: '6vh',
    toY: '-8vh',
    rot: 5,
    dur: 2.1,
    delay: 0.4,
    cls: 'bg-amber-400 border-slate-950 text-slate-950 text-2xl',
  },
  {
    id: 's5',
    text: '💢 นักเรียนครับ!!',
    top: '64%',
    fromX: '105vw',
    toX: '-120vw',
    fromY: '0vh',
    toY: '-10vh',
    rot: -7,
    dur: 1.85,
    delay: 0.25,
    cls: 'bg-orange-700 border-yellow-200 text-white text-3xl',
  },
  {
    id: 's6',
    text: '🔥 คุณไม่ให้เกียรติผม ผมก็จะไม่ให้เกียรติคุณ!!',
    top: '76%',
    fromX: '-165vw',
    toX: '125vw',
    fromY: '10vh',
    toY: '-12vh',
    rot: -5,
    dur: 3.0,
    delay: 0.6,
    cls: 'bg-slate-950 border-orange-400 text-orange-300 text-xl',
  },
  {
    id: 's7',
    text: '💢 นักเรียนครับ!!',
    top: '2%',
    fromX: '12vw',
    toX: '28vw',
    fromY: '-18vh',
    toY: '115vh',
    rot: 10,
    dur: 2.2,
    delay: 0.3,
    cls: 'bg-red-600 border-yellow-200 text-white text-2xl',
  },
  {
    id: 's8',
    text: '📢 ผมบอกพวกคุณแล้ว!!',
    top: '85%',
    fromX: '18vw',
    toX: '-12vw',
    fromY: '18vh',
    toY: '-115vh',
    rot: -9,
    dur: 2.4,
    delay: 0.5,
    cls: 'bg-orange-500 border-white text-slate-950 text-2xl',
  },
] as const;

export function TeacherShoutOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Pulsing center comic megaphone blast */}
      <motion.div
        animate={{ scale: [0.88, 1.08, 0.92], opacity: [0.92, 1, 0.85] }}
        transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-2xl bg-red-600/90 border-4 border-yellow-300 text-white font-black text-lg sm:text-xl text-center shadow-[0_0_40px_rgba(239,68,68,0.9)] max-w-[92%]"
      >
        📢 นักเรียนครับ! ผมบอกพวกคุณแล้ว!!
      </motion.div>

      {SHOUT_STREAMS.map((s) => (
        <motion.div
          key={s.id}
          initial={{ x: s.fromX, y: s.fromY }}
          animate={{ x: [s.fromX, s.toX], y: [s.fromY, s.toY] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'linear' }}
          style={{ top: s.top, rotate: s.rot }}
          className={`absolute left-0 whitespace-nowrap px-4 py-2 rounded-2xl border-2 font-black shadow-[0_10px_28px_rgba(0,0,0,0.9)] will-change-transform ${s.cls}`}
        >
          {s.text}
        </motion.div>
      ))}
    </div>
  );
}

// ── 5. KRU JIN: THICK MILKY WHITE MIST (หมอกขาวหนานิ่งๆ บังตัวหนังสือ!) ────
export function WhiteMistOverlay() {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
      {/* Dense frosted milky veil making dark cards & white text wash out */}
      <div className="absolute inset-0 bg-white/75 backdrop-blur-[5.5px]" />
      <motion.div
        animate={{ x: ['-18%', '18%', '-18%'], opacity: [0.85, 0.98, 0.85] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-x-24 top-[2%] h-[48%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98),rgba(241,245,249,0.85)_60%,transparent_88%)]"
      />
      <motion.div
        animate={{ x: ['18%', '-18%', '18%'], opacity: [0.88, 0.98, 0.88] }}
        transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-x-24 bottom-[2%] h-[58%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98),rgba(226,232,240,0.86)_60%,transparent_88%)]"
      />
      <div className="absolute bottom-3 inset-x-0 text-center">
        <span className="px-3 py-1 rounded-full bg-slate-900/60 text-white text-[11px] font-bold tracking-wider">
          🌫️ ชู่ว... ครูจินปล่อยหมอกขาว
        </span>
      </div>
    </div>
  );
}

// ── 6. FINAL BOSS KRU TAE: ICE FROST FRAME & DELAY OVERLAY ───────────────────
export function IceFrostOverlay({ delayRemainingMs }: { delayRemainingMs: number }) {
  return (
    <>
      {/* Thick frozen crystal border & frost glaze while Ice Skill is active */}
      <div className="absolute inset-0 z-25 pointer-events-none rounded-2xl border-[8px] border-sky-300/90 bg-sky-400/12 shadow-[inset_0_0_65px_rgba(56,189,248,0.85)]">
        <div className="absolute top-0 inset-x-0 flex justify-around text-sky-100 text-2xl drop-shadow-[0_2px_6px_rgba(14,165,233,0.95)] select-none">
          <span>❄️</span>
          <span>🧊</span>
          <span>❄️</span>
          <span>🧊</span>
          <span>❄️</span>
        </div>
        <div className="absolute bottom-1 inset-x-0 flex justify-around text-sky-200/90 text-xl select-none">
          <span>🧊</span>
          <span>❄️</span>
          <span>🧊</span>
          <span>❄️</span>
        </div>
      </div>

      {/* Frost Cooldown Veil between questions (triggers on BOTH correct & wrong answers!) */}
      {delayRemainingMs > 0 && (
        <div className="absolute inset-0 z-35 rounded-2xl bg-sky-950/92 backdrop-blur-md border-4 border-sky-300 flex flex-col items-center justify-center p-6 text-center space-y-3 shadow-[inset_0_0_60px_rgba(56,189,248,0.6)]">
          <div className="text-5xl animate-bounce">❄️🧊❄️</div>
          <div className="px-3.5 py-1 rounded-full bg-sky-400/25 border border-sky-300 text-sky-100 text-xs font-black tracking-widest">
            FROST DELAY • น้ำแข็งเกาะครูเต้
          </div>
          <div className="text-2xl font-black text-white">
            ติดน้ำแข็ง! โจทย์ข้อต่อไปมาช้าลง!
          </div>
          <div className="text-lg font-mono font-black text-sky-300">
            กำลังละลายใน {(delayRemainingMs / 1000).toFixed(1)} วินาที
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
      {[14, 34, 52, 70, 86].map((topPct, i) => (
        <motion.div
          key={topPct}
          animate={{ x: i % 2 === 0 ? ['-100%', '130%'] : ['130%', '-100%'] }}
          transition={{ duration: 0.85 + i * 0.12, repeat: Infinity, ease: 'linear' }}
          style={{ top: `${topPct}%` }}
          className="absolute inset-x-0 h-2 bg-gradient-to-r from-transparent via-emerald-300/85 to-transparent blur-[1px]"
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
      {/* Jagged rocky muddy crest at top of rising earth */}
      <div className="w-full h-3.5 bg-gradient-to-r from-amber-700 via-stone-600 to-amber-800 border-t-2 border-amber-400" />
      {/* Solid opaque mud/earth layer completely hiding buried text */}
      <div className="w-full h-full bg-gradient-to-b from-[#6e3f19] via-[#4a280e] to-[#241205] flex items-center justify-center px-2">
        {clamped >= 0.92 ? (
          <span className="text-xs font-black text-amber-200 tracking-wide text-center animate-pulse">
            🪨 ดินถมมิดแล้ว! เดาเลย!
          </span>
        ) : clamped > 0.35 ? (
          <span className="text-[11px] font-black text-amber-200/90 tracking-wider text-center">
            🪨 ดินกำลังถม ({Math.round(clamped * 100)}%)
          </span>
        ) : null}
      </div>
    </div>
  );
}
