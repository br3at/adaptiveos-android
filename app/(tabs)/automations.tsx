import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Switch,
  TouchableOpacity,
  TextInput,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useAdaptive } from '@/state/AdaptiveContext';
import { Colors, type ThemeColors } from '@/constants/colors';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import type { Automation } from '@/types/adaptive';

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const TOGGLE_LABELS = {
  grayscale: '🌑 Grayscale',
  redTint: '🔴 Red Tint',
  focus: '🎯 Focus',
  monoAudio: '🔊 Mono',
};

export default function AutomationsScreen() {
  const {
    automations,
    profiles,
    toggleAutomation,
    updateAutomationTime,
    addAutomation,
  } = useAdaptive();

  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];
  const s = makeStyles(c);

  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTime, setNewTime] = useState('09:00');
  const [newProfileId, setNewProfileId] = useState(profiles[0]?.id ?? '1');
  const [newDays, setNewDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  const openModal = () => {
    setNewName('');
    setNewTime('09:00');
    setNewProfileId(profiles[0]?.id ?? '1');
    setNewDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    setShowModal(true);
  };

  const saveAutomation = () => {
    if (!newName.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addAutomation({
      name: newName.trim(),
      trigger: newDays.length === 7 ? 'Daily' : 'Custom',
      time: newTime,
      enabled: true,
      days: newDays,
      profileId: newProfileId,
    });
    setShowModal(false);
  };

  const toggleDay = (day: string) => {
    setNewDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day],
    );
  };

  const getProfileName = (profileId?: string) =>
    profiles.find(p => p.id === profileId)?.name ?? 'Unknown';

  const getActiveToggles = (profileId?: string) => {
    const profile = profiles.find(p => p.id === profileId);
    if (!profile) return [];
    return Object.entries(profile.toggles)
      .filter(([, v]) => v)
      .map(([k]) => TOGGLE_LABELS[k as keyof typeof TOGGLE_LABELS]);
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.pageTitle}>Automations</Text>
          <Text style={s.pageSubtitle}>Scheduled profile rules</Text>
        </View>
        <TouchableOpacity
          style={[s.addBtn, { backgroundColor: c.primary }]}
          onPress={openModal}
          activeOpacity={0.8}
        >
          <Text style={[s.addBtnText, { color: c.primaryForeground }]}>+ Add Rule</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={automations}
        keyExtractor={item => item.id}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <AutomationCard
            automation={item}
            profileName={getProfileName(item.profileId)}
            activeToggles={getActiveToggles(item.profileId)}
            onToggle={() => {
              Haptics.selectionAsync();
              toggleAutomation(item.id);
            }}
            c={c}
          />
        )}
        ListEmptyComponent={
          <View style={s.empty}>
            <Text style={[s.emptyText, { color: c.textMuted }]}>
              No automations yet. Tap + Add Rule to create one.
            </Text>
          </View>
        }
      />

      {/* Add Automation Modal */}
      <Modal
        visible={showModal}
        onClose={() => setShowModal(false)}
        title="New Automation"
      >
        <View style={s.formSection}>
          <Text style={[s.formLabel, { color: c.textMuted }]}>RULE NAME</Text>
          <TextInput
            style={[s.textInput, { backgroundColor: c.input, borderColor: c.border, color: c.text }]}
            placeholder="e.g. Evening Wind-Down"
            placeholderTextColor={c.textSubtle}
            value={newName}
            onChangeText={setNewName}
            maxLength={40}
          />
        </View>

        <View style={s.formSection}>
          <Text style={[s.formLabel, { color: c.textMuted }]}>TIME</Text>
          <TextInput
            style={[s.textInput, { backgroundColor: c.input, borderColor: c.border, color: c.text }]}
            placeholder="HH:MM (24h)"
            placeholderTextColor={c.textSubtle}
            value={newTime}
            onChangeText={setNewTime}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
        </View>

        <View style={s.formSection}>
          <Text style={[s.formLabel, { color: c.textMuted }]}>PROFILE</Text>
          <View style={s.profileGrid}>
            {profiles.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[
                  s.profileOption,
                  {
                    backgroundColor: newProfileId === p.id ? c.accent : c.surfaceElevated,
                    borderColor: newProfileId === p.id ? c.text : c.border,
                  },
                ]}
                onPress={() => setNewProfileId(p.id)}
                activeOpacity={0.75}
              >
                <Text style={[s.profileOptionText, { color: c.text }]}>{p.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={s.formSection}>
          <Text style={[s.formLabel, { color: c.textMuted }]}>DAYS</Text>
          <View style={s.daysRow}>
            {ALL_DAYS.map(day => {
              const active = newDays.includes(day);
              return (
                <TouchableOpacity
                  key={day}
                  style={[
                    s.dayBtn,
                    {
                      backgroundColor: active ? c.primary : c.surfaceElevated,
                      borderColor: active ? c.primary : c.border,
                    },
                  ]}
                  onPress={() => toggleDay(day)}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      s.dayBtnText,
                      { color: active ? c.primaryForeground : c.textMuted },
                    ]}
                  >
                    {day.slice(0, 2)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Button
          label="Save Rule"
          onPress={saveAutomation}
          disabled={!newName.trim()}
          style={{ marginTop: 8, marginBottom: 8 }}
        />
      </Modal>
    </SafeAreaView>
  );
}

function AutomationCard({
  automation,
  profileName,
  activeToggles,
  onToggle,
  c,
}: {
  automation: Automation;
  profileName: string;
  activeToggles: string[];
  onToggle: () => void;
  c: ThemeColors;
}) {
  const s = cardStyles(c);
  return (
    <View style={s.card}>
      <View style={s.top}>
        <View style={s.info}>
          <Text style={s.name}>{automation.name}</Text>
          <Text style={s.trigger}>
            {automation.trigger} · {automation.time}
          </Text>
        </View>
        <Switch
          value={automation.enabled}
          onValueChange={onToggle}
          trackColor={{ false: c.border, true: c.primary }}
          thumbColor={c.background}
          ios_backgroundColor={c.border}
        />
      </View>

      {/* Profile + toggles */}
      <View style={s.bottom}>
        <Text style={s.profileLabel}>{profileName}</Text>
        {activeToggles.map(t => (
          <View key={t} style={[s.toggleTag, { backgroundColor: c.surfaceElevated, borderColor: c.border }]}>
            <Text style={[s.toggleTagText, { color: c.textMuted }]}>{t}</Text>
          </View>
        ))}
      </View>

      {/* Days */}
      {automation.days && automation.days.length > 0 && (
        <View style={s.daysRow}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
            const active = automation.days!.includes(day);
            return (
              <View
                key={day}
                style={[
                  s.dayDot,
                  { backgroundColor: active ? (automation.enabled ? c.primary : c.textSubtle) : c.surfaceElevated },
                ]}
              >
                <Text style={[s.dayDotText, { color: active ? c.primaryForeground : c.textSubtle }]}>
                  {day.slice(0, 1)}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const cardStyles = (c: ThemeColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: c.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.cardBorder,
      padding: 16,
      marginBottom: 12,
    },
    top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    info: { flex: 1, marginRight: 12 },
    name: { fontSize: 16, fontWeight: '700', color: c.text },
    trigger: { fontSize: 13, color: c.textMuted, marginTop: 2 },
    bottom: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: 10, gap: 6 },
    profileLabel: { fontSize: 12, color: c.textMuted, fontWeight: '600', marginRight: 4 },
    toggleTag: {
      borderRadius: 8,
      borderWidth: 1,
      paddingHorizontal: 8,
      paddingVertical: 3,
    },
    toggleTagText: { fontSize: 11, fontWeight: '500' },
    daysRow: { flexDirection: 'row', marginTop: 10, gap: 4 },
    dayDot: {
      width: 26,
      height: 26,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dayDotText: { fontSize: 10, fontWeight: '700' },
  });

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 16,
    },
    pageTitle: { fontSize: 26, fontWeight: '800', color: c.text, letterSpacing: -0.5 },
    pageSubtitle: { fontSize: 13, color: c.textMuted, marginTop: 2 },
    addBtn: {
      height: 38,
      paddingHorizontal: 16,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    addBtnText: { fontSize: 14, fontWeight: '700' },
    list: { paddingHorizontal: 16, paddingBottom: 24 },
    empty: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 40 },
    emptyText: { fontSize: 15, textAlign: 'center', lineHeight: 22 },

    formSection: { marginBottom: 18 },
    formLabel: {
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 0.8,
      marginBottom: 8,
      textTransform: 'uppercase',
    },
    textInput: {
      height: 48,
      borderRadius: 12,
      borderWidth: 1,
      paddingHorizontal: 14,
      fontSize: 15,
    },
    profileGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    profileOption: {
      borderRadius: 10,
      borderWidth: 1,
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    profileOptionText: { fontSize: 14, fontWeight: '600' },
    daysRow: { flexDirection: 'row', gap: 6 },
    dayBtn: {
      width: 38,
      height: 38,
      borderRadius: 10,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    dayBtnText: { fontSize: 12, fontWeight: '700' },
  });
