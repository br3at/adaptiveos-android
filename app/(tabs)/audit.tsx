import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useAdaptive } from '@/state/AdaptiveContext';
import { Colors, type ThemeColors } from '@/constants/colors';
import { BarChart } from '@/components/charts/BarChart';
import { Badge } from '@/components/ui/Badge';
import { getSeverityColor } from '@/lib/utils';

const SCREEN_TIME_DAYS = [
  { label: 'Mon', value: 5.2 },
  { label: 'Tue', value: 6.8 },
  { label: 'Wed', value: 4.1 },
  { label: 'Thu', value: 7.3 },
  { label: 'Fri', value: 6.1 },
  { label: 'Sat', value: 8.5 },
  { label: 'Sun', value: 3.9 },
];

const CATEGORY_BREAKDOWN = [
  { label: 'Social', percent: 38, color: '#e1306c' },
  { label: 'Productivity', percent: 24, color: '#60a5fa' },
  { label: 'Entertainment', percent: 20, color: '#f59e0b' },
  { label: 'Communication', percent: 12, color: '#34d399' },
  { label: 'Other', percent: 6, color: '#71717a' },
];

const RECENT_EVENTS = [
  { time: '2:34 PM', event: 'Focus session ended — 47 min', type: 'focus' },
  { time: '1:15 PM', event: 'Instagram opened 8 times in 10 min', type: 'alert' },
  { time: '11:00 AM', event: 'Deep Work mode activated', type: 'focus' },
  { time: '9:03 AM', event: 'Morning Reset automation ran', type: 'auto' },
];

const AUDIT_STATS = [
  { label: 'Avg Screen Time', value: '6h 01m', sub: 'Last 7 days' },
  { label: 'Daily Pickups', value: '38', sub: 'Avg per day' },
  { label: 'Notifications', value: '142', sub: 'Avg per day' },
  { label: 'Focus Sessions', value: '2.4', sub: 'Avg per day' },
];

export default function AuditScreen() {
  const { findings, resolveFinding } = useAdaptive();
  const [auditing, setAuditing] = useState(false);
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const s = makeStyles(c);

  const unresolvedFindings = findings.filter(f => !f.resolved);

  const runAudit = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setAuditing(true);
    setTimeout(() => setAuditing(false), 2200);
  };

  const handleResolve = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    resolveFinding(id);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={s.pageTitle}>Activity Audit</Text>
            <Text style={s.pageSubtitle}>Last 7 days</Text>
          </View>
          <TouchableOpacity
            style={[s.auditBtn, { backgroundColor: c.primary, opacity: auditing ? 0.6 : 1 }]}
            onPress={runAudit}
            disabled={auditing}
            activeOpacity={0.8}
          >
            {auditing ? (
              <ActivityIndicator size="small" color={c.primaryForeground} />
            ) : (
              <Text style={[s.auditBtnText, { color: c.primaryForeground }]}>Run Audit</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Stat cards */}
        <View style={s.statsRow}>
          {AUDIT_STATS.map(stat => (
            <View key={stat.label} style={[s.miniStat, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
              <Text style={[s.miniStatValue, { color: c.text }]}>{stat.value}</Text>
              <Text style={[s.miniStatLabel, { color: c.textMuted }]}>{stat.label}</Text>
              <Text style={[s.miniStatSub, { color: c.textSubtle }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        {/* Screen time chart */}
        <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          <Text style={[s.cardTitle, { color: c.text }]}>Screen Time</Text>
          <Text style={[s.cardSubtitle, { color: c.textMuted }]}>Hours per day this week</Text>
          <View style={{ marginTop: 16 }}>
            <BarChart
              data={SCREEN_TIME_DAYS.map(d => ({
                label: d.label,
                value: d.value,
                color: c.purple,
              }))}
              height={100}
              showValues
            />
          </View>
        </View>

        {/* Usage by category */}
        <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          <Text style={[s.cardTitle, { color: c.text }]}>Usage Breakdown</Text>
          {CATEGORY_BREAKDOWN.map(cat => (
            <View key={cat.label} style={s.catRow}>
              <View style={[s.catDot, { backgroundColor: cat.color }]} />
              <Text style={[s.catLabel, { color: c.text }]}>{cat.label}</Text>
              <View style={[s.catTrack, { backgroundColor: c.surfaceElevated }]}>
                <View
                  style={[s.catFill, { width: `${cat.percent}%` as any, backgroundColor: cat.color }]}
                />
              </View>
              <Text style={[s.catPercent, { color: c.textMuted }]}>{cat.percent}%</Text>
            </View>
          ))}
        </View>

        {/* Recent events timeline */}
        <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
          <Text style={[s.cardTitle, { color: c.text }]}>Recent Events</Text>
          {RECENT_EVENTS.map((ev, idx) => (
            <View key={idx} style={s.eventRow}>
              <View
                style={[
                  s.eventDot,
                  {
                    backgroundColor:
                      ev.type === 'focus'
                        ? c.success
                        : ev.type === 'alert'
                        ? c.warning
                        : c.purple,
                  },
                ]}
              />
              <View style={s.eventBody}>
                <Text style={[s.eventText, { color: c.text }]}>{ev.event}</Text>
                <Text style={[s.eventTime, { color: c.textMuted }]}>{ev.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick wins / findings */}
        {unresolvedFindings.length > 0 && (
          <View style={[s.card, { backgroundColor: c.card, borderColor: c.cardBorder }]}>
            <Text style={[s.cardTitle, { color: c.text }]}>Quick Wins</Text>
            <Text style={[s.cardSubtitle, { color: c.textMuted }]}>
              {unresolvedFindings.length} item{unresolvedFindings.length !== 1 ? 's' : ''} found
            </Text>
            {unresolvedFindings.map(f => (
              <View key={f.id} style={[s.findingCard, { backgroundColor: c.surfaceElevated, borderColor: c.border }]}>
                <View style={s.findingHeader}>
                  <Badge
                    label={f.severity === 'high' ? '● High' : '◐ Medium'}
                    variant={f.severity === 'high' ? 'destructive' : 'warning'}
                  />
                </View>
                <Text style={[s.findingTitle, { color: c.text }]}>{f.title}</Text>
                <Text style={[s.findingDesc, { color: c.textMuted }]}>{f.description}</Text>
                {f.canApply && (
                  <TouchableOpacity
                    style={[s.applyBtn, { borderColor: c.border }]}
                    onPress={() => handleResolve(f.id)}
                    activeOpacity={0.75}
                  >
                    <Text style={[s.applyBtnText, { color: c.text }]}>Mark Resolved</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1 },
    content: { paddingHorizontal: 16, paddingTop: 12 },

    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 18,
    },
    pageTitle: { fontSize: 26, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    pageSubtitle: { fontSize: 13, color: c.textMuted, marginTop: 2 },
    auditBtn: {
      height: 38,
      paddingHorizontal: 16,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      minWidth: 96,
    },
    auditBtnText: { fontSize: 14, fontWeight: '700' },

    statsRow: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5, marginBottom: 14 },
    miniStat: {
      width: '48%',
      marginHorizontal: '1%',
      marginBottom: 10,
      borderRadius: 12,
      borderWidth: 1,
      padding: 12,
    },
    miniStatValue: { fontSize: 18, fontWeight: '700', letterSpacing: -0.3 },
    miniStatLabel: { fontSize: 12, fontWeight: '600', marginTop: 2 },
    miniStatSub: { fontSize: 10, marginTop: 1 },

    card: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 16,
      marginBottom: 14,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
    cardSubtitle: { fontSize: 13, marginBottom: 4 },

    catRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
    catDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
    catLabel: { fontSize: 13, fontWeight: '500', width: 110 },
    catTrack: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden', marginHorizontal: 8 },
    catFill: { height: '100%', borderRadius: 4 },
    catPercent: { fontSize: 12, width: 32, textAlign: 'right' },

    eventRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 12 },
    eventDot: { width: 8, height: 8, borderRadius: 4, marginTop: 4, marginRight: 12 },
    eventBody: { flex: 1 },
    eventText: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
    eventTime: { fontSize: 11, marginTop: 2 },

    findingCard: { borderRadius: 12, borderWidth: 1, padding: 12, marginTop: 10 },
    findingHeader: { marginBottom: 8 },
    findingTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4, lineHeight: 20 },
    findingDesc: { fontSize: 13, lineHeight: 18 },
    applyBtn: {
      marginTop: 10,
      height: 34,
      borderRadius: 8,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    applyBtnText: { fontSize: 13, fontWeight: '600' },
  });
