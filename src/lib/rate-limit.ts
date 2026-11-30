/**
 * Small in-memory limiter: at most `limit` submissions per `windowMs` from one address.
 * It lives in the server's memory, so it resets on restart and is per server instance.
 * That is enough to stop a casual flood; for strict limits use a shared store (e.g. Redis).
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return true;
}
