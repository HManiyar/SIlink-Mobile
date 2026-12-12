/**
 * Single source of truth for environment flags.
 * Expo inlines EXPO_PUBLIC_* variables at build time (see .env.example).
 */
export type AppEnv = 'local' | 'staging' | 'production';

function parseBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  return value === 'true' || value === '1';
}

const appEnv = (process.env.EXPO_PUBLIC_APP_ENV ?? 'local') as AppEnv;

export const env = {
  appEnv,
  apiBaseUrl: (process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:5080').replace(/\/+$/, ''),
  /** Use bundled mock data instead of the real API. Always false in production builds. */
  useMockData: appEnv === 'production' ? false : parseBool(process.env.EXPO_PUBLIC_USE_MOCK_DATA, true),
} as const;
