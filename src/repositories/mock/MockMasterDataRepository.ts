import type { State, SystemType } from '../../models/masterData';
import type { MasterDataRepository } from '../types';

/** Mirrors the API seed data (SIL-17) so the app works without a backend. */
export const MOCK_SYSTEM_TYPES: SystemType[] = [
  { id: 1, name: 'CCTV and video surveillance' },
  { id: 2, name: 'Access control and attendance' },
  { id: 3, name: 'Audio-visual and conference rooms' },
  { id: 4, name: 'Networking and structured cabling' },
  { id: 5, name: 'Fire alarm and safety' },
  { id: 6, name: 'Building automation and BMS' },
  { id: 7, name: 'Other' },
];

export const MOCK_STATES: State[] = [
  { id: 1, name: 'Gujarat' },
  { id: 2, name: 'Maharashtra' },
  { id: 3, name: 'Karnataka' },
  { id: 4, name: 'Delhi' },
  { id: 5, name: 'Tamil Nadu' },
];

export class MockMasterDataRepository implements MasterDataRepository {
  async getSystemTypes(): Promise<SystemType[]> {
    return MOCK_SYSTEM_TYPES.map((item) => ({ ...item }));
  }

  async getStates(): Promise<State[]> {
    return MOCK_STATES.map((item) => ({ ...item }));
  }
}
