import type { State, SystemType } from '../models/masterData';
import type { MasterDataRepository } from '../repositories/types';

export interface MasterData {
  systemTypes: SystemType[];
  states: State[];
}

/** Business logic for master lists: loads both lists and keeps them sorted by name. */
export function createMasterDataService(repository: MasterDataRepository) {
  return {
    async load(): Promise<MasterData> {
      const [systemTypes, states] = await Promise.all([
        repository.getSystemTypes(),
        repository.getStates(),
      ]);
      const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name);
      return {
        systemTypes: [...systemTypes].sort(byName),
        states: [...states].sort(byName),
      };
    },
  };
}

export type MasterDataService = ReturnType<typeof createMasterDataService>;
