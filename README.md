# SIlink Mobile

Android app (iOS later) for **SIlink**, a verified, members-only network where system integrators (SIs) in India find and connect with other SIs.

- React Native + Expo + TypeScript
- React Navigation, Zustand, expo-secure-store
- Jest + Testing Library

Talks only to the SIlink API (`SIlink-API`).

## Running locally

```bash
npm install
cp .env.example .env.local   # mock data is on by default
npx expo start               # press "a" for an Android emulator
```

Add packages with `npx expo install <package>` so versions match the Expo SDK.

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm test` | Run the tests (Jest + Testing Library) |
| `npm run typecheck` | Type-check the project |

## Architecture

Strict one-way layering, the same as the Prapanna app:

**Screen → Store → Service → Repository → (mock data | REST API)**

| Folder | Responsibility |
| --- | --- |
| `src/config` | Environment flags (`env.ts`): API URL, mock-data switch |
| `src/models` | Domain types |
| `src/repositories` | Data access. `types.ts` = contracts, `mock/` and `rest/` = implementations, `index.ts` = composition root that picks one by `EXPO_PUBLIC_USE_MOCK_DATA` |
| `src/services` | Business logic. Screens never call repositories directly |
| `src/store` | Zustand stores, the only state screens read |
| `src/storage` | Secure token storage (expo-secure-store) |
| `src/navigation` | Root stack and the five bottom tabs: Home, Directory, Post, Connections, Profile |
| `src/screens` | One file per screen; UI only |
| `src/components` | Reusable UI |

## Documentation

Product and technical decisions live in the Confluence space **SIAKB** (SIlink Knowledge Base). Work is tracked in the Jira project **SIL**.

## Branches

One branch per Jira ticket, named after the ticket, for example `SIL-12-app-setup`, merged into `main` through a pull request.
