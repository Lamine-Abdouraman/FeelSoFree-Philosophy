// Antikes Griechenland: a parchment scroll between two wooden rollers that unrolls on mount.
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import { Fonts, Parchment } from '@/constants/theme';
import type { Quote } from '@/data/quotes';

function Roller() {
  return (
    <View style={styles.rollerRow}>
      <View style={[styles.knob, { left: 0 }]} />
      <LinearGradient
        colors={[Parchment.woodDark, Parchment.woodLight, Parchment.wood, Parchment.woodDark]}
        locations={[0, 0.35, 0.65, 1]}
        style={styles.roller}
      />
      <View style={[styles.knob, { right: 0 }]} />
    </View>
  );
}

export function ParchmentScroll({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const reduced = useReducedMotion();
  const [height, setHeight] = useState(0);
  const unroll = useSharedValue(reduced ? 1 : 0);
  const ink = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    if (height === 0 || reduced) return;
    unroll.set(withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) }));
    ink.set(withDelay(650, withTiming(1, { duration: 700 })));
  }, [height, reduced, unroll, ink]);

  const paperStyle = useAnimatedStyle(() => ({ height: unroll.get() * height }));
  const inkStyle = useAnimatedStyle(() => ({ opacity: ink.get(), transform: [{ translateY: (1 - ink.get()) * 10 }] }));

  return (
    <View>
      <Roller />
      <Animated.View style={[styles.paper, paperStyle]}>
        {/* Laid out at full size off-flow so the clip above can animate to its measured height. */}
        <View style={styles.paperContent} onLayout={(e) => setHeight(Math.ceil(e.nativeEvent.layout.height))}>
          <ImageBackground source={require('@/assets/images/parchment.jpg')} resizeMode="cover" style={{ width: '100%' }}>
            <Animated.View style={[styles.inner, inkStyle]}>
              <Text style={styles.ornament}>❦ {schoolName.toUpperCase()} ❦</Text>
              <Text selectable style={[styles.quote, big && styles.quoteBig]}>
                „{quote.text}“
              </Text>
              <QuoteFooter quote={quote} ink={{ text: Parchment.ink, soft: Parchment.inkSoft, accent: Parchment.accent }} />
            </Animated.View>
          </ImageBackground>
          {/* Shading where the paper curls onto the rollers. */}
          <LinearGradient colors={['rgba(74,44,20,0.45)', 'rgba(74,44,20,0)']} style={[styles.curl, { top: 0 }]} />
          <LinearGradient colors={['rgba(74,44,20,0)', 'rgba(74,44,20,0.45)']} style={[styles.curl, { bottom: 0 }]} />
        </View>
      </Animated.View>
      <Roller />
    </View>
  );
}

const styles = StyleSheet.create({
  rollerRow: { height: 26, justifyContent: 'center', zIndex: 2 },
  roller: {
    height: 22,
    marginHorizontal: 6,
    borderRadius: 11,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  knob: { position: 'absolute', width: 14, height: 30, borderRadius: 7, backgroundColor: Parchment.woodDark, zIndex: 3 },
  paper: { marginHorizontal: 18, overflow: 'hidden', marginVertical: -6 },
  paperContent: { position: 'absolute', top: 0, left: 0, right: 0 },
  inner: { paddingHorizontal: 26, paddingTop: 34, paddingBottom: 30, gap: 18 },
  ornament: { textAlign: 'center', color: Parchment.accent, fontFamily: Fonts.serif, fontSize: 13, letterSpacing: 2, opacity: 0.8 },
  quote: { fontFamily: Fonts.quoteItalic, fontSize: 26, lineHeight: 36, color: Parchment.ink, textAlign: 'center' },
  quoteBig: { fontSize: 31, lineHeight: 42 },
  curl: { position: 'absolute', left: 0, right: 0, height: 16 },
});
