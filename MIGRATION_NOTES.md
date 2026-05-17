# Migration Notes — Web → Android

## Summary

The original `focus-flow` web app (React + Vite + Tailwind + shadcn/ui + Capacitor) has been
migrated to a **native Expo (React Native)** application using **Expo Router** and **Expo SDK 52**.

---

## Stack Decision

| Concern | Web App | Android App | Reason |
|---|---|---|---|
| Framework | React 18 | React Native 0.76 | Shared React mental model; max code reuse |
| Navigation | React Router v6 (browser) | Expo Router 4 (file-based) | Native stack + tab navigation |
| Styling | Tailwind CSS | `StyleSheet` API | No WebView; native painting pipeline |
| UI Components | shadcn/ui (Radix) | Custom native components | No DOM in React Native |
| State | Context API + useReducer | Context API + useReducer | Direct port, no changes |
| Persistence | None (in-memory) | AsyncStorage | First-class mobile persistence |
| Charts | Recharts (SVG/DOM) | Custom native `View` bars | Avoids SVG complexity; performant |
| Notifications | Sonner (DOM toast) | expo-notifications | Native OS notification system |
| Build | Vite | Metro + EAS Build | Standard React Native toolchain |

**Why Expo over Capacitor?**
Although Capacitor was already configured in the web project, the requirement was a
*native-feeling* Android experience — not a WebView wrapper. Expo gives:
- True native rendering (no WebView performance overhead)
- Access to all native Android APIs
- EAS Build for Play Store-ready AAB
- Over-the-air (OTA) updates via EAS Update
- Better perceived performance and gesture handling

---

## What Was Ported (Direct Migration)

| Asset | Status |
|---|---|
| `src/types/adaptive.ts` | ✅ Ported verbatim |
| `src/state/AdaptiveContext.tsx` | ✅ Ported + AsyncStorage persistence added |
| `src/data/guides.ts` | ✅ Ported verbatim |
| Business logic (toggles, profiles, findings, automations) | ✅ Identical |
| TypeScript types | ✅ Identical |
| Zod + React Hook Form setup | ✅ Same packages available |
| Dark / light theme system | ✅ Ported to `Colors` constant map |

---

## What Was Re-implemented (Native Equivalents)

| Web | Native |
|---|---|
| Tailwind utility classes | `StyleSheet.create()` with theme-aware factory functions |
| shadcn `<Switch>` | React Native `<Switch>` |
| shadcn `<Dialog>` | Custom `<Modal>` (slides up as bottom sheet) |
| shadcn `<Input>` | Custom `<Input>` wrapping `<TextInput>` |
| shadcn `<Button>` | Custom `<Button>` with haptics |
| shadcn `<Badge>` | Custom `<Badge>` |
| shadcn `<Card>` | Custom `<Card>` |
| Recharts `BarChart` | Custom `<BarChart>` built with `View` (no SVG dependency) |
| Tailwind `gap`, `flex-wrap` | React Native `gap` (RN 0.71+) and `flexWrap` |
| `next-themes` | `useColorScheme()` hook (native OS preference) |
| React Router tabs | Expo Router `<Tabs>` |
| React Router `<Link>` | `router.push()` from `expo-router` |
| Toast (Sonner) | `expo-notifications` + OS-level toasts |
| `useIsMobile()` | Not needed — this is a mobile-only app |

---

## New Features Added (Not in Web App)

| Feature | Implementation |
|---|---|
| **Persistence** | AsyncStorage stores all state, survives app kills |
| **Haptic feedback** | `expo-haptics` on every interactive action |
| **Push notifications** | `expo-notifications` with Android channel setup |
| **Biometric auth** | `expo-local-authentication` (infrastructure ready) |
| **Guide detail screen** | Full push navigation to `/guide/[id]` route |
| **Animated bar chart** | Custom native bars (Recharts removed) |
| **Splash screen** | Configured via `expo-splash-screen` |
| **EAS Build config** | dev / preview / production profiles |
| **Safe area handling** | `react-native-safe-area-context` throughout |
| **Gesture handler** | `react-native-gesture-handler` for smooth swipes |

---

## Known Limitations / Future Work

1. **Time picker**: The Automations screen uses a text input for time. Replace with
   `@react-native-community/datetimepicker` for a native picker experience.

2. **Real device APIs**: Grayscale, Red Tint, Focus Mode, and Mono Audio are UI-only toggles.
   On Android, controlling these requires Accessibility Service or DeviceAdmin permissions —
   implement via a custom Expo module if needed.

3. **Chart animations**: The BarChart component renders statically. Add `Animated.Value`
   transitions for a polished chart-fill animation on mount.

4. **Biometric gate**: The `expo-local-authentication` package is installed and permissions
   are declared; hook it into the app startup in `app/_layout.tsx` to lock the app behind
   a fingerprint / face scan.

5. **App icons & splash**: Placeholder paths are configured in `app.json`. Generate real
   assets with `npx expo-asset:generate` or the Expo icon generator.

6. **Google Services**: Push notifications on Android require `google-services.json` in the
   root. Download from your Firebase console and place it there.

7. **Backend**: There is currently no backend. When adding one, place API calls in
   `src/services/` and connect them to the Context dispatchers.
