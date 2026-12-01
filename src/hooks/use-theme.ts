import { Accents, Colors, type Palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useSettings } from '@/lib/settings';

/** Current palette: light/dark (the user's override is applied app-wide in the root layout) plus the chosen accent. */
export function useTheme(): Palette {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const { accent } = useSettings();
  return { ...Colors[scheme], accent: Accents[accent]?.[scheme] ?? Colors[scheme].accent };
}
