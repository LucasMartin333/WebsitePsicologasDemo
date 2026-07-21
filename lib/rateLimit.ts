type Bucket = { count: number; resetAtMs: number };

const buckets = new Map<string, Bucket>();

export function rateLimitByKey(key: string, opts: { limit: number; windowMs: number }) {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAtMs <= now) {
    buckets.set(key, { count: 1, resetAtMs: now + opts.windowMs });
    return { ok: true, remaining: opts.limit - 1 };
  }

  if (existing.count >= opts.limit) return { ok: false, remaining: 0, resetAtMs: existing.resetAtMs };
  existing.count += 1;
  return { ok: true, remaining: Math.max(0, opts.limit - existing.count), resetAtMs: existing.resetAtMs };
}
