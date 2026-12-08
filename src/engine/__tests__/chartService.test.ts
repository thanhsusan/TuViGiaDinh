import fs from 'node:fs';
import path from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { getLunarYearLeapInfo, initGeoTimeBrowser } from 'sovana-geo-time';
import { initKernelBrowser } from 'sovana-kernel';
import { initSolverBrowser } from 'sovana-solver';
import { buildFullChart, previewDateConversion } from '../chartService';
import type { FamilyProfile } from '../familyStore';

const dataRoot = path.resolve(process.cwd(), 'public', 'sovana-data');

function readJson(relPath: string) {
  return JSON.parse(fs.readFileSync(path.join(dataRoot, relPath), 'utf8'));
}

beforeAll(() => {
  const ephBytes = new Uint8Array(
    fs.readFileSync(path.join(dataRoot, 'geo-time', 'ephemeris_1900_2100.bin')),
  );
  initGeoTimeBrowser({
    ephemeris: ephBytes,
    geoDataset: readJson('geo-time/vn_bi_temporal_geo.json'),
    tzRegimes: readJson('geo-time/vn_tz_regimes.json'),
    electional: readJson('geo-time/electional.json'),
  });
  initKernelBrowser({
    namPhai: readJson('kernel/nam-phai.json'),
    toanThu: readJson('kernel/toan-thu.json'),
    bacPhaiPhiTinh: readJson('kernel/bac-phai-phi-tinh.json'),
    bazi: readJson('kernel/bazi.json'),
    liuyao: readJson('kernel/liuyao.json'),
    ziweiPatterns: readJson('kernel/ziwei-patterns.json'),
  });
  initSolverBrowser({
    sampleRules: readJson('solver/public_rules_50.json'),
    terminologyVi: readJson('solver/terminology_vi.json'),
    rectificationQuestions: readJson('solver/rectification_questions.json'),
  });
});

describe('chartService & interpreter', () => {
  const sampleMale1990: FamilyProfile = {
    id: 'test-1990',
    name: 'Test Nam 1990',
    role: 'bo-me',
    gender: 'male',
    calendarInput: 'solar',
    year: 1990,
    month: 5,
    day: 15,
    hour: 8,
    minute: 30,
    location: 'Hà Nội',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };

  it('computes accurate lunar date, 12 palaces, and 6 chapters for 15/05/1990 08:30 Hanoi', () => {
    const bundle = buildFullChart(sampleMale1990, {
      silo: 'nam-phai',
      targetYear: 2026,
    });

    expect(bundle.temporal.lunarActive.lunarYear).toBe(1990);
    expect(bundle.temporal.lunarActive.lunarMonth).toBe(4);
    expect(bundle.temporal.lunarActive.lunarDay).toBe(21);
    expect(bundle.ziweiChart.cucNameVi).toContain('Hỏa');
    expect(bundle.ziweiChart.palaces).toHaveLength(12);
    expect(bundle.ziweiChart.luuNien?.targetYear).toBe(2026);

    const { interpretation } = bundle;
    expect(interpretation.chapters).toHaveLength(6);
    expect(interpretation.monthlyWave).toHaveLength(12);
    expect(interpretation.palaceScores).toHaveLength(12);
    for (const ps of interpretation.palaceScores) {
      expect(ps.score).toBeGreaterThanOrEqual(0);
      expect(ps.score).toBeLessThanOrEqual(100);
      expect(Number.isNaN(ps.score)).toBe(false);
    }
    for (const ch of interpretation.chapters) {
      expect(ch.title.length).toBeGreaterThan(0);
      expect(ch.summary.length).toBeGreaterThan(0);
      expect(ch.sections.length).toBeGreaterThan(0);
    }
  });

  it('supports lunar input with leap month conversion accurately', () => {
    const leapInfo = getLunarYearLeapInfo(1985, 'VN_UTC7');
    expect(leapInfo.leapMonth).not.toBeNull();
    const leapMonth = leapInfo.leapMonth!;

    const lunarProfile: FamilyProfile = {
      id: 'test-leap-1985',
      name: 'Huế Nhuận 1985',
      role: 'vo-chong',
      gender: 'female',
      calendarInput: 'lunar',
      year: 1985,
      month: leapMonth,
      day: 10,
      isLeapMonth: true,
      hour: 14,
      minute: 15,
      location: 'Huế',
      updatedAt: '2026-01-01T00:00:00.000Z',
    };

    const preview = previewDateConversion({
      calendarInput: 'lunar',
      year: 1985,
      month: leapMonth,
      day: 10,
      isLeapMonth: true,
      location: 'Huế',
    });
    expect(preview.lunar.isLeapMonth).toBe(true);
    expect(preview.lunar.month).toBe(leapMonth);

    const bundle = buildFullChart(lunarProfile, {
      silo: 'nam-phai',
      targetYear: 2026,
    });
    expect(bundle.ziweiChart.palaces).toHaveLength(12);
    expect(bundle.interpretation.chapters).toHaveLength(6);
  });

  it('supports all three Ziwei silos (nam-phai, toan-thu, bac-phai-phi-tinh)', () => {
    for (const silo of ['nam-phai', 'toan-thu', 'bac-phai-phi-tinh'] as const) {
      const bundle = buildFullChart(sampleMale1990, { silo, targetYear: 2026 });
      expect(bundle.ziweiChart.silo).toBe(silo);
      expect(bundle.ziweiChart.palaces).toHaveLength(12);
      expect(bundle.interpretation.daiVanList).toHaveLength(12);
    }
  });
});
