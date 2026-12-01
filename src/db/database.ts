// iOS/Android: quotes live in a local SQLite database, seeded from src/data/quotes.ts.
// PRAGMA user_version tracks DATA_VERSION, so an app update with new quotes re-seeds.
import { openDatabaseSync, type SQLiteDatabase } from 'expo-sqlite';

import { DATA_VERSION, PHILOSOPHERS, QUOTES, SCHOOLS, type Philosopher, type Quote, type School, type Theme } from '@/data/quotes';

let db: SQLiteDatabase | null = null;

function conn() {
  if (!db) throw new Error('initDatabase() must run before querying');
  return db;
}

export function initDatabase() {
  if (db) return;
  db = openDatabaseSync('stoa.db');
  db.execSync('PRAGMA foreign_keys = ON;');
  const row = db.getFirstSync<{ user_version: number }>('PRAGMA user_version');
  if (row?.user_version === DATA_VERSION) return;

  const d = db;
  d.withTransactionSync(() => {
    d.execSync(`
      DROP TABLE IF EXISTS quote_themes;
      DROP TABLE IF EXISTS quotes;
      DROP TABLE IF EXISTS philosophers;
      DROP TABLE IF EXISTS schools;
      CREATE TABLE schools (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        period TEXT NOT NULL,
        description TEXT NOT NULL,
        sort INTEGER NOT NULL
      );
      CREATE TABLE philosophers (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        lifespan TEXT NOT NULL,
        school_id TEXT NOT NULL REFERENCES schools(id),
        tradition TEXT NOT NULL,
        bio TEXT NOT NULL,
        sort INTEGER NOT NULL
      );
      CREATE TABLE quotes (
        id TEXT PRIMARY KEY NOT NULL,
        philosopher_id TEXT NOT NULL REFERENCES philosophers(id),
        text TEXT NOT NULL,
        source TEXT NOT NULL
      );
      CREATE TABLE quote_themes (
        quote_id TEXT NOT NULL REFERENCES quotes(id),
        theme TEXT NOT NULL,
        rank INTEGER NOT NULL,
        PRIMARY KEY (quote_id, theme)
      );
      CREATE INDEX idx_philosophers_school ON philosophers(school_id);
      CREATE INDEX idx_quotes_philosopher ON quotes(philosopher_id);
      CREATE INDEX idx_quote_themes_theme ON quote_themes(theme);
    `);
    SCHOOLS.forEach((s, i) => d.runSync('INSERT INTO schools VALUES (?, ?, ?, ?, ?)', s.id, s.name, s.period, s.description, i));
    PHILOSOPHERS.forEach((p, i) =>
      d.runSync(
        'INSERT INTO philosophers VALUES (?, ?, ?, ?, ?, ?, ?)',
        p.id, p.name, p.lifespan, p.schoolId, p.tradition, p.bio, i,
      ),
    );
    for (const q of QUOTES) {
      d.runSync('INSERT INTO quotes VALUES (?, ?, ?, ?)', q.id, q.philosopherId, q.text, q.source);
      q.themes.forEach((t, rank) => d.runSync('INSERT INTO quote_themes VALUES (?, ?, ?)', q.id, t, rank));
    }
    d.execSync(`PRAGMA user_version = ${DATA_VERSION}`);
  });
}

type QuoteRow = { id: string; philosopherId: string; text: string; source: string; themes: string | null };

const QUOTE_SELECT = `
  SELECT q.id, q.philosopher_id AS philosopherId, q.text, q.source,
         (SELECT group_concat(theme, ',') FROM (SELECT theme FROM quote_themes WHERE quote_id = q.id ORDER BY rank)) AS themes
  FROM quotes q`;

const toQuote = (r: QuoteRow): Quote => ({
  id: r.id,
  philosopherId: r.philosopherId,
  text: r.text,
  source: r.source,
  themes: (r.themes ? r.themes.split(',') : []) as Theme[],
});

export function getSchools(): School[] {
  return conn().getAllSync<School>('SELECT id, name, period, description FROM schools ORDER BY sort');
}

const PHILOSOPHER_COLUMNS = 'p.id, p.name, p.lifespan, p.school_id AS schoolId, p.tradition, p.bio';

/** Philosophers in school order, then in seed-data order within each school. */
export function getPhilosophers(): (Philosopher & { quoteCount: number })[] {
  return conn().getAllSync<Philosopher & { quoteCount: number }>(`
    SELECT ${PHILOSOPHER_COLUMNS}, COUNT(q.id) AS quoteCount
    FROM philosophers p
    JOIN schools s ON s.id = p.school_id
    LEFT JOIN quotes q ON q.philosopher_id = p.id
    GROUP BY p.id ORDER BY s.sort, p.sort`);
}

export function getPhilosopher(id: string): Philosopher | null {
  return conn().getFirstSync<Philosopher>(`SELECT ${PHILOSOPHER_COLUMNS} FROM philosophers p WHERE p.id = ?`, id);
}

/** All quotes, or only those of the given philosophers. Sorted by id so callers get a stable order. */
export function getQuotes(philosopherIds: string[] = []): Quote[] {
  const where = philosopherIds.length ? ` WHERE q.philosopher_id IN (${philosopherIds.map(() => '?').join(',')})` : '';
  return conn().getAllSync<QuoteRow>(`${QUOTE_SELECT}${where} ORDER BY q.id`, philosopherIds).map(toQuote);
}

export function getQuote(id: string): Quote | null {
  const row = conn().getFirstSync<QuoteRow>(`${QUOTE_SELECT} WHERE q.id = ?`, id);
  return row ? toQuote(row) : null;
}
