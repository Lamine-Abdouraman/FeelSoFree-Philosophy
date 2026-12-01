import { CormorantGaramond_400Regular_Italic, CormorantGaramond_500Medium, CormorantGaramond_600SemiBold } from '@expo-google-fonts/cormorant-garamond';
import { Cinzel_500Medium, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import { Quicksand_500Medium, Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import { SpecialElite_400Regular } from '@expo-google-fonts/special-elite';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Appearance } from 'react-native';

import { initDatabase } from '@/db/database';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/hooks/use-theme';
import '@/lib/account';
import { rescheduleDailyQuotes, useLastNotificationResponse } from '@/lib/notifications';
import { useSettings } from '@/lib/settings';

// Synchronous and idempotent: seeds SQLite on first launch (or after a data update).
initDatabase();
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  // Keys are the family names used in constants/theme.ts (Fonts).
  const [fontsLoaded, fontError] = useFonts({
    Garamond: CormorantGaramond_500Medium,
    'Garamond-Italic': CormorantGaramond_400Regular_Italic,
    'Garamond-SemiBold': CormorantGaramond_600SemiBold,
    Quicksand: Quicksand_500Medium,
    'Quicksand-Bold': Quicksand_700Bold,
    // Quote-of-the-day visuals: Roman capitals for the Stoa tablet, typewriter for the 19th century.
    Cinzel: Cinzel_500Medium,
    'Cinzel-SemiBold': Cinzel_700Bold,
    SpecialElite: SpecialElite_400Regular,
  });
  const ready = fontsLoaded || !!fontError;

  // Profile setting "Erscheinungsbild". Our own colors follow it via useColorScheme; on iOS/Android the
  // native override also switches system UI such as the tab bar and keyboard (not available on web).
  const { themeMode } = useSettings();
  useEffect(() => {
    if (typeof Appearance.setColorScheme === 'function') {
      Appearance.setColorScheme(themeMode === 'system' ? 'unspecified' : themeMode);
    }
  }, [themeMode]);

  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const colors = useTheme();
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: { ...base.colors, background: colors.background, card: colors.background, text: colors.text, primary: colors.accent, border: colors.border },
  };

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  // Keep the 30-day notification window topped up every time the app starts.
  useEffect(() => {
    rescheduleDailyQuotes().catch(() => {});
  }, []);

  // Tapping a daily-quote notification opens that quote.
  const response = useLastNotificationResponse();
  useEffect(() => {
    const quoteId = (response?.notification.request.content.data as { quoteId?: string } | undefined)?.quoteId;
    if (quoteId) router.push({ pathname: '/zitat/[id]', params: { id: quoteId } });
  }, [response]);

  if (!ready) return null;

  return (
    <ThemeProvider value={navTheme}>
      <Stack screenOptions={{ headerTintColor: colors.accent, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="zitat/[id]" options={{ presentation: 'modal', title: 'Zitat' }} />
        <Stack.Screen name="anmelden" options={{ presentation: 'modal', title: 'Konto' }} />
      </Stack>
    </ThemeProvider>
  );
}
