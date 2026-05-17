import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Colors, type ThemeColors } from '@/constants/colors';
import type { ExceptionApp } from '@/types/adaptive';

const ALWAYS_ALLOWED: ExceptionApp[] = [
  { id: '1', name: 'Phone', emoji: '📞', category: 'always', reason: 'Emergency calls' },
  { id: '2', name: 'Messages', emoji: '💬', category: 'always', reason: 'SMS from contacts' },
  { id: '3', name: 'Clock', emoji: '⏰', category: 'always', reason: 'Alarms & timers' },
];

const CONDITIONAL: ExceptionApp[] = [
  { id: '4', name: 'Notion', emoji: '📝', category: 'conditional', reason: 'Work docs only' },
  { id: '5', name: 'Slack', emoji: '💼', category: 'conditional', reason: 'Work hours only' },
  { id: '6', name: 'Spotify', emoji: '🎵', category: 'conditional', reason: 'Focus playlists' },
  { id: '7', name: 'Maps', emoji: '🗺️', category: 'conditional', reason: 'Navigation' },
];

export default function ExceptionsScreen() {
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const s = makeStyles(c);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.header}>
          <Text style={s.pageTitle}>Focus Exceptions</Text>
          <Text style={s.pageSubtitle}>Apps allowed during focus sessions</Text>
        </View>

        {/* Info banner */}
        <View style={[s.banner, { backgroundColor: c.blueMuted, borderColor: c.blue + '30' }]}>
          <Text style={s.bannerEmoji}>ℹ️</Text>
          <Text style={[s.bannerText, { color: c.blue }]}>
            These apps bypass Focus Mode restrictions. Keep this list minimal for
            maximum effectiveness.
          </Text>
        </View>

        {/* Always Allowed section */}
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: c.text }]}>Always Allowed</Text>
          <View style={[s.countBadge, { backgroundColor: c.successMuted }]}>
            <Text style={[s.countText, { color: c.success }]}>
              {ALWAYS_ALLOWED.length}
            </Text>
          </View>
        </View>
        <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          {ALWAYS_ALLOWED.map((app, idx) => (
            <AppRow
              key={app.id}
              app={app}
              isLast={idx === ALWAYS_ALLOWED.length - 1}
              c={c}
              locked
            />
          ))}
        </View>

        {/* Conditional section */}
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: c.text }]}>Conditional</Text>
          <View style={[s.countBadge, { backgroundColor: c.warningMuted }]}>
            <Text style={[s.countText, { color: c.warning }]}>
              {CONDITIONAL.length}
            </Text>
          </View>
        </View>
        <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          {CONDITIONAL.map((app, idx) => (
            <AppRow
              key={app.id}
              app={app}
              isLast={idx === CONDITIONAL.length - 1}
              c={c}
            />
          ))}
        </View>

        {/* Add app hint */}
        <TouchableOpacity
          style={[s.addAppBtn, { borderColor: c.border }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          activeOpacity={0.75}
        >
          <Text style={[s.addAppText, { color: c.textMuted }]}>
            + Add exception app
          </Text>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function AppRow({
  app,
  isLast,
  c,
  locked = false,
}: {
  app: ExceptionApp;
  isLast: boolean;
  c: ThemeColors;
  locked?: boolean;
}) {
  const s = rowStyles(c, isLast);
  return (
    <View style={s.row}>
      <View style={s.iconWrap}>
        <Text style={s.emoji}>{app.emoji}</Text>
      </View>
      <View style={s.info}>
        <Text style={[s.name, { color: c.text }]}>{app.name}</Text>
        <Text style={[s.reason, { color: c.textMuted }]}>{app.reason}</Text>
      </View>
      {locked ? (
        <Text style={[s.lockIcon, { color: c.textSubtle }]}>🔒</Text>
      ) : (
        <TouchableOpacity
          hitSlop={10}
          onPress={() => Haptics.selectionAsync()}
          activeOpacity={0.75}
        >
          <Text style={[s.editIcon, { color: c.textMuted }]}>✎</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const rowStyles = (c: ThemeColors, isLast: boolean) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: isLast ? 0 : 1,
      borderBottomColor: c.border,
    },
    iconWrap: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: c.surfaceElevated,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    emoji: { fontSize: 22 },
    info: { flex: 1 },
    name: { fontSize: 15, fontWeight: '600' },
    reason: { fontSize: 12, marginTop: 2 },
    lockIcon: { fontSize: 16 },
    editIcon: { fontSize: 18, fontWeight: '600' },
  });

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1 },
    content: { paddingHorizontal: 16, paddingTop: 12 },
    header: { marginBottom: 16 },
    pageTitle: { fontSize: 26, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    pageSubtitle: { fontSize: 13, color: c.textMuted, marginTop: 2 },

    banner: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      borderRadius: 12,
      borderWidth: 1,
      padding: 12,
      marginBottom: 20,
      gap: 8,
    },
    bannerEmoji: { fontSize: 16, marginTop: 1 },
    bannerText: { flex: 1, fontSize: 13, lineHeight: 19 },

    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
      gap: 8,
    },
    sectionTitle: { fontSize: 15, fontWeight: '700' },
    countBadge: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
    countText: { fontSize: 12, fontWeight: '700' },

    card: {
      borderRadius: 16,
      borderWidth: 1,
      paddingHorizontal: 14,
      marginBottom: 20,
    },

    addAppBtn: {
      borderRadius: 14,
      borderWidth: 1,
      borderStyle: 'dashed',
      padding: 16,
      alignItems: 'center',
    },
    addAppText: { fontSize: 14, fontWeight: '600' },
  });
