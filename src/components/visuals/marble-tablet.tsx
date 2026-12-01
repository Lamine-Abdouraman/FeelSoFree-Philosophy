// Stoa: a marble tablet with a pediment, the quote carved in Roman capitals. It rises into
// place, then the inscription appears line by line as if being chiselled.
import { ImageBackground, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInUp, useReducedMotion } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop } from 'react-native-svg';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import type { Quote } from '@/data/quotes';

const STONE = { text: '#3B3E44', soft: '#6C7078', accent: '#5B3A1E' };
// Carved look: dark letters with a light edge underneath, like light catching the cut.
const carved = { textShadowColor: 'rgba(255,255,255,0.85)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 0 };

function Pediment() {
  return (
    <Svg width="100%" height={44} viewBox="0 0 300 44" preserveAspectRatio="none">
      <Defs>
        <SvgGradient id="ped" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#F4F2EE" />
          <Stop offset="1" stopColor="#D9D6CF" />
        </SvgGradient>
      </Defs>
      <Path d="M0 44 L150 2 L300 44 Z" fill="url(#ped)" stroke="#B9B5AC" strokeWidth={1.5} />
      <Path d="M40 40 L150 10 L260 40" fill="none" stroke="#C9C5BC" strokeWidth={1} />
    </Svg>
  );
}

export function MarbleTablet({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const reduced = useReducedMotion();
  const enter = (delay: number) => (reduced ? undefined : FadeIn.duration(700).delay(delay));

  return (
    <Animated.View entering={reduced ? undefined : FadeInUp.duration(800).springify().damping(16)} style={styles.shadow}>
      <Pediment />
      <ImageBackground source={require('@/assets/images/marble.jpg')} resizeMode="cover" style={styles.stone}>
        <View style={styles.bevel}>
          <Animated.Text entering={enter(500)} style={[styles.header, carved]}>
            ✦ {schoolName.toUpperCase()} ✦
          </Animated.Text>
          <Animated.Text entering={enter(900)} selectable style={[styles.quote, big && styles.quoteBig, carved]}>
            {quote.text}
          </Animated.Text>
          <Animated.View entering={enter(1500)}>
            <View style={styles.rule} />
            <QuoteFooter
              quote={quote}
              ink={{ ...STONE, nameFont: 'Cinzel-SemiBold' }}
              nameStyle={{ fontSize: 16, letterSpacing: 1 }}
            />
          </Animated.View>
        </View>
      </ImageBackground>
      <View style={styles.base} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shadow: { shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 6 },
  stone: { marginHorizontal: 8, borderRadius: 4, overflow: 'hidden' },
  bevel: {
    margin: 10,
    paddingHorizontal: 18,
    paddingVertical: 22,
    gap: 18,
    borderWidth: 2,
    borderColor: 'rgba(160,156,148,0.55)',
    borderRadius: 2,
  },
  header: { fontFamily: 'Cinzel-SemiBold', fontSize: 12, letterSpacing: 3, color: STONE.soft, textAlign: 'center' },
  quote: { fontFamily: 'Cinzel', fontSize: 20, lineHeight: 30, color: STONE.text, textAlign: 'center', letterSpacing: 0.5 },
  quoteBig: { fontSize: 24, lineHeight: 35 },
  rule: { height: 1, backgroundColor: 'rgba(120,116,108,0.4)', marginBottom: 12 },
  base: { height: 14, marginTop: -2, backgroundColor: '#CFCBC3', borderBottomLeftRadius: 4, borderBottomRightRadius: 4, borderTopWidth: 1, borderColor: '#B9B5AC' },
});
