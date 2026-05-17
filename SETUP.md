# Setup & Build Guide — AdaptiveOS Android

## Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | ≥ 20 LTS | https://nodejs.org |
| npm | ≥ 10 | bundled with Node |
| Expo CLI | latest | `npm install -g expo-cli` |
| EAS CLI | latest | `npm install -g eas-cli` |
| Android Studio | Ladybug+ | https://developer.android.com/studio |
| Java (JDK) | 17 | bundled with Android Studio |
| Git | any | https://git-scm.com |

---

## 1. Install dependencies

```bash
cd focus-flow-android
npm install
```

---

## 2. Run in Expo Go (fastest, no build needed)

```bash
npx expo start
```

Scan the QR code with the **Expo Go** app on your Android device.

> Note: Some native modules (biometrics, notifications) require a development build.

---

## 3. Run with development build (full native features)

### First time only — build the dev client:

```bash
# Login to your Expo account
eas login

# Build a dev APK (uploads to EAS, ~5 min)
eas build --platform android --profile development
```

Install the resulting APK on your device, then:

```bash
npx expo start --dev-client
```

---

## 4. Local Android build (requires Android Studio)

```bash
# Generate native android/ directory
npx expo prebuild --platform android

# Run on a connected device or emulator
npx expo run:android
```

Or open `android/` in Android Studio and run from there.

---

## 5. App icons & splash screen

Place your assets in `assets/images/`:

| File | Size | Purpose |
|---|---|---|
| `icon.png` | 1024×1024 | App icon |
| `adaptive-icon.png` | 1024×1024 | Android adaptive icon foreground |
| `splash-icon.png` | 200×200+ | Splash screen image |
| `notification-icon.png` | 96×96 | Android notification icon (mono) |

Then run:

```bash
npx expo-asset:generate  # or regenerate with expo-doctor
npx expo prebuild --clean
```

---

## 6. Push notifications setup

1. Create a Firebase project at https://console.firebase.google.com
2. Add an Android app with package name `com.adaptiveos.focusflow`
3. Download `google-services.json` and place it in the project root
4. In `eas.json`, ensure `googleServicesFile` path is set (already done)
5. The notification channel is configured in `src/services/notifications.ts`

---

## 7. Environment configuration

Create `.env` files for different environments:

```bash
# .env.development
APP_ENV=development
API_BASE_URL=http://localhost:3000

# .env.preview
APP_ENV=preview
API_BASE_URL=https://api-staging.adaptiveos.app

# .env.production
APP_ENV=production
API_BASE_URL=https://api.adaptiveos.app
```

Access in code:
```typescript
import Constants from 'expo-constants';
const apiUrl = Constants.expoConfig?.extra?.apiBaseUrl;
```

Add to `app.json`:
```json
"extra": {
  "apiBaseUrl": "$API_BASE_URL"
}
```

---

## 8. Production build & Play Store

### Build AAB (Android App Bundle):

```bash
eas build --platform android --profile production
```

### Submit to Play Store:

1. Create app in Google Play Console
2. Download a service account JSON key
3. Place it at `./google-play-key.json`
4. Run:

```bash
eas submit --platform android
```

---

## 9. Play Store release checklist

- [ ] App icon (1024×1024, no transparency)
- [ ] Feature graphic (1024×500)
- [ ] Screenshots (min 2, phone screenshots)
- [ ] Short description (≤ 80 chars)
- [ ] Full description
- [ ] Privacy policy URL
- [ ] Content rating questionnaire
- [ ] App category selected
- [ ] Target SDK ≥ 34 (enforced by Play Store)
- [ ] App signing configured (EAS handles this)
- [ ] `versionCode` incremented in `app.json`
- [ ] Production build tested on physical device
- [ ] Crash-free rate verified (Firebase Crashlytics recommended)

---

## 10. Useful commands

```bash
npx expo doctor          # Check environment issues
npx expo-env-info        # Print SDK/toolchain versions
npx expo prebuild --clean  # Regenerate native projects
eas build:list           # View past builds
eas update               # Publish OTA JS update
npx react-native-bundle-visualizer  # Analyze bundle size
```

---

## 11. Recommended CI/CD pipeline (GitHub Actions)

```yaml
# .github/workflows/android.yml
name: Android Build

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: eas build --platform android --profile preview --non-interactive
```

---

## 12. Recommended testing strategy

| Layer | Tool | Coverage target |
|---|---|---|
| Unit (utils, reducers) | Jest + `jest-expo` | 80%+ |
| Component | `@testing-library/react-native` | Key flows |
| Integration | Detox | Critical user journeys |
| Device | Manual + Expo Go | All 5 screens |
| Performance | Flipper / Android Profiler | Startup < 2s |
| Crash monitoring | Firebase Crashlytics | 0 uncaught crashes |
