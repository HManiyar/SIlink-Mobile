import { createRepositories } from '../repositories';
import { MockMasterDataRepository } from '../repositories/mock/MockMasterDataRepository';
import { RestMasterDataRepository } from '../repositories/rest/RestMasterDataRepository';
import type { MasterDataRepository } from '../repositories/types';
import { createMasterDataService } from '../services/masterDataService';
import { createMasterDataStore } from '../store/masterDataStore';

describe('repository composition root', () => {
  it('uses mock repositories when the mock flag is on', () => {
    expect(createRepositories(true).masterData).toBeInstanceOf(MockMasterDataRepository);
  });

  it('uses REST repositories when the mock flag is off', () => {
    expect(createRepositories(false).masterData).toBeInstanceOf(RestMasterDataRepository);
  });
});

describe('master data service', () => {
  it('loads both lists sorted by name', async () => {
    const repo: MasterDataRepository = {
      getSystemTypes: async () => [
        { id: 2, name: 'Fire alarm and safety' },
        { id: 1, name: 'CCTV and video surveillance' },
      ],
      getStates: async () => [
        { id: 2, name: 'Maharashtra' },
        { id: 1, name: 'Gujarat' },
      ],
    };

    const data = await createMasterDataService(repo).load();

    expect(data.systemTypes.map((t) => t.name)).toEqual([
      'CCTV and video surveillance',
      'Fire alarm and safety',
    ]);
    expect(data.states.map((s) => s.name)).toEqual(['Gujarat', 'Maharashtra']);
  });
});

describe('master data store', () => {
  it('moves from idle to ready with data from the service', async () => {
    const store = createMasterDataStore(createMasterDataService(new MockMasterDataRepository()));
    expect(store.getState().status).toBe('idle');

    await store.getState().load();

    expect(store.getState().status).toBe('ready');
    expect(store.getState().systemTypes.length).toBeGreaterThan(0);
  });

  it('records an error when loading fails', async () => {
    const failing: MasterDataRepository = {
      getSystemTypes: async () => {
        throw new Error('Network down');
      },
      getStates: async () => [],
    };
    const store = createMasterDataStore(createMasterDataService(failing));

    await store.getState().load();

    expect(store.getState().status).toBe('error');
    expect(store.getState().error).toBe('Network down');
  });
});
