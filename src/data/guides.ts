import type { Guide } from '@/types/adaptive';

export const guides: Guide[] = [
  {
    id: '1',
    title: 'Silence non-human notifications',
    category: 'focus',
    duration: '5 min',
    description:
      'Reduce noise by turning off automated alerts from apps. Keep only messages from real people.',
    steps: [
      'Open Settings → Notifications',
      'Go through each app and disable marketing, promotional, and automated alerts',
      'Keep calls, direct messages, and calendar reminders enabled',
      'Use Focus filters to auto-silence during deep work hours',
      'Review your notification log weekly to find new culprits',
    ],
  },
  {
    id: '2',
    title: 'Build a minimal home screen',
    category: 'clarity',
    duration: '10 min',
    description:
      'Reduce visual clutter and temptation by keeping only essential apps on your home screen.',
    steps: [
      'Move all social media apps off your home screen into a folder',
      'Keep only tools you use intentionally: phone, maps, calendar, messages',
      'Use App Library (iOS) or Drawer (Android) for everything else',
      'Remove all widgets that are not actionable',
      'Set a plain or nature wallpaper — avoid busy designs',
    ],
  },
  {
    id: '3',
    title: 'Set up a Deep Work focus mode',
    category: 'focus',
    duration: '8 min',
    description:
      'Create a dedicated focus session that silences distractions and activates focus-enhancing display settings.',
    steps: [
      'Open Settings → Focus (iOS) or Digital Wellbeing (Android)',
      'Create a new Focus profile called "Deep Work"',
      'Allow only your calendar app and work communication tools',
      'Enable "Do Not Disturb" during activation',
      'Schedule it automatically for your peak work hours',
      'Activate Grayscale and silence haptics for maximum focus',
    ],
  },
  {
    id: '4',
    title: 'Prepare your phone for sleep',
    category: 'sleep',
    duration: '6 min',
    description:
      'Shift your phone into sleep mode 90 minutes before bed to protect your circadian rhythm.',
    steps: [
      'Enable Night Shift or Blue Light Filter 90 minutes before bed',
      'Set screen brightness to the lowest comfortable level',
      'Turn on Do Not Disturb with only emergency contacts allowed',
      'Enable Grayscale mode to reduce visual stimulation',
      'Plug your phone in outside the bedroom if possible',
      'Use AdaptiveOS Sleep Prep profile to automate all of the above',
    ],
  },
];
