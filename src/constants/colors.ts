export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  card: string;
  cardBorder: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  primary: string;
  primaryForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  input: string;
  ring: string;
  destructive: string;
  destructiveForeground: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  purple: string;
  purpleMuted: string;
  blue: string;
  blueMuted: string;
  tabBar: string;
  tabBarBorder: string;
  tabIconDefault: string;
  tabIconSelected: string;
}

export type ColorScheme = 'dark' | 'light';

export const Colors: Record<ColorScheme, ThemeColors> = {
  dark: {
    background: '#09090b',
    surface: '#18181b',
    surfaceElevated: '#27272a',
    card: '#18181b',
    cardBorder: '#27272a',
    text: '#fafafa',
    textMuted: '#a1a1aa',
    textSubtle: '#71717a',
    primary: '#fafafa',
    primaryForeground: '#09090b',
    accent: '#3f3f46',
    accentForeground: '#fafafa',
    border: '#27272a',
    input: '#27272a',
    ring: '#d4d4d8',
    destructive: '#ef4444',
    destructiveForeground: '#fafafa',
    success: '#22c55e',
    successMuted: '#14532d',
    warning: '#f97316',
    warningMuted: '#431407',
    purple: '#a78bfa',
    purpleMuted: '#2e1065',
    blue: '#60a5fa',
    blueMuted: '#1e3a5f',
    tabBar: '#09090b',
    tabBarBorder: '#27272a',
    tabIconDefault: '#52525b',
    tabIconSelected: '#fafafa',
  },
  light: {
    background: '#fafafa',
    surface: '#ffffff',
    surfaceElevated: '#f4f4f5',
    card: '#ffffff',
    cardBorder: '#e4e4e7',
    text: '#09090b',
    textMuted: '#71717a',
    textSubtle: '#a1a1aa',
    primary: '#09090b',
    primaryForeground: '#fafafa',
    accent: '#f4f4f5',
    accentForeground: '#18181b',
    border: '#e4e4e7',
    input: '#f4f4f5',
    ring: '#09090b',
    destructive: '#ef4444',
    destructiveForeground: '#fafafa',
    success: '#16a34a',
    successMuted: '#dcfce7',
    warning: '#ea580c',
    warningMuted: '#fff7ed',
    purple: '#7c3aed',
    purpleMuted: '#ede9fe',
    blue: '#2563eb',
    blueMuted: '#eff6ff',
    tabBar: '#ffffff',
    tabBarBorder: '#e4e4e7',
    tabIconDefault: '#9ca3af',
    tabIconSelected: '#09090b',
  },
};
