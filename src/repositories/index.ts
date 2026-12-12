import { env } from '../config/env';
import { MockMasterDataRepository } from './mock/MockMasterDataRepository';
import { RestMasterDataRepository } from './rest/RestMasterDataRepository';
import type { Repositories } from './types';

/**
 * Composition root: the only place that knows whether we're on mock data or the
 * real API. Switching EXPO_PUBLIC_USE_MOCK_DATA needs no screen or service changes.
 */
export function createRepositories(useMockData: boolean = env.useMockData): Repositories {
  return useMockData
    ? { masterData: new MockMasterDataRepository() }
    : { masterData: new RestMasterDataRepository() };
}

export const repositories: Repositories = createRepositories();
