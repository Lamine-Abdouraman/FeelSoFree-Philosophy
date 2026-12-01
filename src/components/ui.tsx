import type { ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type SwitchProps,
  type TextProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, Fonts, MaxContentWidth, Spacing, TopTabInset } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { toggleFavorite, useSettings } from '@/lib/settings';

export function Screen({ children, tabbed = true, header = false }: { children: ReactNode; tabbed?: boolean; header?: boolean }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentInsetAdjustmentBehavior={header ? 'automatic' : 'never'}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[
        styles.screen,
        {
          paddingTop: (header ? 0 : insets.top + (tabbed ? TopTabInset : 0)) + Spacing.four,
          paddingBottom: insets.bottom + (tabbed ? BottomTabInset : 0) + Spacing.five,
        },
      ]}>
      <View style={styles.column}>{children}</View>
    </ScrollView>
  );
}

type Variant = 'title' | 'heading' | 'body' | 'caption' | 'quote' | 'eyebrow';

export function T({ variant = 'body', style, ...rest }: TextProps & { variant?: Variant }) {
  const theme = useTheme();
  const color = variant === 'caption' || variant === 'eyebrow' ? theme.textSecondary : theme.text;
  return <Text {...rest} style={[styles[variant], { color }, style]} />;
}

/** Fades and slides in on mount; `index` staggers lists. Respects the system "reduce motion" setting. */
export function Appear({ children, index = 0, style }: { children: ReactNode; index?: number; style?: StyleProp<ViewStyle> }) {
  const reduced = useReducedMotion();
  return (
    <Animated.View entering={reduced ? undefined : FadeInDown.duration(420).delay(Math.min(index, 8) * 60)} style={style}>
      {children}
    </Animated.View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const theme = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: theme.backgroundElement, borderColor: theme.border }, style]}>{children}</View>
  );
}

/** Pressable that gently scales down while pressed. */
export function PressableScale({ style, children, ...rest }: PressableProps & { style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return (
    <Pressable
      {...rest}
      onPressIn={(e) => {
        scale.set(withSpring(0.96, { duration: 150 }));
        rest.onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.set(withSpring(1, { duration: 250 }));
        rest.onPressOut?.(e);
      }}>
      <Animated.View style={[style, animated]}>{children}</Animated.View>
    </Pressable>
  );
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  disabled,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}) {
  const theme = useTheme();
  const bg = kind === 'primary' ? theme.accent : theme.backgroundSelected;
  const fg = kind === 'primary' ? theme.onAccent : kind === 'danger' ? theme.danger : theme.text;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, { backgroundColor: bg, opacity: disabled ? 0.4 : 1 }]}>
      <Text style={[styles.buttonLabel, { color: fg }]}>{label}</Text>
    </PressableScale>
  );
}

export function Toggle(props: SwitchProps) {
  const theme = useTheme();
  return (
    <Switch
      trackColor={{ false: theme.backgroundSelected, true: theme.accent }}
      thumbColor="#FFFFFF"
      // @ts-expect-error web-only prop of react-native-web
      activeThumbColor="#FFFFFF"
      ios_backgroundColor={theme.backgroundSelected}
      {...props}
    />
  );
}

export function Chip({ label, onPress, selected }: { label: string; onPress?: () => void; selected?: boolean }) {
  const theme = useTheme();
  return (
    <PressableScale
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? theme.accent : theme.backgroundSelected }]}>
      <Text style={[styles.chipLabel, { color: selected ? theme.onAccent : theme.text }]}>{label}</Text>
    </PressableScale>
  );
}

/** Heart toggle for a quote, with a little pop when it's switched on. */
export function FavoriteButton({ quoteId, color }: { quoteId: string; color: string }) {
  const { favorites } = useSettings();
  const on = favorites.includes(quoteId);
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={on ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}
      accessibilityState={{ selected: on }}
      hitSlop={10}
      onPress={() => {
        if (!on) scale.set(withSequence(withSpring(1.35, { duration: 160 }), withSpring(1, { duration: 300 })));
        toggleFavorite(quoteId);
      }}
      style={styles.iconButton}>
      <Animated.Text style={[styles.heart, { color }, animated]}>{on ? '♥' : '♡'}</Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: Spacing.three, flexGrow: 1 },
  column: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', gap: Spacing.three },
  // Custom font families carry their own weight – no fontWeight, which breaks them on Android.
  title: { fontFamily: Fonts.serif, fontSize: 36, lineHeight: 42 },
  heading: { fontFamily: Fonts.rounded, fontSize: 18, lineHeight: 24 },
  body: { fontSize: 16, lineHeight: 23 },
  caption: { fontSize: 14, lineHeight: 20 },
  eyebrow: { fontFamily: Fonts.rounded, fontSize: 12, letterSpacing: 1.4, textTransform: 'uppercase' },
  quote: { fontFamily: Fonts.quote, fontSize: 24, lineHeight: 33 },
  card: { borderRadius: 20, padding: Spacing.four, gap: Spacing.three, borderWidth: StyleSheet.hairlineWidth },
  button: { minHeight: 48, borderRadius: 14, paddingHorizontal: Spacing.four, alignItems: 'center', justifyContent: 'center' },
  buttonLabel: { fontFamily: Fonts.rounded, fontSize: 16 },
  chip: { minHeight: 36, borderRadius: 18, paddingHorizontal: 14, justifyContent: 'center' },
  chipLabel: { fontFamily: Fonts.roundedMedium, fontSize: 14 },
  iconButton: { minWidth: 36, minHeight: 36, alignItems: 'center', justifyContent: 'center' },
  heart: { fontSize: 24, lineHeight: 28 },
});
