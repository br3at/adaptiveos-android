import { useColorScheme } from 'react-native';
import { Colors, type ThemeColors } from '@/constants/colors';

export function useTheme(): { colors: ThemeColors; isDark: boolean } {
  const scheme = useColorScheme() ?? 'dark';
  return {
    colors: Colors[scheme],
    isDark: scheme === 'dark',
  };
}
