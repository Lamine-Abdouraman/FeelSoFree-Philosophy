/**
 * Seed data for the quote database (loaded into SQLite on first launch, see src/db/database.ts).
 *
 * Texts are free German renderings, kept close to the original meaning. `source` points
 * to the passage so every quote can be checked; "Nach …" marks a condensed paraphrase.
 * Popular misattributions (e.g. "Wir sind, was wir wiederholt tun" – Will Durant, not
 * Aristoteles) are deliberately left out.
 * Bump DATA_VERSION whenever this file changes so installed apps re-seed.
 */

export const DATA_VERSION = 5;

export type Theme =
  | 'kontrolle'
  | 'angst'
  | 'wut'
  | 'verlust'
  | 'tod'
  | 'zeit'
  | 'gegenwart'
  | 'disziplin'
  | 'motivation'
  | 'rueckschlag'
  | 'kritik'
  | 'menschen'
  | 'freundschaft'
  | 'einsamkeit'
  | 'geld'
  | 'krankheit'
  | 'glueck'
  | 'urteil'
  | 'charakter'
  | 'lernen'
  | 'veraenderung'
  | 'stress'
  | 'schicksal'
  | 'bescheidenheit'
  | 'reden'
  | 'selbstwert'
  | 'liebe'
  | 'entscheidung'
  | 'sinn'
  | 'enttaeuschung';

export type School = {
  id: string;
  name: string;
  /** Rough time span, shown under the school name. */
  period: string;
  description: string;
};

export type Philosopher = {
  id: string;
  name: string;
  lifespan: string;
  schoolId: string;
  /** Finer tradition within the school, e.g. "Späte Stoa" or "Daoismus". */
  tradition: string;
  bio: string;
};

export type Quote = {
  id: string;
  philosopherId: string;
  text: string;
  source: string;
  themes: Theme[];
};

export const SCHOOLS: School[] = [
  {
    id: 'stoa',
    name: 'Stoa',
    period: '3. Jh. v. Chr. – 2. Jh. n. Chr.',
    description: 'Unterscheide, was in deiner Macht liegt und was nicht – und lebe gelassen nach der Vernunft.',
  },
  {
    id: 'antike',
    name: 'Antikes Griechenland',
    period: '6.–3. Jh. v. Chr.',
    description: 'Von Heraklit bis Epikur: die Fragen nach Glück, Tugend und dem guten Leben, mit denen alles begann.',
  },
  {
    id: 'osten',
    name: 'Östliche Weisheit',
    period: '6.–3. Jh. v. Chr.',
    description: 'Daoismus, Konfuzianismus und Buddhismus: Gelassenheit, Maß und der Weg des Loslassens.',
  },
  {
    id: 'neuzeit',
    name: 'Renaissance & Aufklärung',
    period: '16.–18. Jh.',
    description: 'Selbsterforschung, Zweifel und der Mut, sich des eigenen Verstandes zu bedienen.',
  },
  {
    id: 'moderne',
    name: '19. Jahrhundert',
    period: '19. Jh.',
    description: 'Von Schopenhauer bis Nietzsche, von Emerson bis Thoreau: Wille, Einsamkeit, Selbstvertrauen.',
  },
  {
    id: 'gegenwart',
    name: '20. Jahrhundert',
    period: '20. Jh.',
    description: 'Existenz, Freiheit und Sinn – Philosophie nach den Katastrophen des Jahrhunderts.',
  },
];

export const PHILOSOPHERS: Philosopher[] = [
  {
    id: 'zenon',
    name: 'Zenon von Kition',
    lifespan: 'ca. 334–262 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Ältere Stoa',
    bio: 'Gründer der Stoa. Kam nach einem Schiffbruch nach Athen und lehrte in der „bemalten Säulenhalle“ (Stoa Poikile), die der Schule ihren Namen gab.',
  },
  {
    id: 'kleanthes',
    name: 'Kleanthes',
    lifespan: 'ca. 331–232 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Ältere Stoa',
    bio: 'Schüler und Nachfolger Zenons. Ehemaliger Faustkämpfer, der nachts Wasser schöpfte, um tagsüber Philosophie studieren zu können. Verfasser des Zeus-Hymnus.',
  },
  {
    id: 'chrysipp',
    name: 'Chrysipp von Soloi',
    lifespan: 'ca. 279–206 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Ältere Stoa',
    bio: 'Dritter Schulleiter und der große Systematiker der Stoa. „Ohne Chrysipp gäbe es keine Stoa“, hieß es in der Antike.',
  },
  {
    id: 'panaitios',
    name: 'Panaitios von Rhodos',
    lifespan: 'ca. 185–109 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Mittlere Stoa',
    bio: 'Brachte die Stoa nach Rom, in den Kreis um Scipio. Sein Werk über die Pflichten ist die Grundlage von Ciceros „De officiis“.',
  },
  {
    id: 'hekaton',
    name: 'Hekaton von Rhodos',
    lifespan: 'ca. 2.–1. Jh. v. Chr.',
    schoolId: 'stoa',
    tradition: 'Mittlere Stoa',
    bio: 'Schüler des Panaitios. Seine Schriften sind verloren, doch Seneca zitiert ihn mehrfach in den Briefen an Lucilius.',
  },
  {
    id: 'cato',
    name: 'Cato der Jüngere',
    lifespan: '95–46 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Mittlere Stoa',
    bio: 'Römischer Senator und Gegner Caesars. Er hinterließ keine Schriften, galt aber schon Seneca als das lebende Vorbild des stoischen Weisen.',
  },
  {
    id: 'poseidonios',
    name: 'Poseidonios',
    lifespan: 'ca. 135–51 v. Chr.',
    schoolId: 'stoa',
    tradition: 'Mittlere Stoa',
    bio: 'Universalgelehrter aus Apameia, lehrte auf Rhodos. Cicero hörte ihn; Seneca zitiert ihn oft.',
  },
  {
    id: 'hierokles',
    name: 'Hierokles',
    lifespan: '2. Jh. n. Chr.',
    schoolId: 'stoa',
    tradition: 'Späte Stoa',
    bio: 'Stoiker der Kaiserzeit, bekannt für das Bild der konzentrischen Kreise, in denen jeder Mensch mit allen anderen verbunden ist.',
  },
  {
    id: 'seneca',
    name: 'Seneca',
    lifespan: 'ca. 1–65 n. Chr.',
    schoolId: 'stoa',
    tradition: 'Späte Stoa',
    bio: 'Römischer Staatsmann, Dramatiker und Berater Neros. Seine „Briefe an Lucilius“ sind bis heute der zugänglichste Einstieg in die Stoa.',
  },
  {
    id: 'musonius',
    name: 'Musonius Rufus',
    lifespan: 'ca. 30–100 n. Chr.',
    schoolId: 'stoa',
    tradition: 'Späte Stoa',
    bio: 'Römischer Lehrer Epiktets, betonte die tägliche Praxis vor der Theorie. Mehrfach verbannt, lehrte er unbeirrt weiter.',
  },
  {
    id: 'epiktet',
    name: 'Epiktet',
    lifespan: 'ca. 50–135 n. Chr.',
    schoolId: 'stoa',
    tradition: 'Späte Stoa',
    bio: 'Als Sklave geboren, später freigelassen. Seine Lehren – aufgezeichnet von seinem Schüler Arrian im „Handbüchlein“ und den „Lehrgesprächen“ – kreisen um die Frage: Was liegt in meiner Macht?',
  },
  {
    id: 'marcaurel',
    name: 'Marc Aurel',
    lifespan: '121–180 n. Chr.',
    schoolId: 'stoa',
    tradition: 'Späte Stoa',
    bio: 'Römischer Kaiser. Seine „Selbstbetrachtungen“ waren nie zur Veröffentlichung bestimmt – ein privates Tagebuch, in dem er sich selbst zur Stoa ermahnt.',
  },

  // ——— Antikes Griechenland ———
  {
    id: 'heraklit',
    name: 'Heraklit',
    lifespan: 'ca. 520–460 v. Chr.',
    schoolId: 'antike',
    tradition: 'Vorsokratik',
    bio: 'Der „Dunkle“ aus Ephesos. Seine rätselhaften Fragmente kreisen um den ewigen Wandel und die verborgene Einheit der Gegensätze.',
  },
  {
    id: 'demokrit',
    name: 'Demokrit',
    lifespan: 'ca. 460–370 v. Chr.',
    schoolId: 'antike',
    tradition: 'Vorsokratik',
    bio: 'Der „lachende Philosoph“ aus Abdera. Erfand die Lehre von den Atomen und schrieb über die Heiterkeit der Seele (euthymia).',
  },
  {
    id: 'sokrates',
    name: 'Sokrates',
    lifespan: '469–399 v. Chr.',
    schoolId: 'antike',
    tradition: 'Klassik',
    bio: 'Schrieb selbst nichts. Befragte auf dem Marktplatz Athens jeden, der glaubte, etwas zu wissen – und wurde dafür zum Tod verurteilt.',
  },
  {
    id: 'platon',
    name: 'Platon',
    lifespan: '428–348 v. Chr.',
    schoolId: 'antike',
    tradition: 'Klassik',
    bio: 'Schüler des Sokrates und Gründer der Akademie. Seine Dialoge prägen die westliche Philosophie bis heute.',
  },
  {
    id: 'aristoteles',
    name: 'Aristoteles',
    lifespan: '384–322 v. Chr.',
    schoolId: 'antike',
    tradition: 'Klassik',
    bio: 'Schüler Platons und Lehrer Alexanders des Großen. Für ihn ist Glück kein Gefühl, sondern ein gut gelebtes, tätiges Leben.',
  },
  {
    id: 'diogenes',
    name: 'Diogenes von Sinope',
    lifespan: 'ca. 400–323 v. Chr.',
    schoolId: 'antike',
    tradition: 'Kynismus',
    bio: 'Lebte in einer Tonne und verspottete Ruhm, Besitz und Konventionen. Die Kyniker waren die radikalen Vorläufer der Stoa.',
  },
  {
    id: 'epikur',
    name: 'Epikur',
    lifespan: '341–270 v. Chr.',
    schoolId: 'antike',
    tradition: 'Hellenismus',
    bio: 'Lehrte in seinem „Garten“ in Athen: Glück ist die Abwesenheit von Schmerz und Angst – erreicht durch Einfachheit und Freundschaft.',
  },

  // ——— Östliche Weisheit ———
  {
    id: 'laozi',
    name: 'Laozi',
    lifespan: '6.–4. Jh. v. Chr.',
    schoolId: 'osten',
    tradition: 'Daoismus',
    bio: 'Legendärer Verfasser des Daodejing. Sein Ideal: wie Wasser sein – weich, nachgiebig und gerade dadurch unüberwindlich.',
  },
  {
    id: 'zhuangzi',
    name: 'Zhuangzi',
    lifespan: 'ca. 365–290 v. Chr.',
    schoolId: 'osten',
    tradition: 'Daoismus',
    bio: 'Daoistischer Denker voller Humor und Paradoxien. Er stellt in Frage, was wir für nützlich, wichtig und wirklich halten.',
  },
  {
    id: 'konfuzius',
    name: 'Konfuzius',
    lifespan: '551–479 v. Chr.',
    schoolId: 'osten',
    tradition: 'Konfuzianismus',
    bio: 'Chinesischer Lehrer, dessen „Gespräche“ zwei Jahrtausende lang Erziehung und Ethik Ostasiens prägten: Selbstbildung, Anstand, Menschlichkeit.',
  },
  {
    id: 'mengzi',
    name: 'Mengzi',
    lifespan: 'ca. 372–289 v. Chr.',
    schoolId: 'osten',
    tradition: 'Konfuzianismus',
    bio: 'Wichtigster Nachfolger des Konfuzius. Überzeugt, dass der Mensch von Natur aus gut ist – wie Wasser, das nach unten fließt.',
  },
  {
    id: 'buddha',
    name: 'Buddha',
    lifespan: 'ca. 5. Jh. v. Chr.',
    schoolId: 'osten',
    tradition: 'Buddhismus',
    bio: 'Siddhartha Gautama verließ ein Leben im Luxus, um die Ursache des Leidens zu finden. Seine Sprüche sind im Dhammapada gesammelt.',
  },
  {
    id: 'gita',
    name: 'Bhagavad Gita',
    lifespan: 'ca. 2. Jh. v. Chr.',
    schoolId: 'osten',
    tradition: 'Hinduismus',
    bio: 'Der „Gesang des Erhabenen“: Vor einer Schlacht lehrt Krishna den zweifelnden Krieger Arjuna, zu handeln, ohne am Ergebnis zu hängen.',
  },

  // ——— Renaissance & Aufklärung ———
  {
    id: 'montaigne',
    name: 'Michel de Montaigne',
    lifespan: '1533–1592',
    schoolId: 'neuzeit',
    tradition: 'Renaissance',
    bio: 'Zog sich in seinen Turm zurück und erfand mit den „Essais“ eine neue Form: ehrliches Nachdenken über sich selbst.',
  },
  {
    id: 'bacon',
    name: 'Francis Bacon',
    lifespan: '1561–1626',
    schoolId: 'neuzeit',
    tradition: 'Empirismus',
    bio: 'Englischer Staatsmann und Wegbereiter der modernen Wissenschaft. Seine „Essays“ sind kurze, kluge Ratschläge für das praktische Leben.',
  },
  {
    id: 'descartes',
    name: 'René Descartes',
    lifespan: '1596–1650',
    schoolId: 'neuzeit',
    tradition: 'Rationalismus',
    bio: 'Wollte alles bezweifeln, was sich bezweifeln lässt – und fand im eigenen Denken den festen Punkt, von dem aus er neu begann.',
  },
  {
    id: 'pascal',
    name: 'Blaise Pascal',
    lifespan: '1623–1662',
    schoolId: 'neuzeit',
    tradition: 'Rationalismus',
    bio: 'Mathematiker, Erfinder und religiöser Denker. Seine „Gedanken“ sind scharfe Beobachtungen über die Unruhe des menschlichen Herzens.',
  },
  {
    id: 'larochefoucauld',
    name: 'François de La Rochefoucauld',
    lifespan: '1613–1680',
    schoolId: 'neuzeit',
    tradition: 'Moralistik',
    bio: 'Französischer Adliger und Meister der Maxime. In wenigen Worten entlarvt er Eitelkeit und Selbstbetrug.',
  },
  {
    id: 'spinoza',
    name: 'Baruch de Spinoza',
    lifespan: '1632–1677',
    schoolId: 'neuzeit',
    tradition: 'Rationalismus',
    bio: 'Linsenschleifer in Amsterdam. Seine „Ethik“ zeigt, wie wir durch Verstehen frei von der Herrschaft der Affekte werden.',
  },
  {
    id: 'voltaire',
    name: 'Voltaire',
    lifespan: '1694–1778',
    schoolId: 'neuzeit',
    tradition: 'Aufklärung',
    bio: 'Spötter, Schriftsteller und Kämpfer für Toleranz. Sein „Candide“ endet mit einer schlichten Lebensweisheit.',
  },
  {
    id: 'hume',
    name: 'David Hume',
    lifespan: '1711–1776',
    schoolId: 'neuzeit',
    tradition: 'Empirismus',
    bio: 'Schottischer Skeptiker, heiter und gesellig. Zeigte, wie sehr Gewohnheit und Gefühl unser Denken bestimmen.',
  },
  {
    id: 'rousseau',
    name: 'Jean-Jacques Rousseau',
    lifespan: '1712–1778',
    schoolId: 'neuzeit',
    tradition: 'Aufklärung',
    bio: 'Kritiker der Zivilisation und Vordenker der Freiheit. Sein „Gesellschaftsvertrag“ inspirierte die Französische Revolution.',
  },
  {
    id: 'kant',
    name: 'Immanuel Kant',
    lifespan: '1724–1804',
    schoolId: 'neuzeit',
    tradition: 'Aufklärung',
    bio: 'Verließ Königsberg kaum und veränderte doch das Denken der Welt. Aufklärung hieß für ihn: Mut zum eigenen Verstand.',
  },

  // ——— 19. Jahrhundert ———
  {
    id: 'emerson',
    name: 'Ralph Waldo Emerson',
    lifespan: '1803–1882',
    schoolId: 'moderne',
    tradition: 'Transzendentalismus',
    bio: 'Amerikanischer Essayist und Vordenker der Selbstbestimmung. Sein Essay „Self-Reliance“ ist ein Aufruf, sich selbst zu vertrauen.',
  },
  {
    id: 'thoreau',
    name: 'Henry David Thoreau',
    lifespan: '1817–1862',
    schoolId: 'moderne',
    tradition: 'Transzendentalismus',
    bio: 'Lebte zwei Jahre allein in einer selbstgebauten Hütte am Walden-See, um herauszufinden, was man zum Leben wirklich braucht.',
  },
  {
    id: 'schopenhauer',
    name: 'Arthur Schopenhauer',
    lifespan: '1788–1860',
    schoolId: 'moderne',
    tradition: 'Pessimismus',
    bio: 'Der große Pessimist unter den Philosophen – und doch Verfasser der „Aphorismen zur Lebensweisheit“, einer Anleitung zu einem möglichst glücklichen Leben.',
  },
  {
    id: 'kierkegaard',
    name: 'Søren Kierkegaard',
    lifespan: '1813–1855',
    schoolId: 'moderne',
    tradition: 'Existenzphilosophie',
    bio: 'Dänischer Denker, der den einzelnen Menschen mit seiner Angst, Wahl und Verantwortung ins Zentrum rückte. Vater des Existenzialismus.',
  },
  {
    id: 'mill',
    name: 'John Stuart Mill',
    lifespan: '1806–1873',
    schoolId: 'moderne',
    tradition: 'Liberalismus',
    bio: 'Englischer Philosoph der Freiheit. Erlitt als junger Mann eine tiefe Krise – und fand heraus, dass Glück sich nicht direkt erjagen lässt.',
  },
  {
    id: 'nietzsche',
    name: 'Friedrich Nietzsche',
    lifespan: '1844–1900',
    schoolId: 'moderne',
    tradition: 'Lebensphilosophie',
    bio: 'Philologe, Dichter, Provokateur. Forderte, das Leben mit all seinem Schmerz zu bejahen – „amor fati“ – und über sich selbst hinauszuwachsen.',
  },

  // ——— 20. Jahrhundert ———
  {
    id: 'russell',
    name: 'Bertrand Russell',
    lifespan: '1872–1970',
    schoolId: 'gegenwart',
    tradition: 'Analytische Philosophie',
    bio: 'Mathematiker, Pazifist und Literaturnobelpreisträger. Schrieb mit „Eroberung des Glücks“ einen erstaunlich praktischen Ratgeber.',
  },
  {
    id: 'schweitzer',
    name: 'Albert Schweitzer',
    lifespan: '1875–1965',
    schoolId: 'gegenwart',
    tradition: 'Ethik',
    bio: 'Theologe, Organist und Urwaldarzt in Lambaréné. Seine Ethik der „Ehrfurcht vor dem Leben“ brachte ihm den Friedensnobelpreis.',
  },
  {
    id: 'buber',
    name: 'Martin Buber',
    lifespan: '1878–1965',
    schoolId: 'gegenwart',
    tradition: 'Dialogphilosophie',
    bio: 'Wiener Religionsphilosoph. In „Ich und Du“ zeigt er: Der Mensch wird erst in echter Begegnung mit anderen ganz er selbst.',
  },
  {
    id: 'wittgenstein',
    name: 'Ludwig Wittgenstein',
    lifespan: '1889–1951',
    schoolId: 'gegenwart',
    tradition: 'Sprachphilosophie',
    bio: 'Wiener Philosoph, der fragte, was sich überhaupt sagen lässt. Verschenkte sein Erbe und arbeitete zeitweise als Dorfschullehrer.',
  },
  {
    id: 'fromm',
    name: 'Erich Fromm',
    lifespan: '1900–1980',
    schoolId: 'gegenwart',
    tradition: 'Humanismus',
    bio: 'Psychoanalytiker und Sozialphilosoph aus Frankfurt. „Haben oder Sein“ fragt, ob wir uns über Besitz oder über Lebendigkeit definieren.',
  },
  {
    id: 'sartre',
    name: 'Jean-Paul Sartre',
    lifespan: '1905–1980',
    schoolId: 'gegenwart',
    tradition: 'Existenzialismus',
    bio: 'Kopf des französischen Existenzialismus: Es gibt kein vorgegebenes Wesen des Menschen – wir erschaffen uns durch unsere Entscheidungen.',
  },
  {
    id: 'arendt',
    name: 'Hannah Arendt',
    lifespan: '1906–1975',
    schoolId: 'gegenwart',
    tradition: 'Politische Philosophie',
    bio: 'Floh 1933 aus Deutschland. Dachte über Handeln, Verantwortung und Verzeihen nach – und über die „Banalität des Bösen“.',
  },
  {
    id: 'weil',
    name: 'Simone Weil',
    lifespan: '1909–1943',
    schoolId: 'gegenwart',
    tradition: 'Mystik & Ethik',
    bio: 'Französische Philosophin, die in Fabriken arbeitete, um das Leben der Arbeiter zu teilen. Für sie war Aufmerksamkeit die Grundlage jeder Liebe.',
  },
  {
    id: 'camus',
    name: 'Albert Camus',
    lifespan: '1913–1960',
    schoolId: 'gegenwart',
    tradition: 'Absurdismus',
    bio: 'Schriftsteller und Nobelpreisträger. Die Welt gibt keine Antwort auf unsere Sinnfrage – und gerade darin liegt unsere Freiheit.',
  },
  {
    id: 'frankl',
    name: 'Viktor Frankl',
    lifespan: '1905–1997',
    schoolId: 'gegenwart',
    tradition: 'Existenzanalyse',
    bio: 'Wiener Psychiater, überlebte vier Konzentrationslager. Sein Buch „… trotzdem Ja zum Leben sagen“ handelt von der Kraft des Sinns.',
  },
];

const q = (
  id: string,
  philosopherId: string,
  text: string,
  source: string,
  themes: Theme[],
): Quote => ({ id, philosopherId, text, source, themes });

const BASE_QUOTES: Quote[] = [
  // ——— Zenon von Kition ———
  q('zen-1', 'zenon', 'Wir haben zwei Ohren und nur einen Mund, damit wir mehr hören und weniger reden.', 'Diogenes Laertios VII 23', ['reden', 'menschen']),
  q('zen-2', 'zenon', 'Glück ist ein gut fließendes Leben.', 'Stobaios, Ekl. II 7; Diog. Laert. VII 88', ['glueck']),
  q('zen-3', 'zenon', 'Ein Freund ist ein anderes Ich.', 'Diogenes Laertios VII 23', ['freundschaft', 'menschen']),
  q('zen-4', 'zenon', 'Das Ziel ist, in Übereinstimmung mit der Natur zu leben – und das heißt: der Tugend gemäß.', 'Diogenes Laertios VII 87', ['charakter', 'glueck']),
  q('zen-5', 'zenon', 'Eine gute Fahrt habe ich gemacht, als ich Schiffbruch erlitt.', 'Diogenes Laertios VII 4', ['rueckschlag', 'veraenderung', 'verlust']),
  q('zen-6', 'zenon', 'Das Wohlergehen wird in kleinen Schritten erreicht – und ist doch keine Kleinigkeit.', 'Diogenes Laertios VII 26', ['disziplin', 'motivation', 'lernen']),
  q('zen-7', 'zenon', 'Besser mit den Füßen ausrutschen als mit der Zunge.', 'Diogenes Laertios VII 26', ['reden', 'wut']),

  // ——— Kleanthes ———
  q('kle-1', 'kleanthes', 'Führe mich, Zeus, und du, Schicksal, wohin ihr mich bestimmt habt. Ich folge ohne Zögern. Wollte ich nicht, würde ich schlecht – und müsste doch folgen.', 'Überliefert bei Epiktet, Handbüchlein 53', ['schicksal', 'kontrolle', 'veraenderung']),
  q('kle-2', 'kleanthes', 'Den Willigen führt das Schicksal, den Unwilligen zerrt es mit.', 'Nach Kleanthes, bei Seneca, Briefe 107,11', ['schicksal', 'kontrolle', 'stress']),

  // ——— Chrysipp ———
  q('chr-1', 'chrysipp', 'Wüsste ich, dass mir jetzt Krankheit bestimmt ist, würde ich selbst zu ihr hinstreben – so wie der Fuß, hätte er Verstand, von selbst in den Schlamm treten würde.', 'Überliefert bei Epiktet, Lehrgespräche II 6,9', ['krankheit', 'schicksal', 'kontrolle']),
  q('chr-2', 'chrysipp', 'Der Weise bedarf nichts – und braucht doch vieles.', 'Überliefert bei Seneca, Briefe 9,14', ['bescheidenheit', 'geld', 'freundschaft']),
  q('chr-3', 'chrysipp', 'Wie ein Läufer sich mit aller Kraft bemühen darf zu siegen, aber den Mitläufer nicht zu Fall bringen darf, so darf im Leben jeder das Seine suchen – nur nicht auf Kosten anderer.', 'Überliefert bei Cicero, De officiis III 42', ['charakter', 'menschen', 'motivation']),

  // ——— Panaitios ———
  q('pan-1', 'panaitios', 'Das Leben dessen, der unter Menschen wirkt, gleicht dem eines Ringkämpfers: Er muss stets gerüstet und wachsam dastehen, bereit für jeden Angriff.', 'Bei Gellius, Attische Nächte XIII 28', ['stress', 'disziplin', 'menschen']),
  q('pan-2', 'panaitios', 'Jeder soll seiner eigenen Natur folgen, ohne gegen die allgemeine Natur zu handeln. Es nützt nichts, gegen die eigene Natur anzukämpfen und etwas zu erstreben, das man nicht erreichen kann.', 'Nach Panaitios, bei Cicero, Über die Pflichten I 110', ['charakter', 'veraenderung', 'bescheidenheit']),
  q('pan-3', 'panaitios', 'Je höher wir stehen, desto bescheidener sollten wir uns verhalten.', 'Nach Panaitios, bei Cicero, Über die Pflichten I 90', ['bescheidenheit', 'geld', 'charakter']),

  // ——— Hekaton ———
  q('hek-1', 'hekaton', 'Du fragst, welchen Fortschritt ich gemacht habe? Ich habe begonnen, mir selbst ein Freund zu sein.', 'Bei Seneca, Briefe an Lucilius 6,7', ['einsamkeit', 'freundschaft', 'glueck']),

  // ——— Cato der Jüngere ———
  q('cat-1', 'cato', 'Ich werde anfangen zu reden, wenn ich etwas zu sagen habe, das nicht besser ungesagt bliebe.', 'Plutarch, Cato der Jüngere 4', ['reden', 'kritik', 'disziplin']),
  q('cat-2', 'cato', 'Gewöhne dich daran, dich nur für das wirklich Schändliche zu schämen – und die Meinungen der Leute über alles andere gering zu achten.', 'Nach Plutarch, Cato der Jüngere 6', ['kritik', 'charakter', 'urteil']),

  // ——— Poseidonios ———
  q('pos-1', 'poseidonios', 'Ein einziger Tag eines gebildeten Menschen dauert länger als das längste Leben eines Ungebildeten.', 'Überliefert bei Seneca, Briefe 78,28', ['zeit', 'lernen']),
  q('pos-2', 'poseidonios', 'Wer die Übel im Voraus bedenkt, dem nimmt ihr Eintreffen die Wucht.', 'Nach Poseidonios, bei Galen, Lehren des Hippokrates und Platon IV 7', ['angst', 'verlust', 'stress']),

  // ——— Hierokles ———
  q('hie-1', 'hierokles', 'Jeder von uns ist von Kreisen umgeben: sich selbst, die Familie, die Freunde, die Mitbürger, die ganze Menschheit. Unsere Aufgabe ist, die Kreise zur Mitte hin zusammenzuziehen – und die Fernen zu behandeln wie die Nahen.', 'Bei Stobaios, Anthologie IV 27,23', ['menschen', 'einsamkeit', 'freundschaft']),

  // ——— Seneca ———
  q('sen-1', 'seneca', 'Es ist nicht zu wenig Zeit, die wir haben, sondern zu viel, die wir nicht nutzen.', 'Von der Kürze des Lebens 1', ['zeit', 'motivation']),
  q('sen-2', 'seneca', 'Das größte Hindernis des Lebens ist die Erwartung: Sie hängt am Morgen und verliert das Heute.', 'Von der Kürze des Lebens 9', ['gegenwart', 'zeit', 'angst']),
  q('sen-3', 'seneca', 'Wir leiden öfter in der Vorstellung als in der Wirklichkeit.', 'Briefe an Lucilius 13,4', ['angst', 'stress', 'urteil']),
  q('sen-4', 'seneca', 'Manches quält uns mehr, als es sollte; manches, bevor es sollte; manches, obwohl es überhaupt nicht sollte.', 'Briefe an Lucilius 13,5', ['angst', 'stress', 'urteil']),
  q('sen-5', 'seneca', 'Nicht wer wenig hat, ist arm, sondern wer mehr begehrt.', 'Briefe an Lucilius 2,6', ['geld', 'bescheidenheit', 'glueck']),
  q('sen-6', 'seneca', 'Du musst die Seele wechseln, nicht den Himmel.', 'Briefe an Lucilius 28,1', ['veraenderung', 'stress', 'glueck']),
  q('sen-7', 'seneca', 'Wenn einer nicht weiß, welchen Hafen er ansteuert, ist ihm kein Wind günstig.', 'Briefe an Lucilius 71,3', ['motivation', 'disziplin', 'veraenderung']),
  q('sen-8', 'seneca', 'Das beste Heilmittel gegen den Zorn ist der Aufschub.', 'Über den Zorn II 29', ['wut']),
  q('sen-9', 'seneca', 'Wenn das Licht gelöscht ist, gehe ich meinen ganzen Tag durch und überprüfe, was ich getan und gesagt habe. Ich verberge mir nichts, übergehe nichts.', 'Über den Zorn III 36', ['disziplin', 'lernen', 'charakter']),
  q('sen-10', 'seneca', 'Das Feuer erprobt das Gold, das Unglück die starken Menschen.', 'Über die Vorsehung 5,10', ['rueckschlag', 'charakter', 'stress']),
  q('sen-11', 'seneca', 'Ich halte dich für unglücklich, weil du nie unglücklich warst. Du bist ohne Gegner durchs Leben gegangen – niemand wird wissen, was du vermagst, nicht einmal du selbst.', 'Über die Vorsehung 4,3', ['rueckschlag', 'motivation', 'charakter']),
  q('sen-12', 'hekaton', 'Hör auf zu hoffen, dann hörst du auf zu fürchten.', 'Bei Seneca, Briefe an Lucilius 5,7', ['angst', 'gegenwart']),
  q('sen-13', 'hekaton', 'Wenn du geliebt werden willst, liebe.', 'Bei Seneca, Briefe an Lucilius 9,6', ['freundschaft', 'einsamkeit', 'menschen']),
  q('sen-14', 'seneca', 'Nirgends ist, wer überall ist.', 'Briefe an Lucilius 2,2', ['stress', 'disziplin', 'lernen']),
  q('sen-15', 'seneca', 'Überlege lange, ob du jemanden zum Freund nehmen willst. Hast du dich entschieden, dann nimm ihn mit ganzem Herzen auf.', 'Briefe an Lucilius 3,2', ['freundschaft', 'menschen']),
  q('sen-16', 'seneca', 'Beanspruche dich für dich selbst. Sammle und bewahre die Zeit, die dir bisher weggenommen, gestohlen oder entglitten ist.', 'Briefe an Lucilius 1,1', ['zeit', 'disziplin']),
  q('sen-17', 'seneca', 'Während man das Leben aufschiebt, eilt es vorüber.', 'Briefe an Lucilius 1,2', ['zeit', 'motivation', 'tod']),
  q('sen-18', 'seneca', 'Lebst du nach der Natur, wirst du nie arm sein; lebst du nach der Meinung, nie reich.', 'Briefe an Lucilius 16,7', ['geld', 'bescheidenheit', 'kritik']),
  q('sen-19', 'seneca', 'Nimm dir einige Tage, an denen du dich mit dem Wenigsten begnügst, mit grober Kleidung und karger Kost, und frage dich: Ist es das, was ich gefürchtet habe?', 'Briefe an Lucilius 18,5', ['angst', 'geld', 'bescheidenheit']),
  q('sen-20', 'seneca', 'Wer täglich seinem Leben den letzten Schliff gibt, dem fehlt es nie an Zeit.', 'Briefe an Lucilius 101,8', ['zeit', 'tod', 'gegenwart']),
  q('sen-21', 'seneca', 'Solange wir unter Menschen sind, lasst uns Menschlichkeit pflegen.', 'Über den Zorn III 43', ['menschen', 'wut']),
  q('sen-22', 'seneca', 'Wir sind Glieder eines großen Körpers.', 'Briefe an Lucilius 95,52', ['menschen', 'einsamkeit']),
  q('sen-23', 'seneca', 'Sorgen wir dafür, dass die Erinnerung an die, die wir verloren haben, uns eine Freude wird.', 'Briefe an Lucilius 63,4', ['verlust', 'tod', 'freundschaft']),
  q('sen-24', 'seneca', 'Genießen wir unsere Freunde, solange wir sie haben – denn wie lange das sein wird, ist ungewiss.', 'Briefe an Lucilius 63,8', ['freundschaft', 'verlust', 'gegenwart']),
  q('sen-25', 'seneca', 'Von allen Menschen haben allein die Muße, die sich Zeit für die Weisheit nehmen – sie allein leben.', 'Von der Kürze des Lebens 14', ['zeit', 'lernen']),
  q('sen-26', 'seneca', 'Zurückgezogen kehre ich heim, ehrgeiziger, genusssüchtiger, grausamer und unmenschlicher – weil ich unter Menschen war.', 'Briefe an Lucilius 7,3', ['menschen', 'einsamkeit', 'kritik']),
  q('sen-27', 'seneca', 'Nicht weil etwas schwer ist, wagen wir es nicht; sondern weil wir es nicht wagen, ist es schwer.', 'Briefe an Lucilius 104,26', ['motivation', 'angst', 'rueckschlag']),
  q('sen-28', 'seneca', 'Ein Unglück, das man vorausgesehen hat, trifft sanfter.', 'Trostschrift an Marcia 9', ['verlust', 'angst', 'schicksal']),
  q('sen-29', 'seneca', 'Glück ist, sich selbst zu genügen.', 'Briefe an Lucilius 9,13', ['glueck', 'einsamkeit', 'bescheidenheit']),
  q('sen-30', 'seneca', 'Lernen muss man sein Leben lang: wie man lebt – und, was dich vielleicht noch mehr wundern wird, wie man stirbt.', 'Von der Kürze des Lebens 7', ['lernen', 'tod']),
  q('sen-31', 'seneca', 'Niemand ist so alt, dass es sich nicht mehr lohnt, etwas zu lernen.', 'Briefe an Lucilius 76,3', ['lernen', 'veraenderung', 'motivation']),
  q('sen-32', 'seneca', 'Es ist ein Zeichen eines großen Geistes, Unrecht zu verachten.', 'Über den Zorn III 5', ['kritik', 'wut', 'charakter']),
  q('sen-33', 'seneca', 'Der größte Teil des Lebens entgleitet denen, die schlecht handeln, ein großer denen, die nichts tun, und das ganze denen, die anderes tun, als sie sollten.', 'Briefe an Lucilius 1,1', ['zeit', 'disziplin']),
  q('sen-34', 'seneca', 'Wo immer ein Mensch ist, da ist Gelegenheit zur Güte.', 'Vom glücklichen Leben 24', ['menschen', 'charakter']),
  q('sen-35', 'seneca', 'Nicht der ist arm, der zu wenig besitzt, sondern wer nie genug hat – und wer sich an den Reichtum gewöhnt, wird von ihm besessen.', 'Nach Briefe an Lucilius 2,6 und 119', ['geld', 'bescheidenheit']),
  q('sen-36', 'seneca', 'Kein Mensch wird zufällig weise.', 'Briefe an Lucilius 76,6', ['lernen', 'disziplin']),
  q('sen-37', 'seneca', 'Wer allzu viel fürchtet, was kommen könnte, ist schon vor der Zeit unglücklich.', 'Briefe an Lucilius 98,8', ['angst', 'stress', 'gegenwart']),
  q('sen-39', 'seneca', 'Nie wird glücklich sein, wen ein Glücklicherer quält.', 'Über den Zorn III 30', ['bescheidenheit', 'glueck', 'kritik']),
  q('sen-40', 'seneca', 'Wenn du siehst, wie viele dir vorausgehen, denk daran, wie viele dir folgen.', 'Briefe an Lucilius 15,10', ['bescheidenheit', 'glueck', 'motivation']),
  q('sen-38', 'seneca', 'Wie ein Theaterstück, so ist das Leben: Nicht wie lange, sondern wie gut es gespielt wurde, ist entscheidend.', 'Briefe an Lucilius 77,20', ['tod', 'zeit', 'charakter']),

  // ——— Musonius Rufus ———
  q('mus-1', 'musonius', 'Tust du etwas Gutes mit Mühe, vergeht die Mühe, das Gute bleibt. Tust du etwas Schändliches mit Vergnügen, vergeht das Vergnügen, das Schändliche bleibt.', 'Fragment 51 (bei Gellius XVI 1)', ['disziplin', 'charakter', 'motivation']),
  q('mus-2', 'musonius', 'Die Tugend ist nicht nur Wissen, sondern Übung. Wie der Arzt und der Musiker muss auch der, der gut werden will, nicht nur lernen, sondern sich eifrig üben.', 'Lehrvortrag 6', ['disziplin', 'lernen']),
  q('mus-3', 'musonius', 'Beleidigungen nicht gerichtlich zu verfolgen, sondern mit Gelassenheit zu ertragen, steht dem großherzigen Menschen an.', 'Lehrvortrag 10', ['kritik', 'wut', 'charakter']),
  q('mus-4', 'musonius', 'Wer nicht bereit ist, sich an ein einfaches Leben zu gewöhnen, wird die Launen des Glücks schwer ertragen.', 'Nach Lehrvortrag 18–20', ['bescheidenheit', 'geld', 'schicksal']),
  q('mus-5', 'musonius', 'Wir werden ohne Philosophie nicht gut leben können – denn gut leben heißt, sich selbst zu beherrschen.', 'Nach Lehrvortrag 16', ['disziplin', 'charakter']),
  q('mus-6', 'musonius', 'Die Verbannung nimmt dir weder Vernunft noch Tugend. Wo immer ein guter Mensch ist, da ist seine Heimat.', 'Nach Lehrvortrag 9 (Über die Verbannung)', ['verlust', 'veraenderung', 'einsamkeit']),

  // ——— Epiktet ———
  q('epi-1', 'epiktet', 'Von den Dingen stehen die einen in unserer Macht, die anderen nicht. In unserer Macht sind unser Urteil, unser Wollen, unser Begehren und Meiden – kurz: alles, was unser eigenes Werk ist.', 'Handbüchlein 1', ['kontrolle', 'angst', 'stress']),
  q('epi-2', 'epiktet', 'Nicht die Dinge beunruhigen die Menschen, sondern ihre Meinungen über die Dinge.', 'Handbüchlein 5', ['urteil', 'angst', 'stress']),
  q('epi-3', 'epiktet', 'Verlange nicht, dass die Dinge geschehen, wie du willst, sondern wolle, dass sie geschehen, wie sie geschehen – und es wird dir gut gehen.', 'Handbüchlein 8', ['kontrolle', 'schicksal', 'glueck']),
  q('epi-4', 'epiktet', 'Sag nie von einer Sache: „Ich habe sie verloren“, sondern: „Ich habe sie zurückgegeben.“', 'Handbüchlein 11', ['verlust', 'tod', 'geld']),
  q('epi-5', 'epiktet', 'Nicht wer dich beschimpft oder schlägt, kränkt dich, sondern deine Meinung, dass dies kränkend sei. Wenn dich also jemand reizt, wisse: Dein eigenes Urteil hat dich gereizt.', 'Handbüchlein 20', ['wut', 'kritik', 'urteil']),
  q('epi-6', 'epiktet', 'Wenn dir jemand erzählt, ein anderer rede schlecht über dich, verteidige dich nicht, sondern sag: „Er kannte wohl meine übrigen Fehler nicht, sonst hätte er nicht nur diese genannt.“', 'Handbüchlein 33,9', ['kritik', 'menschen', 'bescheidenheit']),
  q('epi-7', 'epiktet', 'Willst du Fortschritte machen, so nimm es hin, in äußeren Dingen für töricht und einfältig gehalten zu werden.', 'Handbüchlein 13', ['kritik', 'lernen', 'veraenderung']),
  q('epi-8', 'epiktet', 'Wie lange willst du noch warten, bis du dich des Besten für würdig hältst?', 'Handbüchlein 51', ['motivation', 'disziplin', 'zeit']),
  q('epi-9', 'epiktet', 'Krankheit ist ein Hindernis für den Körper, nicht aber für den Willen – es sei denn, der Wille selbst will es.', 'Handbüchlein 9', ['krankheit', 'kontrolle']),
  q('epi-10', 'epiktet', 'Nichts Großes entsteht plötzlich, nicht einmal die Traube oder die Feige. Sagst du mir jetzt: „Ich will eine Feige“, so antworte ich: „Das braucht Zeit.“', 'Lehrgespräche I 15,7', ['disziplin', 'lernen', 'motivation']),
  q('epi-11', 'epiktet', 'Jede Fähigkeit wird durch die entsprechenden Handlungen erhalten und gestärkt. Willst du ein guter Leser sein, so lies; willst du ein guter Schreiber sein, so schreibe.', 'Lehrgespräche II 18,1–2', ['disziplin', 'lernen']),
  q('epi-12', 'epiktet', 'Schwierigkeiten zeigen, wer ein Mensch ist.', 'Lehrgespräche I 24,1', ['rueckschlag', 'charakter', 'stress']),
  q('epi-13', 'epiktet', 'Jedes Ding hat zwei Henkel: an einem lässt es sich tragen, am anderen nicht.', 'Handbüchlein 43', ['urteil', 'menschen', 'wut']),
  q('epi-14', 'epiktet', 'Denk daran: Du bist Schauspieler in einem Stück, dessen Rolle ein anderer bestimmt. Deine Sache ist es, die zugewiesene Rolle gut zu spielen; sie auszuwählen, ist Sache eines anderen.', 'Handbüchlein 17', ['schicksal', 'kontrolle', 'charakter']),
  q('epi-15', 'epiktet', 'Kein Mensch ist frei, der nicht Herr über sich selbst ist.', 'Fragment 35 (bei Stobaios)', ['disziplin', 'kontrolle']),
  q('epi-16', 'epiktet', 'Wenn du etwas Liebes küsst, dein Kind oder deinen Partner, dann sag dir, dass du einen Menschen küsst. Stirbt er, wirst du nicht fassungslos sein.', 'Handbüchlein 3', ['verlust', 'tod', 'freundschaft']),
  q('epi-17', 'epiktet', 'Zuerst sag dir, wer du sein willst; dann tu, was du zu tun hast.', 'Lehrgespräche III 23,1', ['motivation', 'charakter', 'disziplin']),
  q('epi-18', 'epiktet', 'Es ist unmöglich, dass jemand lernt, was er schon zu wissen glaubt.', 'Lehrgespräche II 17,1', ['lernen', 'bescheidenheit']),
  q('epi-19', 'epiktet', 'Reichtum besteht nicht darin, viel zu besitzen, sondern wenige Bedürfnisse zu haben.', 'Nach Fragment 25 und Handbüchlein 44', ['geld', 'bescheidenheit', 'glueck']),
  q('epi-20', 'epiktet', 'Erkläre nicht deine Philosophie, sondern verkörpere sie. Sprich beim Essen nicht darüber, wie man essen soll, sondern iss, wie man soll.', 'Handbüchlein 46', ['charakter', 'reden', 'disziplin']),
  q('epi-21', 'epiktet', 'Wer an Dingen hängt, die nicht in seiner Macht sind, wird zwangsläufig ängstlich sein.', 'Lehrgespräche II 13,1', ['angst', 'kontrolle', 'stress']),
  q('epi-23', 'epiktet', 'Wenn du etwas beginnst, überlege, was vorausgeht und was folgt – und dann erst beginne.', 'Handbüchlein 29', ['disziplin', 'veraenderung', 'motivation']),
  q('epi-24', 'epiktet', 'Das Glück und die Freiheit beginnen mit einer klaren Einsicht: Manche Dinge liegen in unserer Macht, andere nicht.', 'Nach Handbüchlein 1', ['kontrolle', 'glueck']),
  q('epi-25', 'epiktet', 'Du wirst unbesiegbar sein, wenn du dich auf keinen Kampf einlässt, bei dem der Sieg nicht in deiner Macht steht.', 'Handbüchlein 19', ['kontrolle', 'rueckschlag', 'stress']),

  // ——— Marc Aurel ———
  q('mar-1', 'marcaurel', 'Sag dir am Morgen: Heute werde ich einem Aufdringlichen, Undankbaren, Übermütigen, Hinterlistigen, Neidischen, Ungeselligen begegnen. Nichts davon kann mir schaden – denn niemand kann mich in Schlechtes verwickeln.', 'Selbstbetrachtungen II 1', ['menschen', 'wut', 'kritik']),
  q('mar-2', 'marcaurel', 'Die Dinge selbst berühren die Seele nicht. Die Beunruhigungen kommen allein aus der Meinung in unserem Inneren.', 'Selbstbetrachtungen IV 3', ['urteil', 'angst', 'stress']),
  q('mar-3', 'marcaurel', 'Nimm die Meinung weg, und „Mir ist Unrecht geschehen“ ist weggenommen. Nimm „Mir ist Unrecht geschehen“ weg, und das Unrecht ist weggenommen.', 'Selbstbetrachtungen IV 7', ['urteil', 'kritik', 'wut']),
  q('mar-4', 'marcaurel', 'Sei wie der Felsvorsprung, an dem sich unaufhörlich die Wellen brechen: Er steht fest, und um ihn legt sich das Wogen des Wassers.', 'Selbstbetrachtungen IV 49', ['stress', 'rueckschlag', 'charakter']),
  q('mar-5', 'marcaurel', 'Wenn du morgens ungern aufstehst, halte dir vor: Ich erwache, um das Werk eines Menschen zu tun.', 'Selbstbetrachtungen V 1', ['motivation', 'disziplin']),
  q('mar-6', 'marcaurel', 'Wie deine häufigen Gedanken sind, so wird auch deine Gesinnung sein. Denn die Seele wird von den Gedanken gefärbt.', 'Selbstbetrachtungen V 16', ['urteil', 'charakter', 'veraenderung']),
  q('mar-7', 'marcaurel', 'Das Hindernis für das Handeln fördert das Handeln. Was im Weg steht, wird zum Weg.', 'Selbstbetrachtungen V 20', ['rueckschlag', 'motivation', 'veraenderung']),
  q('mar-8', 'marcaurel', 'Die beste Art, sich zu wehren, ist, nicht so zu werden wie der, der dir Unrecht getan hat.', 'Selbstbetrachtungen VI 6', ['wut', 'kritik', 'menschen']),
  q('mar-9', 'marcaurel', 'Lass dich durch die Zukunft nicht beunruhigen. Du wirst ihr, wenn es nötig ist, mit derselben Vernunft begegnen, die du jetzt für die Gegenwart gebrauchst.', 'Selbstbetrachtungen VII 8', ['angst', 'gegenwart', 'stress']),
  q('mar-10', 'marcaurel', 'Betrübt dich etwas Äußeres, so ist es nicht dieses, das dich belastet, sondern dein Urteil darüber. Und dieses Urteil auszulöschen, liegt bei dir.', 'Selbstbetrachtungen VIII 47', ['urteil', 'kontrolle', 'stress']),
  q('mar-11', 'marcaurel', 'Rede nicht länger darüber, wie ein guter Mensch sein soll – sei einer.', 'Selbstbetrachtungen X 16', ['charakter', 'motivation', 'reden']),
  q('mar-12', 'marcaurel', 'Jeder liebt sich selbst mehr als alle anderen – und legt doch auf die eigene Meinung über sich weniger Wert als auf die der anderen.', 'Selbstbetrachtungen XII 4', ['kritik', 'urteil', 'menschen']),
  q('mar-13', 'marcaurel', 'Du könntest jetzt gleich aus dem Leben scheiden. Danach richte jedes Tun, Reden und Denken.', 'Selbstbetrachtungen II 11', ['tod', 'gegenwart', 'charakter']),
  q('mar-14', 'marcaurel', 'Jeder verliert nur den gegenwärtigen Augenblick – denn nur ihn besitzt er. Was man nicht hat, kann man nicht verlieren.', 'Selbstbetrachtungen II 14', ['gegenwart', 'verlust', 'tod']),
  q('mar-15', 'marcaurel', 'Lebe nicht, als hättest du tausend Jahre vor dir. Das Unvermeidliche schwebt über dir. Solange du lebst, solange es möglich ist: Werde gut.', 'Selbstbetrachtungen IV 17', ['tod', 'zeit', 'motivation']),
  q('mar-16', 'marcaurel', 'Kann mir jemand überzeugend zeigen, dass ich falsch denke oder handle, so will ich mich gern ändern. Denn ich suche die Wahrheit, durch die noch nie jemand geschädigt wurde.', 'Selbstbetrachtungen VI 21', ['kritik', 'lernen', 'bescheidenheit']),
  q('mar-17', 'marcaurel', 'Grabe nach innen. Innen ist die Quelle des Guten, und sie kann immer sprudeln, wenn du immer gräbst.', 'Selbstbetrachtungen VII 59', ['charakter', 'glueck', 'einsamkeit']),
  q('mar-18', 'marcaurel', 'Wie viel schmerzlicher sind die Folgen des Zorns als die Dinge, über die wir zürnen.', 'Selbstbetrachtungen XI 18', ['wut']),
  q('mar-19', 'marcaurel', 'Die Menschen sind füreinander da. Also belehre sie – oder ertrage sie.', 'Selbstbetrachtungen VIII 59', ['menschen', 'wut', 'kritik']),
  q('mar-20', 'marcaurel', 'Nirgendwohin kann sich ein Mensch ruhiger und ungestörter zurückziehen als in seine eigene Seele.', 'Selbstbetrachtungen IV 3', ['stress', 'einsamkeit', 'glueck']),
  q('mar-21', 'marcaurel', 'Bedenke, wie lange du das schon aufschiebst.', 'Selbstbetrachtungen II 4', ['motivation', 'zeit', 'disziplin']),
  q('mar-22', 'marcaurel', 'Du hast keine Zeit zum Lesen. Aber du hast Zeit, Übermut zu zügeln, Lust und Schmerz zu überwinden, über den Ruhm hinwegzusehen und dich nicht über Undankbare zu ärgern.', 'Selbstbetrachtungen VIII 8', ['zeit', 'disziplin', 'wut']),
  q('mar-23', 'marcaurel', 'Alles ist Meinung – und die Meinung liegt bei dir. Nimm sie weg, wann du willst, und wie ein Schiff, das um das Kap gebogen ist, findest du Ruhe und eine windstille Bucht.', 'Selbstbetrachtungen XII 22', ['urteil', 'kontrolle', 'stress']),
  q('mar-24', 'marcaurel', 'Hoffe nicht auf Platons Staat, sondern sei zufrieden, wenn auch nur das Geringste vorankommt.', 'Selbstbetrachtungen IX 29', ['motivation', 'rueckschlag', 'bescheidenheit']),
  q('mar-25', 'marcaurel', 'Die Zeit ist ein Fluss aus Ereignissen, ein reißender Strom. Kaum ist etwas erschienen, ist es schon fortgerissen, und schon treibt ein anderes heran.', 'Selbstbetrachtungen IV 43', ['zeit', 'veraenderung', 'verlust']),
  q('mar-26', 'marcaurel', 'Wenn dir etwas schwerfällt, so glaube nicht, es sei für Menschen unmöglich. Was aber menschenmöglich ist, das halte auch für dich erreichbar.', 'Selbstbetrachtungen VI 19', ['motivation', 'rueckschlag']),
  q('mar-27', 'marcaurel', 'Es ist dem Menschen eigen, auch die zu lieben, die ihn kränken.', 'Selbstbetrachtungen VII 22', ['menschen', 'kritik', 'wut']),
  q('mar-28', 'marcaurel', 'Alles, was geschieht, geschieht so, dass du es von Natur aus ertragen kannst – oder nicht. Kannst du es ertragen, so murre nicht. Kannst du es nicht, so murre auch nicht: Es wird dich aufzehren und selbst vergehen.', 'Selbstbetrachtungen X 3', ['stress', 'krankheit', 'schicksal']),
  q('mar-29', 'marcaurel', 'Das ist die Vollkommenheit des Charakters: jeden Tag zu leben wie den letzten, ohne Hast, ohne Trägheit, ohne Verstellung.', 'Selbstbetrachtungen VII 69', ['gegenwart', 'charakter', 'tod']),
  q('mar-30', 'marcaurel', 'Verschwende den Rest deines Lebens nicht mit Gedanken über andere, wenn sie nicht dem Gemeinwohl dienen.', 'Selbstbetrachtungen III 4', ['kritik', 'menschen', 'zeit']),
  q('mar-31', 'marcaurel', 'Schmerz ist entweder für den Körper ein Übel – dann soll der Körper es sagen – oder für die Seele. Die Seele aber kann ihre Heiterkeit bewahren und ihn nicht für ein Übel halten.', 'Selbstbetrachtungen VIII 28', ['krankheit', 'urteil', 'kontrolle']),
  q('mar-32', 'marcaurel', 'Was dem Bienenstock nicht nützt, nützt auch der Biene nicht.', 'Selbstbetrachtungen VI 54', ['menschen', 'charakter']),
  q('mar-33', 'marcaurel', 'Denke an das Ganze der Zeit, von der dir ein winziger Teil zugemessen ist – und an das Ganze des Schicksals, von dem du welch kleiner Teil bist.', 'Selbstbetrachtungen V 24', ['zeit', 'schicksal', 'bescheidenheit']),
  q('mar-34', 'marcaurel', 'Beginne den Morgen mit dem Gedanken: Ich werde heute Undankbarkeit begegnen – und doch bin ich dafür geschaffen, mit anderen zusammenzuwirken wie die Füße, die Hände, die Augenlider.', 'Nach Selbstbetrachtungen II 1', ['menschen', 'motivation']),
  q('mar-35', 'marcaurel', 'Wirf das Urteil weg, und du bist gerettet. Wer hindert dich denn, es wegzuwerfen?', 'Selbstbetrachtungen XII 25', ['urteil', 'kontrolle', 'stress']),
  q('mar-36', 'marcaurel', 'Der Verlust ist nichts anderes als Verwandlung. Und an Verwandlung hat die Natur des Ganzen ihre Freude.', 'Selbstbetrachtungen IX 35', ['verlust', 'veraenderung', 'tod']),
  q('mar-37', 'marcaurel', 'Fürchtest du dich vor der Veränderung? Was aber kann ohne Veränderung entstehen?', 'Selbstbetrachtungen VII 18', ['veraenderung', 'angst']),
  q('mar-38', 'marcaurel', 'Wenn du dich über die Schamlosigkeit eines Menschen ärgerst, frage dich sofort: Ist es möglich, dass es keine Schamlosen in der Welt gibt? Nein. Verlange also nicht das Unmögliche.', 'Selbstbetrachtungen IX 42', ['wut', 'menschen', 'kontrolle']),
  q('mar-39', 'marcaurel', 'Das Glück deines Lebens hängt von der Beschaffenheit deiner Gedanken ab.', 'Nach Selbstbetrachtungen V 16', ['glueck', 'urteil']),
  q('mar-41', 'marcaurel', 'Wenn dich der Fehler eines anderen ärgert, wende dich sofort dir selbst zu und frage, worin du ähnlich fehlst.', 'Selbstbetrachtungen X 30', ['wut', 'kritik', 'menschen']),
  q('mar-40', 'marcaurel', 'Wie wenig braucht es für ein glückliches Leben.', 'Selbstbetrachtungen VII 67', ['glueck', 'bescheidenheit', 'geld']),

  // ——— Heraklit ———
  q('her-1', 'heraklit', 'Man kann nicht zweimal in denselben Fluss steigen.', 'Fragment B 91 (nach Platon, Kratylos 402a)', ['veraenderung', 'zeit', 'gegenwart']),
  q('her-2', 'heraklit', 'Sein Charakter ist dem Menschen sein Schicksal.', 'Fragment B 119', ['charakter', 'schicksal']),
  q('her-3', 'heraklit', 'Der Weg hinauf und hinab ist ein und derselbe.', 'Fragment B 60', ['urteil', 'veraenderung', 'rueckschlag']),
  q('her-4', 'heraklit', 'Vielwisserei lehrt nicht, Verstand zu haben.', 'Fragment B 40', ['lernen', 'bescheidenheit']),
  q('her-5', 'heraklit', 'Krankheit macht die Gesundheit angenehm, Hunger die Sättigung, Mühe die Ruhe.', 'Fragment B 111', ['krankheit', 'glueck', 'urteil']),

  // ——— Sokrates ———
  q('sok-1', 'sokrates', 'Ein Leben ohne Selbstprüfung ist nicht lebenswert.', 'Platon, Apologie 38a', ['charakter', 'lernen', 'disziplin']),
  q('sok-2', 'sokrates', 'Was ich nicht weiß, glaube ich auch nicht zu wissen – um diese Kleinigkeit bin ich weiser als die anderen.', 'Nach Platon, Apologie 21d', ['lernen', 'bescheidenheit']),
  q('sok-3', 'sokrates', 'Unrecht tun ist schlimmer als Unrecht leiden.', 'Platon, Gorgias 469c', ['charakter', 'wut', 'kritik']),
  q('sok-4', 'sokrates', 'Den Tod fürchten heißt nichts anderes, als sich weise dünken, ohne es zu sein. Niemand weiß, ob er nicht das größte aller Güter ist.', 'Platon, Apologie 29a', ['tod', 'angst', 'urteil']),
  q('sok-5', 'sokrates', 'Einem guten Menschen kann kein Übel widerfahren, weder im Leben noch im Tod.', 'Platon, Apologie 41d', ['charakter', 'tod', 'angst']),
  q('sok-6', 'sokrates', 'Wie vieles gibt es doch, was ich nicht brauche!', 'Beim Gang über den Markt, nach Diogenes Laertios II 25', ['bescheidenheit', 'geld', 'glueck']),

  // ——— Platon ———
  q('pla-1', 'platon', 'Der Anfang ist die Hälfte des Ganzen.', 'Gesetze VI 753e', ['motivation', 'disziplin']),
  q('pla-2', 'platon', 'Sich selbst zu besiegen ist der erste und beste aller Siege.', 'Gesetze I 626e', ['disziplin', 'charakter']),
  q('pla-3', 'platon', 'Das Staunen ist der Anfang der Philosophie.', 'Theaitetos 155d', ['lernen', 'glueck']),
  q('pla-4', 'platon', 'Die Gefangenen in der Höhle halten die Schatten an der Wand für die Wirklichkeit – bis einer sich umdreht und ins Licht geht.', 'Nach Politeia VII 514a–517a (Höhlengleichnis)', ['urteil', 'lernen', 'veraenderung']),
  q('pla-5', 'platon', 'Niemand ist freiwillig schlecht.', 'Timaios 86d', ['menschen', 'wut', 'urteil']),

  // ——— Aristoteles ———
  q('ari-1', 'aristoteles', 'Gerecht werden wir, indem wir gerecht handeln, besonnen, indem wir besonnen handeln, tapfer, indem wir tapfer handeln.', 'Nikomachische Ethik II 1, 1103b', ['disziplin', 'charakter', 'lernen']),
  q('ari-2', 'aristoteles', 'Eine Schwalbe macht noch keinen Frühling, und auch nicht ein einziger Tag. So macht auch ein Tag oder eine kurze Zeit niemanden glücklich.', 'Nikomachische Ethik I 6, 1098a', ['glueck', 'disziplin', 'zeit']),
  q('ari-3', 'aristoteles', 'Zornig werden kann jeder, das ist leicht. Aber auf den Richtigen, im richtigen Maß, zur richtigen Zeit und auf die richtige Weise – das ist nicht leicht.', 'Nach Nikomachische Ethik II 9, 1109a', ['wut', 'charakter', 'menschen']),
  q('ari-4', 'aristoteles', 'Ein Freund ist eine Seele, die in zwei Körpern wohnt.', 'Diogenes Laertios V 20', ['freundschaft', 'einsamkeit']),
  q('ari-5', 'aristoteles', 'Alle Menschen streben von Natur aus nach Wissen.', 'Metaphysik I 1, 980a', ['lernen', 'motivation']),
  q('ari-6', 'aristoteles', 'Der Mensch ist von Natur aus ein Gemeinschaftswesen.', 'Politik I 2, 1253a', ['menschen', 'einsamkeit', 'freundschaft']),
  q('ari-7', 'aristoteles', 'Die Wurzeln der Bildung sind bitter, ihre Früchte aber süß.', 'Diogenes Laertios V 18', ['lernen', 'disziplin', 'motivation']),
  q('ari-8', 'aristoteles', 'Ohne Freunde möchte niemand leben, auch wenn er alle übrigen Güter besäße.', 'Nikomachische Ethik VIII 1, 1155a', ['freundschaft', 'einsamkeit', 'geld']),

  // ——— Diogenes ———
  q('dio-1', 'diogenes', 'Geh mir ein wenig aus der Sonne.', 'Zu Alexander dem Großen, Diogenes Laertios VI 38; Plutarch, Alexander 14', ['bescheidenheit', 'geld', 'kontrolle']),
  q('dio-2', 'diogenes', 'Ein Kind hat mich in Genügsamkeit übertroffen.', 'Als er ein Kind aus den Händen trinken sah und seinen Becher wegwarf, Diogenes Laertios VI 37', ['bescheidenheit', 'lernen', 'geld']),
  q('dio-3', 'diogenes', 'Ich bin ein Bürger der Welt.', 'Diogenes Laertios VI 63', ['menschen', 'einsamkeit', 'veraenderung']),
  q('dio-4', 'diogenes', 'Ich suche einen Menschen.', 'Mit der Laterne am hellen Tag, Diogenes Laertios VI 41', ['menschen', 'charakter']),

  // ——— Epikur ———
  q('epk-1', 'epikur', 'Der Tod geht uns nichts an. Solange wir sind, ist der Tod nicht da; und wenn der Tod da ist, sind wir nicht mehr.', 'Brief an Menoikeus 125', ['tod', 'angst']),
  q('epk-2', 'epikur', 'Wem das Genügende zu wenig ist, dem ist nichts genug.', 'Vatikanische Spruchsammlung 68', ['geld', 'bescheidenheit', 'glueck']),
  q('epk-3', 'epikur', 'Von allem, was die Weisheit für ein glückliches Leben bereithält, ist das weitaus Größte die Freundschaft.', 'Hauptlehrsätze 27', ['freundschaft', 'glueck', 'einsamkeit']),
  q('epk-4', 'epikur', 'Willst du jemanden reich machen, so gib ihm nicht mehr Geld, sondern nimm ihm etwas von seinen Begierden.', 'Fragment 135 (bei Stobaios)', ['geld', 'bescheidenheit']),
  q('epk-5', 'epikur', 'Verdirb dir das Gegenwärtige nicht durch das Verlangen nach dem, was nicht da ist.', 'Vatikanische Spruchsammlung 35', ['gegenwart', 'glueck', 'bescheidenheit']),
  q('epk-6', 'epikur', 'Niemand soll zögern, zu philosophieren, solange er jung ist, noch darin ermüden, wenn er alt ist. Denn für die Gesundheit der Seele ist niemand zu jung und niemand zu alt.', 'Brief an Menoikeus 122', ['lernen', 'zeit', 'motivation']),

  // ——— Laozi ———
  q('lao-1', 'laozi', 'Eine Reise von tausend Meilen beginnt unter deinen Füßen.', 'Daodejing 64', ['motivation', 'disziplin', 'veraenderung']),
  q('lao-2', 'laozi', 'Wer andere kennt, ist klug. Wer sich selbst kennt, ist erleuchtet. Wer andere besiegt, hat Kraft. Wer sich selbst besiegt, ist stark.', 'Daodejing 33', ['charakter', 'disziplin']),
  q('lao-3', 'laozi', 'Wer weiß, dass er genug hat, ist reich.', 'Daodejing 33', ['geld', 'bescheidenheit', 'glueck']),
  q('lao-4', 'laozi', 'Nichts auf der Welt ist weicher und schwächer als das Wasser. Doch um Hartes und Starkes zu bezwingen, kommt ihm nichts gleich.', 'Daodejing 78', ['rueckschlag', 'stress', 'kontrolle']),
  q('lao-5', 'laozi', 'Wer weiß, redet nicht. Wer redet, weiß nicht.', 'Daodejing 56', ['reden', 'bescheidenheit']),
  q('lao-6', 'laozi', 'Wer auf Zehenspitzen steht, steht nicht fest. Wer sich selbst zur Schau stellt, leuchtet nicht.', 'Daodejing 24', ['bescheidenheit', 'kritik', 'stress']),

  // ——— Zhuangzi ———
  q('zhu-1', 'zhuangzi', 'Einst träumte ich, ein Schmetterling zu sein. Nun weiß ich nicht: Bin ich ein Mensch, der träumte, ein Schmetterling zu sein – oder ein Schmetterling, der träumt, ein Mensch zu sein?', 'Nach Zhuangzi 2', ['urteil', 'veraenderung']),
  q('zhu-2', 'zhuangzi', 'Mit dem Frosch im Brunnen kann man nicht über das Meer sprechen.', 'Zhuangzi 17', ['lernen', 'bescheidenheit', 'urteil']),
  q('zhu-3', 'zhuangzi', 'Alle kennen den Nutzen des Nützlichen, aber niemand kennt den Nutzen des Nutzlosen.', 'Zhuangzi 4', ['urteil', 'stress', 'glueck']),

  // ——— Konfuzius ———
  q('kon-1', 'konfuzius', 'Was du selbst nicht wünschst, das tu auch anderen nicht an.', 'Gespräche XV 24', ['menschen', 'charakter']),
  q('kon-2', 'konfuzius', 'Lernen ohne zu denken ist vergeblich. Denken ohne zu lernen ist gefährlich.', 'Gespräche II 15', ['lernen']),
  q('kon-3', 'konfuzius', 'Einen Fehler machen und ihn nicht verbessern – das erst heißt, einen Fehler machen.', 'Gespräche XV 30', ['rueckschlag', 'lernen', 'charakter']),
  q('kon-4', 'konfuzius', 'Siehst du einen Tüchtigen, so strebe ihm nach. Siehst du einen Untüchtigen, so prüfe dich selbst.', 'Gespräche IV 17', ['menschen', 'kritik', 'charakter']),
  q('kon-5', 'konfuzius', 'Wissen, was man weiß, und wissen, was man nicht weiß – das ist Wissen.', 'Gespräche II 17', ['lernen', 'bescheidenheit']),
  q('kon-6', 'konfuzius', 'Der Edle stellt Anforderungen an sich selbst, der Gemeine an die anderen.', 'Gespräche XV 21', ['charakter', 'kritik', 'menschen']),

  // ——— Buddha ———
  q('bud-1', 'buddha', 'Alles, was wir sind, entspringt unseren Gedanken. Mit unseren Gedanken formen wir die Welt.', 'Nach Dhammapada 1–2', ['urteil', 'charakter', 'glueck']),
  q('bud-2', 'buddha', 'Hass wird niemals durch Hass besiegt, sondern allein durch Nicht-Hass. Das ist ein ewiges Gesetz.', 'Dhammapada 5', ['wut', 'menschen']),
  q('bud-3', 'buddha', 'Wer tausendmal tausend Feinde in der Schlacht besiegt, ist nicht so groß wie der, der sich selbst besiegt.', 'Dhammapada 103', ['disziplin', 'charakter']),
  q('bud-4', 'buddha', 'Wie ein fester Fels nicht vom Wind bewegt wird, so bleiben die Weisen unbewegt von Lob und Tadel.', 'Dhammapada 81', ['kritik', 'stress', 'charakter']),
  q('bud-5', 'buddha', 'Gesundheit ist das höchste Gut, Zufriedenheit der größte Reichtum.', 'Dhammapada 204', ['glueck', 'krankheit', 'geld']),
  q('bud-6', 'buddha', 'Vergänglich sind alle Dinge. Strebt unermüdlich.', 'Letzte Worte, Mahaparinibbana-Sutta (DN 16)', ['tod', 'veraenderung', 'disziplin']),

  // ——— Montaigne ———
  q('mon-1', 'montaigne', 'Philosophieren heißt sterben lernen.', 'Essais I 20', ['tod', 'lernen', 'angst']),
  q('mon-2', 'montaigne', 'Das Größte auf der Welt ist, zu wissen, wie man sich selbst gehört.', 'Essais I 39', ['einsamkeit', 'kontrolle', 'glueck']),
  q('mon-3', 'montaigne', 'Was weiß ich?', 'Essais II 12 (Wahlspruch Montaignes)', ['lernen', 'bescheidenheit', 'urteil']),
  q('mon-4', 'montaigne', 'Wenn man mich drängt zu sagen, warum ich ihn liebte, fühle ich, dass es sich nur so ausdrücken lässt: Weil er es war, weil ich es war.', 'Essais I 28 (über seinen Freund La Boétie)', ['freundschaft', 'verlust']),
  q('mon-5', 'montaigne', 'Wir sind alle aus Flicken und Fetzen gemacht, so formlos und bunt zusammengesetzt, dass jedes Stück jeden Augenblick sein eigenes Spiel treibt.', 'Essais II 1', ['urteil', 'menschen', 'bescheidenheit']),

  // ——— Descartes ———
  q('des-1', 'descartes', 'Ich denke, also bin ich.', 'Abhandlung über die Methode IV', ['urteil', 'lernen']),
  q('des-2', 'descartes', 'Meine dritte Maxime war, eher mich selbst zu besiegen als das Schicksal, und eher meine Wünsche zu ändern als die Ordnung der Welt.', 'Abhandlung über die Methode III', ['kontrolle', 'schicksal', 'bescheidenheit']),
  q('des-3', 'descartes', 'Um die Wahrheit zu erforschen, muss man einmal im Leben an allem zweifeln, soweit das möglich ist.', 'Prinzipien der Philosophie I 1', ['lernen', 'urteil', 'veraenderung']),

  // ——— Pascal ———
  q('pas-1', 'pascal', 'Das ganze Unglück der Menschen rührt allein daher, dass sie nicht ruhig in einem Zimmer bleiben können.', 'Gedanken 139 (Brunschvicg)', ['stress', 'einsamkeit', 'gegenwart']),
  q('pas-2', 'pascal', 'Das Herz hat seine Gründe, die die Vernunft nicht kennt.', 'Gedanken 277 (Brunschvicg)', ['freundschaft', 'urteil']),
  q('pas-3', 'pascal', 'Der Mensch ist nur ein Schilfrohr, das schwächste der Natur – aber ein denkendes Schilfrohr.', 'Gedanken 347 (Brunschvicg)', ['bescheidenheit', 'charakter']),
  q('pas-4', 'pascal', 'Wir denken fast nie an die Gegenwart. So leben wir nie, sondern hoffen zu leben.', 'Gedanken 172 (Brunschvicg)', ['gegenwart', 'zeit', 'angst']),
  q('pas-5', 'pascal', 'Ich habe diesen Brief nur deshalb so lang gemacht, weil ich keine Zeit hatte, ihn kürzer zu fassen.', 'Briefe in die Provinz XVI', ['reden', 'zeit', 'disziplin']),

  // ——— Spinoza ———
  q('spi-1', 'spinoza', 'Nicht lachen, nicht beklagen, nicht verabscheuen, sondern verstehen.', 'Politischer Traktat I 4', ['urteil', 'wut', 'menschen']),
  q('spi-2', 'spinoza', 'Ein Affekt, der ein Leiden ist, hört auf, ein Leiden zu sein, sobald wir eine klare und deutliche Vorstellung von ihm bilden.', 'Ethik V, Lehrsatz 3', ['urteil', 'stress', 'angst']),
  q('spi-3', 'spinoza', 'Alles Vortreffliche ist ebenso schwierig wie selten.', 'Ethik V, Lehrsatz 42, Anmerkung', ['disziplin', 'motivation', 'rueckschlag']),
  q('spi-4', 'spinoza', 'Der freie Mensch denkt an nichts weniger als an den Tod; seine Weisheit ist ein Nachdenken nicht über den Tod, sondern über das Leben.', 'Ethik IV, Lehrsatz 67', ['tod', 'gegenwart', 'angst']),

  // ——— Voltaire ———
  q('vol-1', 'voltaire', 'Wir müssen unseren Garten bestellen.', 'Candide, Schluss', ['gegenwart', 'disziplin', 'kontrolle']),
  q('vol-2', 'voltaire', 'Das Bessere ist der Feind des Guten.', 'La Bégueule (1772)', ['stress', 'bescheidenheit', 'motivation']),

  // ——— Rousseau ———
  q('rou-1', 'rousseau', 'Der Mensch ist frei geboren, und überall liegt er in Ketten.', 'Vom Gesellschaftsvertrag I 1', ['kontrolle', 'veraenderung']),

  // ——— Kant ———
  q('kan-1', 'kant', 'Habe Mut, dich deines eigenen Verstandes zu bedienen!', 'Beantwortung der Frage: Was ist Aufklärung? (1784)', ['motivation', 'lernen', 'kritik']),
  q('kan-2', 'kant', 'Zwei Dinge erfüllen das Gemüt mit immer neuer und zunehmender Bewunderung: der bestirnte Himmel über mir und das moralische Gesetz in mir.', 'Kritik der praktischen Vernunft, Beschluss', ['charakter', 'glueck', 'bescheidenheit']),
  q('kan-3', 'kant', 'Handle so, dass du die Menschheit, sowohl in deiner Person als in der Person eines jeden anderen, jederzeit zugleich als Zweck, niemals bloß als Mittel brauchst.', 'Grundlegung zur Metaphysik der Sitten', ['menschen', 'charakter']),
  q('kan-4', 'kant', 'Aus so krummem Holze, als woraus der Mensch gemacht ist, kann nichts ganz Gerades gezimmert werden.', 'Idee zu einer allgemeinen Geschichte in weltbürgerlicher Absicht, 6. Satz', ['menschen', 'bescheidenheit', 'rueckschlag']),
  q('kan-5', 'kant', 'Faulheit und Feigheit sind die Ursachen, warum ein so großer Teil der Menschen gerne zeitlebens unmündig bleibt.', 'Beantwortung der Frage: Was ist Aufklärung? (1784)', ['disziplin', 'angst', 'veraenderung']),

  // ——— Emerson ———
  q('eme-1', 'emerson', 'Nichts kann dir Frieden bringen als du selbst.', 'Self-Reliance (1841)', ['glueck', 'kontrolle', 'stress']),
  q('eme-2', 'emerson', 'Vertraue dir selbst: Jedes Herz schwingt mit dieser eisernen Saite.', 'Self-Reliance (1841)', ['motivation', 'charakter', 'kritik']),
  q('eme-3', 'emerson', 'Eine törichte Beständigkeit ist das Gespenst kleiner Geister.', 'Self-Reliance (1841)', ['veraenderung', 'kritik', 'urteil']),
  q('eme-4', 'emerson', 'Beende jeden Tag und sei fertig damit. Du hast getan, was du konntest. Gewiss haben sich Fehler und Torheiten eingeschlichen – vergiss sie, so schnell du kannst. Morgen ist ein neuer Tag.', 'Brief an seine Tochter Ellen', ['rueckschlag', 'gegenwart', 'stress']),

  // ——— Thoreau ———
  q('tho-1', 'thoreau', 'Die meisten Menschen führen ein Leben stiller Verzweiflung.', 'Walden, Kap. 1', ['glueck', 'stress', 'veraenderung']),
  q('tho-2', 'thoreau', 'Ich ging in die Wälder, weil ich bewusst leben wollte – um mich nur den wesentlichen Tatsachen des Lebens zu stellen.', 'Walden, Kap. 2', ['gegenwart', 'bescheidenheit', 'glueck']),
  q('tho-3', 'thoreau', 'Ein Mensch ist reich im Verhältnis zu der Zahl der Dinge, die er liegen lassen kann.', 'Walden, Kap. 2', ['geld', 'bescheidenheit']),
  q('tho-4', 'thoreau', 'Einfachheit, Einfachheit, Einfachheit!', 'Walden, Kap. 2', ['bescheidenheit', 'stress', 'geld']),

  // ——— Schopenhauer ———
  q('sch-1', 'schopenhauer', 'Wir denken selten an das, was wir haben, aber immer an das, was uns fehlt.', 'Nach Parerga und Paralipomena I, Aphorismen zur Lebensweisheit', ['glueck', 'geld', 'bescheidenheit']),
  q('sch-2', 'schopenhauer', 'Neun Zehntel unseres Glückes beruhen allein auf der Gesundheit.', 'Aphorismen zur Lebensweisheit, Kap. 2', ['krankheit', 'glueck']),
  q('sch-3', 'schopenhauer', 'Der Mensch kann zwar tun, was er will, aber er kann nicht wollen, was er will.', 'Preisschrift über die Freiheit des Willens', ['kontrolle', 'schicksal', 'urteil']),
  q('sch-4', 'schopenhauer', 'Einsamkeit ist das Los aller hervorragenden Geister.', 'Aphorismen zur Lebensweisheit, Kap. 5', ['einsamkeit', 'charakter']),
  q('sch-5', 'schopenhauer', 'Das Schicksal mischt die Karten, und wir spielen.', 'Aphorismen zur Lebensweisheit, Kap. 5', ['schicksal', 'kontrolle', 'rueckschlag']),

  // ——— Kierkegaard ———
  q('kie-1', 'kierkegaard', 'Das Leben kann nur rückwärts verstanden werden, muss aber vorwärts gelebt werden.', 'Tagebücher (1843)', ['zeit', 'veraenderung', 'gegenwart']),
  q('kie-2', 'kierkegaard', 'Angst ist der Schwindel der Freiheit.', 'Der Begriff Angst, Kap. 2', ['angst', 'veraenderung', 'kontrolle']),
  q('kie-3', 'kierkegaard', 'Vor allem verliere nicht die Lust zu gehen. Ich laufe mir jeden Tag das tägliche Wohlbefinden an und entlaufe jeder Krankheit.', 'Brief an Henriette Lund (1847)', ['stress', 'krankheit', 'disziplin']),

  // ——— Nietzsche ———
  q('nie-1', 'nietzsche', 'Was mich nicht umbringt, macht mich stärker.', 'Götzen-Dämmerung, Sprüche und Pfeile 8', ['rueckschlag', 'stress', 'charakter']),
  q('nie-2', 'nietzsche', 'Hat man sein Warum des Lebens, so verträgt man sich fast mit jedem Wie.', 'Götzen-Dämmerung, Sprüche und Pfeile 12', ['motivation', 'stress', 'glueck']),
  q('nie-3', 'nietzsche', 'Man muss noch Chaos in sich haben, um einen tanzenden Stern gebären zu können.', 'Also sprach Zarathustra, Vorrede 5', ['veraenderung', 'motivation', 'stress']),
  q('nie-4', 'nietzsche', 'Was sagt dein Gewissen? – „Du sollst der werden, der du bist.“', 'Die fröhliche Wissenschaft 270', ['charakter', 'veraenderung', 'motivation']),
  q('nie-5', 'nietzsche', 'Meine Formel für die Größe am Menschen ist amor fati: dass man nichts anders haben will, vorwärts nicht, rückwärts nicht, in alle Ewigkeit nicht.', 'Ecce homo, Warum ich so klug bin 10', ['schicksal', 'kontrolle', 'glueck']),
  q('nie-6', 'nietzsche', 'Ohne Musik wäre das Leben ein Irrtum.', 'Götzen-Dämmerung, Sprüche und Pfeile 33', ['glueck']),

  // ——— Wittgenstein ———
  q('wit-1', 'wittgenstein', 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.', 'Tractatus logico-philosophicus 5.6', ['lernen', 'reden', 'urteil']),
  q('wit-2', 'wittgenstein', 'Wovon man nicht sprechen kann, darüber muss man schweigen.', 'Tractatus logico-philosophicus 7', ['reden', 'bescheidenheit']),

  // ——— Sartre ———
  q('sar-1', 'sartre', 'Der Mensch ist nichts anderes als das, wozu er sich macht.', 'Der Existentialismus ist ein Humanismus (1946)', ['charakter', 'veraenderung', 'motivation']),
  q('sar-2', 'sartre', 'Der Mensch ist zur Freiheit verurteilt.', 'Der Existentialismus ist ein Humanismus (1946)', ['kontrolle', 'charakter', 'angst']),

  // ——— Camus ———
  q('cam-1', 'camus', 'Der Kampf gegen Gipfel vermag ein Menschenherz auszufüllen. Wir müssen uns Sisyphos als einen glücklichen Menschen vorstellen.', 'Der Mythos des Sisyphos (1942)', ['rueckschlag', 'glueck', 'motivation']),
  q('cam-2', 'camus', 'Mitten im Winter erfuhr ich endlich, dass in mir ein unbesiegbarer Sommer liegt.', 'Heimkehr nach Tipasa (1952)', ['rueckschlag', 'stress', 'motivation']),

  // ——— Frankl ———
  q('fra-1', 'frankl', 'Dem Menschen kann alles genommen werden – nur nicht die letzte menschliche Freiheit: sich zu den gegebenen Verhältnissen so oder so einzustellen.', 'Nach … trotzdem Ja zum Leben sagen (1946)', ['kontrolle', 'urteil', 'rueckschlag']),
  q('fra-3', 'frankl', 'Glück kann man nicht anstreben – es muss sich ergeben, als Nebenwirkung der Hingabe an eine Sache oder an einen Menschen.', 'Nach … trotzdem Ja zum Leben sagen', ['glueck', 'motivation', 'freundschaft']),

  // ——— Ergänzungen: Antikes Griechenland ———
  q('her-6', 'heraklit', 'Die Sonne ist neu an jedem Tag.', 'Fragment B 6', ['veraenderung', 'gegenwart', 'motivation']),
  q('her-7', 'heraklit', 'Den Menschen würde es nicht besser gehen, wenn ihnen alles zuteil würde, was sie wollen.', 'Fragment B 110', ['glueck', 'geld', 'bescheidenheit']),
  q('her-8', 'heraklit', 'Ich habe mich selbst erforscht.', 'Fragment B 101', ['lernen', 'charakter', 'einsamkeit']),
  q('dem-1', 'demokrit', 'Das Glück wohnt nicht in Herden und nicht in Gold; die Seele ist der Wohnsitz des Glücks.', 'Fragment B 171', ['glueck', 'geld', 'bescheidenheit']),
  q('dem-2', 'demokrit', 'Mut ist der Anfang des Handelns, das Glück aber ist Herr über das Ende.', 'Fragment B 269', ['motivation', 'schicksal', 'angst']),
  q('dem-3', 'demokrit', 'Meide das Unrecht nicht aus Furcht, sondern weil es sich so gehört.', 'Fragment B 41', ['charakter', 'angst']),
  q('dem-4', 'demokrit', 'Viele, die viel wissen, haben doch keinen Verstand.', 'Fragment B 64', ['lernen', 'bescheidenheit']),
  q('dem-5', 'demokrit', 'Ein Leben ohne Feste ist ein langer Weg ohne Einkehr.', 'Fragment B 230', ['glueck', 'stress', 'freundschaft']),
  q('sok-7', 'sokrates', 'Sprich, damit ich dich sehe.', 'Überliefert bei Apuleius, Florida 2', ['reden', 'menschen']),
  q('pla-6', 'platon', 'Besser wenig gut als viel schlecht.', 'Nach Theaitetos 187e', ['disziplin', 'bescheidenheit', 'stress']),
  q('ari-9', 'aristoteles', 'Hoffnung ist ein Traum im Wachen.', 'Diogenes Laertios V 18', ['angst', 'gegenwart', 'zeit']),
  q('ari-10', 'aristoteles', 'Tapferkeit ist die Mitte zwischen Feigheit und Tollkühnheit.', 'Nach Nikomachische Ethik II 7, 1107b', ['angst', 'charakter', 'disziplin']),
  q('dio-5', 'diogenes', 'Wann man essen soll? Wenn du reich bist, wann du willst; wenn du arm bist, wann du kannst.', 'Diogenes Laertios VI 40', ['geld', 'bescheidenheit']),
  q('dio-6', 'diogenes', 'Die Liebe zum Geld ist die Hauptstadt aller Übel.', 'Diogenes Laertios VI 50', ['geld', 'charakter']),
  q('dio-7', 'diogenes', 'Was mir die Philosophie gebracht hat? Dass ich auf jedes Schicksal vorbereitet bin.', 'Diogenes Laertios VI 63', ['schicksal', 'angst', 'kontrolle']),
  q('epk-7', 'epikur', 'Wer den morgigen Tag am wenigsten braucht, geht ihm am freudigsten entgegen.', 'Fragment 490 (bei Plutarch)', ['gegenwart', 'angst', 'glueck']),
  q('epk-8', 'epikur', 'Lebe im Verborgenen.', 'Fragment 551', ['bescheidenheit', 'kritik', 'stress']),

  // ——— Ergänzungen: Östliche Weisheit ———
  q('lao-7', 'laozi', 'Das höchste Gute ist wie das Wasser. Es nützt allen Dingen und streitet nicht.', 'Daodejing 8', ['bescheidenheit', 'menschen', 'charakter']),
  q('lao-8', 'laozi', 'Wer weiß, wann es genug ist, gerät nicht in Schande. Wer weiß, wann er aufhören muss, gerät nicht in Gefahr.', 'Daodejing 44', ['geld', 'bescheidenheit', 'disziplin']),
  q('lao-9', 'laozi', 'Plane das Schwierige, solange es leicht ist. Tue das Große, solange es klein ist.', 'Daodejing 63', ['disziplin', 'motivation', 'zeit']),
  q('lao-10', 'laozi', 'Gerade weil er nicht streitet, kann niemand auf der Welt mit ihm streiten.', 'Daodejing 22', ['wut', 'menschen', 'kritik']),
  q('lao-11', 'laozi', 'Das Harte und Starre gehört zum Tod, das Weiche und Biegsame zum Leben.', 'Daodejing 76', ['veraenderung', 'stress', 'kontrolle']),
  q('zhu-4', 'zhuangzi', 'Der vollkommene Mensch gebraucht sein Herz wie einen Spiegel: Er hält nichts fest und weist nichts zurück. Er antwortet, aber er bewahrt nicht.', 'Zhuangzi 7', ['gegenwart', 'urteil', 'stress']),
  q('zhu-5', 'zhuangzi', 'Der Koch Ding zerlegte Ochsen neunzehn Jahre lang, und sein Messer blieb scharf wie neu – weil er den natürlichen Fugen folgte, statt gegen die Knochen zu hauen.', 'Nach Zhuangzi 3', ['disziplin', 'stress', 'lernen']),
  q('zhu-6', 'zhuangzi', 'Als seine Frau starb, sang Zhuangzi und schlug die Trommel: Leben und Tod folgen einander wie die vier Jahreszeiten.', 'Nach Zhuangzi 18', ['tod', 'verlust', 'veraenderung']),
  q('kon-7', 'konfuzius', 'Lernen und das Gelernte immer wieder üben – ist das nicht eine Freude?', 'Gespräche I 1', ['lernen', 'glueck', 'disziplin']),
  q('kon-8', 'konfuzius', 'Sich nicht grämen, wenn die anderen einen nicht erkennen – ist das nicht edel?', 'Gespräche I 1', ['kritik', 'bescheidenheit', 'charakter']),
  q('kon-9', 'konfuzius', 'Der Edle ist gelassen und weit, der Gemeine ist immer voller Sorgen.', 'Gespräche VII 37', ['angst', 'stress', 'charakter']),
  q('kon-10', 'konfuzius', 'Wenn du dich prüfst und nichts Unrechtes findest – was solltest du dann sorgen, was fürchten?', 'Nach Gespräche XII 4', ['angst', 'charakter', 'urteil']),
  q('kon-11', 'konfuzius', 'Zu weit ist ebenso verfehlt wie zu kurz.', 'Gespräche XI 16', ['disziplin', 'bescheidenheit']),
  q('kon-12', 'konfuzius', 'Mit fünfzehn richtete ich meinen Willen auf das Lernen, mit dreißig stand ich fest, mit vierzig hatte ich keine Zweifel mehr.', 'Gespräche II 4', ['lernen', 'zeit', 'veraenderung']),
  q('men-1', 'mengzi', 'Ein großer Mensch ist, wer sein Kinderherz nicht verloren hat.', 'Mengzi IV B 12', ['charakter', 'glueck']),
  q('men-2', 'mengzi', 'Wenn der Himmel einem Menschen eine große Aufgabe übertragen will, prüft er zuerst sein Herz mit Bitternis und müht seine Glieder ab – um seinen Willen zu wecken und seine Kraft zu stärken.', 'Nach Mengzi VI B 15', ['rueckschlag', 'stress', 'motivation']),
  q('bud-7', 'buddha', 'Achte nicht auf die Fehler der anderen, auf das, was sie getan und unterlassen haben. Achte auf dein eigenes Tun und Lassen.', 'Dhammapada 50', ['kritik', 'menschen', 'charakter']),
  q('bud-8', 'buddha', 'Unterschätze das Gute nicht und denke nicht: Es wird nicht zu mir kommen. Tropfen für Tropfen füllt sich der Wasserkrug.', 'Dhammapada 122', ['disziplin', 'motivation', 'rueckschlag']),
  q('bud-9', 'buddha', 'Besiege den Zorn durch Güte, das Schlechte durch Gutes, den Geizigen durch Geben, den Lügner durch Wahrheit.', 'Dhammapada 223', ['wut', 'menschen', 'charakter']),
  q('bud-10', 'buddha', 'Man tadelt den, der schweigt, man tadelt den, der viel redet, man tadelt auch den, der wenig redet. Niemand auf der Welt bleibt ungetadelt.', 'Dhammapada 227', ['kritik', 'reden', 'menschen']),
  q('git-1', 'gita', 'Du hast ein Recht auf dein Handeln, doch niemals auf seine Früchte. Lass nicht den Lohn dein Beweggrund sein – und hänge auch nicht am Nichtstun.', 'Bhagavad Gita 2,47', ['kontrolle', 'disziplin', 'stress']),
  q('git-2', 'gita', 'Die Berührungen der Sinne, die Kälte und Hitze, Freude und Leid bringen, kommen und gehen; sie sind nicht von Dauer. Ertrage sie.', 'Bhagavad Gita 2,14', ['stress', 'veraenderung', 'krankheit']),
  q('git-3', 'gita', 'Man erhebe sich durch sich selbst und erniedrige sich nicht. Denn man ist sich selbst Freund – und man ist sich selbst Feind.', 'Bhagavad Gita 6,5', ['charakter', 'disziplin', 'einsamkeit']),

  // ——— Ergänzungen: Renaissance & Aufklärung ———
  q('mon-6', 'montaigne', 'Wenn ich tanze, dann tanze ich; wenn ich schlafe, dann schlafe ich.', 'Essais III 13', ['gegenwart', 'stress', 'glueck']),
  q('mon-7', 'montaigne', 'Wer die Menschen sterben lehrte, würde sie leben lehren.', 'Essais I 20', ['tod', 'gegenwart', 'lernen']),
  q('mon-8', 'montaigne', 'Auch auf dem höchsten Thron der Welt sitzen wir doch nur auf unserem Hintern.', 'Essais III 13', ['bescheidenheit', 'kritik', 'geld']),
  q('mon-9', 'montaigne', 'Es ist eine absolute und gleichsam göttliche Vollkommenheit, sein eigenes Dasein recht zu genießen.', 'Essais III 13', ['glueck', 'charakter', 'gegenwart']),
  q('mon-10', 'montaigne', 'Niemand ist davor sicher, Dummheiten zu sagen. Schlimm ist nur, sie mit Bedacht zu sagen.', 'Essais III 1', ['reden', 'bescheidenheit', 'rueckschlag']),
  q('bac-1', 'bacon', 'Wissen ist Macht.', 'Meditationes sacrae (1597)', ['lernen', 'motivation']),
  q('bac-2', 'bacon', 'Lesen macht vollständig, Gespräch gewandt und Schreiben genau.', 'Essays, Of Studies', ['lernen', 'reden', 'disziplin']),
  q('bac-3', 'bacon', 'Wer auf Rache sinnt, hält seine eigenen Wunden offen.', 'Essays, Of Revenge', ['wut', 'verlust', 'menschen']),
  q('pas-6', 'pascal', 'Der Mensch ist weder Engel noch Tier, und das Unglück will, dass, wer den Engel spielen will, zum Tier wird.', 'Gedanken 358 (Brunschvicg)', ['bescheidenheit', 'charakter']),
  q('pas-7', 'pascal', 'Die Gewohnheit ist eine zweite Natur.', 'Gedanken 93 (Brunschvicg)', ['disziplin', 'charakter', 'veraenderung']),
  q('lar-1', 'larochefoucauld', 'Wir haben alle genug Kraft, um die Leiden anderer zu ertragen.', 'Maximen 19', ['menschen', 'bescheidenheit', 'kritik']),
  q('lar-2', 'larochefoucauld', 'Man ist niemals so glücklich und niemals so unglücklich, wie man es sich einbildet.', 'Maximen 49', ['urteil', 'glueck', 'angst']),
  q('lar-3', 'larochefoucauld', 'Die Abwesenheit schwächt mittelmäßige Leidenschaften und steigert die großen – wie der Wind Kerzen löscht und Feuer entfacht.', 'Maximen 276', ['freundschaft', 'verlust', 'einsamkeit']),
  q('spi-5', 'spinoza', 'Frieden ist nicht die Abwesenheit von Krieg, sondern eine Tugend, die aus der Stärke der Seele entspringt.', 'Politischer Traktat V 4', ['charakter', 'wut', 'menschen']),
  q('spi-6', 'spinoza', 'Die Menschen halten sich für frei, weil sie sich ihrer Handlungen bewusst sind, die Ursachen aber nicht kennen, von denen sie bestimmt werden.', 'Nach Ethik II, Lehrsatz 35, Anmerkung', ['kontrolle', 'urteil', 'lernen']),
  q('vol-3', 'voltaire', 'Die Arbeit hält drei große Übel von uns fern: die Langeweile, das Laster und die Not.', 'Candide, Kap. 30', ['disziplin', 'geld', 'motivation']),
  q('hum-1', 'hume', 'Die Gewohnheit ist die große Führerin des menschlichen Lebens.', 'Untersuchung über den menschlichen Verstand V 1', ['disziplin', 'urteil', 'veraenderung']),
  q('hum-2', 'hume', 'Schönheit ist keine Eigenschaft der Dinge selbst; sie existiert nur im Geist, der sie betrachtet.', 'Über den Maßstab des Geschmacks (1757)', ['urteil', 'glueck', 'kritik']),
  q('rou-2', 'rousseau', 'Nicht wer die meisten Jahre zählt, hat am längsten gelebt, sondern wer das Leben am stärksten gespürt hat.', 'Émile, Buch I', ['zeit', 'gegenwart', 'glueck']),
  q('kan-6', 'kant', 'Der Himmel hat den Menschen als Gegengewicht zu den vielen Mühseligkeiten des Lebens drei Dinge gegeben: die Hoffnung, den Schlaf und das Lachen.', 'Nach Kritik der Urteilskraft § 54', ['glueck', 'stress', 'krankheit']),
  q('kan-7', 'kant', 'Es ist überall nichts in der Welt denkbar, was ohne Einschränkung für gut könnte gehalten werden, als allein ein guter Wille.', 'Grundlegung zur Metaphysik der Sitten, 1. Abschnitt', ['charakter', 'motivation']),

  // ——— Ergänzungen: 19. Jahrhundert ———
  q('sch-6', 'schopenhauer', 'Das Glück gehört denen, die sich selbst genügen.', 'Aphorismen zur Lebensweisheit, Kap. 5 (nach Aristoteles)', ['glueck', 'einsamkeit', 'bescheidenheit']),
  q('sch-7', 'schopenhauer', 'Jede Trennung gibt einen Vorgeschmack des Todes – und jedes Wiedersehen einen Vorgeschmack der Auferstehung.', 'Parerga und Paralipomena II', ['verlust', 'freundschaft', 'tod']),
  q('sch-8', 'schopenhauer', 'Der gewöhnliche Mensch ist bloß darauf bedacht, die Zeit zu verbringen; wer ein Talent hat, sie zu benutzen.', 'Aphorismen zur Lebensweisheit, Kap. 2', ['zeit', 'disziplin', 'motivation']),
  q('kie-4', 'kierkegaard', 'Die Menge ist die Unwahrheit.', 'Der Gesichtspunkt für meine Wirksamkeit als Schriftsteller, „Der Einzelne“', ['kritik', 'menschen', 'charakter']),
  q('eme-5', 'emerson', 'Ein Freund ist ein Mensch, mit dem ich aufrichtig sein kann. Vor ihm darf ich laut denken.', 'Essays, Friendship', ['freundschaft', 'reden', 'einsamkeit']),
  q('eme-6', 'emerson', 'Nichts Großes wurde je ohne Begeisterung erreicht.', 'Essays, Circles', ['motivation', 'disziplin']),
  q('eme-7', 'emerson', 'Jeder Mensch, dem ich begegne, ist mir in irgendeiner Hinsicht überlegen – und darin lerne ich von ihm.', 'Letters and Social Aims, Greatness', ['menschen', 'lernen', 'bescheidenheit']),
  q('eme-8', 'emerson', 'Wer nicht jeden Tag eine Angst überwindet, hat die Lektion des Lebens nicht gelernt.', 'Society and Solitude, Courage', ['angst', 'motivation', 'disziplin']),
  q('tho-5', 'thoreau', 'Wer zuversichtlich in Richtung seiner Träume geht und das Leben zu leben versucht, das er sich vorgestellt hat, dem wird ein Erfolg begegnen, den er in gewöhnlichen Stunden nicht erwartet hätte.', 'Walden, Schluss', ['motivation', 'veraenderung', 'angst']),
  q('tho-6', 'thoreau', 'Als ob man die Zeit totschlagen könnte, ohne die Ewigkeit zu verletzen.', 'Walden, Kap. 1', ['zeit', 'disziplin']),
  q('tho-7', 'thoreau', 'Ich hatte drei Stühle in meinem Haus: einen für die Einsamkeit, zwei für die Freundschaft, drei für die Geselligkeit.', 'Walden, Kap. 6', ['freundschaft', 'einsamkeit', 'menschen']),
  q('tho-8', 'thoreau', 'Nie fand ich einen Gefährten, der so gesellig war wie die Einsamkeit.', 'Walden, Kap. 5', ['einsamkeit', 'glueck']),
  q('mil-1', 'mill', 'Es ist besser, ein unzufriedener Mensch zu sein als ein zufriedenes Schwein; besser ein unzufriedener Sokrates als ein zufriedener Narr.', 'Utilitarismus, Kap. 2', ['glueck', 'lernen', 'charakter']),
  q('mil-2', 'mill', 'Frag dich, ob du glücklich bist – und du hörst auf, es zu sein.', 'Autobiographie, Kap. 5', ['glueck', 'urteil', 'gegenwart']),
  q('nie-7', 'nietzsche', 'Wer mit Ungeheuern kämpft, mag zusehn, dass er nicht dabei zum Ungeheuer wird.', 'Jenseits von Gut und Böse 146', ['wut', 'charakter', 'menschen']),
  q('nie-8', 'nietzsche', 'Nur die ergangenen Gedanken haben Wert.', 'Götzen-Dämmerung, Sprüche und Pfeile 34', ['lernen', 'gegenwart']),
  q('nie-9', 'nietzsche', 'Man muss sich selbst lieben lernen – mit einer heilen und gesunden Liebe, sodass man es bei sich selbst aushält und nicht herumschweift.', 'Also sprach Zarathustra III, Vom Geist der Schwere 2', ['einsamkeit', 'glueck', 'charakter']),
  q('nie-10', 'nietzsche', 'Der Mensch ist etwas, das überwunden werden soll.', 'Also sprach Zarathustra, Vorrede 3', ['veraenderung', 'motivation', 'disziplin']),

  // ——— Ergänzungen: 20. Jahrhundert ———
  q('rus-1', 'russell', 'Das Problem der Welt ist, dass die Dummen und Fanatiker so selbstsicher sind und die Klugen so voller Zweifel.', 'The Triumph of Stupidity (1933)', ['urteil', 'bescheidenheit', 'lernen']),
  q('rus-2', 'russell', 'Eines der Anzeichen eines nahenden Nervenzusammenbruchs ist die Überzeugung, die eigene Arbeit sei ungeheuer wichtig.', 'Eroberung des Glücks, Kap. 5', ['stress', 'bescheidenheit', 'krankheit']),
  q('rus-3', 'russell', 'Die Angst ist die Hauptquelle des Aberglaubens und eine der Hauptquellen der Grausamkeit.', 'Unpopular Essays (1950)', ['angst', 'menschen', 'urteil']),
  q('swe-1', 'schweitzer', 'Ich bin Leben, das leben will, inmitten von Leben, das leben will.', 'Kultur und Ethik (1923)', ['menschen', 'charakter', 'bescheidenheit']),
  q('bub-1', 'buber', 'Alles wirkliche Leben ist Begegnung.', 'Ich und Du (1923)', ['menschen', 'freundschaft', 'einsamkeit']),
  q('bub-2', 'buber', 'Der Mensch wird am Du zum Ich.', 'Ich und Du (1923)', ['freundschaft', 'menschen', 'charakter']),
  q('wit-3', 'wittgenstein', 'Wenn man unter Ewigkeit nicht unendliche Zeitdauer, sondern Unzeitlichkeit versteht, dann lebt der ewig, der in der Gegenwart lebt.', 'Tractatus logico-philosophicus 6.4311', ['gegenwart', 'tod', 'zeit']),
  q('wit-4', 'wittgenstein', 'Die Philosophie ist ein Kampf gegen die Verhexung unseres Verstandes durch die Mittel unserer Sprache.', 'Philosophische Untersuchungen 109', ['urteil', 'reden', 'lernen']),
  q('fro-1', 'fromm', 'Wenn ich bin, was ich habe, und wenn ich verliere, was ich habe – wer bin ich dann?', 'Haben oder Sein (1976)', ['geld', 'verlust', 'charakter']),
  q('sar-3', 'sartre', 'Die Hölle, das sind die anderen.', 'Geschlossene Gesellschaft (1944)', ['menschen', 'kritik', 'urteil']),
  q('are-1', 'arendt', 'Niemand hat das Recht zu gehorchen.', 'Gespräch mit Joachim Fest (1964), mit Bezug auf Kant', ['charakter', 'kontrolle', 'kritik']),
  q('are-2', 'arendt', 'Das Verzeihen ist das einzige Mittel, um aus der Unwiderruflichkeit des Getanen herauszukommen – sonst blieben wir für immer an eine einzige Tat gekettet.', 'Nach Vita activa, § 33', ['wut', 'menschen', 'verlust']),
  q('wei-1', 'weil', 'Aufmerksamkeit ist die seltenste und reinste Form der Großzügigkeit.', 'Brief an Joë Bousquet (1942)', ['freundschaft', 'menschen', 'gegenwart']),
  q('cam-3', 'camus', 'Es gibt kein Schicksal, das sich nicht durch Verachtung überwinden ließe.', 'Der Mythos des Sisyphos (1942)', ['schicksal', 'rueckschlag', 'kontrolle']),
  q('cam-4', 'camus', 'Die wahre Großzügigkeit gegenüber der Zukunft besteht darin, der Gegenwart alles zu geben.', 'Der Mensch in der Revolte (1951)', ['gegenwart', 'motivation', 'zeit']),
  q('fra-2', 'frankl', 'Nicht wir fragen nach dem Sinn des Lebens – das Leben stellt Fragen an uns. Wir haben zu antworten, durch unser Handeln.', 'Nach … trotzdem Ja zum Leben sagen (1946)', ['motivation', 'glueck', 'charakter']),
];

// Themes added after the first tagging pass (for the mentor). A quote's themes are ranked:
// PRIMARY puts the theme first (it is what the quote is about), SECONDARY appends it.
const PRIMARY: Partial<Record<Theme, string[]>> = {
  selbstwert: ['hek-1', 'nie-9', 'git-3', 'eme-2', 'epi-8', 'bud-8', 'sen-29'],
  liebe: ['sen-13', 'mon-4', 'pas-2', 'lar-3', 'sch-7', 'ari-4', 'wei-1', 'bub-2'],
  entscheidung: ['sen-7', 'epi-23', 'epi-17', 'kie-1', 'pla-1', 'dem-2', 'tho-5', 'pan-2', 'kie-2'],
  sinn: ['nie-2', 'fra-2', 'fra-3', 'cam-1', 'tho-1', 'mar-5', 'mar-17', 'zhu-3', 'men-2'],
  enttaeuschung: ['epi-5', 'mar-8', 'mar-38', 'mar-27', 'bac-3', 'are-2', 'bud-9', 'epi-13', 'lar-1'],
};
const SECONDARY: Partial<Record<Theme, string[]>> = {
  selbstwert: ['men-1', 'pas-3', 'sen-39', 'sen-40', 'sar-1', 'cat-2', 'epi-7', 'mar-12', 'kon-8', 'lar-2', 'sch-6', 'mar-26', 'kon-3', 'nie-4'],
  liebe: ['epi-16', 'sen-24', 'mar-27', 'bub-1', 'zen-3', 'sen-15', 'mar-36', 'epi-4', 'fra-3', 'kie-2'],
  entscheidung: ['sar-1', 'sar-2', 'des-3', 'des-2', 'lao-1', 'sen-27', 'eme-2', 'git-1', 'her-2', 'vol-1'],
  sinn: ['sen-1', 'sen-17', 'sen-25', 'eme-6', 'cam-4', 'kie-1', 'mil-2', 'nie-4', 'pas-1', 'cam-2', 'tho-2', 'mar-15', 'nie-10'],
  enttaeuschung: ['mar-1', 'mar-19', 'epi-3', 'sen-15', 'mar-34', 'sen-26', 'kon-4', 'spi-1', 'dio-4', 'epi-6'],
};

export const QUOTES: Quote[] = BASE_QUOTES.map((quote) => {
  const first = (Object.keys(PRIMARY) as Theme[]).filter((t) => PRIMARY[t]!.includes(quote.id));
  const last = (Object.keys(SECONDARY) as Theme[]).filter((t) => SECONDARY[t]!.includes(quote.id));
  const themes = [...first, ...quote.themes, ...last].filter((t, i, all) => all.indexOf(t) === i);
  return { ...quote, themes };
});
