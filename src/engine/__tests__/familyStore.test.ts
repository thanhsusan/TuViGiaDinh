import { describe, expect, it } from 'vitest';
import {
  deleteFamilyProfile,
  exportFamilyProfilesJson,
  getSampleFamilyProfiles,
  importFamilyProfilesJson,
  loadFamilyProfiles,
  upsertFamilyProfile,
} from '../familyStore';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

describe('familyStore', () => {
  it('supports CRUD and JSON export/import roundtrip', () => {
    const store = createMemoryStorage();
    expect(loadFamilyProfiles(store)).toHaveLength(0);

    upsertFamilyProfile(
      {
        id: 'dad-1',
        name: 'Bố Hùng',
        role: 'bo-me',
        gender: 'male',
        calendarInput: 'solar',
        year: 1968,
        month: 3,
        day: 12,
        hour: 7,
        minute: 30,
        location: 'Hà Nội',
      },
      store,
    );
    upsertFamilyProfile(
      {
        id: 'kid-1',
        name: 'Bé An',
        role: 'con',
        gender: 'female',
        calendarInput: 'solar',
        year: 2018,
        month: 9,
        day: 20,
        hour: 15,
        minute: 0,
        location: 'Đà Nẵng',
      },
      store,
    );

    const list = loadFamilyProfiles(store);
    expect(list).toHaveLength(2);

    const exported = exportFamilyProfilesJson(list);
    const store2 = createMemoryStorage();
    const imported = importFamilyProfilesJson(exported, 'replace', store2);
    expect(imported.totalCount).toBe(2);
    expect(loadFamilyProfiles(store2).map((p) => p.name)).toEqual(['Bé An', 'Bố Hùng']);

    const afterDelete = deleteFamilyProfile('kid-1', store2);
    expect(afterDelete).toHaveLength(1);
    expect(afterDelete[0].id).toBe('dad-1');
  });

  it('rejects invalid JSON or empty schema on import', () => {
    const store = createMemoryStorage();
    expect(() => importFamilyProfilesJson('{invalid', 'merge', store)).toThrow();
    expect(() => importFamilyProfilesJson('{"profiles":[]}', 'merge', store)).toThrow();
    expect(getSampleFamilyProfiles()).toHaveLength(2);
  });
});
