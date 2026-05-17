import React from 'react';
import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StatCardProps {
  label: string;
  value: string;
  subtitle: string;
  accentColor: string;
  style?: ViewStyle;
}

export function StatCard({
  label,
  value,
  subtitle,
  accentColor,
  style,
}: StatCardProps) {
  const { colors: c } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: c.card, borderColor: c.cardBorder },
        style,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: accentColor }]} />
      <Text style={[styles.value, { color: c.text }]}>{value}</Text>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      <Text style={[styles.subtitle, { color: c.textMuted }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    minHeight: 100,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 10,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 11,
    marginTop: 2,
  },
});
