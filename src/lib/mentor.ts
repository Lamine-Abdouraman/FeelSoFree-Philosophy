// The mentor's own words around a quote: a short opening that shows it understood the topic,
// and a question that turns the quote into something to reflect on.
import type { Theme } from '@/data/quotes';

export const MENTOR_GUIDE: Record<Theme, { intro: string; question: string }> = {
  kontrolle: {
    intro: 'Du ringst mit etwas, das du nicht ganz in der Hand hast.',
    question: 'Was davon liegt wirklich in deiner Macht – und was nicht?',
  },
  angst: {
    intro: 'Angst wohnt fast immer in der Zukunft, selten im Jetzt.',
    question: 'Was ist das Schlimmste, das realistisch passieren könnte – und wie würdest du damit umgehen?',
  },
  wut: {
    intro: 'Dein Ärger ist verständlich. Aber er gehört dir, nicht dem anderen.',
    question: 'Wie wirst du in einer Woche über diesen Moment denken?',
  },
  verlust: {
    intro: 'Etwas zu verlieren, das man liebt, gehört zu den schwersten Erfahrungen überhaupt.',
    question: 'Wofür bist du dankbar, dass du es hattest?',
  },
  tod: {
    intro: 'Die Vergänglichkeit beschäftigt die Philosophen seit jeher – nicht, um zu ängstigen, sondern um das Leben zu schärfen.',
    question: 'Was würdest du heute tun, wenn dir ganz bewusst wäre, wie kostbar die Zeit ist?',
  },
  zeit: {
    intro: 'Zeit ist das Einzige, das wir wirklich besitzen – und das wir am leichtesten verschenken.',
    question: 'Wofür willst du die nächste Stunde verwenden?',
  },
  gegenwart: {
    intro: 'Viel Unruhe entsteht, wenn der Kopf woanders ist als der Körper.',
    question: 'Was nimmst du genau jetzt wahr – was siehst, hörst, spürst du?',
  },
  disziplin: {
    intro: 'Große Veränderungen beginnen mit kleinen, wiederholten Schritten.',
    question: 'Was ist der kleinste nächste Schritt, den du heute noch tun kannst?',
  },
  motivation: {
    intro: 'Oft fehlt nicht die Kraft, sondern das Warum.',
    question: 'Wofür lohnt es sich für dich, anzufangen?',
  },
  rueckschlag: {
    intro: 'Ein Rückschlag sagt wenig darüber, wer du bist – aber viel darüber, was du lernen kannst.',
    question: 'Was würdest du beim nächsten Mal anders machen?',
  },
  kritik: {
    intro: 'Die Meinung anderer ist wie das Wetter: Du kannst es nicht steuern, nur deine Kleidung wählen.',
    question: 'Ist an der Kritik etwas Wahres? Und wenn nicht – warum lässt du sie so nah heran?',
  },
  menschen: {
    intro: 'Andere Menschen sind oft das Schwierigste im Leben – und zugleich das Wichtigste.',
    question: 'Was könnte der andere gerade durchmachen, das du nicht siehst?',
  },
  freundschaft: {
    intro: 'Verbindung zu anderen gehört für fast alle Philosophen zu den größten Gütern.',
    question: 'Wem könntest du heute zeigen, dass er dir wichtig ist?',
  },
  einsamkeit: {
    intro: 'Allein zu sein und einsam zu sein ist nicht dasselbe.',
    question: 'Wie könntest du heute ein guter Freund für dich selbst sein?',
  },
  geld: {
    intro: 'Die Weisen trennen scharf zwischen dem, was wir haben, und dem, was wir brauchen.',
    question: 'Was davon brauchst du wirklich?',
  },
  krankheit: {
    intro: 'Der Körper kann leiden, ohne dass der Geist sich ergeben muss.',
    question: 'Was gibt dir gerade Kraft, auch wenn der Körper schwach ist?',
  },
  glueck: {
    intro: 'Glück finden die Weisen eher im Inneren als in den Umständen.',
    question: 'Was hat dich in letzter Zeit wirklich zufrieden gemacht?',
  },
  urteil: {
    intro: 'Oft quält uns nicht die Sache selbst, sondern die Geschichte, die wir uns darüber erzählen.',
    question: 'Wie würde ein neutraler Beobachter die Situation beschreiben?',
  },
  charakter: {
    intro: 'Wer du bist, zeigt sich in dem, was du tust, wenn es schwer wird.',
    question: 'Wie würde der Mensch handeln, der du sein willst?',
  },
  lernen: {
    intro: 'Lernen ist ein Weg, kein Ziel – und Zweifel gehören dazu.',
    question: 'Was hast du heute schon verstanden, das du gestern noch nicht wusstest?',
  },
  veraenderung: {
    intro: 'Alles verändert sich. Die Frage ist nur, ob wir mitgehen oder uns dagegenstemmen.',
    question: 'Was könnte diese Veränderung Gutes möglich machen?',
  },
  stress: {
    intro: 'Wenn alles gleichzeitig drängt, hilft es, einen Schritt zurückzutreten.',
    question: 'Welche eine Sache ist heute wirklich wichtig?',
  },
  schicksal: {
    intro: 'Manches trifft uns, ohne dass wir es gewählt haben. Die Haltung dazu wählen wir selbst.',
    question: 'Wie kannst du das Beste aus dem machen, was nun einmal so ist?',
  },
  bescheidenheit: {
    intro: 'Vergleiche sind ein Spiel, das man nicht gewinnen kann.',
    question: 'Woran misst du dich – und ist das wirklich dein eigener Maßstab?',
  },
  reden: {
    intro: 'Worte haben Gewicht – die gesagten und die ungesagten.',
    question: 'Was möchtest du wirklich sagen – und was lieber nicht?',
  },
  selbstwert: {
    intro: 'Dein Wert hängt nicht an deiner Leistung und nicht am Urteil anderer – das wussten schon die Alten.',
    question: 'Was würdest du einem guten Freund sagen, der so über sich denkt wie du gerade über dich?',
  },
  liebe: {
    intro: 'Liebe macht uns verletzlich – gerade weil sie so viel bedeutet.',
    question: 'Was davon liegt in deiner Hand – und was musst du dem anderen überlassen?',
  },
  entscheidung: {
    intro: 'Vor einer Entscheidung zu stehen heißt auch: Du hast eine Wahl. Das ist Freiheit, auch wenn es sich schwer anfühlt.',
    question: 'Welche Entscheidung würdest du treffen, wenn du keine Angst vor dem Scheitern hättest?',
  },
  sinn: {
    intro: 'Sich leer oder orientierungslos zu fühlen, kennen viele große Denker – oft war genau das der Anfang von etwas Neuem.',
    question: 'Wann hast du dich zuletzt lebendig gefühlt – und was hast du da getan?',
  },
  enttaeuschung: {
    intro: 'Enttäuscht zu werden tut weh, besonders von Menschen, denen man vertraut hat.',
    question: 'Was sagt das Verhalten des anderen über ihn aus – und was nicht über dich?',
  },
};

/** Offered when the mentor isn't sure what the problem is about. */
export const COMMON_THEMES: Theme[] = ['angst', 'stress', 'selbstwert', 'liebe', 'wut', 'verlust', 'einsamkeit', 'sinn', 'entscheidung', 'motivation'];

export const MENTOR_ASK_BACK = 'Ich möchte dich richtig verstehen. Worum geht es dir am ehesten?';

export const MENTOR_FALLBACK =
  'Ich möchte dich richtig verstehen. Erzähl mir gern mehr – oder wähle, worum es dir am ehesten geht:';

export const MENTOR_CRISIS =
  'Das, was du schreibst, klingt nach sehr viel Schmerz. Du musst damit nicht allein sein – bitte sprich jetzt mit einem Menschen. Die Telefonseelsorge ist rund um die Uhr für dich da, anonym und kostenlos.';

export const MENTOR_EXHAUSTED =
  'Das sind alle Stimmen, die ich dazu habe. Erzähl mir gern mehr – oder wähle oben eine andere Denkschule als Mentor.';
