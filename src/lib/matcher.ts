// Offline mentor: maps a free-text problem description to themes and ranks quotes.
//
// Each theme has a lexicon of everyday German words and phrases (incl. colloquial ones).
// Entry syntax, applied to normalized text (lowercase, ä→ae, ö→oe, ü→ue, ß→ss):
//   "!word"  strong signal – an explicit feeling (counts 2×)
//   "~word"  weak signal – context like "Arbeit" or "Freund" (counts ½)
//   "^word"  must match the start of a word;  "=word" must match the whole word
//   "a b"    phrase – matched in the full text, immune to negation ("nicht bestanden")
// Plain single words: ≤3 letters match whole words, 4 letters word starts, longer stems
// anywhere in a word (so compounds like "Prüfungsangst" hit "angst"); stems of 6+ letters
// also tolerate one typo. A single word right after "nicht"/"kein…" doesn't count
// ("nicht wütend, nur enttäuscht").
// Quotes are scored by their theme tags (earlier tags weigh more) plus a small bonus for
// words shared with the quote text. Evaluate changes with: npx tsx scripts/mentor-eval.ts
import type { Quote, Theme } from '@/data/quotes';

export const THEME_LABELS: Record<Theme, string> = {
  kontrolle: 'Kontrolle',
  angst: 'Angst & Sorgen',
  wut: 'Wut & Ärger',
  verlust: 'Verlust',
  tod: 'Tod & Vergänglichkeit',
  zeit: 'Zeit',
  gegenwart: 'Im Jetzt leben',
  disziplin: 'Disziplin',
  motivation: 'Motivation',
  rueckschlag: 'Rückschläge',
  kritik: 'Kritik & Meinung anderer',
  menschen: 'Umgang mit Menschen',
  freundschaft: 'Freundschaft',
  einsamkeit: 'Einsamkeit',
  geld: 'Geld & Besitz',
  krankheit: 'Krankheit & Schmerz',
  glueck: 'Glück & Zufriedenheit',
  urteil: 'Gedanken & Bewertungen',
  charakter: 'Charakter',
  lernen: 'Lernen',
  veraenderung: 'Veränderung',
  stress: 'Stress & Druck',
  schicksal: 'Schicksal',
  bescheidenheit: 'Ego & Vergleiche',
  reden: 'Reden & Schweigen',
  selbstwert: 'Selbstwert & Selbstzweifel',
  liebe: 'Liebe & Liebeskummer',
  entscheidung: 'Entscheidungen',
  sinn: 'Sinn & Leere',
  enttaeuschung: 'Enttäuschung & Vertrauen',
};

const LEXICON: Record<Theme, string[]> = {
  kontrolle: ['!machtlos', '!hilflos', '!ohnmacht', 'ausgeliefert', 'kontroll', 'einfluss', 'nichts aendern', 'nichts machen', 'nichts tun kann', 'in der hand', 'loslassen', 'nicht loslassen', 'abhaengig', 'nicht von mir ab', 'kann nichts dafuer', '~unsicher'],
  angst: ['!angst', '!aengst', '!panik', 'sorge', 'besorgt', 'fuercht', 'furcht', 'befuercht', 'nervoes', 'aufgeregt', 'bammel', '=schiss', 'was wenn', 'was ist wenn', '~zukunft', 'zweifel', 'unsicher', 'zitter', 'herzrasen', 'eifersucht', 'eifersuechtig', 'beunruhig', 'traue mich nicht', 'trau mich nicht'],
  wut: ['!wut', '!wuetend', '!zorn', '!sauer', 'aerger', 'aergert', 'genervt', 'nervt', 'hass', 'rache', 'streit', 'gestritten', 'zoff', 'aufreg', 'frust', 'gereizt', 'unverschaemt', 'respektlos', 'kotzt mich an', 'platzt der kragen', 'ausgerastet', 'rastet aus', 'beleidig', 'weissglut', 'auf die palme', 'kotzt mich'],
  verlust: ['!verlust', '!vermiss', 'verlor', 'trennung', 'getrennt', 'schluss gemacht', '=ex', 'trauer', 'trauere', 'weg ist', 'abschied', '!gestorben', 'verstorben', 'starb', '=oma', '=opa', 'nicht loslassen', 'loslassen', 'job verloren', 'entlassen', 'gekuendigt', 'rausgeworfen', '~hund', '~katze', '~haustier', 'fehlt mir'],
  tod: ['!sterb', '=tod', '=tot', 'starb', 'gestorben', 'beerdig', 'sterblich', 'vergaenglich', 'verstorben', 'lebensende', 'endlichkeit'],
  zeit: ['zeit', 'keine zeit', 'prokrastin', 'aufschieb', 'aufgeschoben', 'vor mir her', 'verschwend', 'spaeter', 'deadline', 'termin', 'aelter', 'alt werden', '=30', '=40', '=50', 'geburtstag', 'zu spaet', 'nichts erreicht', 'verpasst', 'lebenszeit', 'an mir vorbei', 'rennt davon', 'vergeht so schnell'],
  gegenwart: ['~jetzt', '~heute', 'gegenwart', 'moment', 'augenblick', 'vergangenheit', 'grueb', '~zukunft', '~morgen', 'nicht abschalten', 'kopfkino', 'achtsam', 'im hier'],
  disziplin: ['!disziplin', 'faul', 'durchzieh', 'nichts durch', 'ziehe nichts', 'fange an', 'fange staendig', 'schaffe es nicht', 'schaffe es einfach nicht', 'gewohnheit', 'routine', 'sport', 'training', 'abnehm', 'aufschieb', 'prokrastin', 'vor mir her', 'konsequent', 'handy', 'social media', 'tiktok', 'sucht', 'suechtig', 'zock', 'netflix', 'serien', 'durchhalt', 'verfuehr', 'versuchung', 'rauchen', 'schweinehund', 'aus dem bett',
    // Trennbare Verben ("ich schiebe alles auf") und Umgangssprache
    '!schiebe alles auf', '!schiebe es auf', '!schiebe es immer auf', '!schiebe das auf', '!schiebe immer alles auf', '!schiebe dinge auf', '!schiebe sachen auf', '!schiebe das immer auf', 'nicht in die gaenge', 'nichts gebacken', 'nichts auf die reihe', 'bekomme nichts hin', 'kriege nichts hin', 'krieg nichts hin', 'komme nicht voran'],
  motivation: ['!motivation', '!motiviert', '!antriebslos', 'antrieb', 'lustlos', 'keine lust', 'kein bock', 'keinen bock', 'null bock', 'auf nichts mehr', 'anfangen', 'ziel', 'traum', 'traeume', 'aufraff', 'muede', 'aufstehen', 'aus dem bett', 'sinnlos', 'langweil', 'energie', 'schlapp', 'keine kraft', 'trau mich nicht', 'traue mich nicht', 'nicht in die gaenge', 'komme nicht voran'],
  rueckschlag: ['!rueckschlag', '!scheiter', 'gescheitert', 'versag', 'niederlage', 'fehler', 'durchgefallen', 'nicht bestanden', 'absage', 'abgelehnt', 'misserfolg', 'pech', 'nicht geklappt', 'schiefgelaufen', 'schief gegangen', '~verloren', 'verkackt', 'vermasselt', 'bereue', 'job verloren', 'entlassen', 'gekuendigt', 'nicht mehr weiter', 'nicht weiter', 'nicht geschafft', 'nicht hinbekommen'],
  kritik: ['!kritik', '!kritisier', 'uebergangen', 'nicht beachtet', 'nicht ernst genommen', 'ignoriert', '!gemobbt', '!mobbing', 'mobben', 'beleidig', 'ausgelacht', 'auslachen', 'meinung', '=ruf', 'respekt', 'anerkennung', '=lob', 'peinlich', 'schaem', 'blamier', 'was andere denken', 'was die anderen denken', 'laester', 'hinter meinem ruecken', 'unfair behandelt', 'ungerecht behandelt', 'blossgestellt', 'bloss gestellt', 'verurteil', 'abwert', 'runtergemacht', 'fertiggemacht', 'shitstorm', 'oeffentlich', 'nimmt mich ernst', 'nimmt mich niemand ernst', 'nimmt mich keiner ernst'],
  menschen: ['~kolleg', '~chef', '~mensch', '~leute', '~familie', '~eltern', '~mutter', '~mama', '~vater', '~papa', '~bruder', '~schwester', '~nachbar', '~kunde', '~team', '~mitbewohner', '~schwiegermutter', '~andere', 'streit', 'konflikt', 'umgang mit', 'nervt mich', 'nervt'],
  freundschaft: ['freundschaft', '~freund', 'bester freund', 'beste freundin', 'vertrauen', 'kumpel', 'clique'],
  einsamkeit: ['!einsam', 'allein', 'isoliert', 'niemand', 'meldet sich', 'ausgeschlossen', 'verlassen', 'keine freunde', 'keinen freund', 'single', 'zurueckgezogen', 'niemanden'],
  geld: ['!geld', '!schulden', 'pleite', '=arm', 'armut', '^reich', 'reichtum', 'gehalt', 'lohn', 'konsum', 'kaufen', 'luxus', 'miete', 'finanz', 'sparen', 'karriere', 'besitz', '~job', 'rechnung', 'kredit', 'bezahlen', 'zahlen', 'verdien', 'kohle'],
  krankheit: ['!krank', '!schmerz', 'diagnose', 'gesundheit', 'verletz', 'arzt', 'aerztin', 'klinik', 'krankenhaus', 'operation', 'depress', 'chronisch', 'krebs', 'therapie', 'unfall', 'pflege', '~erschoepf'],
  glueck: ['glueck', 'ungluecklich', 'zufrieden', 'unzufrieden', 'freude', 'leer', 'erfuell', 'traurig', 'neid', 'vergleich', 'erfolgreicher', 'froh'],
  urteil: ['~denk', 'gedanken', 'grueb', 'overthink', 'kopfkino', 'einbild', 'interpret', 'bewert', 'negativ', 'perspektive', '~kopf', 'zerdenk', 'zu viel nachdenken', 'zweifle an allem', 'nicht abschalten'],
  charakter: ['werte', 'ehrlich', 'gewissen', 'integritaet', 'luege', 'gelogen', 'moral', 'schuldig', 'schuldgefuehl', 'versuchung', 'wer ich bin', 'vorbild', 'verzeihen', 'vergeben', 'bereue', 'anstaendig'],
  lernen: ['lern', 'studium', 'studier', 'schule', '=uni', 'pruefung', 'klausur', 'wissen', 'lesen', 'weiterbild', 'examen', 'abitur', '=abi', 'ausbildung', 'bestanden', 'noten'],
  veraenderung: ['!veraender', 'aendert', 'aendern', 'umzug', 'umzieh', 'neuanfang', 'neu anfangen', 'wechsel', 'neustart', 'kuendig', '~entscheid', 'nicht hinterher', 'neue stadt', 'neuer job', 'neue stelle', 'loslassen'],
  stress: ['!stress', '!gestresst', '!burnout', 'druck', 'ueberfordert', 'ueberforder', 'hektik', 'ausgebrannt', 'zu viel', 'viel zu tun', '!erschoepf', 'belast', 'unruhig', 'schlaf', 'nicht abschalten', 'keine pause', 'kaputt', 'am limit', 'nicht mehr weiter', 'nicht weiter', 'nerven', '~arbeit', 'nicht hinterher', 'nie genug', 'unter druck'],
  schicksal: ['schicksal', 'ungerecht', 'warum ich', 'warum immer', 'immer mir', 'unfair', 'zufall', 'bestimmung', 'pech', '=karma'],
  bescheidenheit: ['ego', 'stolz', 'arrogant', 'vergleich', '!neid', '!neidisch', 'status', 'angeben', 'angeber', 'ruhm', 'eitel', 'besser als', 'instagram', 'follower', 'likes', 'erfolgreicher', 'mehr als ich', 'alle anderen', 'alle meine freunde', 'reich werden'],
  reden: ['reden', 'gesagt', 'dinge sage', 'diskussion', 'schweigen', 'geschwaetz', 'klatsch', 'gerede', 'vortrag', 'praesentation', 'rede halten', 'ausgesprochen', 'ansprechen', 'zu sagen', 'sagen was'],
  selbstwert: ['!wertlos', '!selbstwert', 'nie genug', 'uebergangen', 'nicht beachtet', 'nicht ernst genommen', 'nicht gesehen', '!selbstzweifel', '!minderwertig', 'nicht gut genug', 'nichts wert', 'hasse mich', 'mag mich nicht', 'versager', 'unfaehig', 'zweifle an mir', 'zweifel an mir', 'zweifle an allem', 'selbstbewusst', 'selbstvertrauen', '~unsicher', 'haesslich', 'zu dumm', 'nutzlos', 'schaeme mich', 'nichts erreicht', 'mir nicht verzeihen', 'nicht genug', 'vergleiche mich'],
  liebe: ['!liebeskummer', '!verliebt', '=liebe', 'schwarm', '=crush', 'beziehung', 'partner', '~freundin', '~freund', '=ex', 'schluss gemacht', 'getrennt', 'trennung', 'betrogen', 'fremdgegangen', 'affaere', '!eifersucht', '!eifersuechtig', 'dating', 'tinder', 'single', 'heiraten', 'hochzeit', '=ehe', 'scheidung', 'herz gebrochen', 'gebrochenes herz'],
  entscheidung: ['!entscheid', 'soll ich', 'oder bleiben', 'oder lieber', 'weiss nicht ob', 'unentschlossen', 'zwischen zwei', 'waehlen', 'abwaegen', 'richtigen weg', 'mit meinem leben', 'was soll ich tun', 'keine ahnung was', 'ob ich'],
  sinn: ['!sinnlos', '!sinn', '!leer', 'bedeutungslos', 'grau', 'innerlich leer', 'wozu', 'wofuer', 'mit meinem leben', 'keine ahnung was', 'bedeutung', 'orientierungslos', 'fuehle mich verloren', 'langweil', 'alles egal', 'ist mir egal', 'nichts erreicht', 'nicht mehr weiter', 'nicht weiter', 'hamsterrad', 'auf nichts mehr'],
  enttaeuschung: ['!enttaeusch', 'betrogen', 'hintergangen', 'verraten', 'im stich', 'ausgenutzt', 'benutzt', 'angelogen', 'gelogen', 'vertrauen missbraucht', 'fallen gelassen', 'ignoriert', 'undankbar', 'verarscht', 'fremdgegangen'],
};

// Talk of ending one's life gets a crisis notice with helplines instead of a quote.
const CRISIS = [
  'nicht mehr leben', 'will sterben', 'moechte sterben', 'sterben will', 'sterben moechte', 'umbringen', 'umzubringen', 'suizid',
  'selbstmord', 'das leben nehmen', 'das leben zu nehmen', 'mir etwas antun', 'mir was antun', 'nicht mehr aufwachen', 'ritze mich',
  'mich ritzen', 'keinen grund mehr zu leben', 'lebensmuede', 'allem ein ende', 'will nicht mehr da sein',
];

const NEGATORS = new Set(['nicht', 'kein', 'keine', 'keinen', 'keiner', 'nie', 'niemals']);
// Only feelings can be negated away ("nicht wütend"). "Kein Sinn", "keine Zeit", "kein Geld" name the problem.
const NEGATABLE = new Set<Theme>(['wut', 'angst', 'stress', 'krankheit', 'einsamkeit', 'enttaeuschung']);

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectCrisis(input: string) {
  const text = ` ${normalize(input)} `;
  return CRISIS.some((p) => text.includes(p));
}

/** Damerau-free Levenshtein ≤ 1 check – enough for a single typo or swapped letter pair. */
function withinOneEdit(a: string, b: string) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) {
    const diff = [...a].reduce<number[]>((acc, ch, i) => (ch !== b[i] ? [...acc, i] : acc), []);
    // One substitution, or two adjacent letters swapped ("mcih").
    return diff.length === 1 || (diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]);
  }
  const [s, l] = a.length < b.length ? [a, b] : [b, a];
  let i = 0;
  while (i < s.length && s[i] === l[i]) i++;
  return s.slice(i) === l.slice(i + 1);
}

type Entry = { term: string; weight: number; mode: 'phrase' | 'exact' | 'start' | 'contains' };

function parse(raw: string): Entry {
  let term = raw;
  let weight = 1;
  if (term.startsWith('!')) [weight, term] = [2, term.slice(1)];
  else if (term.startsWith('~')) [weight, term] = [0.5, term.slice(1)];
  let mode: Entry['mode'];
  if (term.startsWith('^')) [mode, term] = ['start', term.slice(1)];
  else if (term.startsWith('=')) [mode, term] = ['exact', term.slice(1)];
  else {
    term = normalize(term);
    mode = term.includes(' ') ? 'phrase' : term.length <= 3 ? 'exact' : term.length === 4 ? 'start' : 'contains';
  }
  return { term: normalize(term), weight, mode };
}

const PARSED = Object.fromEntries(
  (Object.keys(LEXICON) as Theme[]).map((t) => [t, LEXICON[t].map(parse)]),
) as Record<Theme, Entry[]>;

function wordMatches(entry: Entry, word: string) {
  switch (entry.mode) {
    case 'exact':
      return word === entry.term;
    case 'start':
      return word.startsWith(entry.term);
    default:
      if (word.includes(entry.term)) return true;
      // One typo in a longer stem ("enttaeuscht" → "entaeuscht"), compared on the word's start.
      // Short stems and a differing first letter are too risky ("kinder" is not "tinder").
      return entry.term.length >= 7 && word[0] === entry.term[0] && withinOneEdit(word.slice(0, entry.term.length), entry.term);
  }
}

function entryScore(entry: Entry, theme: Theme, words: string[], text: string) {
  if (entry.mode === 'phrase') return ` ${text} `.includes(` ${entry.term}`) ? entry.weight : 0;
  let hits = 0;
  words.forEach((w, i) => {
    if (!wordMatches(entry, w)) return;
    // "nicht wütend", "keine Angst": a negated feeling isn't the problem.
    if (NEGATABLE.has(theme) && (NEGATORS.has(words[i - 1] ?? '') || NEGATORS.has(words[i - 2] ?? ''))) return;
    hits++;
  });
  return Math.min(hits, 2) * entry.weight;
}

/** Theme weights detected in a free-text description, strongest first. */
export function detectThemes(input: string): { theme: Theme; score: number }[] {
  const text = normalize(input);
  const words = text.split(' ').filter(Boolean);
  return (Object.keys(PARSED) as Theme[])
    .map((theme) => ({ theme, score: PARSED[theme].reduce((sum, e) => sum + entryScore(e, theme, words, text), 0) }))
    .filter((t) => t.score > 0)
    .sort((a, b) => b.score - a.score);
}

const STOPWORDS = new Set(
  'aber alle allem allen aller alles also auch dass dein deine denn diese dieser dieses doch eine einem einen einer eines etwas habe haben hatte immer jetzt kann keine meine meinem meinen meiner mich mir nicht noch nur oder schon sein seine sich sind sondern ueber und uns unter viel wenn werde werden wieder will wird wirklich wurde zwar'.split(
    ' ',
  ),
);

function tieBreak(input: string, id: string) {
  let h = 2166136261;
  for (const c of input + id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

export type Match = { quote: Quote; themes: Theme[]; score: number };
export type Advice = {
  themes: Theme[];
  matches: Match[];
  /** False when only weak context words matched – the mentor should ask back instead of guessing. */
  confident: boolean;
  crisis: boolean;
};

/** Prefer different voices: at most one quote per philosopher first, then fill up; best on top. */
function diversify(scored: Match[], limit: number) {
  const picked: Match[] = [];
  const seen = new Set<string>();
  for (const m of scored) {
    if (picked.length >= limit) break;
    if (!seen.has(m.quote.philosopherId)) {
      picked.push(m);
      seen.add(m.quote.philosopherId);
    }
  }
  for (const m of scored) {
    if (picked.length >= limit) break;
    if (!picked.includes(m)) picked.push(m);
  }
  return picked.sort((a, b) => b.score - a.score);
}

export function findAdvice(input: string, quotes: Quote[], limit = 3): Advice {
  if (detectCrisis(input)) return { themes: [], matches: [], confident: true, crisis: true };

  const detected = detectThemes(input);
  const weights = new Map(detected.map((t) => [t.theme, t.score]));
  const inputWords = new Set(
    normalize(input)
      .split(' ')
      .filter((w) => w.length >= 5 && !STOPWORDS.has(w)),
  );

  const scored: Match[] = quotes
    .map((quote) => {
      const shared = quote.themes.filter((t) => weights.has(t));
      let score = quote.themes.reduce((sum, t, rank) => sum + (weights.get(t) ?? 0) * Math.max(0.2, 1 - rank * 0.2), 0);
      // Shared words only break ties between quotes that already fit thematically.
      if (score === 0) return { quote, themes: shared, score };
      const quoteWords = normalize(quote.text).split(' ');
      for (const w of inputWords) if (quoteWords.some((qw) => qw.startsWith(w.slice(0, 6)))) score += 0.25;
      return { quote, themes: shared, score };
    })
    .filter((m) => m.score > 0)
    // Equal scores: order by a hash of input + quote, so ties don't always favour the same ids.
    .sort((a, b) => b.score - a.score || tieBreak(input, a.quote.id) - tieBreak(input, b.quote.id));

  return {
    themes: detected.slice(0, 3).map((t) => t.theme),
    matches: diversify(scored, limit),
    confident: (detected[0]?.score ?? 0) >= 1,
    crisis: false,
  };
}

/** Quotes for a theme the user picked when the mentor asked back. */
export function findByTheme(theme: Theme, quotes: Quote[], seed: string, limit = 3): Match[] {
  const scored = quotes
    .filter((q) => q.themes.includes(theme))
    .map((quote) => ({ quote, themes: [theme], score: 3 - quote.themes.indexOf(theme) }))
    .sort((a, b) => b.score - a.score || tieBreak(seed, a.quote.id) - tieBreak(seed, b.quote.id));
  return diversify(scored, limit);
}
