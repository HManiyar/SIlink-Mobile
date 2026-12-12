import { create } from 'zustand';
import type { State, SystemType } from '../models/masterData';
import { repositories } from '../repositories';
import { createMasterDataService, type MasterDataService } from '../services/masterDataService';

type Status = 'idle' | 'loading' | 'ready' | 'error';

export interface MasterDataState {
  status: Status;
  error: string | null;
  systemTypes: SystemType[];
  states: State[];
  load: () => Promise<void>;
}

/** Factory so tests can inject a service; the app uses the default store below. */
export function createMasterDataStore(service: MasterDataService) {
  return create<MasterDataState>((set, get) => ({
    status: 'idle',
    error: null,
    systemTypes: [],
    states: [],
    load: async () => {
      if (get().status === 'loading') return;
      set({ status: 'loading', error: null });
      try {
        const data = await service.load();
        set({ status: 'ready', ...data });
      } catch (error) {
        set({ status: 'error', error: error instanceof Error ? error.message : 'Could not load lists' });
      }
    },
  }));
}

export const useMasterDataStore = createMasterDataStore(
  createMasterDataService(repositories.masterData),
);
