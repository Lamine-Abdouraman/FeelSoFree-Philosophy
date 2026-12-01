import { useColorScheme as useSystemScheme } from 'react-native';

import { useSettings } from '@/lib/settings';

/** The system scheme, unless the user picked "Hell" or "Dunkel" in the profile. */
export function useColorScheme() {
  const system = useSystemScheme();
  const { themeMode } = useSettings();
  return themeMode === 'system' ? system : themeMode;
}
