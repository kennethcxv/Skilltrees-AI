import { tooManyRequests } from "@/lib/api";

/**
 * In-memory sliding-window rate limiter.
 *
 * PRODUCTION: replace with a shared store (Upstash Redis / Vercel KV)
 * so limits hold across serverless instances. The call sites stay the same.
 */
const hits = new Map<string, number[]>();

const LIMITS: Record<string, { max: number; windowMs: number }> = {
  preview: { max: 8, windowMs: 60_000 },
  generate: { max: 4, windowMs: 60_000 },
  evaluate: { max: 20, windowMs: 60_000 },
  tutor: { max: 20, windowMs: 60_000 },
  auth: { max: 12, windowMs: 60_000 },
};

export function clientKey(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"
  );
}

export function checkRateLimit(req: Request, bucket: keyof typeof LIMITS | string) {
  if (process.env.NODE_ENV === "test" || process.env.DISABLE_RATE_LIMIT === "1") return;
  const limit = LIMITS[bucket] ?? { max: 30, windowMs: 60_000 };
  const key = `${clientKey(req)}:${bucket}`;
  const now = Date.now();
  const windowStart = now - limit.windowMs;
  const arr = (hits.get(key) ?? []).filter((t) => t > windowStart);
  if (arr.length >= limit.max) {
    throw tooManyRequests(
      "You're moving fast! Give it a few seconds and try again.",
    );
  }
  arr.push(now);
  hits.set(key, arr);
}
