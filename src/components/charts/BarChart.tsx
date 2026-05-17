import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

export interface BarChartItem {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarChartItem[];
  maxValue?: number;
  height?: number;
  showValues?: boolean;
  barWidth?: number;
  gap?: number;
}

export function BarChart({
  data,
  maxValue,
  height = 120,
  showValues = true,
  barWidth = 32,
  gap = 8,
}: BarChartProps) {
  const { colors: c } = useTheme();
  const max = maxValue ?? Math.max(...data.map(d => d.value), 1);

  return (
    <View style={styles.container}>
      <View style={[styles.chartArea, { height }]}>
        {data.map((item, idx) => {
          const barHeight = Math.max((item.value / max) * height, 4);
          return (
            <View
              key={idx}
              style={[styles.column, { width: barWidth, marginRight: gap }]}
            >
              <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                {showValues && item.value > 0 ? (
                  <Text style={[styles.valueLabel, { color: c.textMuted }]}>
                    {item.value % 1 === 0 ? item.value : item.value.toFixed(1)}
                  </Text>
                ) : null}
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor: item.color ?? c.primary,
                      borderRadius: barWidth / 4,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
      <View style={[styles.labelRow, { paddingRight: gap }]}>
        {data.map((item, idx) => (
          <View key={idx} style={{ width: barWidth, marginRight: gap }}>
            <Text
              style={[styles.axisLabel, { color: c.textSubtle }]}
              numberOfLines={1}
            >
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  column: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: '100%',
  },
  valueLabel: {
    fontSize: 10,
    textAlign: 'center',
    marginBottom: 2,
  },
  labelRow: {
    flexDirection: 'row',
    marginTop: 6,
  },
  axisLabel: {
    fontSize: 10,
    textAlign: 'center',
  },
});
