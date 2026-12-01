import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type TextStyle } from 'react-native';

import { FavoriteButton } from '@/components/ui';
import { Fonts } from '@/constants/theme';
import type { Quote } from '@/data/quotes';
import { getPhilosopher } from '@/db/database';
import { shareQuote } from '@/lib/invite';

export type Ink = { text: string; soft: string; accent: string; nameFont?: string; sourceFont?: string };

/** Name (links to the philosopher), source, favorite and share – styled in the host object's ink. */
export function QuoteFooter({ quote, ink, nameStyle }: { quote: Quote; ink: Ink; nameStyle?: TextStyle }) {
  const name = getPhilosopher(quote.philosopherId)?.name ?? '';
  return (
    <View style={styles.meta}>
      <View style={{ flex: 1, gap: 2 }}>
        <Link href={{ pathname: '/philosophen/[id]', params: { id: quote.philosopherId } }} asChild>
          <Pressable accessibilityRole="link" hitSlop={8}>
            <Text style={[styles.name, { color: ink.accent, fontFamily: ink.nameFont ?? Fonts.serif }, nameStyle]}>— {name}</Text>
          </Pressable>
        </Link>
        <Text style={[styles.source, { color: ink.soft, fontFamily: ink.sourceFont ?? Fonts.quoteItalic }]}>{quote.source}</Text>
      </View>
      <FavoriteButton quoteId={quote.id} color={ink.accent} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Zitat teilen und Freunde einladen"
        hitSlop={10}
        onPress={() => shareQuote(quote, name)}
        style={({ pressed }) => [styles.share, { borderColor: ink.soft, opacity: pressed ? 0.6 : 1 }]}>
        <Text style={[styles.shareLabel, { color: ink.text }]}>Teilen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontSize: 19 },
  source: { fontSize: 15 },
  share: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
  shareLabel: { fontFamily: Fonts.rounded, fontSize: 13 },
});
