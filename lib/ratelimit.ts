import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Límites de /api/translate. Con Upstash Redis configurado (UPSTASH_REDIS_REST_URL/TOKEN
 * o KV_REST_API_URL/TOKEN, que agrega la integración de Vercel) el conteo es global;
 * sin él, se cuenta en memoria por instancia: menos exacto, pero sin configuración.
 */
export const LIMITS = {
  perIp: { requests: 6, windowSec: 10 * 60 }, // por visitante
  daily: { requests: 300, windowSec: 24 * 60 * 60 }, // total del sitio
};

export type LimitResult = { ok: true } | { ok: false; scope: "ip" | "daily"; retryAfterSec: number };

const hasRedis =
  !!(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL) &&
  !!(process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN);

const redisLimiters = hasRedis
  ? (() => {
      const redis = Redis.fromEnv();
      return {
        ip: new Ratelimit({
          redis,
          prefix: "translate:ip",
          limiter: Ratelimit.slidingWindow(LIMITS.perIp.requests, `${LIMITS.perIp.windowSec} s`),
        }),
        daily: new Ratelimit({
          redis,
          prefix: "translate:daily",
          limiter: Ratelimit.fixedWindow(LIMITS.daily.requests, `${LIMITS.daily.windowSec} s`),
        }),
      };
    })()
  : null;

// Respaldo en memoria: ventana fija por clave.
const memory = new Map<string, { count: number; resetAt: number }>();

function memoryHit(key: string, limit: number, windowSec: number, now: number) {
  let entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + windowSec * 1000 };
    memory.set(key, entry);
  }
  if (entry.count >= limit) return { success: false, reset: entry.resetAt };
  entry.count++;
  return { success: true, reset: entry.resetAt };
}

function sweep(now: number) {
  if (memory.size < 5000) return;
  for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
}

export async function checkTranslateLimit(ip: string): Promise<LimitResult> {
  const now = Date.now();
  const retry = (reset: number) => Math.max(1, Math.ceil((reset - now) / 1000));

  if (redisLimiters) {
    const byIp = await redisLimiters.ip.limit(ip);
    if (!byIp.success) return { ok: false, scope: "ip", retryAfterSec: retry(byIp.reset) };
    const daily = await redisLimiters.daily.limit("all");
    if (!daily.success) return { ok: false, scope: "daily", retryAfterSec: retry(daily.reset) };
    return { ok: true };
  }

  sweep(now);
  const byIp = memoryHit(`ip:${ip}`, LIMITS.perIp.requests, LIMITS.perIp.windowSec, now);
  if (!byIp.success) return { ok: false, scope: "ip", retryAfterSec: retry(byIp.reset) };
  const daily = memoryHit("daily", LIMITS.daily.requests, LIMITS.daily.windowSec, now);
  if (!daily.success) return { ok: false, scope: "daily", retryAfterSec: retry(daily.reset) };
  return { ok: true };
}

/** IP del visitante según los encabezados que pone Vercel. */
export function clientIp(req: Request): string {
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || "unknown";
}

/** Solo se aceptan peticiones del propio sitio (los navegadores envían Origin en un POST). */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(req.url).host || new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
