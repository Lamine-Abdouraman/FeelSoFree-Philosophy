import '@/global.css';

import { Platform } from 'react-native';

import type { AccentKey } from '@/lib/settings';

// Feel So Free brand: navy wordmark, teal→orange bird on warm off-white paper.
// Matches the icon, splash and notification colors in app.json.
export const Colors = {
  light: {
    text: '#1B2F4B',
    background: '#F7F5F0',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E7ECEF',
    textSecondary: '#5B6878',
    accent: '#1E5B8C',
    warm: '#D9772B',
    onAccent: '#FFFFFF',
    border: '#E3E1DA',
    danger: '#B3261E',
  },
  dark: {
    text: '#EEF2F5',
    background: '#0F1720',
    backgroundElement: '#17212C',
    backgroundSelected: '#22303E',
    textSecondary: '#9AA8B6',
    accent: '#5EC2C9',
    warm: '#F4A259',
    onAccent: '#0B1A22',
    border: '#253341',
    danger: '#F2B8B5',
  },
};

export type Palette = { [K in keyof typeof Colors.light]: string };

/** Accent colors the user can pick in the profile (light / dark variant). */
export const Accents: Record<AccentKey, { label: string; light: string; dark: string }> = {
  blau: { label: 'Nachtblau', light: '#1E5B8C', dark: '#5EC2C9' },
  teal: { label: 'Türkis', light: '#12747D', dark: '#62D0C6' },
  orange: { label: 'Abendrot', light: '#B85A17', dark: '#F4A259' },
  violett: { label: 'Lavendel', light: '#62468F', dark: '#B9A2E8' },
  gruen: { label: 'Olive', light: '#3D6E47', dark: '#93CF9F' },
};

/** Parchment scroll palette – the same in light and dark mode, it is a physical object. */
export const Parchment = {
  ink: '#3A2917',
  inkSoft: '#6E5337',
  accent: '#7A3E12',
  woodDark: '#4A2C14',
  wood: '#8B5A2B',
  woodLight: '#C08A52',
};

// Loaded in the root layout via expo-font (see src/app/_layout.tsx).
export const Fonts = {
  serif: 'Garamond-SemiBold',
  quote: 'Garamond',
  quoteItalic: 'Garamond-Italic',
  rounded: 'Quicksand-Bold',
  roundedMedium: 'Quicksand',
};

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
/** Web renders the tab bar at the top instead. */
export const TopTabInset = Platform.select({ web: 64 }) ?? 0;
export const MaxContentWidth = 800;
