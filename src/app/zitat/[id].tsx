import { useLocalSearchParams } from 'expo-router';

import { QuoteCard } from '@/components/quote-card';
import { Screen, T } from '@/components/ui';
import { getQuote } from '@/db/database';

/** Opened when a daily-quote notification is tapped. */
export default function QuoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const quote = getQuote(id);
  return (
    <Screen header tabbed={false}>
      {quote ? <QuoteCard quote={quote} large /> : <T variant="heading">Zitat nicht gefunden.</T>}
    </Screen>
  );
}
