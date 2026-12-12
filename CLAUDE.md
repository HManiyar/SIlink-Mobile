# SIlink Mobile — instructions for working in this repo

React Native + Expo + TypeScript Android app (iOS later) for SIlink, a verified,
members-only network for system integrators in India.

- Product and technical decisions: Confluence space **SIAKB** (SIlink Knowledge Base).
  Screens and flows: page "10. Screens and User Flows". Build/test guide: page "19. Local Build and Test Guide".
- Work items: Jira project **SIL**. One branch per ticket (`SIL-<n>-short-name`), merged by pull request.
- Architecture is strict one-way layering: Screen → Store → Service → Repository → (mock | REST).
  Screens never call repositories directly. See README.md for the folder map.
- Add packages with `npx expo install <package>` so versions match the Expo SDK.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm install` |
| Tests | `npm test` |
| Typecheck | `npm run typecheck` |
| Run on a phone or emulator | `npx expo start`, then scan the QR code in Expo Go or press `a` for an Android emulator |

## Environment

Copy `.env.example` to `.env.local`. `EXPO_PUBLIC_USE_MOCK_DATA=true` runs on bundled
mock data with no API. To use a local API, set it to `false` and point
`EXPO_PUBLIC_API_BASE_URL` at your computer: `http://10.0.2.2:5080` from an Android
emulator, or `http://<your-computer's-LAN-IP>:5080` from a real phone on the same Wi-Fi.

## Device check for SIL-12 (not possible in the cloud workspace)

`npm test` and `npm run typecheck` already pass. Still to confirm on a real device or emulator:

1. `npx expo start` and open the app in Expo Go (Android).
2. The app opens on **Home** with five bottom tabs: Home, Directory, Post, Connections, Profile.
3. Home shows the "System types" list (mock data).
4. Each tab opens its own screen.

Jira ticket: "Verify SIL-12 app on an Android device" under epic SIL-1.

## Every later ticket

Before pushing: `npm run typecheck` and `npm test` must pass. For screen changes, also
check the screen in Expo Go.
