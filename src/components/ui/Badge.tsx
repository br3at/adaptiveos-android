import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

type BadgeVariant = 'default' | 'success' | 'warning' | 'destructive' | 'muted' | 'purple';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const { colors: c } = useTheme();

  const { bg, fg } = getColors(variant, c);

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.label, { color: fg }]}>{label}</Text>
    </View>
  );
}

function getColors(
  variant: BadgeVariant,
  c: ReturnType<typeof useTheme>['colors'],
): { bg: string; fg: string } {
  switch (variant) {
    case 'success':
      return { bg: c.successMuted, fg: c.success };
    case 'warning':
      return { bg: c.warningMuted, fg: c.warning };
    case 'destructive':
      return { bg: c.destructive + '20', fg: c.destructive };
    case 'muted':
      return { bg: c.surfaceElevated, fg: c.textMuted };
    case 'purple':
      return { bg: c.purpleMuted, fg: c.purple };
    default:
      return { bg: c.accent, fg: c.text };
  }
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
});
