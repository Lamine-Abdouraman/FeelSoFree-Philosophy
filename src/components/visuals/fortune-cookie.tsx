// Östliche Weisheit: a fortune cookie. Tap it and it wobbles, cracks into two halves and the
// paper slip with the quote slides out – complete with lucky numbers.
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { QuoteFooter } from '@/components/visuals/quote-footer';
import { Fonts } from '@/constants/theme';
import type { Quote } from '@/data/quotes';
import { useTheme } from '@/hooks/use-theme';

const RED = '#A61B1B';
const SLIP = { text: '#5A1010', soft: '#9B5A55', accent: RED };

// The two halves share the jagged break line down the middle.
const LEFT = 'M10 110 C 12 50, 55 12, 110 12 L 103 30 L 114 45 L 105 60 L 110 72 C 70 74, 35 90, 10 110 Z';
const RIGHT = 'M110 12 C 165 12, 208 50, 210 110 C 185 90, 150 74, 110 72 L 105 60 L 114 45 L 103 30 Z';

function Half({ d, crease, hollow }: { d: string; crease: string; hollow: string }) {
  return (
    <Svg width={220} height={124} viewBox="0 0 220 124">
      <Defs>
        <LinearGradient id="bake" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#F8D79A" />
          <Stop offset="0.55" stopColor="#E7A652" />
          <Stop offset="1" stopColor="#C77A2C" />
        </LinearGradient>
      </Defs>
      <Path d={d} fill="url(#bake)" stroke="#A9651F" strokeWidth={2} strokeLinejoin="round" />
      {/* The hollow inside the fold – what makes it read as a fortune cookie, not a croissant. */}
      <Path d={hollow} fill="#8E4E17" opacity={0.45} />
      <Path d={crease} fill="none" stroke="#B8732A" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
    </Svg>
  );
}

function luckyNumbers(id: string) {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const nums = new Set<number>();
  while (nums.size < 5) {
    h = Math.imul(h ^ (h >>> 13), 2654435761);
    nums.add(((h >>> 0) % 49) + 1);
  }
  return [...nums].sort((a, b) => a - b).join(' · ');
}

export function FortuneCookie({ quote, schoolName, big }: { quote: Quote; schoolName: string; big: boolean }) {
  const theme = useTheme();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);

  const wobble = useSharedValue(0);
  const crack = useSharedValue(0);
  const slip = useSharedValue(0);
  const pulse = useSharedValue(1);

  // Gentle "tap me" breathing while closed.
  useEffect(() => {
    if (!reduced) pulse.set(withRepeat(withSequence(withTiming(1.05, { duration: 700 }), withTiming(1, { duration: 700 })), -1));
  }, [reduced, pulse]);

  function openCookie() {
    if (open) return;
    setOpen(true);
    pulse.set(withTiming(1, { duration: 100 }));
    if (reduced) {
      crack.set(1);
      slip.set(1);
      return;
    }
    wobble.set(withSequence(withTiming(-6, { duration: 70 }), withTiming(6, { duration: 70 }), withTiming(-4, { duration: 70 }), withTiming(0, { duration: 70 })));
    crack.set(withDelay(280, withSpring(1, { damping: 11, stiffness: 120 })));
    slip.set(withDelay(520, withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) })));
  }

  const cookieStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.get() }, { rotate: `${wobble.get()}deg` }] }));
  const leftStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -46 * crack.get() }, { translateY: 6 * crack.get() }, { rotate: `${-22 * crack.get()}deg` }],
  }));
  const rightStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: 46 * crack.get() }, { translateY: 6 * crack.get() }, { rotate: `${22 * crack.get()}deg` }],
  }));
  const slipStyle = useAnimatedStyle(() => ({ height: slip.get() * height, opacity: Math.min(1, slip.get() * 3) }));

  return (
    <View style={styles.wrap}>
      <Text style={[styles.eyebrow, { color: theme.textSecondary }]}>☯ {schoolName.toUpperCase()} ☯</Text>
      <Pressable
        onPress={openCookie}
        disabled={open}
        accessibilityRole="button"
        accessibilityLabel={open ? 'Geöffneter Glückskeks' : 'Glückskeks öffnen'}
        hitSlop={12}>
        <Animated.View style={[styles.cookie, cookieStyle]}>
          <Animated.View style={[StyleSheet.absoluteFill, leftStyle]}>
            <Half d={LEFT} crease="M 58 84 C 70 62, 86 46, 104 36" hollow="M 12 108 C 40 88, 72 76, 110 72 L 110 64 C 74 66, 44 78, 12 108 Z" />
          </Animated.View>
          <Animated.View style={[StyleSheet.absoluteFill, rightStyle]}>
            <Half d={RIGHT} crease="M 162 84 C 150 62, 134 46, 116 36" hollow="M 208 108 C 180 88, 148 76, 110 72 L 110 64 C 146 66, 176 78, 208 108 Z" />
          </Animated.View>
        </Animated.View>
      </Pressable>

      {!open && <Text style={[styles.hint, { color: theme.textSecondary }]}>Tippe auf den Glückskeks</Text>}

      <Animated.View style={[styles.slipClip, slipStyle]}>
        <View style={styles.slipMeasure} onLayout={(e) => setHeight(Math.ceil(e.nativeEvent.layout.height))}>
          <View style={styles.slip}>
            <Text selectable style={[styles.quote, big && styles.quoteBig]}>
              {quote.text}
            </Text>
            <Text style={styles.lucky}>Glückszahlen: {luckyNumbers(quote.id)}</Text>
            <QuoteFooter quote={quote} ink={SLIP} />
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 10, paddingVertical: 6 },
  eyebrow: { fontFamily: Fonts.rounded, fontSize: 12, letterSpacing: 2 },
  cookie: { width: 220, height: 124 },
  hint: { fontFamily: Fonts.roundedMedium, fontSize: 14 },
  slipClip: { alignSelf: 'stretch', overflow: 'hidden', marginTop: -18 },
  slipMeasure: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 6, paddingBottom: 8 },
  slip: {
    backgroundColor: '#FFFDF8',
    borderRadius: 3,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderColor: 'rgba(166,27,27,0.25)',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  quote: { fontFamily: Fonts.roundedMedium, fontSize: 19, lineHeight: 27, color: RED, textAlign: 'center' },
  quoteBig: { fontSize: 23, lineHeight: 32 },
  lucky: { fontFamily: Fonts.rounded, fontSize: 12, letterSpacing: 1, color: SLIP.soft, textAlign: 'center' },
});
