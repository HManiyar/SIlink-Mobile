import type { State, SystemType } from '../models/masterData';

/**
 * Data-access contracts. Screens never call these directly:
 * Screen → Store → Service → Repository → (mock data | REST API).
 */
export interface MasterDataRepository {
  getSystemTypes(): Promise<SystemType[]>;
  getStates(): Promise<State[]>;
}

export interface Repositories {
  masterData: MasterDataRepository;
}
