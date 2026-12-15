'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { BossPhase } from '@/lib/arcade/arcadeTypes';
import {
  GRAPHICS_PROFILES,
  type BossRaidPresentationSettings,
} from '@/lib/arcade/bossRaidSettings';

export interface BossRaidVfxCanvasHandle {
  spawnHitBurst: (xNorm: number, yNorm: number, colorHex: string, isCritical: boolean) => void;
  spawnBossCastWave: (colorHex: string) => void;
  spawnUltimateConvergence: (isCritical: boolean) => void;
  spawnVictoryDissolve: () => void;
}

interface Particle {
  active: boolean;
  kind: 'ambient' | 'spark' | 'ring' | 'debris' | 'converge';
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  maxSize: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Props {
  phase: BossPhase;
  status: 'lobby' | 'playing' | 'victory' | 'defeat';
  settings: BossRaidPresentationSettings;
}

const POOL_SIZE = 200;

/**
 * 60 FPS Object-Pooled HTML5 Canvas Particle & Combat VFX Renderer.
 * Zero DOM element churn; strictly capped pool scaled by Graphics preset & Accessibility settings.
 */
const BossRaidVfxCanvas = forwardRef<BossRaidVfxCanvasHandle, Props>(function BossRaidVfxCanvas(
  { phase, status, settings },
  ref,
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const poolRef = useRef<Particle[]>([]);
  const phaseRef = useRef<BossPhase>(phase);
  const statusRef = useRef(status);
  const settingsRef = useRef(settings);

  useEffect(() => {
    phaseRef.current = phase;
    statusRef.current = status;
    settingsRef.current = settings;
  }, [phase, status, settings]);

  // Initialize fixed particle pool once
  if (poolRef.current.length === 0) {
    poolRef.current = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      kind: 'ambient',
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      size: 2,
      maxSize: 4,
      life: 0,
      maxLife: 1,
      color: '#A855F7',
    }));
  }

  const acquire = (): Particle | null => {
    const prof = GRAPHICS_PROFILES[settingsRef.current.graphics];
    const limit = settingsRef.current.particles ? prof.maxParticles : 0;
    const pool = poolRef.current;
    let activeCount = 0;
    let freeSlot: Particle | null = null;
    for (let i = 0; i < pool.length; i++) {
      if (pool[i].active) {
        activeCount++;
      } else if (!freeSlot) {
        freeSlot = pool[i];
      }
    }
    if (activeCount >= limit) return null;
    return freeSlot;
  };

  useImperativeHandle(ref, () => ({
    spawnHitBurst(xNorm, yNorm, colorHex, isCritical) {
      const canvas = canvasRef.current;
      if (!canvas || !settingsRef.current.particles || settingsRef.current.reducedMotion) return;
      const w = canvas.width;
      const h = canvas.height;
      const cx = xNorm * w;
      const cy = yNorm * h;

      // Shockwave ring
      const ring = acquire();
      if (ring) {
        ring.active = true;
        ring.kind = 'ring';
        ring.x = cx;
        ring.y = cy;
        ring.vx = 0;
        ring.vy = 0;
        ring.size = 12;
        ring.maxSize = isCritical ? 145 : 85;
        ring.life = 0;
        ring.maxLife = isCritical ? 0.45 : 0.3;
        ring.color = isCritical ? '#FFD166' : colorHex;
      }

      // Sparks
      const count = isCritical ? 24 : 12;
      for (let i = 0; i < count; i++) {
        const p = acquire();
        if (!p) break;
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = (isCritical ? 260 : 170) + Math.random() * 240;
        p.active = true;
        p.kind = 'spark';
        p.x = cx;
        p.y = cy;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed;
        p.size = isCritical ? 4.5 : 3;
        p.maxSize = p.size;
        p.life = 0;
        p.maxLife = 0.35 + Math.random() * 0.3;
        p.color = i % 3 === 0 ? '#F8FAFC' : isCritical ? '#FFD166' : colorHex;
      }
    },

    spawnBossCastWave(colorHex) {
      const canvas = canvasRef.current;
      if (!canvas || !settingsRef.current.particles || settingsRef.current.reducedMotion) return;
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.74;
      const cy = h * 0.46;

      for (let r = 0; r < 2; r++) {
        const ring = acquire();
        if (!ring) break;
        ring.active = true;
        ring.kind = 'ring';
        ring.x = cx;
        ring.y = cy;
        ring.size = 24 + r * 20;
        ring.maxSize = 320 + r * 90;
        ring.life = 0;
        ring.maxLife = 0.65 + r * 0.15;
        ring.color = r === 0 ? colorHex : '#FF3158';
      }

      for (let i = 0; i < 28; i++) {
        const p = acquire();
        if (!p) break;
        p.active = true;
        p.kind = 'spark';
        p.x = cx;
        p.y = cy + (Math.random() - 0.5) * 140;
        p.vx = -(320 + Math.random() * 420);
        p.vy = (Math.random() - 0.5) * 180;
        p.size = 3.5 + Math.random() * 3;
        p.maxSize = p.size;
        p.life = 0;
        p.maxLife = 0.55 + Math.random() * 0.35;
        p.color = i % 2 === 0 ? colorHex : '#FF3158';
      }
    },

    spawnUltimateConvergence(isCritical) {
      const canvas = canvasRef.current;
      if (!canvas || !settingsRef.current.particles || settingsRef.current.reducedMotion) return;
      const w = canvas.width;
      const h = canvas.height;
      const coreX = w * 0.46;
      const coreY = h * 0.46;
      const colors = ['#22D3EE', '#FF3158', '#A855F7', '#FFD166', '#10B981'];

      for (let i = 0; i < 42; i++) {
        const p = acquire();
        if (!p) break;
        p.active = true;
        p.kind = 'converge';
        p.x = w * (0.06 + Math.random() * 0.28);
        p.y = h * (0.18 + Math.random() * 0.68);
        p.tx = coreX;
        p.ty = coreY;
        p.vx = 0;
        p.vy = 0;
        p.size = isCritical ? 6 : 4.5;
        p.maxSize = p.size;
        p.life = 0;
        p.maxLife = 0.9 + Math.random() * 0.55;
        p.color = colors[i % colors.length];
      }
    },

    spawnVictoryDissolve() {
      const canvas = canvasRef.current;
      if (!canvas || !settingsRef.current.particles || settingsRef.current.reducedMotion) return;
      const w = canvas.width;
      const h = canvas.height;
      for (let i = 0; i < 60; i++) {
        const p = acquire();
        if (!p) break;
        p.active = true;
        p.kind = 'debris';
        p.x = w * (0.58 + Math.random() * 0.32);
        p.y = h * (0.15 + Math.random() * 0.68);
        p.vx = (Math.random() - 0.5) * 140;
        p.vy = -(70 + Math.random() * 190);
        p.size = 3 + Math.random() * 5;
        p.maxSize = p.size;
        p.life = 0;
        p.maxLife = 1.2 + Math.random() * 1.1;
        p.color = i % 2 === 0 ? '#FFD166' : i % 3 === 0 ? '#22D3EE' : '#F8FAFC';
      }
    },
  }));

  const isCanvasActive =
    settings.particles &&
    !settings.reducedMotion &&
    GRAPHICS_PROFILES[settings.graphics].enableCanvasVfx;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!isCanvasActive) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let rafId = 0;
    let lastTs = performance.now();
    let ambientAccum = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.max(1, parent.clientWidth);
      canvas.height = Math.max(1, parent.clientHeight);
    };
    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      const s = settingsRef.current;
      const prof = GRAPHICS_PROFILES[s.graphics];
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!s.particles || !prof.enableCanvasVfx || s.reducedMotion) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      // Spawn phase-reactive ambient particles
      const spawnRate =
        (statusRef.current === 'victory'
          ? 28
          : phaseRef.current === 3
          ? 34
          : phaseRef.current === 2
          ? 22
          : 12) * prof.ambientParticleRate;
      ambientAccum += dt * spawnRate;
      while (ambientAccum >= 1) {
        ambientAccum -= 1;
        const p = acquire();
        if (!p) break;
        const isVic = statusRef.current === 'victory';
        const ph = phaseRef.current;
        p.active = true;
        p.kind = ph === 3 && Math.random() < 0.28 ? 'debris' : 'ambient';
        p.x = Math.random() * canvas.width;
        p.y = canvas.height + 8;
        p.vx = (Math.random() - 0.5) * (ph === 3 ? 65 : 28);
        p.vy = -(28 + Math.random() * (ph === 3 ? 95 : ph === 2 ? 68 : 42));
        p.size = 1.6 + Math.random() * (ph >= 2 ? 3.2 : 2.2);
        p.maxSize = p.size;
        p.life = 0;
        p.maxLife = 2.2 + Math.random() * 2.2;
        p.color = isVic
          ? Math.random() < 0.6
            ? '#FFD166'
            : '#F8FAFC'
          : ph === 3
          ? Math.random() < 0.5
            ? '#A855F7'
            : '#22D3EE'
          : ph === 2
          ? Math.random() < 0.65
            ? '#FF3158'
            : '#FFD166'
          : Math.random() < 0.7
          ? '#A855F7'
          : '#22D3EE';
      }

      // Update & draw all active particles
      const pool = poolRef.current;
      for (let i = 0; i < pool.length; i++) {
        const p = pool[i];
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          continue;
        }
        const progress = p.life / p.maxLife;
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

        if (p.kind === 'ring') {
          const radius = p.size + (p.maxSize - p.size) * progress;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, (1 - progress) * 6);
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.kind === 'converge') {
          p.x += (p.tx - p.x) * Math.min(1, dt * 4.5);
          p.y += (p.ty - p.y) * Math.min(1, dt * 4.5);
          // Fast GPU-friendly soft halo without expensive per-particle ctx.shadowBlur
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.35));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.kind === 'spark') {
            p.vx *= 0.94;
            p.vy *= 0.94;
          }
          ctx.fillStyle = p.color;
          if (p.kind === 'debris') {
            ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [isCanvasActive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-25"
    />
  );
});

export default BossRaidVfxCanvas;
