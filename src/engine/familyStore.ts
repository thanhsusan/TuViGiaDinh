import type { ZiweiSilo } from 'sovana-kernel';

export type FamilyRole =
  | 'ong-ba'
  | 'bo-me'
  | 'vo-chong'
  | 'con'
  | 'anh-chi-em'
  | 'khac';

export interface FamilyProfile {
  id: string;
  name: string;
  role: FamilyRole;
  gender: 'male' | 'female';
  calendarInput: 'solar' | 'lunar';
  year: number;
  month: number;
  day: number;
  isLeapMonth?: boolean;
  hour: number;
  minute: number;
  location: string;
  calendarMode?: 'VN_UTC7' | 'CN_UTC8';
  note?: string;
  updatedAt: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  fontScale: number;
  defaultSilo: ZiweiSilo;
}

export const FAMILY_ROLE_LABELS: Record<FamilyRole, string> = {
  'ong-ba': 'Ông / Bà',
  'bo-me': 'Bố / Mẹ',
  'vo-chong': 'Vợ / Chồng',
  con: 'Con cái',
  'anh-chi-em': 'Anh / Chị / Em',
  khac: 'Người thân khác',
};

export const FAMILY_ROLE_ORDER: readonly FamilyRole[] = [
  'ong-ba',
  'bo-me',
  'vo-chong',
  'con',
  'anh-chi-em',
  'khac',
];

const PROFILES_KEY = 'tuvi_giadinh_profiles_v1';
const SETTINGS_KEY = 'tuvi_giadinh_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  fontScale: 1,
  defaultSilo: 'nam-phai',
};

function getStorage(storage?: Storage): Storage | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function createProfileId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `tv_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function isValidFamilyProfile(raw: unknown): raw is FamilyProfile {
  if (!raw || typeof raw !== 'object') return false;
  const p = raw as Record<string, unknown>;
  if (typeof p.id !== 'string' || !p.id.trim()) return false;
  if (typeof p.name !== 'string' || !p.name.trim()) return false;
  if (typeof p.role !== 'string' || !(p.role in FAMILY_ROLE_LABELS)) return false;
  if (p.gender !== 'male' && p.gender !== 'female') return false;
  if (p.calendarInput !== 'solar' && p.calendarInput !== 'lunar') return false;
  if (typeof p.year !== 'number' || !Number.isInteger(p.year) || p.year < 1900 || p.year > 2100) return false;
  if (typeof p.month !== 'number' || !Number.isInteger(p.month) || p.month < 1 || p.month > 12) return false;
  if (typeof p.day !== 'number' || !Number.isInteger(p.day) || p.day < 1 || p.day > 31) return false;
  if (typeof p.hour !== 'number' || !Number.isInteger(p.hour) || p.hour < 0 || p.hour > 23) return false;
  if (typeof p.minute !== 'number' || !Number.isInteger(p.minute) || p.minute < 0 || p.minute > 59) return false;
  if (typeof p.location !== 'string' || !p.location.trim()) return false;
  return true;
}

export function loadFamilyProfiles(storage?: Storage): FamilyProfile[] {
  const store = getStorage(storage);
  if (!store) return [];
  try {
    const raw = store.getItem(PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidFamilyProfile);
  } catch {
    return [];
  }
}

export function saveFamilyProfiles(profiles: readonly FamilyProfile[], storage?: Storage): void {
  const store = getStorage(storage);
  if (!store) return;
  store.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function upsertFamilyProfile(
  profile: Omit<FamilyProfile, 'id' | 'updatedAt'> & { id?: string },
  storage?: Storage,
): FamilyProfile[] {
  const current = loadFamilyProfiles(storage);
  const now = new Date().toISOString();
  const nextItem: FamilyProfile = {
    ...profile,
    id: profile.id && profile.id.trim() ? profile.id : createProfileId(),
    name: profile.name.trim(),
    location: profile.location.trim(),
    updatedAt: now,
  };
  const idx = current.findIndex((item) => item.id === nextItem.id);
  const updated =
    idx >= 0
      ? current.map((item, i) => (i === idx ? nextItem : item))
      : [nextItem, ...current];
  saveFamilyProfiles(updated, storage);
  return updated;
}

export function deleteFamilyProfile(id: string, storage?: Storage): FamilyProfile[] {
  const updated = loadFamilyProfiles(storage).filter((item) => item.id !== id);
  saveFamilyProfiles(updated, storage);
  return updated;
}

export function exportFamilyProfilesJson(profiles: readonly FamilyProfile[]): string {
  return JSON.stringify(
    {
      schema: 'tuvi-gia-dinh-backup-v1',
      exportedAt: new Date().toISOString(),
      profiles,
    },
    null,
    2,
  );
}

export function importFamilyProfilesJson(
  jsonText: string,
  mode: 'merge' | 'replace' = 'merge',
  storage?: Storage,
): { profiles: FamilyProfile[]; addedCount: number; totalCount: number } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('File JSON không hợp lệ.');
  }

  let candidateList: unknown;
  if (Array.isArray(parsed)) {
    candidateList = parsed;
  } else if (
    parsed &&
    typeof parsed === 'object' &&
    Array.isArray((parsed as { profiles?: unknown }).profiles)
  ) {
    candidateList = (parsed as { profiles: unknown[] }).profiles;
  } else {
    throw new Error('Cấu trúc dữ liệu sao lưu không đúng định dạng.');
  }

  const validIncoming = (candidateList as unknown[]).filter(isValidFamilyProfile);
  if (validIncoming.length === 0) {
    throw new Error('Không tìm thấy hồ sơ thành viên hợp lệ trong file.');
  }

  if (mode === 'replace') {
    saveFamilyProfiles(validIncoming, storage);
    return {
      profiles: validIncoming,
      addedCount: validIncoming.length,
      totalCount: validIncoming.length,
    };
  }

  const existing = loadFamilyProfiles(storage);
  const map = new Map<string, FamilyProfile>();
  for (const item of existing) {
    map.set(item.id, item);
  }
  let addedCount = 0;
  for (const item of validIncoming) {
    if (!map.has(item.id)) addedCount++;
    map.set(item.id, item);
  }
  const merged = Array.from(map.values());
  saveFamilyProfiles(merged, storage);
  return {
    profiles: merged,
    addedCount,
    totalCount: merged.length,
  };
}

export function getSampleFamilyProfiles(): FamilyProfile[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'sample-nam-1990',
      name: 'Minh Tuấn (Mẫu)',
      role: 'bo-me',
      gender: 'male',
      calendarInput: 'solar',
      year: 1990,
      month: 5,
      day: 15,
      hour: 8,
      minute: 30,
      location: 'Hà Nội',
      note: 'Hồ sơ mẫu Dương lịch để tham khảo cách đọc lá số',
      updatedAt: now,
    },
    {
      id: 'sample-nu-1992',
      name: 'Thu Hà (Mẫu)',
      role: 'vo-chong',
      gender: 'female',
      calendarInput: 'lunar',
      year: 1992,
      month: 8,
      day: 15,
      isLeapMonth: false,
      hour: 10,
      minute: 15,
      location: 'TP. Hồ Chí Minh',
      note: 'Hồ sơ mẫu Âm lịch (Rằm Trung Thu 1992)',
      updatedAt: now,
    },
  ];
}

export function loadAppSettings(storage?: Storage): AppSettings {
  const store = getStorage(storage);
  if (!store) return DEFAULT_SETTINGS;
  try {
    const raw = store.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      fontScale:
        typeof parsed.fontScale === 'number' && parsed.fontScale >= 0.9 && parsed.fontScale <= 1.35
          ? parsed.fontScale
          : 1,
      defaultSilo:
        parsed.defaultSilo === 'toan-thu' || parsed.defaultSilo === 'bac-phai-phi-tinh'
          ? parsed.defaultSilo
          : 'nam-phai',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAppSettings(settings: AppSettings, storage?: Storage): void {
  const store = getStorage(storage);
  if (!store) return;
  store.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
