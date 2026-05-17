import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { guides } from '@/data/guides';
import { Colors, type ThemeColors } from '@/constants/colors';
import type { Guide } from '@/types/adaptive';

type Category = 'all' | 'focus' | 'sleep' | 'clarity';

const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: 'all', label: 'All', emoji: '✨' },
  { key: 'focus', label: 'Focus', emoji: '🎯' },
  { key: 'sleep', label: 'Sleep', emoji: '🌙' },
  { key: 'clarity', label: 'Clarity', emoji: '💡' },
];

const CATEGORY_COLORS: Record<string, string> = {
  focus: '#60a5fa',
  sleep: '#a78bfa',
  clarity: '#34d399',
};

export default function GuidesScreen() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const s = makeStyles(c);

  const filtered =
    activeCategory === 'all'
      ? guides
      : guides.filter(g => g.category === activeCategory);

  const handleGuide = (guide: Guide) => {
    Haptics.selectionAsync();
    router.push(`/guide/${guide.id}` as any);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.pageTitle}>Guides</Text>
        <Text style={s.pageSubtitle}>Step-by-step focus setup</Text>
      </View>

      {/* Category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.categories}
        style={s.categoriesRow}
      >
        {CATEGORIES.map(cat => {
          const isActive = cat.key === activeCategory;
          return (
            <TouchableOpacity
              key={cat.key}
              style={[
                s.catChip,
                {
                  backgroundColor: isActive ? c.primary : c.surfaceElevated,
                  borderColor: isActive ? c.primary : c.border,
                },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveCategory(cat.key);
              }}
              activeOpacity={0.75}
            >
              <Text style={s.catEmoji}>{cat.emoji}</Text>
              <Text
                style={[
                  s.catLabel,
                  { color: isActive ? c.primaryForeground : c.text },
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Guide list */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[s.guideCard, { backgroundColor: c.card, borderColor: c.cardBorder }]}
            onPress={() => handleGuide(item)}
            activeOpacity={0.75}
          >
            <View style={s.guideTop}>
              <View
                style={[
                  s.categoryBadge,
                  {
                    backgroundColor:
                      (CATEGORY_COLORS[item.category] ?? c.purple) + '20',
                  },
                ]}
              >
                <Text
                  style={[
                    s.categoryText,
                    { color: CATEGORY_COLORS[item.category] ?? c.purple },
                  ]}
                >
                  {item.category.toUpperCase()}
                </Text>
              </View>
              <Text style={[s.duration, { color: c.textMuted }]}>
                {item.duration}
              </Text>
            </View>
            <Text style={[s.guideTitle, { color: c.text }]}>{item.title}</Text>
            <Text
              style={[s.guideDesc, { color: c.textMuted }]}
              numberOfLines={2}
            >
              {item.description}
            </Text>
            <View style={s.guideFooter}>
              <Text style={[s.stepsHint, { color: c.textSubtle }]}>
                {item.steps.length} steps
              </Text>
              <Text style={[s.arrow, { color: c.textMuted }]}>→</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={s.empty}>
            <Text style={[s.emptyText, { color: c.textMuted }]}>
              No guides in this category yet.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
    pageTitle: { fontSize: 26, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    pageSubtitle: { fontSize: 13, color: c.textMuted, marginTop: 2 },
    categoriesRow: { maxHeight: 52 },
    categories: { paddingHorizontal: 16, paddingBottom: 8, alignItems: 'center' },
    catChip: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 20,
      borderWidth: 1,
      paddingHorizontal: 14,
      paddingVertical: 7,
      marginRight: 8,
    },
    catEmoji: { fontSize: 14, marginRight: 6 },
    catLabel: { fontSize: 14, fontWeight: '600' },
    list: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 24 },
    guideCard: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 16,
      marginBottom: 12,
    },
    guideTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
    },
    categoryBadge: {
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
    },
    categoryText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
    duration: { fontSize: 12, fontWeight: '500' },
    guideTitle: { fontSize: 16, fontWeight: '700', lineHeight: 22, marginBottom: 6 },
    guideDesc: { fontSize: 13, lineHeight: 19 },
    guideFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
    },
    stepsHint: { fontSize: 12 },
    arrow: { fontSize: 18 },
    empty: { alignItems: 'center', paddingTop: 60 },
    emptyText: { fontSize: 15 },
  });
