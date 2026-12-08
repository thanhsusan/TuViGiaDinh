import {
  listProvinces34,
  listProvinces63,
  preloadGeoTimeData,
  type ProvinceLegacy63,
  type ProvincePost2025,
} from 'sovana-geo-time';
import { preloadKernelData } from 'sovana-kernel';
import { preloadSolverData } from 'sovana-solver';

export interface ShichenOption {
  branchIndex: number;
  label: string;
  range: string;
  sampleHour: number;
  sampleMinute: number;
}

export const SHICHEN_OPTIONS: readonly ShichenOption[] = [
  { branchIndex: 0, label: 'Giờ Tý (Sớm)', range: '00:00 – 00:59', sampleHour: 0, sampleMinute: 30 },
  { branchIndex: 1, label: 'Giờ Sửu', range: '01:00 – 02:59', sampleHour: 2, sampleMinute: 0 },
  { branchIndex: 2, label: 'Giờ Dần', range: '03:00 – 04:59', sampleHour: 4, sampleMinute: 0 },
  { branchIndex: 3, label: 'Giờ Mão', range: '05:00 – 06:59', sampleHour: 6, sampleMinute: 0 },
  { branchIndex: 4, label: 'Giờ Thìn', range: '07:00 – 08:59', sampleHour: 8, sampleMinute: 0 },
  { branchIndex: 5, label: 'Giờ Tỵ', range: '09:00 – 10:59', sampleHour: 10, sampleMinute: 0 },
  { branchIndex: 6, label: 'Giờ Ngọ', range: '11:00 – 12:59', sampleHour: 12, sampleMinute: 0 },
  { branchIndex: 7, label: 'Giờ Mùi', range: '13:00 – 14:59', sampleHour: 14, sampleMinute: 0 },
  { branchIndex: 8, label: 'Giờ Thân', range: '15:00 – 16:59', sampleHour: 16, sampleMinute: 0 },
  { branchIndex: 9, label: 'Giờ Dậu', range: '17:00 – 18:59', sampleHour: 18, sampleMinute: 0 },
  { branchIndex: 10, label: 'Giờ Tuất', range: '19:00 – 20:59', sampleHour: 20, sampleMinute: 0 },
  { branchIndex: 11, label: 'Giờ Hợi', range: '21:00 – 22:59', sampleHour: 22, sampleMinute: 0 },
  { branchIndex: 0, label: 'Giờ Tý (Muộn)', range: '23:00 – 23:59', sampleHour: 23, sampleMinute: 30 },
];

export const QUICK_LOCATIONS = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'Huế',
] as const;

let readyPromise: Promise<void> | null = null;

export function getSovanaBaseUrl(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? `${base}sovana-data` : `${base}/sovana-data`;
}

export async function ensureSovanaReady(): Promise<void> {
  if (!readyPromise) {
    const base = getSovanaBaseUrl();
    readyPromise = Promise.all([
      preloadGeoTimeData({
        ephemerisUrl: `${base}/geo-time/ephemeris_1900_2100.bin`,
        geoDatasetUrl: `${base}/geo-time/vn_bi_temporal_geo.json`,
        tzRegimesUrl: `${base}/geo-time/vn_tz_regimes.json`,
        electionalUrl: `${base}/geo-time/electional.json`,
      }),
      preloadKernelData({
        namPhaiUrl: `${base}/kernel/nam-phai.json`,
        toanThuUrl: `${base}/kernel/toan-thu.json`,
        bacPhaiPhiTinhUrl: `${base}/kernel/bac-phai-phi-tinh.json`,
        baziUrl: `${base}/kernel/bazi.json`,
        liuyaoUrl: `${base}/kernel/liuyao.json`,
        ziweiPatternsUrl: `${base}/kernel/ziwei-patterns.json`,
      }),
      preloadSolverData({
        sampleRulesUrl: `${base}/solver/public_rules_50.json`,
        terminologyViUrl: `${base}/solver/terminology_vi.json`,
        rectificationQuestionsUrl: `${base}/solver/rectification_questions.json`,
      }),
    ])
      .then(() => undefined)
      .catch((err) => {
        readyPromise = null;
        throw err;
      });
  }
  return readyPromise;
}

export function getProvinceOptions(): {
  provinces34: readonly ProvincePost2025[];
  provinces63: readonly ProvinceLegacy63[];
} {
  return {
    provinces34: listProvinces34(),
    provinces63: listProvinces63(),
  };
}
