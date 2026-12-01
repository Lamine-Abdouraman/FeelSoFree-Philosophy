import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card, FavoriteButton, T } from '@/components/ui';
import { Fonts } from '@/constants/theme';
import type { Quote } from '@/data/quotes';
import { getPhilosopher } from '@/db/database';
import { useTheme } from '@/hooks/use-theme';
import { shareQuote } from '@/lib/invite';
import { useSettings } from '@/lib/settings';

export function QuoteCard({ quote, large, footer }: { quote: Quote; large?: boolean; footer?: React.ReactNode }) {
  const theme = useTheme();
  const { quoteSize } = useSettings();
  const philosopher = getPhilosopher(quote.philosopherId);
  const name = philosopher?.name ?? '';
  const size = (large ? 27 : 23) + (quoteSize === 'gross' ? 4 : 0);

  return (
    <Card>
      <T variant="quote" style={{ fontSize: size, lineHeight: Math.round(size * 1.38) }} selectable>
        „{quote.text}“
      </T>
      <View style={styles.meta}>
        <View style={styles.attribution}>
          <Link href={{ pathname: '/philosophen/[id]', params: { id: quote.philosopherId } }} asChild>
            <Pressable accessibilityRole="link" hitSlop={8}>
              <T style={[styles.name, { color: theme.accent }]}>— {name}</T>
            </Pressable>
          </Link>
          <T variant="caption" style={{ fontFamily: Fonts.quoteItalic, fontSize: 15 }}>
            {quote.source}
          </T>
        </View>
        <FavoriteButton quoteId={quote.id} color={theme.accent} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zitat teilen und Freunde einladen"
          hitSlop={10}
          onPress={() => shareQuote(quote, name)}
          style={({ pressed }) => [styles.share, { borderColor: theme.border, opacity: pressed ? 0.6 : 1 }]}>
          <T variant="caption" style={{ color: theme.text, fontFamily: Fonts.rounded, fontSize: 13 }}>
            Teilen
          </T>
        </Pressable>
      </View>
      {footer}
    </Card>
  );
}

const styles = StyleSheet.create({
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  attribution: { flex: 1, gap: 2 },
  name: { fontFamily: Fonts.serif, fontSize: 18 },
  share: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 },
});
