/**
 * Same ceiling with or without a key. This blocks abuse. It is not a paid quota.
 * remaining is -1 when the limiter cannot say (the Workers binding only returns yes or no).
 */

export const FREE_LIMIT = 120;
export const WINDOW_MS = 60_000;

export interface LimitResult {
  ok: boolean;
  limit: number;
  remaining: number;
  retryAfter: number;
}

export interface RateLimiter {
  /** Which limiter is answering. Shown on /health. */
  readonly kind?: "binding" | "memory";
  take(ip: string): LimitResult | Promise<LimitResult>;
}

/** The Workers rate-limiting binding (`[[ratelimits]]` in wrangler.toml). */
export interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export function isRateLimitBinding(value: unknown): value is RateLimitBinding {
  return typeof value === "object" && value !== null && typeof (value as { limit?: unknown }).limit === "function";
}

/**
 * Uses the binding's counter, which Cloudflare shares across isolates in a location.
 * The binding only says yes or no, so a block reports the whole period as Retry-After.
 * If the binding call throws, the request is counted in memory instead of failing.
 */
export function bindingLimiter(
  binding: RateLimitBinding,
  limit = FREE_LIMIT,
  periodSeconds = WINDOW_MS / 1000,
  fallback: RateLimiter = memoryLimiter(limit, periodSeconds * 1000),
): RateLimiter {
  return {
    kind: "binding",
    async take(ip) {
      let outcome: { success: boolean };
      try {
        outcome = await binding.limit({ key: ip });
      } catch {
        return fallback.take(ip);
      }
      if (outcome.success) return { ok: true, limit, remaining: -1, retryAfter: 0 };
      return { ok: false, limit, remaining: 0, retryAfter: periodSeconds };
    },
  };
}

/** The CHARTKIT_RATE_LIMIT binding when it is bound, else a per-isolate memory counter. */
export function limiterFrom(binding: unknown): RateLimiter {
  return isRateLimitBinding(binding) ? bindingLimiter(binding) : memoryLimiter();
}

export const MAX_LIMITER_KEYS = 10_000;

export function memoryLimiter(
  limit = FREE_LIMIT,
  windowMs = WINDOW_MS,
  now: () => number = Date.now,
  maxKeys = MAX_LIMITER_KEYS,
): RateLimiter {
  const cap = Math.max(1, maxKeys);
  const hits = new Map<string, number[]>();
  let lastPrune = 0;

  function prune(time: number): void {
    for (const [key, stamps] of hits) {
      const recent = stamps.filter((stamp) => time - stamp < windowMs);
      if (recent.length === 0) hits.delete(key);
      else if (recent.length !== stamps.length) hits.set(key, recent);
    }
    lastPrune = time;
  }

  return {
    kind: "memory",
    take(ip) {
      const time = now();
      if (hits.size >= cap || (hits.size > 0 && time - lastPrune >= windowMs)) {
        prune(time);
      }
      const existing = hits.get(ip);
      const recent = existing ? existing.filter((stamp) => time - stamp < windowMs) : [];
      if (recent.length >= limit) {
        const oldest = recent[0] ?? time;
        hits.delete(ip);
        hits.set(ip, recent);
        return {
          ok: false,
          limit,
          remaining: 0,
          retryAfter: Math.max(1, Math.ceil((oldest + windowMs - time) / 1000)),
        };
      }
      recent.push(time);
      hits.delete(ip);
      if (hits.size >= cap) {
        const oldestKey = hits.keys().next().value;
        if (oldestKey !== undefined) hits.delete(oldestKey);
      }
      hits.set(ip, recent);
      return { ok: true, limit, remaining: limit - recent.length, retryAfter: 0 };
    },
  };
}

export interface ClientIpOptions {
  /** Trust cf-connecting-ip only when running on Cloudflare Workers. */
  workers?: boolean;
  /** Direct TCP peer address from the Node HTTP socket. */
  remoteAddress?: string;
}

export function clientIp(request: Request, options: ClientIpOptions = {}): string {
  if (options.workers) {
    const cf = request.headers.get("cf-connecting-ip")?.trim();
    if (cf) return cf;
  }
  const remote = options.remoteAddress?.trim();
  if (remote) return remote;
  return "local";
}
