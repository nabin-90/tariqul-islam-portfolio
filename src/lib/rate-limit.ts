import { Redis } from "@upstash/redis";

/**
 * Distributed, server-side rate limiting backed by Upstash Redis (REST).
 *
 * - No in-memory state; safe for serverless (Vercel) with many instances.
 * - Keyed by trusted visitor IP (see `getClientIp`); IPs are never exposed.
 * - Fixed-window counter: `INCR` + `PEXPIRE`. Counters expire automatically.
 * - Fails SAFE: callers treat `unavailable` as "deny" (no silent fail-open).
 * - No provider credentials are read client-side; `UPSTASH_REDIS_REST_*` are
 *   server-only. Nothing sensitive is logged.
 */

export const CONTACT_RATE_LIMIT_PREFIX = "ratelimit:contact";

/** Server-only env var names (documented in .env.example / README). */
export const UPSTASH_URL_ENV = "UPSTASH_REDIS_REST_URL";
export const UPSTASH_TOKEN_ENV = "UPSTASH_REDIS_REST_TOKEN";

export interface RateLimitConfig {
  /** Max requests allowed per window. */
  max: number;
  /** Window length in milliseconds. */
  windowMs: number;
  /** Redis key prefix. */
  prefix?: string;
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  /** Epoch ms when the current window resets. */
  reset: number;
  /** Seconds until reset (for `Retry-After`). */
  retryAfterSeconds: number;
}

/** Minimal Redis surface used here (allows injecting a fake in tests). */
export interface RateLimitRedis {
  incr(key: string): Promise<number>;
  pexpire(key: string, ms: number): Promise<unknown>;
}

export const DEFAULT_CONTACT_RATE_LIMIT: RateLimitConfig = {
  max: 5,
  windowMs: 600_000, // 10 minutes
  prefix: CONTACT_RATE_LIMIT_PREFIX,
};

export type ContactRateLimit =
  | { kind: "allowed"; result: RateLimitResult }
  | { kind: "limited"; result: RateLimitResult }
  | { kind: "unavailable" };

/* ----------------------------- pure helpers ----------------------------- */

export function getPositiveInt(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.floor(n);
}

export function evaluateWindow(
  count: number,
  config: Pick<RateLimitConfig, "max">,
  resetAt: number,
  now: number,
): RateLimitResult {
  const retryAfterSeconds = Math.max(0, Math.ceil((resetAt - now) / 1000));
  return {
    success: count <= config.max,
    limit: config.max,
    remaining: Math.max(0, config.max - count),
    reset: resetAt,
    retryAfterSeconds,
  };
}

/** Compute the rate-limit window + key for a given time. */
export function windowFor(now: number, windowMs: number, keyPrefix: string, identifier: string) {
  const windowId = Math.floor(now / windowMs);
  const resetAt = (windowId + 1) * windowMs;
  const key = `${keyPrefix}:${identifier}:${windowId}`;
  return { windowId, resetAt, key };
}

/* ------------------------------- identity ------------------------------- */

function firstIp(value: string | null): string | null {
  if (!value) return null;
  const first = value.split(",")[0]?.trim();
  return first && first.length > 0 ? first : null;
}

/**
 * Best-effort client IP from TRUSTED server-side proxy headers.
 *
 * This app must run behind a trusted reverse proxy / platform (e.g. Vercel)
 * that sanitizes and sets these headers; a direct client cannot forge
 * `x-real-ip`. Order prefers platform-set headers. Unknown → shared bucket.
 */
export function getClientIp(headers: Headers): string {
  const vercel = firstIp(headers.get("x-vercel-forwarded-for"));
  if (vercel) return vercel;
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = firstIp(headers.get("x-forwarded-for"));
  if (forwarded) return forwarded;
  return "unknown";
}

/* ------------------------------- config --------------------------------- */

export function isRateLimiterConfigured(): boolean {
  return Boolean(process.env[UPSTASH_URL_ENV]?.trim() && process.env[UPSTASH_TOKEN_ENV]?.trim());
}

/** Whether rate limiting must succeed (production) or may be skipped locally. */
export function isRateLimitRequired(): boolean {
  if (process.env.RATE_LIMIT_REQUIRED?.trim().toLowerCase() === "true") return true;
  return process.env.NODE_ENV === "production";
}

export function contactRateLimitConfig(): RateLimitConfig {
  return {
    max: getPositiveInt(process.env.CONTACT_RATE_LIMIT_MAX, DEFAULT_CONTACT_RATE_LIMIT.max),
    windowMs:
      getPositiveInt(process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS, DEFAULT_CONTACT_RATE_LIMIT.windowMs / 1000) *
      1000,
    prefix: CONTACT_RATE_LIMIT_PREFIX,
  };
}

/* ------------------------------ core logic ------------------------------ */

let cachedRedis: Redis | null = null;

function getRedis(): Redis {
  if (cachedRedis) return cachedRedis;
  cachedRedis = new Redis({
    url: process.env[UPSTASH_URL_ENV]!,
    token: process.env[UPSTASH_TOKEN_ENV]!,
    // One quick retry; we fail safe ourselves on error.
    retry: { retries: 1, backoff: () => 50 },
  });
  return cachedRedis;
}

/**
 * Fixed-window check against a Redis-like store. Pure-ish; inject `redis`.
 * Throws if the store is unavailable — caller converts to `unavailable`.
 */
export async function checkRateLimit(
  redis: RateLimitRedis,
  identifier: string,
  config: RateLimitConfig,
  now: number = Date.now(),
): Promise<RateLimitResult> {
  const prefix = config.prefix ?? CONTACT_RATE_LIMIT_PREFIX;
  const { key, resetAt } = windowFor(now, config.windowMs, prefix, identifier);

  const count = await redis.incr(key);
  if (count === 1) {
    // Set TTL on first hit so windows expire even if no traffic follows.
    await redis.pexpire(key, config.windowMs);
  }

  return evaluateWindow(count, config, resetAt, now);
}

/**
 * High-level contact rate-limit check.
 *
 * - `allowed`  — proceed.
 * - `limited`  — too many requests (`429` + `Retry-After`).
 * - `unavailable` — provider unconfigured OR error → FAIL SAFE (`503`),
 *   except when rate limiting isn't required (non-production + unconfigured),
 *   in which case we report `allowed`.
 */
export interface ContactRateLimitDeps {
  /** Inject a store (tests); defaults to Upstash from env. */
  redis?: RateLimitRedis;
  /** Override provider-configured check (tests). */
  configured?: boolean;
  /** Override fail-safe requirement (tests). */
  required?: boolean;
  /** Override limits (tests). */
  config?: RateLimitConfig;
}

export async function checkContactRateLimit(
  identifier: string,
  now: number = Date.now(),
  deps: ContactRateLimitDeps = {},
): Promise<ContactRateLimit> {
  const configured = deps.configured ?? isRateLimiterConfigured();
  const required = deps.required ?? isRateLimitRequired();

  // Non-production + provider not configured → don't break local development.
  if (!configured) {
    if (required) return { kind: "unavailable" };
    return {
      kind: "allowed",
      result: { success: true, limit: 0, remaining: 0, reset: 0, retryAfterSeconds: 0 },
    };
  }

  try {
    const config = deps.config ?? contactRateLimitConfig();
    const redis = deps.redis ?? getRedis();
    const result = await checkRateLimit(redis, identifier, config, now);
    return result.success ? { kind: "allowed", result } : { kind: "limited", result };
  } catch {
    // Rate-limiter service error → fail safe; never silently allow.
    return { kind: "unavailable" };
  }
}
