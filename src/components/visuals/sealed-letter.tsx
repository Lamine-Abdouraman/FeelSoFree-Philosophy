// Renaissance & Aufklärung: a folded letter closed with a red wax seal. The seal breaks, the
// letter unfolds and reveals the quote in handwriting-like italics, signed by the philosopher.
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import { Fonts } from '@/constants/theme';
import type { Quote } from '@/data/quotes';
import { getPhilosopher } from '@/db/database';

const INK = { text: '#1F2340', soft: '#5C5A6E', accent: '#7E1F1F' };
const FOLDED = 96;

export function SealedLetter({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const reduced = useReducedMotion();
  // Seal monogram: initial of the surname (Kant → K, La Rochefoucauld → R).
  const initial = (getPhilosopher(quote.philosopherId)?.name ?? '?').split(' ').at(-1)![0];
  const [height, setHeight] = useState(0);
  const seal = useSharedValue(reduced ? 1 : 0);
  const unfold = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (height === 0 || reduced) return;
    seal.set(withDelay(400, withTiming(1, { duration: 600, easing: Easing.in(Easing.back(2)) })));
    unfold.set(withDelay(900, withTiming(1, { duration: 1000, easing: Easing.out(Easing.cubic) })));
  }, [height, reduced, seal, unfold]);

  const paperStyle = useAnimatedStyle(() => ({ height: height ? FOLDED + (height - FOLDED) * unfold.get() : FOLDED }));
  const sealStyle = useAnimatedStyle(() => ({
    opacity: 1 - seal.get(),
    transform: [{ scale: 1 + 0.35 * seal.get() }, { rotate: `${-25 * seal.get()}deg` }],
  }));
  const foldStyle = useAnimatedStyle(() => ({ opacity: 1 - unfold.get() }));
  const textStyle = useAnimatedStyle(() => ({ opacity: unfold.get() }));

  return (
    <View style={styles.shadow}>
      <Animated.View style={[styles.paper, paperStyle]}>
        <View style={styles.measure} onLayout={(e) => setHeight(Math.ceil(e.nativeEvent.layout.height))}>
          <ImageBackground source={require('@/assets/images/paper.jpg')} resizeMode="cover" style={{ width: '100%' }}>
            <Animated.View style={[styles.inner, textStyle]}>
              <Text style={styles.dateline}>{schoolName}</Text>
              <Text style={styles.salutation}>Mein lieber Freund,</Text>
              <Text selectable style={[styles.quote, big && styles.quoteBig]}>
                {quote.text}
              </Text>
              <Text style={styles.closing}>In aufrichtiger Verbundenheit</Text>
              <QuoteFooter quote={quote} ink={{ ...INK, nameFont: Fonts.quoteItalic }} nameStyle={{ fontSize: 22 }} />
            </Animated.View>
          </ImageBackground>
        </View>
        {/* Fold shading, visible while the letter is still folded. */}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, foldStyle]}>
          <LinearGradient colors={['rgba(120,90,50,0)', 'rgba(120,90,50,0.25)']} style={{ flex: 1 }} />
        </Animated.View>
      </Animated.View>

      <Animated.View pointerEvents="none" style={[styles.seal, sealStyle]}>
        <View style={styles.sealInner}>
          <Text style={styles.sealLetter}>{initial}</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  paper: { overflow: 'hidden', borderRadius: 3, marginHorizontal: 4 },
  measure: { position: 'absolute', top: 0, left: 0, right: 0 },
  inner: { paddingHorizontal: 26, paddingTop: 26, paddingBottom: 24, gap: 14 },
  dateline: { fontFamily: Fonts.quoteItalic, fontSize: 15, color: INK.soft, textAlign: 'right' },
  salutation: { fontFamily: Fonts.quoteItalic, fontSize: 21, color: INK.text },
  quote: { fontFamily: Fonts.quoteItalic, fontSize: 24, lineHeight: 34, color: INK.text },
  quoteBig: { fontSize: 29, lineHeight: 40 },
  closing: { fontFamily: Fonts.quoteItalic, fontSize: 18, color: INK.soft, marginTop: 4 },
  seal: { position: 'absolute', top: FOLDED - 34, alignSelf: 'center', width: 64, height: 64, borderRadius: 32, backgroundColor: '#9E1B1B', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 6 },
  sealInner: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: 'rgba(255,210,200,0.45)', alignItems: 'center', justifyContent: 'center', backgroundColor: '#B42525' },
  sealLetter: { fontFamily: Fonts.serif, fontSize: 24, color: 'rgba(255,225,215,0.9)' },
});
