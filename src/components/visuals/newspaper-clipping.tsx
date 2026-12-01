// 20. Jahrhundert: a clipping from a yellowed newspaper with torn edges. It drops onto the page
// and settles slightly askew, like something pinned to a corkboard.
import { useEffect } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import { Fonts } from '@/constants/theme';
import type { Quote } from '@/data/quotes';
import { getPhilosopher } from '@/db/database';
import { dayNumber } from '@/lib/daily';

const PRINT = { text: '#1B1B1B', soft: '#5E5A50', accent: '#1B1B1B' };
const PAPER = '#E8E2CE';

/** Deterministic jagged edge so each clipping looks torn but never flickers between renders. */
function TornEdge({ flip, seed }: { flip?: boolean; seed: string }) {
  let h = 7;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const points: string[] = [];
  for (let x = 0; x <= 300; x += 6) {
    h = (h * 1103515245 + 12345) >>> 0;
    points.push(`${x} ${2 + (h % 7)}`);
  }
  const d = `M0 12 L${points.join(' L')} L300 12 Z`;
  return (
    <Svg width="100%" height={12} viewBox="0 0 300 12" preserveAspectRatio="none" style={flip ? { transform: [{ scaleY: -1 }] } : undefined}>
      <Path d={d} fill={PAPER} />
    </Svg>
  );
}

export function NewspaperClipping({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const reduced = useReducedMotion();
  const name = getPhilosopher(quote.philosopherId)?.name ?? '';
  const drop = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (!reduced) drop.set(withSpring(1, { damping: 9, stiffness: 90 }));
  }, [reduced, drop]);

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, drop.get() * 2),
    transform: [{ translateY: (1 - drop.get()) * -60 }, { rotate: `${-7 + 5.8 * drop.get()}deg` }, { scale: 1.08 - 0.08 * drop.get() }],
  }));

  const date = new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Animated.View style={[styles.shadow, style]}>
      <TornEdge seed={quote.id} />
      <ImageBackground source={require('@/assets/images/newsprint.jpg')} resizeMode="cover" style={styles.paper}>
        <Text style={styles.masthead}>DAS TAGESBLATT DER WEISHEIT</Text>
        <View style={styles.rules}>
          <Text style={styles.edition}>Nr. {dayNumber(new Date()) % 10000}</Text>
          <Text style={styles.edition}>{schoolName}</Text>
          <Text style={styles.edition}>{date}</Text>
        </View>
        <Text style={styles.headline}>{name} meint:</Text>
        <Text selectable style={[styles.quote, big && styles.quoteBig]}>
          {/* Drop cap on the first letter, like a column opener. */}
          <Text style={styles.dropCap}>{quote.text[0]}</Text>
          {quote.text.slice(1)}
        </Text>
        <QuoteFooter quote={quote} ink={PRINT} nameStyle={{ fontSize: 16 }} />
      </ImageBackground>
      <TornEdge flip seed={`${quote.id}b`} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shadow: { marginHorizontal: 6, shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 8, shadowOffset: { width: 2, height: 6 }, elevation: 5 },
  paper: { overflow: 'hidden', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 18, gap: 10, backgroundColor: PAPER },
  masthead: { fontFamily: Fonts.serif, fontSize: 19, letterSpacing: 1, color: PRINT.text, textAlign: 'center' },
  rules: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 2, borderBottomWidth: 1, borderColor: PRINT.text, paddingVertical: 3 },
  edition: { fontFamily: Fonts.quote, fontSize: 12, color: PRINT.soft },
  headline: { fontFamily: Fonts.serif, fontSize: 24, lineHeight: 28, color: PRINT.text, marginTop: 4 },
  quote: { fontFamily: Fonts.quote, fontSize: 19, lineHeight: 27, color: PRINT.text, textAlign: 'justify' },
  quoteBig: { fontSize: 23, lineHeight: 32 },
  dropCap: { fontFamily: Fonts.serif, fontSize: 36, lineHeight: 36 },
});
