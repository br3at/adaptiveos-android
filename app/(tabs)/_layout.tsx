import React from 'react';
import { Tabs } from 'expo-router';
import { Text, Platform, useColorScheme } from 'react-native';
import { Colors } from '@/constants/colors';

const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
  index: { active: '⬛', inactive: '⬜' },
  audit: { active: '📊', inactive: '📉' },
  guides: { active: '📖', inactive: '📄' },
  automations: { active: '⚡', inactive: '⚡' },
  exceptions: { active: '✅', inactive: '⭕' },
};

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const icons = TAB_ICONS[name] ?? { active: '●', inactive: '○' };
  return (
    <Text style={{ fontSize: 18, marginBottom: -2 }}>
      {focused ? icons.active : icons.inactive}
    </Text>
  );
}

export default function TabLayout() {
  const scheme = useColorScheme() ?? 'dark';
  const c = Colors[scheme];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: c.tabBar,
          borderTopColor: c.tabBarBorder,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarActiveTintColor: c.tabIconSelected,
        tabBarInactiveTintColor: c.tabIconDefault,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name="index" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="audit"
        options={{
          title: 'Audit',
          tabBarIcon: ({ focused }) => <TabIcon name="audit" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="guides"
        options={{
          title: 'Guides',
          tabBarIcon: ({ focused }) => <TabIcon name="guides" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="automations"
        options={{
          title: 'Rules',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="automations" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="exceptions"
        options={{
          title: 'Allowed',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="exceptions" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
