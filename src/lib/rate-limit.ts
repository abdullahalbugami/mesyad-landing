/*
 * A best-effort flood guard for the public contact endpoint.
 *
 * This is in-memory: it resets on deploy and each serverless instance keeps its
 * own counter, so it is not a real rate limiter. It exists to stop one bored
 * person from emptying a mailbox, which is the realistic threat here. If the
 * form ever draws sustained abuse, move this to Upstash/Redis or put Turnstile
 * in front of the form.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((at) => now - at < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);

  // Cheap eviction: without it the Map grows for the life of the instance.
  if (hits.size > 500) {
    for (const [k, times] of hits) {
      if (times.every((at) => now - at >= WINDOW_MS)) hits.delete(k);
    }
  }

  return false;
}

/** Best available client address behind a proxy or CDN. */
export function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  return (
    forwarded?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}
