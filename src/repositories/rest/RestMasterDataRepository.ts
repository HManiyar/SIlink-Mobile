import type { State, SystemType } from '../../models/masterData';
import type { MasterDataRepository } from '../types';
import { http } from './httpClient';

/** Calls the master-data endpoints added in SIL-17. */
export class RestMasterDataRepository implements MasterDataRepository {
  getSystemTypes(): Promise<SystemType[]> {
    return http<SystemType[]>('/master/system-types', { anonymous: true });
  }

  getStates(): Promise<State[]> {
    return http<State[]>('/master/states', { anonymous: true });
  }
}
