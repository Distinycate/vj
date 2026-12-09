import 'server-only';
import { supabaseAdmin } from './supabaseAdmin';

export function assertSameOrigin(request: Request): void {
  const method = request.method.toUpperCase();
  if (['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    return; // Safe methods
  }

  const origin = request.headers.get('origin') || request.headers.get('referer');
  const host = request.headers.get('host');

  if (!origin || !host) {
    const error: any = new Error('CROSS_ORIGIN_REQUEST_DENIED');
    error.status = 403;
    throw error;
  }

  try {
    const originUrl = new URL(origin);
    const originHost = originUrl.host;
    const isDevLocalhost =
      process.env.NODE_ENV !== 'production' &&
      (originHost === 'localhost' || originHost.startsWith('localhost:')) &&
      (host === 'localhost' || host.startsWith('localhost:'));
    if (originHost !== host && !isDevLocalhost) {
      const error: any = new Error('ORIGIN_MISMATCH');
      error.status = 403;
      throw error;
    }
  } catch {
    const error: any = new Error('INVALID_ORIGIN_HEADER');
    error.status = 403;
    throw error;
  }
}

// Fast in-memory fallback rate limiter (used if DB RPC is temporarily unavailable)
const rateLimitWindow = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxRequests: number = 20, windowMs: number = 60000): boolean {
  const now = Date.now();
  const record = rateLimitWindow.get(key);

  if (!record || now > record.resetAt) {
    rateLimitWindow.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count += 1;
  return true;
}

/**
 * Persistent cross-instance rate limiter backed by Postgres atomic RPC (`public.check_rate_limit`).
 * Falls back gracefully to in-memory `checkRateLimit` if the database call fails.
 */
export async function checkRateLimitPersistent(
  key: string,
  maxRequests: number = 20,
  windowMs: number = 60000
): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin.rpc('check_rate_limit', {
      p_key: key.slice(0, 180),
      p_max_requests: maxRequests,
      p_window_ms: windowMs,
    });
    if (error || typeof data !== 'boolean') {
      return checkRateLimit(key, maxRequests, windowMs);
    }
    return data;
  } catch {
    return checkRateLimit(key, maxRequests, windowMs);
  }
}
