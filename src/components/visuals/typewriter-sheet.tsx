// 19. Jahrhundert: a sheet in a typewriter. The quote is typed out character by character
// with a blinking cursor, then the author line appears.
import { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import type { Quote } from '@/data/quotes';

const TYPE = { text: '#23211E', soft: '#6A6560', accent: '#8A1C1C', nameFont: 'SpecialElite', sourceFont: 'SpecialElite' };
const TYPING_MS = 2600; // whole quote, whatever its length

export function TypewriterSheet({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const reduced = useReducedMotion();
  const full = `„${quote.text}“`;
  const [typed, setTyped] = useState(reduced ? full.length : 0);
  const [cursorOn, setCursorOn] = useState(true);
  const done = typed >= full.length;

  useEffect(() => {
    if (reduced) return;
    const step = Math.max(1, Math.ceil(full.length / (TYPING_MS / 30)));
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      let n = 0;
      timer = setInterval(() => {
        n = Math.min(full.length, n + step);
        setTyped(n);
        if (n >= full.length) clearInterval(timer);
      }, 30);
    }, 500);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [full.length, reduced]);

  useEffect(() => {
    const blink = setInterval(() => setCursorOn((c) => !c), 480);
    return () => clearInterval(blink);
  }, []);

  return (
    <Animated.View entering={reduced ? undefined : FadeInDown.duration(500)} style={styles.shadow}>
      {/* The typewriter's paper bail and platen. */}
      <View style={styles.platen}>
        <View style={styles.knob} />
        <View style={styles.roller} />
        <View style={styles.knob} />
      </View>
      <ImageBackground source={require('@/assets/images/paper.jpg')} resizeMode="cover" style={styles.sheet}>
        <Text style={styles.header}>— {schoolName} —</Text>
        <View>
          {/* Invisible full text reserves the final height so the sheet doesn't grow while typing. */}
          <Text style={[styles.quote, big && styles.quoteBig, { opacity: 0 }]} accessible={false}>
            {full}▌
          </Text>
          <Text selectable style={[styles.quote, big && styles.quoteBig, StyleSheet.absoluteFill]} accessibilityLabel={full}>
            {full.slice(0, typed)}
            <Text style={{ opacity: cursorOn ? 1 : 0 }}>▌</Text>
          </Text>
        </View>
        {done && (
          <Animated.View entering={reduced ? undefined : FadeIn.duration(500)}>
            <QuoteFooter quote={quote} ink={TYPE} nameStyle={{ fontSize: 17 }} />
          </Animated.View>
        )}
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shadow: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 5 }, elevation: 4 },
  platen: { flexDirection: 'row', alignItems: 'center', zIndex: 2 },
  roller: { flex: 1, height: 20, backgroundColor: '#2A2A2C', borderRadius: 10, borderWidth: 2, borderColor: '#46464A' },
  knob: { width: 16, height: 28, borderRadius: 5, backgroundColor: '#1C1C1E' },
  sheet: { overflow: 'hidden', marginHorizontal: 14, marginTop: -8, paddingHorizontal: 22, paddingTop: 26, paddingBottom: 22, gap: 16, minHeight: 200 },
  header: { fontFamily: 'SpecialElite', fontSize: 13, color: TYPE.soft, textAlign: 'center', letterSpacing: 1 },
  quote: { fontFamily: 'SpecialElite', fontSize: 18, lineHeight: 28, color: TYPE.text },
  quoteBig: { fontSize: 22, lineHeight: 33 },
});
