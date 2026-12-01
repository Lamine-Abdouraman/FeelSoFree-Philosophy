import type { Quote } from '@/data/quotes';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Local calendar day as an integer, so the quote changes at local midnight. */
export function dayNumber(date: Date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS);
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shuffles by a seed derived from the items' ids, so the order is stable for a given set. */
function seededShuffle<T extends { id: string }>(items: T[]): T[] {
  const sorted = [...items].sort((a, b) => (a.id < b.id ? -1 : 1));
  const rand = mulberry32(hash(sorted.map((x) => x.id).join('|')));
  for (let i = sorted.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
  }
  return sorted;
}

/** Groups quotes by their philosopher's school, for a balanced quoteForDay. */
export function bySchool(philosophers: { id: string; schoolId: string }[]) {
  const school = new Map(philosophers.map((p) => [p.id, p.schoolId]));
  return (q: Quote) => school.get(q.philosopherId) ?? '';
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/**
 * Deterministic quote for a given day – the in-app "Heute" quote always matches that
 * day's notification.
 *
 * With `groupOf` (e.g. quote → school), the days rotate through the groups first and walk
 * each group's own shuffled list, so every school gets equal turns however many quotes it
 * has, and no quote repeats until its whole group has been shown.
 */
export function quoteForDay(pool: Quote[], date: Date, groupOf?: (q: Quote) => string): Quote | null {
  if (pool.length === 0) return null;
  const day = dayNumber(date);
  if (!groupOf) {
    const order = seededShuffle(pool);
    return order[mod(day, order.length)];
  }

  const byGroup = new Map<string, Quote[]>();
  for (const q of pool) {
    const key = groupOf(q);
    byGroup.set(key, [...(byGroup.get(key) ?? []), q]);
  }
  const groups = seededShuffle([...byGroup.keys()].map((id) => ({ id })));
  const group = byGroup.get(groups[mod(day, groups.length)].id)!;
  const round = Math.floor(day / groups.length);
  const order = seededShuffle(group);
  return order[mod(round, order.length)];
}
