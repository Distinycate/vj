'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export type BattlePhaseLevel = 1 | 2 | 3;

export interface AnimeBurstOptions {
  /** Target X as fraction 0..1 of canvas width */
  xFrac: number;
  /** Target Y as fraction 0..1 of canvas height */
  yFrac: number;
  /** Primary element color (e.g. #EF4444, #38BDF8, #FACC15, #10B981) */
  color: string;
  /** Secondary highlight color */
  secondaryColor?: string;
  /** True = slash style (katana/blade), False = heavy punch/explosion impact */
  isSlash?: boolean;
  /** Direction attacker is striking (+1 = left->right, -1 = right->left) */
  direction?: 1 | -1;
  /** Enables black-core + crimson-edge Conqueror's Haki lightning & extra debris */
  isHaki?: boolean;
  /** Heavy critical / finisher burst */
  isHeavy?: boolean;
  /** Multi-hit count hint */
  hitCount?: number;
}

export interface AnimeBattleVfxCanvasHandle {
  spawnBurst: (opts: AnimeBurstOptions) => void;
  spawnHakiClash: () => void;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  isRock?: boolean;
  rotation?: number;
  vRot?: number;
}

interface ShockRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  secondary: string;
  lineWidth: number;
  life: number;
  maxLife: number;
  tiltY: number;
}

interface HakiBolt {
  points: Array<{ x: number; y: number }>;
  branches: Array<Array<{ x: number; y: number }>>;
  outerColor: string;
  coreColor: string;
  width: number;
  life: number;
  maxLife: number;
}

interface SlashArc {
  x: number;
  y: number;
  radius: number;
  angle: number;
  spread: number;
  color: string;
  coreColor: string;
  life: number;
  maxLife: number;
}

interface AmbientEmber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
}

function generateJaggedPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  segments: number,
  jitter: number,
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [{ x: x1, y: y1 }];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const offset = (Math.random() - 0.5) * 2 * jitter;
    pts.push({
      x: x1 + dx * t + nx * offset,
      y: y1 + dy * t + ny * offset,
    });
  }
  pts.push({ x: x2, y: y2 });
  return pts;
}

interface AnimeBattleVfxCanvasProps {
  /** Current battle phase (1 = Clash, 2 = Haki Awakening, 3 = Final Climax) */
  phase: BattlePhaseLevel;
  /** Optional className */
  className?: string;
}

/**
 * Shared 60fps HTML5 Canvas Anime VFX Engine (One Piece Conqueror's Haki Style).
 * Renders:
 * - Black-core + Crimson-red glowing forked Haki Lightning bolts
 * - Multi-layered anime slash crescents & starburst shockwaves
 * - Ground-shatter debris chunks & hot fire embers
 * - Dynamic Phase 2/3 ambient Haki lightning & manga radial speed lines
 */
const AnimeBattleVfxCanvas = forwardRef<AnimeBattleVfxCanvasHandle, AnimeBattleVfxCanvasProps>(
  function AnimeBattleVfxCanvas({ phase, className = '' }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const phaseRef = useRef<BattlePhaseLevel>(phase);
    const sparksRef = useRef<SparkParticle[]>([]);
    const ringsRef = useRef<ShockRing[]>([]);
    const boltsRef = useRef<HakiBolt[]>([]);
    const slashesRef = useRef<SlashArc[]>([]);
    const embersRef = useRef<AmbientEmber[]>([]);
    const speedLineAlphaRef = useRef<number>(0);

    useEffect(() => {
      phaseRef.current = phase;
    }, [phase]);

    useImperativeHandle(ref, () => ({
      spawnBurst(opts: AnimeBurstOptions) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const w = canvas.clientWidth || 960;
        const h = canvas.clientHeight || 420;
        const cx = opts.xFrac * w;
        const cy = opts.yFrac * h;
        const dir = opts.direction ?? 1;
        const secondary = opts.secondaryColor ?? '#FACC15';
        const isHaki = Boolean(opts.isHaki) || phaseRef.current >= 2;
        const isHeavy = Boolean(opts.isHeavy);

        // Flash manga speed lines briefly
        speedLineAlphaRef.current = Math.max(speedLineAlphaRef.current, isHeavy ? 0.9 : 0.45);

        // 1. Shockwave rings (impact + ground ring)
        ringsRef.current.push({
          x: cx,
          y: cy,
          radius: 16,
          maxRadius: isHeavy ? 210 : 125,
          color: isHaki ? '#EF4444' : opts.color,
          secondary: '#FFFFFF',
          lineWidth: isHeavy ? 10 : 6,
          life: 0,
          maxLife: isHeavy ? 0.42 : 0.28,
          tiltY: 1,
        });
        // Floor shock ring
        ringsRef.current.push({
          x: cx,
          y: Math.min(h - 24, cy + 78),
          radius: 14,
          maxRadius: isHeavy ? 230 : 140,
          color: secondary,
          secondary: opts.color,
          lineWidth: isHeavy ? 7 : 4,
          life: 0,
          maxLife: 0.45,
          tiltY: 0.26,
        });

        // 2. Sweeping anime slashes
        const slashCount = opts.isSlash ? (isHeavy ? 4 : 2) : isHeavy ? 2 : 1;
        for (let i = 0; i < slashCount; i++) {
          slashesRef.current.push({
            x: cx + (Math.random() - 0.5) * 44,
            y: cy + (Math.random() - 0.5) * 38,
            radius: (isHeavy ? 125 : 88) + Math.random() * 40,
            angle: (Math.random() * 1.4 - 0.7) + (dir < 0 ? Math.PI : 0),
            spread: 1.55 + Math.random() * 0.55,
            color: i === 0 ? opts.color : isHaki ? '#DC2626' : secondary,
            coreColor: isHaki && i === 1 ? '#09090B' : '#FFFFFF',
            life: -i * 0.055,
            maxLife: 0.26,
          });
        }

        // 3. Conqueror's Haki Red-Black Lightning Bolts!
        const boltCount = isHeavy ? 7 : isHaki ? 4 : 2;
        for (let b = 0; b < boltCount; b++) {
          const angle = Math.random() * Math.PI * 2;
          const dist = (isHeavy ? 175 : 115) + Math.random() * 110;
          const ex = cx + Math.cos(angle) * dist;
          const ey = cy + Math.sin(angle) * dist;
          const mainPts = generateJaggedPath(cx, cy, ex, ey, 7, isHeavy ? 28 : 18);
          const branches: Array<Array<{ x: number; y: number }>> = [];
          if (mainPts.length > 4) {
            const mid = mainPts[3];
            branches.push(
              generateJaggedPath(
                mid.x,
                mid.y,
                mid.x + (Math.random() - 0.5) * 110,
                mid.y + (Math.random() - 0.5) * 90,
                4,
                14,
              ),
            );
          }
          boltsRef.current.push({
            points: mainPts,
            branches,
            outerColor: isHaki && b % 2 === 0 ? '#EF4444' : opts.color,
            coreColor: isHaki && b % 2 === 0 ? '#050507' : '#FFFFFF',
            width: isHeavy ? 6.5 : 4.2,
            life: 0,
            maxLife: 0.28 + Math.random() * 0.14,
          });
        }

        // 4. High-velocity sparks + shattered rock debris
        const sparkCount = isHeavy ? 46 : 24;
        for (let i = 0; i < sparkCount; i++) {
          const isRock = i < (isHeavy ? 10 : 4);
          const angle = Math.random() * Math.PI * 2;
          const speed = (isHeavy ? 260 : 170) + Math.random() * (isHeavy ? 520 : 320);
          sparksRef.current.push({
            x: cx + (Math.random() - 0.5) * 26,
            y: cy + (Math.random() - 0.5) * 26,
            vx: Math.cos(angle) * speed + dir * (isHeavy ? 120 : 60),
            vy: Math.sin(angle) * speed - (isRock ? 180 : 60),
            size: isRock ? 5 + Math.random() * 6 : 2.5 + Math.random() * 4.5,
            color: isRock
              ? '#1E293B'
              : i % 3 === 0
                ? '#FFFFFF'
                : i % 3 === 1
                  ? secondary
                  : isHaki
                    ? '#EF4444'
                    : opts.color,
            alpha: 1,
            life: 0,
            maxLife: isRock ? 0.65 + Math.random() * 0.25 : 0.32 + Math.random() * 0.28,
            gravity: isRock ? 980 : 280,
            drag: isRock ? 0.985 : 0.93,
            isRock,
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 14,
          });
        }
      },

      spawnHakiClash() {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const w = canvas.clientWidth || 960;
        const h = canvas.clientHeight || 420;
        const cx = w * 0.5;
        const cy = h * 0.48;
        speedLineAlphaRef.current = 1;

        ringsRef.current.push({
          x: cx,
          y: cy,
          radius: 18,
          maxRadius: Math.max(w * 0.58, 360),
          color: '#EF4444',
          secondary: '#FACC15',
          lineWidth: 14,
          life: 0,
          maxLife: 0.58,
          tiltY: 1,
        });

        for (let b = 0; b < 14; b++) {
          const angle = (b / 14) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
          const dist = Math.max(w * 0.42, 260);
          boltsRef.current.push({
            points: generateJaggedPath(
              cx,
              cy,
              cx + Math.cos(angle) * dist,
              cy + Math.sin(angle) * dist,
              8,
              32,
            ),
            branches: [],
            outerColor: b % 2 === 0 ? '#EF4444' : '#FACC15',
            coreColor: b % 2 === 0 ? '#050507' : '#FFFFFF',
            width: 7.5,
            life: 0,
            maxLife: 0.42,
          });
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      let rafId = 0;
      let lastTs = performance.now();
      let ambientLightningCooldown = 0.6;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.clientWidth || 960;
        const h = canvas.clientHeight || 420;
        if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      };

      resize();
      window.addEventListener('resize', resize);

      // Seed ambient fire embers
      const initEmbers = () => {
        const w = canvas.clientWidth || 960;
        const h = canvas.clientHeight || 420;
        embersRef.current = Array.from({ length: 28 }, (_, idx) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 28,
          vy: -(24 + Math.random() * 46),
          size: 1.5 + Math.random() * 2.8,
          color: idx % 3 === 0 ? '#FACC15' : idx % 3 === 1 ? '#FB923C' : '#EF4444',
          alpha: 0.35 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
        }));
      };
      initEmbers();

      const drawPolyline = (pts: Array<{ x: number; y: number }>) => {
        if (pts.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
      };

      const frame = (now: number) => {
        const dt = Math.min((now - lastTs) / 1000, 0.05);
        lastTs = now;
        resize();

        const w = canvas.clientWidth || 960;
        const h = canvas.clientHeight || 420;
        ctx.clearRect(0, 0, w, h);

        const curPhase = phaseRef.current;

        // 1. Ambient Rising Fire Embers (denser & faster in Phase 2/3)
        const emberSpeedMult = curPhase === 3 ? 2.2 : curPhase === 2 ? 1.5 : 0.85;
        const activeEmberCount = curPhase === 3 ? 28 : curPhase === 2 ? 20 : 12;
        for (let i = 0; i < activeEmberCount; i++) {
          const e = embersRef.current[i];
          if (!e) continue;
          e.phase += dt * 3;
          e.x += (e.vx + Math.sin(e.phase) * 18) * dt * emberSpeedMult;
          e.y += e.vy * dt * emberSpeedMult;
          if (e.y < -10) {
            e.y = h + 8;
            e.x = Math.random() * w;
          }
          if (e.x < -10) e.x = w + 8;
          if (e.x > w + 10) e.x = -8;

          ctx.save();
          ctx.globalAlpha = e.alpha * (curPhase >= 2 ? 0.9 : 0.5);
          ctx.fillStyle = e.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = e.color;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 2. Ambient Conqueror's Haki Sky Lightning in Phase 2 & Phase 3!
        if (curPhase >= 2) {
          ambientLightningCooldown -= dt;
          if (ambientLightningCooldown <= 0) {
            ambientLightningCooldown =
              curPhase === 3 ? 0.32 + Math.random() * 0.45 : 0.85 + Math.random() * 0.9;
            const sx = Math.random() * w;
            const sy = Math.random() * h * 0.2;
            const ex = sx + (Math.random() - 0.5) * 220;
            const ey = sy + 110 + Math.random() * 140;
            boltsRef.current.push({
              points: generateJaggedPath(sx, sy, ex, ey, 6, 22),
              branches: [],
              outerColor: curPhase === 3 && Math.random() > 0.4 ? '#EF4444' : '#FACC15',
              coreColor: '#050507',
              width: curPhase === 3 ? 5 : 3.5,
              life: 0,
              maxLife: 0.2,
            });
          }
        }

        // 3. Manga Radial Speed Lines (triggered on hits / persistent lightly in Phase 3)
        const baseSpeedAlpha = curPhase === 3 ? 0.24 : 0;
        speedLineAlphaRef.current = Math.max(baseSpeedAlpha, speedLineAlphaRef.current - dt * 2.4);
        if (speedLineAlphaRef.current > 0.03) {
          const cx = w * 0.5;
          const cy = h * 0.5;
          const maxR = Math.hypot(cx, cy);
          ctx.save();
          ctx.globalAlpha = speedLineAlphaRef.current * 0.55;
          ctx.strokeStyle = curPhase === 3 ? '#FCA5A5' : '#FFFFFF';
          ctx.lineWidth = 2;
          const rays = 36;
          for (let r = 0; r < rays; r++) {
            const a = (r / rays) * Math.PI * 2 + (now * 0.0005);
            const inner = maxR * (0.56 + ((r * 37) % 15) * 0.014);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
            ctx.stroke();
          }
          ctx.restore();
        }

        // 4. Shockwave Rings
        for (let i = ringsRef.current.length - 1; i >= 0; i--) {
          const ring = ringsRef.current[i];
          ring.life += dt;
          if (ring.life >= ring.maxLife) {
            ringsRef.current.splice(i, 1);
            continue;
          }
          const t = ring.life / ring.maxLife;
          const easeOut = 1 - Math.pow(1 - t, 3);
          const r = ring.radius + (ring.maxRadius - ring.radius) * easeOut;

          ctx.save();
          ctx.translate(ring.x, ring.y);
          ctx.scale(1, ring.tiltY);
          ctx.globalAlpha = 1 - t;
          ctx.strokeStyle = ring.color;
          ctx.lineWidth = Math.max(1.5, ring.lineWidth * (1 - t));
          ctx.shadowBlur = 18;
          ctx.shadowColor = ring.color;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = ring.secondary;
          ctx.lineWidth = Math.max(1, ring.lineWidth * 0.45 * (1 - t));
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 5. Anime Crescent Slashes
        for (let i = slashesRef.current.length - 1; i >= 0; i--) {
          const sl = slashesRef.current[i];
          sl.life += dt;
          if (sl.life < 0) continue;
          if (sl.life >= sl.maxLife) {
            slashesRef.current.splice(i, 1);
            continue;
          }
          const t = sl.life / sl.maxLife;
          const alpha = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
          const r = sl.radius * (0.72 + t * 0.52);

          ctx.save();
          ctx.translate(sl.x, sl.y);
          ctx.rotate(sl.angle);
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.lineCap = 'round';
          // Outer blazing glow arc
          ctx.strokeStyle = sl.color;
          ctx.lineWidth = 18 * (1 - t * 0.55);
          ctx.shadowBlur = 24;
          ctx.shadowColor = sl.color;
          ctx.beginPath();
          ctx.arc(0, 0, r, -sl.spread * 0.5, sl.spread * 0.5);
          ctx.stroke();

          // Sharp inner core (white or Haki black!)
          ctx.strokeStyle = sl.coreColor;
          ctx.lineWidth = 7 * (1 - t * 0.5);
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(0, 0, r, -sl.spread * 0.46, sl.spread * 0.46);
          ctx.stroke();
          ctx.restore();
        }

        // 6. Conqueror's Haki Lightning Bolts (Red/Gold glow halo + Jet-Black/White jagged core)
        for (let i = boltsRef.current.length - 1; i >= 0; i--) {
          const bolt = boltsRef.current[i];
          bolt.life += dt;
          if (bolt.life >= bolt.maxLife) {
            boltsRef.current.splice(i, 1);
            continue;
          }
          const t = bolt.life / bolt.maxLife;
          const alpha = 1 - t;

          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';

          // Outer crackling aura
          ctx.strokeStyle = bolt.outerColor;
          ctx.lineWidth = bolt.width * 2.1 * (1 - t * 0.4);
          ctx.shadowBlur = 22;
          ctx.shadowColor = bolt.outerColor;
          drawPolyline(bolt.points);
          for (const br of bolt.branches) drawPolyline(br);

          // Inner sharp Conqueror's Haki core (Black or blinding White)
          ctx.strokeStyle = bolt.coreColor;
          ctx.lineWidth = bolt.width * 0.85 * (1 - t * 0.3);
          ctx.shadowBlur = 0;
          drawPolyline(bolt.points);
          for (const br of bolt.branches) drawPolyline(br);

          ctx.restore();
        }

        // 7. Sparks & Ground-Shatter Rock Chunks
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const p = sparksRef.current[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            sparksRef.current.splice(i, 1);
            continue;
          }
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const t = p.life / p.maxLife;

          ctx.save();
          ctx.globalAlpha = (1 - t) * p.alpha;
          if (p.isRock) {
            p.rotation = (p.rotation ?? 0) + (p.vRot ?? 0) * dt;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = '#0F172A';
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 1.5;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.78);
            ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.78);
          } else {
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.size;
            ctx.lineCap = 'round';
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - p.vx * 0.032, p.y - p.vy * 0.032);
            ctx.stroke();
          }
          ctx.restore();
        }

        rafId = requestAnimationFrame(frame);
      };

      rafId = requestAnimationFrame(frame);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full z-30 ${className}`}
      />
    );
  },
);

export default AnimeBattleVfxCanvas;
