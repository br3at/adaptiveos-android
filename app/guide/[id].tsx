import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { guides } from '@/data/guides';
import { Colors } from '@/constants/colors';

const CATEGORY_COLORS: Record<string, string> = {
  focus: '#60a5fa',
  sleep: '#a78bfa',
  clarity: '#34d399',
};

const CATEGORY_EMOJI: Record<string, string> = {
  focus: '🎯',
  sleep: '🌙',
  clarity: '💡',
};

export default function GuideDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];

  const guide = guides.find(g => g.id === id);

  if (!guide) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: c.background }}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: c.text, fontSize: 16 }}>Guide not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const accentColor = CATEGORY_COLORS[guide.category] ?? c.purple;

  return (
    <>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: c.background },
          headerTintColor: c.text,
          headerTitle: '',
          headerShadowVisible: false,
        }}
      />
      <SafeAreaView style={{ flex: 1, backgroundColor: c.background }} edges={['bottom']}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Category badge */}
          <View
            style={[styles.categoryBadge, { backgroundColor: accentColor + '20' }]}
          >
            <Text style={styles.categoryEmoji}>
              {CATEGORY_EMOJI[guide.category] ?? '📖'}
            </Text>
            <Text style={[styles.categoryText, { color: accentColor }]}>
              {guide.category.toUpperCase()}
            </Text>
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: c.text }]}>{guide.title}</Text>

          {/* Duration */}
          <Text style={[styles.duration, { color: c.textMuted }]}>
            ⏱ {guide.duration} to complete
          </Text>

          {/* Description */}
          <Text style={[styles.description, { color: c.textMuted }]}>
            {guide.description}
          </Text>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: c.border }]} />

          {/* Steps */}
          <Text style={[styles.stepsTitle, { color: c.text }]}>Steps</Text>
          {guide.steps.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={[styles.stepNum, { backgroundColor: accentColor + '20', borderColor: accentColor + '40' }]}>
                <Text style={[styles.stepNumText, { color: accentColor }]}>
                  {idx + 1}
                </Text>
              </View>
              <View style={styles.stepBody}>
                <Text style={[styles.stepText, { color: c.text }]}>{step}</Text>
              </View>
            </View>
          ))}

          {/* Completion hint */}
          <View
            style={[
              styles.completionCard,
              { backgroundColor: accentColor + '12', borderColor: accentColor + '30' },
            ]}
          >
            <Text style={[styles.completionTitle, { color: accentColor }]}>
              Ready to apply?
            </Text>
            <Text style={[styles.completionText, { color: c.textMuted }]}>
              Use the Automations tab to schedule this guide's settings
              automatically, or toggle settings manually on the Home tab.
            </Text>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 16,
    gap: 6,
  },
  categoryEmoji: { fontSize: 14 },
  categoryText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 34,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  duration: {
    fontSize: 14,
    marginBottom: 16,
    fontWeight: '500',
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 24,
  },
  divider: {
    height: 1,
    marginBottom: 24,
  },
  stepsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    marginTop: 2,
    flexShrink: 0,
  },
  stepNumText: {
    fontSize: 14,
    fontWeight: '800',
  },
  stepBody: { flex: 1 },
  stepText: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
  },
  completionCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginTop: 24,
  },
  completionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 6,
  },
  completionText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
