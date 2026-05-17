import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  Automation,
  Finding,
  Profile,
  ToggleKey,
  ToggleState,
} from '@/types/adaptive';

const STORAGE_KEY = '@adaptiveos:state_v1';

// ── Default data ────────────────────────────────────────────────────────────

const defaultProfiles: Profile[] = [
  {
    id: '1',
    name: 'Deep Work',
    description: 'Maximum focus mode',
    toggles: { grayscale: true, redTint: false, focus: true, monoAudio: false },
  },
  {
    id: '2',
    name: 'Sleep Prep',
    description: 'Wind down for sleep',
    toggles: { grayscale: false, redTint: true, focus: true, monoAudio: true },
  },
  {
    id: '3',
    name: 'Morning Boot',
    description: 'Start the day clear',
    toggles: { grayscale: true, redTint: false, focus: false, monoAudio: false },
  },
];

const defaultFindings: Finding[] = [
  {
    id: '1',
    title: 'Social media accessed 47 times today',
    severity: 'high',
    description: 'Consider restricting these apps during work hours.',
    canApply: true,
  },
  {
    id: '2',
    title: 'Screen time up 23% vs last week',
    severity: 'high',
    description: 'Review your daily usage patterns in the Audit tab.',
    canApply: false,
  },
  {
    id: '3',
    title: 'No focus sessions scheduled this afternoon',
    severity: 'medium',
    description: 'Schedule a deep work block to protect your time.',
    canApply: true,
  },
  {
    id: '4',
    title: 'Night mode not active after 9 PM',
    severity: 'medium',
    description: 'Enable Red Tint to protect your sleep quality.',
    canApply: true,
  },
];

const defaultAutomations: Automation[] = [
  {
    id: '1',
    name: 'Deep Work Mode',
    trigger: 'Weekdays',
    time: '09:00',
    enabled: true,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    profileId: '1',
  },
  {
    id: '2',
    name: 'Sleep Prep',
    trigger: 'Daily',
    time: '21:30',
    enabled: true,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    profileId: '2',
  },
  {
    id: '3',
    name: 'Morning Reset',
    trigger: 'Weekdays',
    time: '07:00',
    enabled: false,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    profileId: '3',
  },
];

// ── State & Actions ─────────────────────────────────────────────────────────

interface State {
  profiles: Profile[];
  activeProfileId: string;
  toggles: ToggleState;
  findings: Finding[];
  automations: Automation[];
  hydrated: boolean;
}

type Action =
  | { type: 'HYDRATE'; payload: Partial<Omit<State, 'hydrated'>> }
  | { type: 'SET_ACTIVE_PROFILE'; id: string }
  | { type: 'TOGGLE_ONE'; key: ToggleKey }
  | { type: 'RESOLVE_FINDING'; id: string }
  | { type: 'TOGGLE_AUTOMATION'; id: string }
  | { type: 'UPDATE_AUTOMATION_TIME'; id: string; time: string }
  | { type: 'ADD_AUTOMATION'; automation: Omit<Automation, 'id'> };

const initialState: State = {
  profiles: defaultProfiles,
  activeProfileId: '1',
  toggles: { grayscale: false, redTint: false, focus: false, monoAudio: false },
  findings: defaultFindings,
  automations: defaultAutomations,
  hydrated: false,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'SET_ACTIVE_PROFILE': {
      const profile = state.profiles.find(p => p.id === action.id);
      return {
        ...state,
        activeProfileId: action.id,
        toggles: profile ? profile.toggles : state.toggles,
      };
    }

    case 'TOGGLE_ONE':
      return {
        ...state,
        toggles: { ...state.toggles, [action.key]: !state.toggles[action.key] },
      };

    case 'RESOLVE_FINDING':
      return {
        ...state,
        findings: state.findings.map(f =>
          f.id === action.id ? { ...f, resolved: true } : f,
        ),
      };

    case 'TOGGLE_AUTOMATION':
      return {
        ...state,
        automations: state.automations.map(a =>
          a.id === action.id ? { ...a, enabled: !a.enabled } : a,
        ),
      };

    case 'UPDATE_AUTOMATION_TIME':
      return {
        ...state,
        automations: state.automations.map(a =>
          a.id === action.id ? { ...a, time: action.time } : a,
        ),
      };

    case 'ADD_AUTOMATION':
      return {
        ...state,
        automations: [
          ...state.automations,
          { ...action.automation, id: Date.now().toString() },
        ],
      };

    default:
      return state;
  }
}

// ── Context ─────────────────────────────────────────────────────────────────

interface Ctx extends State {
  setActiveProfileId: (id: string) => void;
  toggleOne: (key: ToggleKey) => void;
  resolveFinding: (id: string) => void;
  toggleAutomation: (id: string) => void;
  updateAutomationTime: (id: string, time: string) => void;
  addAutomation: (automation: Omit<Automation, 'id'>) => void;
}

const AdaptiveContext = createContext<Ctx | null>(null);

export function AdaptiveProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate persisted state on mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(raw => {
        if (raw) {
          try {
            const saved = JSON.parse(raw) as Partial<Omit<State, 'hydrated'>>;
            dispatch({ type: 'HYDRATE', payload: saved });
          } catch {
            dispatch({ type: 'HYDRATE', payload: {} });
          }
        } else {
          dispatch({ type: 'HYDRATE', payload: {} });
        }
      })
      .catch(() => dispatch({ type: 'HYDRATE', payload: {} }));
  }, []);

  // Persist whenever hydrated state changes
  useEffect(() => {
    if (!state.hydrated) return;
    const { hydrated: _hydrated, ...persisted } = state;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)).catch(() => {});
  }, [state]);

  const setActiveProfileId = useCallback(
    (id: string) => dispatch({ type: 'SET_ACTIVE_PROFILE', id }),
    [],
  );
  const toggleOne = useCallback(
    (key: ToggleKey) => dispatch({ type: 'TOGGLE_ONE', key }),
    [],
  );
  const resolveFinding = useCallback(
    (id: string) => dispatch({ type: 'RESOLVE_FINDING', id }),
    [],
  );
  const toggleAutomation = useCallback(
    (id: string) => dispatch({ type: 'TOGGLE_AUTOMATION', id }),
    [],
  );
  const updateAutomationTime = useCallback(
    (id: string, time: string) =>
      dispatch({ type: 'UPDATE_AUTOMATION_TIME', id, time }),
    [],
  );
  const addAutomation = useCallback(
    (automation: Omit<Automation, 'id'>) =>
      dispatch({ type: 'ADD_AUTOMATION', automation }),
    [],
  );

  return (
    <AdaptiveContext.Provider
      value={{
        ...state,
        setActiveProfileId,
        toggleOne,
        resolveFinding,
        toggleAutomation,
        updateAutomationTime,
        addAutomation,
      }}
    >
      {children}
    </AdaptiveContext.Provider>
  );
}

export function useAdaptive() {
  const ctx = useContext(AdaptiveContext);
  if (!ctx) throw new Error('useAdaptive must be used within AdaptiveProvider');
  return ctx;
}
