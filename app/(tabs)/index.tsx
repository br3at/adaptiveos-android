import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useAdaptive } from '@/state/AdaptiveContext';
import { Colors, type ThemeColors } from '@/constants/colors';
import type { ToggleKey } from '@/types/adaptive';

// ── Static mock data ─────────────────────────────────────────────────────────

const APP_USAGE = [
  { name: 'Instagram', minutes: 87, color: '#e1306c' },
  { name: 'YouTube', minutes: 62, color: '#ff4444' },
  { name: 'Twitter', minutes: 45, color: '#1da1f2' },
  { name: 'Notion', minutes: 38, color: '#a1a1aa' },
  { name: 'Messages', minutes: 24, color: '#34c759' },
];

const STATS = [
  { label: 'Screen Time', value: '6h 23m', sub: '+12% vs yesterday', color: '#a78bfa' },
  { label: 'Blocked', value: '47', sub: 'notifications today', color: '#34d399' },
  { label: 'Deep Work', value: '3', sub: 'sessions today', color: '#60a5fa' },
  { label: 'Focus Score', value: '78', sub: 'out of 100', color: '#f59e0b' },
];

const TOGGLES: { key: ToggleKey; label: string; description: string; emoji: string }[] = [
  { key: 'grayscale', label: 'Grayscale', description: 'Reduces visual appeal of apps', emoji: '🌑' },
  { key: 'redTint', label: 'Red Tint', description: 'Blue light filter for evenings', emoji: '🔴' },
  { key: 'focus', label: 'Focus Mode', description: 'Block distracting notifications', emoji: '🎯' },
  { key: 'monoAudio', label: 'Mono Audio', description: 'Reduces audio immersion', emoji: '🔊' },
];

const MAX_USAGE = Math.max(...APP_USAGE.map(a => a.minutes));

// ── Screen ───────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const {
    profiles,
    activeProfileId,
    toggles,
    toggleOne,
    setActiveProfileId,
    automations,
  } = useAdaptive();

  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const s = makeStyles(c);

  const activeProfile = profiles.find(p => p.id === activeProfileId);
  const upcomingAutomations = automations.filter(a => a.enabled).slice(0, 2);

  const handleToggle = (key: ToggleKey) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleOne(key);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── App header ── */}
        <View style={s.appHeader}>
          <View>
            <Text style={s.appName}>AdaptiveOS</Text>
            <Text style={s.appSub}>Digital wellness dashboard</Text>
          </View>
          <View style={[s.profileChip, { borderColor: c.border }]}>
            <Text style={s.profileChipText}>{activeProfile?.name ?? '—'}</Text>
          </View>
        </View>

        {/* ── Focus hero metrics ── */}
        <View style={s.heroCard}>
          <Text style={s.heroLabel}>TODAY'S FOCUS</Text>
          <View style={s.heroRow}>
            <MetricPill label="Focused" value="4h 12m" color={c.success} />
            <MetricPill label="Pickups" value="23" color={c.warning} />
            <MetricPill label="Social" value="1h 48m" color={c.destructive} />
          </View>
        </View>

        {/* ── Stat cards 2×2 grid ── */}
        <View style={s.grid}>
          {STATS.map(stat => (
            <View key={stat.label} style={s.gridCell}>
              <View style={[s.statCard, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
                <View style={[s.statDot, { backgroundColor: stat.color }]} />
                <Text style={[s.statValue, { color: c.text }]}>{stat.value}</Text>
                <Text style={[s.statLabel, { color: c.text }]}>{stat.label}</Text>
                <Text style={[s.statSub, { color: c.textMuted }]}>{stat.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ── Active controls / toggles ── */}
        <SectionCard title="Active Controls" c={c}>
          {TOGGLES.map((item, idx) => (
            <View
              key={item.key}
              style={[
                s.toggleRow,
                { borderBottomColor: c.border },
                idx === TOGGLES.length - 1 && s.toggleRowLast,
              ]}
            >
              <View style={s.toggleLeft}>
                <Text style={s.toggleEmoji}>{item.emoji}</Text>
                <View>
                  <Text style={[s.toggleLabel, { color: c.text }]}>{item.label}</Text>
                  <Text style={[s.toggleDesc, { color: c.textMuted }]}>{item.description}</Text>
                </View>
              </View>
              <Switch
                value={toggles[item.key]}
                onValueChange={() => handleToggle(item.key)}
                trackColor={{ false: c.border, true: c.primary }}
                thumbColor={c.background}
                ios_backgroundColor={c.border}
              />
            </View>
          ))}
        </SectionCard>

        {/* ── Top app usage ── */}
        <SectionCard title="Top App Usage" subtitle="Today" c={c}>
          {APP_USAGE.map(app => (
            <View key={app.name} style={s.usageRow}>
              <Text style={[s.usageName, { color: c.text }]} numberOfLines={1}>
                {app.name}
              </Text>
              <View style={[s.usageTrack, { backgroundColor: c.surfaceElevated }]}>
                <View
                  style={[
                    s.usageFill,
                    {
                      width: `${(app.minutes / MAX_USAGE) * 100}%` as any,
                      backgroundColor: app.color,
                    },
                  ]}
                />
              </View>
              <Text style={[s.usageMin, { color: c.textMuted }]}>{app.minutes}m</Text>
            </View>
          ))}
        </SectionCard>

        {/* ── Upcoming automations ── */}
        {upcomingAutomations.length > 0 && (
          <SectionCard title="Upcoming" c={c}>
            {upcomingAutomations.map((auto, idx) => (
              <View
                key={auto.id}
                style={[
                  s.autoRow,
                  { borderBottomColor: c.border },
                  idx === upcomingAutomations.length - 1 && s.toggleRowLast,
                ]}
              >
                <View style={[s.autoDot, { backgroundColor: c.success }]} />
                <View style={s.autoInfo}>
                  <Text style={[s.autoName, { color: c.text }]}>{auto.name}</Text>
                  <Text style={[s.autoTime, { color: c.textMuted }]}>
                    {auto.trigger} · {auto.time}
                  </Text>
                </View>
                <Text style={[s.autoTimeRight, { color: c.textMuted }]}>{auto.time}</Text>
              </View>
            ))}
          </SectionCard>
        )}

        {/* ── Profiles horizontal scroll ── */}
        <View style={[s.profilesSection, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          <Text style={[s.sectionTitle, { color: c.text }]}>Profiles</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.profilesList}
          >
            {profiles.map(profile => {
              const isActive = profile.id === activeProfileId;
              const activeDots = Object.values(profile.toggles).filter(Boolean).length;
              return (
                <TouchableOpacity
                  key={profile.id}
                  style={[
                    s.profileCard,
                    {
                      backgroundColor: isActive ? c.accent : c.surfaceElevated,
                      borderColor: isActive ? c.text : c.border,
                    },
                  ]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setActiveProfileId(profile.id);
                  }}
                  activeOpacity={0.75}
                >
                  <Text style={[s.profileName, { color: isActive ? c.primary : c.text }]}>
                    {profile.name}
                  </Text>
                  <Text style={[s.profileDesc, { color: c.textMuted }]}>
                    {profile.description}
                  </Text>
                  <View style={s.profileDots}>
                    {Array.from({ length: activeDots }).map((_, i) => (
                      <View
                        key={i}
                        style={[
                          s.profileDot,
                          { backgroundColor: isActive ? c.primary : c.textSubtle },
                        ]}
                      />
                    ))}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function MetricPill({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <View style={[pillStyles.pill, { borderColor: color + '40' }]}>
      <Text style={[pillStyles.value, { color }]}>{value}</Text>
      <Text style={pillStyles.label}>{label}</Text>
    </View>
  );
}

function SectionCard({
  title,
  subtitle,
  c,
  children,
}: {
  title: string;
  subtitle?: string;
  c: ThemeColors;
  children: React.ReactNode;
}) {
  return (
    <View style={[sectionStyles.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
      <View style={sectionStyles.header}>
        <Text style={[sectionStyles.title, { color: c.text }]}>{title}</Text>
        {subtitle ? (
          <Text style={[sectionStyles.subtitle, { color: c.textMuted }]}>{subtitle}</Text>
        ) : null}
      </View>
      {children}
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const pillStyles = StyleSheet.create({
  pill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: 4,
  },
  value: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },
  label: { fontSize: 10, color: '#71717a', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
});

const sectionStyles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 16, fontWeight: '700' },
  subtitle: { fontSize: 13 },
});

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1 },
    content: { paddingHorizontal: 16, paddingTop: 12 },

    appHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 18,
    },
    appName: { fontSize: 22, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    appSub: { fontSize: 12, color: c.textMuted, marginTop: 2 },
    profileChip: {
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderWidth: 1,
      backgroundColor: c.surfaceElevated,
    },
    profileChipText: { fontSize: 12, color: c.text, fontWeight: '600' },

    heroCard: {
      backgroundColor: c.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 14,
      borderWidth: 1,
      borderColor: c.cardBorder,
    },
    heroLabel: {
      fontSize: 10,
      color: c.textSubtle,
      fontWeight: '700',
      letterSpacing: 1.5,
      marginBottom: 12,
    },
    heroRow: { flexDirection: 'row', marginHorizontal: -4 },

    grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6, marginBottom: 14 },
    gridCell: { width: '50%', paddingHorizontal: 6, marginBottom: 12 },
    statCard: { borderRadius: 14, borderWidth: 1, padding: 14, minHeight: 100 },
    statDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 10 },
    statValue: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
    statLabel: { fontSize: 13, fontWeight: '600', marginTop: 2 },
    statSub: { fontSize: 11, marginTop: 2 },

    toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1 },
    toggleRowLast: { borderBottomWidth: 0 },
    toggleLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    toggleEmoji: { fontSize: 22, marginRight: 12 },
    toggleLabel: { fontSize: 15, fontWeight: '600' },
    toggleDesc: { fontSize: 12, marginTop: 1 },

    usageRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    usageName: { fontSize: 13, fontWeight: '500', width: 80 },
    usageTrack: { flex: 1, height: 8, borderRadius: 4, marginHorizontal: 10, overflow: 'hidden' },
    usageFill: { height: '100%', borderRadius: 4 },
    usageMin: { fontSize: 12, width: 30, textAlign: 'right' },

    autoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1 },
    autoDot: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
    autoInfo: { flex: 1 },
    autoName: { fontSize: 14, fontWeight: '600' },
    autoTime: { fontSize: 12, marginTop: 1 },
    autoTimeRight: { fontSize: 14, fontWeight: '600' },

    profilesSection: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 16,
      marginBottom: 14,
    },
    sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
    profilesList: { paddingRight: 4 },
    profileCard: { borderRadius: 14, padding: 14, marginRight: 10, width: 148, borderWidth: 1 },
    profileName: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
    profileDesc: { fontSize: 12, marginBottom: 10 },
    profileDots: { flexDirection: 'row', gap: 4 },
    profileDot: { width: 6, height: 6, borderRadius: 3 },
  });
