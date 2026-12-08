import {
  convertLunarToSolar,
  getLunarYearLeapInfo,
  normalizeBirthTemporal,
  resolveLocation,
  type NormalizedBirthTemporal,
} from 'sovana-geo-time';
import {
  compileChartIR,
  detectDinhTapCuc,
  detectStructuredPatterns,
  type ChartIR,
  type ZiweiChartIR,
  type ZiweiSilo,
} from 'sovana-kernel';
import {
  computeExpertPalaceScores,
  evaluateRulesDAG,
  loadSampleRules,
  type SolverReportIR,
} from 'sovana-solver';
import type { FamilyProfile } from './familyStore';
import { generateDetailedInterpretation, type FullInterpretation } from './interpreter';

export interface FullChartBundle {
  profile: FamilyProfile;
  silo: ZiweiSilo;
  targetYear: number;
  solarDate: { year: number; month: number; day: number };
  temporal: NormalizedBirthTemporal;
  chartIR: ChartIR;
  ziweiChart: ZiweiChartIR;
  solverReport: SolverReportIR;
  interpretation: FullInterpretation;
}

export function previewDateConversion(input: {
  calendarInput: 'solar' | 'lunar';
  year: number;
  month: number;
  day: number;
  isLeapMonth?: boolean;
  location?: string;
  calendarMode?: 'VN_UTC7' | 'CN_UTC8';
}): {
  solar: { year: number; month: number; day: number };
  lunar: { year: number; month: number; day: number; isLeapMonth: boolean };
  hasLeapMonthInYear: number | null;
} {
  const calendarMode = input.calendarMode ?? 'VN_UTC7';
  const location = input.location?.trim() || 'Hà Nội';

  if (input.calendarInput === 'lunar') {
    const leapInfo = getLunarYearLeapInfo(input.year, calendarMode);
    const effectiveLeap = Boolean(input.isLeapMonth && leapInfo.leapMonth === input.month);
    const converted = convertLunarToSolar({
      lunarYear: input.year,
      lunarMonth: input.month,
      lunarDay: input.day,
      isLeapMonth: effectiveLeap,
      calendarMode,
      location,
    });
    return {
      solar: { year: converted.year, month: converted.month, day: converted.day },
      lunar: {
        year: converted.lunarYear,
        month: converted.lunarMonth,
        day: converted.lunarDay,
        isLeapMonth: converted.isLeapMonth,
      },
      hasLeapMonthInYear: leapInfo.leapMonth,
    };
  }

  const temporal = normalizeBirthTemporal({
    year: input.year,
    month: input.month,
    day: input.day,
    hour: 12,
    minute: 0,
    location,
    calendarMode,
  });
  const leapInfo = getLunarYearLeapInfo(temporal.lunarActive.lunarYear, calendarMode);
  return {
    solar: { year: input.year, month: input.month, day: input.day },
    lunar: {
      year: temporal.lunarActive.lunarYear,
      month: temporal.lunarActive.lunarMonth,
      day: temporal.lunarActive.lunarDay,
      isLeapMonth: temporal.lunarActive.isLeapMonth,
    },
    hasLeapMonthInYear: leapInfo.leapMonth,
  };
}

export function buildFullChart(
  profile: FamilyProfile,
  options: { silo: ZiweiSilo; targetYear: number },
): FullChartBundle {
  const calendarMode = profile.calendarMode ?? 'VN_UTC7';
  const location = profile.location.trim() || 'Hà Nội';
  // Validate location fallback safely
  let safeLocation = location;
  try {
    resolveLocation(location);
  } catch {
    safeLocation = 'Hà Nội';
  }

  let solarYear = profile.year;
  let solarMonth = profile.month;
  let solarDay = profile.day;

  if (profile.calendarInput === 'lunar') {
    const leapInfo = getLunarYearLeapInfo(profile.year, calendarMode);
    const isLeap = Boolean(profile.isLeapMonth && leapInfo.leapMonth === profile.month);
    const converted = convertLunarToSolar({
      lunarYear: profile.year,
      lunarMonth: profile.month,
      lunarDay: profile.day,
      isLeapMonth: isLeap,
      calendarMode,
      location: safeLocation,
    });
    solarYear = converted.year;
    solarMonth = converted.month;
    solarDay = converted.day;
  }

  const temporal = normalizeBirthTemporal({
    year: solarYear,
    month: solarMonth,
    day: solarDay,
    hour: profile.hour,
    minute: profile.minute,
    second: 0,
    location: safeLocation,
    calendarMode,
  });

  const chartIR = compileChartIR({
    temporal,
    gender: profile.gender,
    targetYear: options.targetYear,
    includeBacPhaiPhiTinh: true,
  });

  const ziweiChart =
    options.silo === 'toan-thu'
      ? chartIR.ziweiToanThu
      : options.silo === 'bac-phai-phi-tinh'
        ? (chartIR.ziweiBacPhaiPhiTinh ?? chartIR.ziweiNamPhai)
        : chartIR.ziweiNamPhai;

  const palaceScores = computeExpertPalaceScores(ziweiChart);
  const patterns = detectStructuredPatterns(ziweiChart);
  const dinhTap = detectDinhTapCuc(ziweiChart, temporal.lunarActive.lunarYear, {
    targetYear: options.targetYear,
  });
  const solverReport = evaluateRulesDAG(chartIR, loadSampleRules());

  const interpretation = generateDetailedInterpretation({
    personName: profile.name,
    gender: profile.gender,
    temporal,
    ziweiChart,
    palaceScores,
    patterns,
    dinhTap,
    solverReport,
    targetYear: options.targetYear,
  });

  return {
    profile,
    silo: options.silo,
    targetYear: options.targetYear,
    solarDate: { year: solarYear, month: solarMonth, day: solarDay },
    temporal,
    chartIR,
    ziweiChart,
    solverReport,
    interpretation,
  };
}
