// Web preview: expo-sqlite on web is still alpha, so the browser build reads the seed data
// directly. Same API as database.ts, which iOS and Android use.
import { PHILOSOPHERS, QUOTES, SCHOOLS, type Philosopher, type Quote, type School } from '@/data/quotes';

export function initDatabase() {}

export function getSchools(): School[] {
  return SCHOOLS;
}

export function getPhilosophers(): (Philosopher & { quoteCount: number })[] {
  const order = (p: Philosopher) => SCHOOLS.findIndex((s) => s.id === p.schoolId);
  return [...PHILOSOPHERS].sort((a, b) => order(a) - order(b)).map((p) => ({ ...p, quoteCount: QUOTES.filter((q) => q.philosopherId === p.id).length }));
}

export function getPhilosopher(id: string): Philosopher | null {
  return PHILOSOPHERS.find((p) => p.id === id) ?? null;
}

export function getQuotes(philosopherIds: string[] = []): Quote[] {
  const quotes = philosopherIds.length === 0 ? QUOTES : QUOTES.filter((q) => philosopherIds.includes(q.philosopherId));
  return [...quotes].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export function getQuote(id: string): Quote | null {
  return QUOTES.find((q) => q.id === id) ?? null;
}
