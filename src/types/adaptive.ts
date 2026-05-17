export type ToggleKey = 'grayscale' | 'redTint' | 'focus' | 'monoAudio';

export interface ToggleState {
  grayscale: boolean;
  redTint: boolean;
  focus: boolean;
  monoAudio: boolean;
}

export interface Profile {
  id: string;
  name: string;
  description: string;
  toggles: ToggleState;
  endsAt?: string;
}

export interface Finding {
  id: string;
  title: string;
  severity: 'high' | 'medium';
  description: string;
  canApply?: boolean;
  resolved?: boolean;
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  time: string;
  enabled: boolean;
  days?: string[];
  profileId?: string;
}

export interface AppUsage {
  name: string;
  minutes: number;
  color: string;
}

export interface DayScreenTime {
  day: string;
  hours: number;
}

export interface Guide {
  id: string;
  title: string;
  category: 'focus' | 'sleep' | 'clarity';
  duration: string;
  description: string;
  steps: string[];
}

export interface ExceptionApp {
  id: string;
  name: string;
  emoji: string;
  category: 'always' | 'conditional';
  reason: string;
}
