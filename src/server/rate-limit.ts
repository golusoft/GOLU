/**
 * Tiny in-memory rate limiter. Suitable for a single server / dev. For
 * production multi-instance deployments swap in Upstash Ratelimit or similar.
 */

interface Bucket { tokens: number; updated: number; }

const buckets = new Map<string, Bucket>();

export interface RateLimitOptions {
  /** Tokens per window */
  tokens: number;
  /** Window in milliseconds */
  windowMs: number;
}

export function rateLimit(key: string, opts: RateLimitOptions = { tokens: 60, windowMs: 60_000 }) {
  const now = Date.now();
  const refillRate = opts.tokens / opts.windowMs;
  const existing = buckets.get(key);
  let bucket: Bucket;

  if (!existing) {
    bucket = { tokens: opts.tokens, updated: now };
  } else {
    const elapsed = now - existing.updated;
    const refill = elapsed * refillRate;
    bucket = { tokens: Math.min(opts.tokens, existing.tokens + refill), updated: now };
  }

  if (bucket.tokens < 1) {
    buckets.set(key, bucket);
    return { ok: false as const, retryAfter: Math.ceil((1 - bucket.tokens) / refillRate / 1000) };
  }
  bucket.tokens -= 1;
  buckets.set(key, bucket);
  return { ok: true as const, remaining: Math.floor(bucket.tokens) };
}

export function clientKey(req: Request) {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') ?? 'anon';
}
