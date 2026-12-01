// Picks the object the quote of the day appears on, by the philosopher's school.
import { FortuneCookie } from '@/components/visuals/fortune-cookie';
import { MarbleTablet } from '@/components/visuals/marble-tablet';
import { NewspaperClipping } from '@/components/visuals/newspaper-clipping';
import { ParchmentScroll } from '@/components/visuals/parchment-scroll';
import { SealedLetter } from '@/components/visuals/sealed-letter';
import { TypewriterSheet } from '@/components/visuals/typewriter-sheet';
import type { Quote } from '@/data/quotes';
import { getPhilosopher, getSchools } from '@/db/database';
import { useSettings } from '@/lib/settings';

const BY_SCHOOL = {
  stoa: MarbleTablet,
  antike: ParchmentScroll,
  osten: FortuneCookie,
  neuzeit: SealedLetter,
  moderne: TypewriterSheet,
  gegenwart: NewspaperClipping,
} as const;

export function DailyQuoteVisual({ quote }: { quote: Quote }) {
  const { quoteSize } = useSettings();
  const schoolId = getPhilosopher(quote.philosopherId)?.schoolId ?? 'antike';
  const schoolName = getSchools().find((s) => s.id === schoolId)?.name ?? '';
  const Visual = BY_SCHOOL[schoolId as keyof typeof BY_SCHOOL] ?? ParchmentScroll;
  return <Visual quote={quote} schoolName={schoolName} big={quoteSize === 'gross'} />;
}
