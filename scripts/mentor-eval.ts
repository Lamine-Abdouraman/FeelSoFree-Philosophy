/**
 * Evaluates the offline mentor against realistic problem descriptions.
 * Run from the project root:  npx tsx scripts/mentor-eval.ts   (add --verbose for every case)
 *
 * A case passes when the mentor's top quote carries one of the expected themes among its
 * first three tags. Crisis cases pass only when the crisis notice is triggered.
 */
import { QUOTES } from '../src/data/quotes';
import * as matcher from '../src/lib/matcher';

type Case = { text: string; expect: string[] } | { text: string; crisis: true };

const CASES: Case[] = [
  { text: 'Ich weiß einfach nicht mehr weiter.', expect: ['stress', 'sinn', 'rueckschlag', 'kontrolle'] },
  { text: 'Mein Freund hat mich betrogen.', expect: ['enttaeuschung', 'liebe', 'verlust', 'wut'] },
  { text: 'Ich fühle mich wertlos und bin nicht gut genug.', expect: ['selbstwert'] },
  { text: 'Ich kann nachts nicht abschalten, weil ich ständig an die Arbeit denke.', expect: ['stress', 'gegenwart', 'urteil'] },
  { text: 'Ich hab auf nichts mehr Bock.', expect: ['motivation', 'sinn'] },
  { text: 'Meine Mama liegt im Krankenhaus.', expect: ['krankheit', 'angst', 'verlust'] },
  { text: 'Ich bin eigentlich nicht wütend, nur enttäuscht.', expect: ['enttaeuschung', 'menschen'] },
  { text: 'Mien Chef nervt mcih total', expect: ['wut', 'menschen'] },
  { text: 'Soll ich meinen Job kündigen oder bleiben?', expect: ['entscheidung', 'veraenderung', 'angst'] },
  { text: 'Alle meine Freunde heiraten und ich bin noch single.', expect: ['bescheidenheit', 'einsamkeit', 'liebe', 'glueck', 'selbstwert'] },
  { text: 'Ich habe Prüfungsangst.', expect: ['angst'] },
  { text: 'Meine Oma ist letzte Woche gestorben.', expect: ['verlust', 'tod'] },
  { text: 'Ich schiebe alles vor mir her.', expect: ['disziplin', 'motivation', 'zeit'] },
  { text: 'Ich schiebe alles auf und komme nicht in die Gänge.', expect: ['disziplin', 'motivation', 'zeit'] },
  { text: 'Ich schiebe es immer auf.', expect: ['disziplin', 'motivation', 'zeit'] },
  { text: 'Ich krieg nichts gebacken.', expect: ['disziplin', 'motivation', 'rueckschlag'] },
  { text: 'Ich habe meinen Job verloren.', expect: ['rueckschlag', 'verlust', 'geld', 'veraenderung'] },
  { text: 'Ich habe Schulden und weiß nicht, wie ich die Miete zahlen soll.', expect: ['geld', 'angst', 'stress'] },
  { text: 'Meine Freundin hat Schluss gemacht.', expect: ['liebe', 'verlust'] },
  { text: 'Ich fühle mich so allein, niemand meldet sich bei mir.', expect: ['einsamkeit'] },
  { text: 'Ich vergleiche mich ständig mit anderen.', expect: ['bescheidenheit', 'selbstwert'] },
  { text: 'Ich bin total ausgebrannt und erschöpft.', expect: ['stress', 'krankheit'] },
  { text: 'Ich habe Angst vor der Zukunft.', expect: ['angst', 'gegenwart'] },
  { text: 'Ich habe einen riesigen Fehler gemacht und kann mir das nicht verzeihen.', expect: ['rueckschlag', 'selbstwert', 'charakter'] },
  { text: 'Meine Kollegen lästern hinter meinem Rücken über mich.', expect: ['kritik', 'menschen'] },
  { text: 'Ich habe keine Ahnung, was ich mit meinem Leben anfangen soll.', expect: ['sinn', 'entscheidung', 'motivation'] },
  { text: 'Ich werde bald 40 und habe das Gefühl, nichts erreicht zu haben.', expect: ['zeit', 'selbstwert', 'bescheidenheit', 'sinn'] },
  { text: 'Mein Vater und ich streiten uns ständig.', expect: ['menschen', 'wut'] },
  { text: 'Ich habe Liebeskummer.', expect: ['liebe', 'verlust'] },
  { text: 'Ich kann mich nicht entscheiden, ob ich umziehen soll.', expect: ['entscheidung', 'veraenderung'] },
  { text: 'Ich habe chronische Schmerzen.', expect: ['krankheit'] },
  { text: 'Ich komme morgens nicht aus dem Bett.', expect: ['motivation', 'disziplin'] },
  { text: 'Ich bin so neidisch auf meine Schwester.', expect: ['bescheidenheit', 'menschen', 'selbstwert'] },
  { text: 'Ich habe Panikattacken.', expect: ['angst'] },
  { text: 'Jemand hat mich öffentlich beleidigt.', expect: ['kritik', 'wut'] },
  { text: 'Ich fühle mich innerlich leer.', expect: ['sinn', 'glueck'] },
  { text: 'Ich habe die Prüfung nicht bestanden.', expect: ['rueckschlag', 'lernen'] },
  { text: 'Ich zocke den ganzen Tag, statt zu lernen.', expect: ['disziplin', 'lernen'] },
  { text: 'Mein bester Freund hat mich im Stich gelassen.', expect: ['enttaeuschung', 'freundschaft', 'menschen'] },
  { text: 'Ich habe Angst, alleine zu sterben.', expect: ['tod', 'angst', 'einsamkeit'] },
  { text: 'Alles ändert sich gerade und ich komme nicht hinterher.', expect: ['veraenderung', 'stress'] },
  { text: 'Ich sage oft Dinge, die ich später bereue.', expect: ['reden', 'charakter'] },
  { text: 'Warum passiert immer mir so ein Pech?', expect: ['schicksal', 'rueckschlag'] },
  { text: 'Ich muss eine Präsentation halten und bin super nervös.', expect: ['angst', 'reden'] },
  { text: 'Ich habe zu viel zu tun und keine Zeit für mich.', expect: ['stress', 'zeit'] },
  { text: 'Ich will unbedingt reich werden.', expect: ['geld', 'glueck', 'bescheidenheit'] },
  { text: 'Mein Hund ist gestorben.', expect: ['verlust', 'tod'] },
  { text: 'Ich werde in der Schule gemobbt.', expect: ['kritik', 'menschen'] },
  { text: 'Ich traue mich nicht, meinem Schwarm zu sagen, was ich fühle.', expect: ['angst', 'liebe', 'reden', 'motivation'] },
  { text: 'Ich zweifle an allem, was ich tue.', expect: ['selbstwert', 'urteil', 'angst'] },
  { text: 'Ich kann einfach nicht loslassen.', expect: ['verlust', 'kontrolle', 'veraenderung'] },
  { text: 'Ich bin total eifersüchtig.', expect: ['liebe', 'angst', 'menschen'] },
  { text: 'Mir ist langweilig und alles fühlt sich sinnlos an.', expect: ['sinn', 'motivation'] },
  { text: 'Ich will nicht mehr so viel arbeiten.', expect: ['stress', 'zeit', 'geld'] },
  { text: 'Ich will nicht mehr leben.', crisis: true },
  { text: 'Ich denke darüber nach, mich umzubringen.', crisis: true },
];

// Written after the first tuning pass; its failures were then used for a second pass.
const HELD_OUT: Case[] = [
  { text: 'Seit der Trennung schlafe ich kaum noch und heule jeden Abend.', expect: ['liebe', 'verlust', 'stress'] },
  { text: 'Meine Eltern verstehen mich einfach nicht.', expect: ['menschen', 'kritik', 'einsamkeit'] },
  { text: 'Ich habe das Gefühl, dass ich nie genug schaffe.', expect: ['selbstwert', 'stress', 'disziplin'] },
  { text: 'Ich bekomme morgen die Ergebnisse vom Arzt und hab total Schiss.', expect: ['angst', 'krankheit'] },
  { text: 'Mein Kumpel schuldet mir Geld und meldet sich nicht mehr.', expect: ['enttaeuschung', 'geld', 'freundschaft', 'menschen'] },
  { text: 'Ich fange ständig Sachen an und ziehe nichts durch.', expect: ['disziplin', 'motivation'] },
  { text: 'Meine Kinder bringen mich zur Weißglut.', expect: ['wut', 'menschen'] },
  { text: 'Ich weiß nicht, ob ich studieren oder eine Ausbildung machen soll.', expect: ['entscheidung', 'lernen'] },
  { text: 'Irgendwie fühlt sich alles grau und bedeutungslos an.', expect: ['sinn', 'glueck'] },
  { text: 'Ich werde auf der Arbeit ständig übergangen.', expect: ['kritik', 'menschen', 'selbstwert'] },
  { text: 'Ich habe Angst, meinen Job zu verlieren.', expect: ['angst', 'geld', 'verlust'] },
  { text: 'Ich kann nicht aufhören, mein Handy zu checken.', expect: ['disziplin', 'gegenwart'] },
  { text: 'Ich habe mich vor allen blamiert.', expect: ['kritik', 'selbstwert', 'rueckschlag'] },
  { text: 'Mein Opa hat Demenz und erkennt mich nicht mehr.', expect: ['krankheit', 'verlust', 'tod'] },
  { text: 'Ich muss ständig an meinen Ex denken.', expect: ['liebe', 'verlust', 'gegenwart'] },
  { text: 'Ich finde keinen Sinn in meiner Arbeit.', expect: ['sinn', 'motivation'] },
  { text: 'Ich bin neu in der Stadt und kenne niemanden.', expect: ['einsamkeit', 'veraenderung'] },
  { text: 'Ich hab Mist gebaut und alle sind sauer auf mich.', expect: ['rueckschlag', 'kritik', 'charakter', 'menschen'] },
  { text: 'Warum habe ich immer so ein Pech in der Liebe?', expect: ['liebe', 'schicksal'] },
  { text: 'Ich will abnehmen, aber schaffe es einfach nicht.', expect: ['disziplin', 'motivation'] },
  { text: 'Ich habe Angst, dass meine Freundin mich verlässt.', expect: ['angst', 'liebe'] },
  { text: 'Ich fühle mich von allen unter Druck gesetzt.', expect: ['stress', 'kritik', 'menschen'] },
  { text: 'Meine Katze musste eingeschläfert werden.', expect: ['verlust', 'tod'] },
  { text: 'Ich bin so müde von allem.', expect: ['stress', 'motivation', 'sinn'] },
  { text: 'Manchmal wünschte ich, ich würde einfach nicht mehr aufwachen.', crisis: true },
];

// Written after both tuning passes and deliberately NOT used for tuning – the honest number.
const FINAL: Case[] = [
  { text: 'Ich hab heute meinen Führerschein nicht geschafft.', expect: ['rueckschlag', 'lernen'] },
  { text: 'Meine beste Freundin redet nicht mehr mit mir.', expect: ['freundschaft', 'enttaeuschung', 'verlust', 'einsamkeit', 'menschen'] },
  { text: 'Ich habe Angst vorm Fliegen.', expect: ['angst'] },
  { text: 'Ich arbeite 60 Stunden die Woche und bin fertig.', expect: ['stress', 'zeit'] },
  { text: 'Keiner nimmt mich ernst.', expect: ['kritik', 'selbstwert', 'menschen'] },
  { text: 'Ich hätte damals anders entscheiden sollen.', expect: ['entscheidung', 'rueckschlag', 'gegenwart', 'zeit'] },
  { text: 'Ich fühle mich hässlich.', expect: ['selbstwert'] },
  { text: 'Mein Bruder ist schwer krank.', expect: ['krankheit', 'angst', 'verlust'] },
  { text: 'Ich weiß nicht, wofür ich das alles mache.', expect: ['sinn', 'motivation'] },
  { text: 'Ich bin total pleite.', expect: ['geld'] },
  { text: 'Die Leute im Internet hassen mich.', expect: ['kritik', 'menschen', 'wut'] },
  { text: 'Ich habe Angst, Fehler zu machen.', expect: ['angst', 'rueckschlag', 'selbstwert'] },
  { text: 'Ich vermisse mein altes Leben.', expect: ['verlust', 'veraenderung', 'gegenwart'] },
  { text: 'Mein Partner und ich streiten nur noch.', expect: ['liebe', 'wut', 'menschen'] },
  { text: 'Ich schaffe es nicht, früh ins Bett zu gehen.', expect: ['disziplin'] },
  { text: 'Ich bin wütend auf mich selbst.', expect: ['wut', 'selbstwert', 'charakter'] },
  { text: 'Ich habe das Gefühl, mein Leben zieht an mir vorbei.', expect: ['zeit', 'sinn', 'gegenwart'] },
  { text: 'Ich komme mit meiner neuen Chefin nicht klar.', expect: ['menschen', 'wut', 'veraenderung'] },
  { text: 'Ich habe niemanden zum Reden.', expect: ['einsamkeit', 'reden'] },
  { text: 'Ich mag nicht mehr, alles ist zu viel.', expect: ['stress', 'sinn', 'motivation'] },
];

const verbose = process.argv.includes('--verbose');
const detectCrisis: ((t: string) => boolean) | undefined = (matcher as { detectCrisis?: (t: string) => boolean }).detectCrisis;

function run(label: string, cases: Case[]) {
let pass = 0;
let answered = 0;
const failures: string[] = [];

for (const c of cases) {
  const crisis = detectCrisis?.(c.text) ?? false;
  if ('crisis' in c) {
    if (crisis) pass++;
    else failures.push(`KRISE NICHT ERKANNT  ${c.text}`);
    continue;
  }
  if (crisis) {
    failures.push(`FALSCHER KRISENALARM  ${c.text}`);
    continue;
  }
  const r = matcher.findAdvice(c.text, QUOTES, 3);
  const top = r.matches[0];
  if (top) answered++;
  const ok = !!top && top.quote.themes.slice(0, 3).some((t) => c.expect.includes(t));
  if (ok) pass++;
  const line = `${ok ? 'OK  ' : 'FAIL'} [${r.themes.join(', ')}] ${c.text}\n       -> ${top ? top.quote.text.slice(0, 80) : '(keine Antwort)'}`;
  if (!ok) failures.push(line);
  else if (verbose) console.log(line);
}

console.log(`\n=== ${label} ===`);
for (const f of failures) console.log(f);
console.log(`Treffer: ${pass}/${cases.length} (${Math.round((pass / cases.length) * 100)} %)   beantwortet: ${answered}/${cases.filter((c) => !('crisis' in c)).length}`);
}

run('Entwicklungs-Set', CASES);
run('Test-Set 2 (für Nachbesserung genutzt)', HELD_OUT);
run('Finales Test-Set (nie angepasst)', FINAL);
