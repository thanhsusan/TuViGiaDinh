import type { NormalizedBirthTemporal } from 'sovana-geo-time';
import type {
  ZiweiChartIR,
  ZiweiDinhTapReportIR,
  ZiweiPalaceIR,
  ZiweiStarIR,
  ZiweiStructuredPatternIR,
} from 'sovana-kernel';
import type { ExpertPalaceScore, ExpertScoreTierVi, ProvenanceNode, SolverReportIR } from 'sovana-solver';
import { getEffectiveMajorStars, scoreTierFromNumber } from 'sovana-solver';
import {
  AUX_STAR_NOTES,
  MAJOR_STAR_INTERPRETATIONS,
  PALACE_MEANINGS,
  describeMenhCucRelation,
} from '../data/starInterpretations';

export interface MonthlyWaveItem {
  lunarMonth: number;
  branchVi: string;
  palaceName: string;
  score: number;
  tierVi: ExpertScoreTierVi;
  shouldDo: string;
  shouldAvoid: string;
}

export interface ChapterSection {
  title: string;
  content: string;
}

export interface ChapterCitation {
  id: string;
  polarity: 'CAT' | 'HUNG' | 'TRUNG';
  claimVi: string;
  source: string;
  advice?: string | null;
}

export interface DaiVanSummaryItem {
  palaceName: string;
  branchVi: string;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  score: number;
  tierVi: ExpertScoreTierVi;
  majorStars: string[];
  isCurrent: boolean;
  summary: string;
}

export interface InterpretationChapter {
  id: 'menh' | 'su-nghiep' | 'tai-chinh' | 'gia-dao' | 'suc-khoe' | 'dai-van';
  number: number;
  title: string;
  subtitle: string;
  score: number;
  tierVi: ExpertScoreTierVi;
  summary: string;
  practicalAdvice: {
    doList: string[];
    avoidList: string[];
  };
  sections: ChapterSection[];
  citations: ChapterCitation[];
}

export interface SinglePalaceInterpretation {
  palaceName: string;
  branchVi: string;
  stemVi: string;
  score: number;
  tierVi: ExpertScoreTierVi;
  annualDelta: number;
  annualScore: number;
  roleDescription: string;
  starReadings: string[];
  auxNotes: string[];
  tuanTrietNote: string | null;
  practicalTip: string;
}

export interface FullInterpretation {
  headline: string;
  menhCucRelationTitle: string;
  menhCucExplanation: string;
  highlights: string[];
  cautions: string[];
  palaceScores: ExpertPalaceScore[];
  monthlyWave: MonthlyWaveItem[];
  daiVanList: DaiVanSummaryItem[];
  chapters: InterpretationChapter[];
  patterns: ZiweiStructuredPatternIR[];
  dinhTap: ZiweiDinhTapReportIR;
}

export interface InterpretationInput {
  personName: string;
  gender: 'male' | 'female';
  temporal: NormalizedBirthTemporal;
  ziweiChart: ZiweiChartIR;
  palaceScores: ExpertPalaceScore[];
  patterns: ZiweiStructuredPatternIR[];
  dinhTap: ZiweiDinhTapReportIR;
  solverReport: SolverReportIR;
  targetYear: number;
}

function findPalaceByName(chart: ZiweiChartIR, name: string): ZiweiPalaceIR | undefined {
  return chart.palaces.find((p) => p.palaceName === name);
}

function findScoreByName(scores: readonly ExpertPalaceScore[], name: string): ExpertPalaceScore | undefined {
  return scores.find((s) => s.palaceName === name);
}

function formatStarWithMeta(star: ZiweiStarIR): string {
  const parts: string[] = [star.name];
  if (star.brightness) parts.push(star.brightness);
  if (star.sihuaTransform) parts.push(star.sihuaTransform);
  return parts.length > 1 ? `${parts[0]} (${parts.slice(1).join(' · ')})` : parts[0];
}

function isBrightLevel(brightness: string | null): boolean {
  return brightness === 'Miếu' || brightness === 'Vượng' || brightness === 'Đắc';
}

function describePalaceStars(
  palace: ZiweiPalaceIR,
  focus: 'menh' | 'career' | 'finance' | 'family' | 'health',
): string[] {
  const effectiveMajors = getEffectiveMajorStars(palace);
  const lines: string[] = [];

  if (palace.voChinhDieu) {
    lines.push(
      `Cung ${palace.palaceName} (tại ${palace.branchVi}) ở thế Vô Chính Diệu — mượn chính tinh từ cung đối chiếu để luận định, tính linh hoạt và khả năng thích nghi với hoàn cảnh rất cao.`,
    );
  }

  for (const star of effectiveMajors) {
    const info = MAJOR_STAR_INTERPRETATIONS[star.name];
    if (!info) continue;
    const prefix = palace.voChinhDieu ? `[Mượn] ${formatStarWithMeta(star)}` : formatStarWithMeta(star);
    const brightNote = star.brightness
      ? isBrightLevel(star.brightness)
        ? info.brightReading
        : info.dimReading
      : info.coreTraits;

    let focusLine = '';
    if (focus === 'menh') focusLine = info.coreTraits;
    else if (focus === 'career') focusLine = info.careerHint;
    else if (focus === 'finance') focusLine = info.financeHint;
    else if (focus === 'family') focusLine = info.familyHint;
    else focusLine = info.healthHint;

    lines.push(`${prefix}: ${focusLine} ${brightNote}`);
  }

  const sihuaStars = [...effectiveMajors, ...palace.minorStars].filter((s) => s.sihuaTransform);
  for (const s of sihuaStars) {
    if (!s.sihuaTransform) continue;
    const note = AUX_STAR_NOTES[s.sihuaTransform];
    if (note) {
      lines.push(`• ${s.name} đi cùng ${s.sihuaTransform}: ${note.meaning}`);
    }
  }

  if (palace.tuanTrung || palace.trietLo) {
    const flags = [palace.tuanTrung ? 'Tuần Không' : '', palace.trietLo ? 'Triệt Lộ' : '']
      .filter(Boolean)
      .join(' & ');
    lines.push(
      `• Có ${flags} đóng tại cung ${palace.palaceName}: giai đoạn đầu thường chậm rãi hoặc phải thử sức vài lần rồi mới định hình vững chắc; nếu gặp sát tinh thì Tuần/Triệt lại giúp giảm bớt độ gắt.`,
    );
  }

  return lines;
}

function collectAuxNotes(palace: ZiweiPalaceIR, limit = 5): string[] {
  const notes: string[] = [];
  const seen = new Set<string>();
  for (const star of palace.minorStars) {
    const note = AUX_STAR_NOTES[star.name];
    if (note && !seen.has(star.name)) {
      seen.add(star.name);
      notes.push(`${star.name}: ${note.meaning}`);
      if (notes.length >= limit) break;
    }
  }
  return notes;
}

function filterCitations(
  nodes: readonly ProvenanceNode[],
  domains: readonly string[],
  silo: string,
): ChapterCitation[] {
  const domainSet = new Set(domains);
  const matching = nodes.filter(
    (n) => domainSet.has(n.domain) && (n.silo === silo || n.silo === 'cross' || n.silo === 'nam-phai'),
  );
  const unique = new Map<string, ChapterCitation>();
  for (const n of matching) {
    if (!unique.has(n.nodeId)) {
      unique.set(n.nodeId, {
        id: n.nodeId,
        polarity: n.polarity,
        claimVi: n.claimVi,
        source: n.classicalSource,
        advice: n.actionableAdviceVi,
      });
    }
  }
  return Array.from(unique.values()).slice(0, 6);
}

function buildMonthlyWave(
  chart: ZiweiChartIR,
  scores: readonly ExpertPalaceScore[],
): MonthlyWaveItem[] {
  const nguyetHan = chart.luuNien?.nguyetHan ?? [];
  const scoreMap = new Map(scores.map((s) => [s.palaceName, s]));

  return nguyetHan.map((entry) => {
    const pScore = scoreMap.get(entry.palaceName);
    const baseScore = pScore?.annualScore ?? pScore?.score ?? 60;
    const tierVi = scoreTierFromNumber(baseScore);
    let shouldDo = 'Giữ nhịp sinh hoạt đều đặn, chủ động trao đổi với người thân.';
    let shouldAvoid = 'Tránh quyết định vội vàng khi chưa kiểm tra kỹ thông tin.';

    if (baseScore >= 75) {
      shouldDo = `Tập trung triển khai kế hoạch liên quan đến ${entry.palaceName}, mở rộng kết nối tích cực.`;
      shouldAvoid = 'Tránh chủ quan hoặc ôm đồm quá nhiều việc cùng lúc.';
    } else if (baseScore >= 58) {
      shouldDo = `Củng cố nền tảng tại phương diện ${entry.palaceName}, làm từng bước chắc chắn.`;
      shouldAvoid = 'Tránh nóng vội thay đổi đột ngột hoặc cho vay mượn cảm tính.';
    } else {
      shouldDo = `Ưu tiên sự bình tĩnh, kiểm tra kỹ giấy tờ và sức khỏe khi xử lý việc thuộc ${entry.palaceName}.`;
      shouldAvoid = 'Hạn chế đầu tư rủi ro cao, tranh cãi lớn tiếng hoặc thức khuya kéo dài.';
    }

    return {
      lunarMonth: entry.lunarMonth,
      branchVi: entry.branchVi,
      palaceName: entry.palaceName,
      score: baseScore,
      tierVi,
      shouldDo,
      shouldAvoid,
    };
  });
}

function buildDaiVanList(
  chart: ZiweiChartIR,
  scores: readonly ExpertPalaceScore[],
  birthLunarYear: number,
  targetYear: number,
): DaiVanSummaryItem[] {
  const scoreMap = new Map(scores.map((s) => [s.palaceName, s]));
  const nominalAge = targetYear - birthLunarYear + 1;
  const sorted = [...chart.palaces].sort((a, b) => a.daiHanStartAge - b.daiHanStartAge);

  return sorted.map((p) => {
    const startYear = birthLunarYear + p.daiHanStartAge - 1;
    const endYear = birthLunarYear + p.daiHanEndAge - 1;
    const s = scoreMap.get(p.palaceName);
    const score = s?.score ?? 60;
    const tierVi = scoreTierFromNumber(score);
    const majorStars = getEffectiveMajorStars(p).map((st) =>
      st.brightness ? `${st.name} (${st.brightness})` : st.name,
    );
    const isCurrent = nominalAge >= p.daiHanStartAge && nominalAge <= p.daiHanEndAge;
    const summary =
      majorStars.length > 0
        ? `Đại vận qua cung ${p.palaceName} (${p.branchVi}) có ${majorStars.join(', ')}. ${s?.summaryVi ?? ''}`
        : `Đại vận qua cung ${p.palaceName} (${p.branchVi}) Vô Chính Diệu. ${s?.summaryVi ?? ''}`;

    return {
      palaceName: p.palaceName,
      branchVi: p.branchVi,
      startAge: p.daiHanStartAge,
      endAge: p.daiHanEndAge,
      startYear,
      endYear,
      score,
      tierVi,
      majorStars,
      isCurrent,
      summary: summary.trim(),
    };
  });
}

export function interpretSinglePalace(
  palace: ZiweiPalaceIR,
  palaceScore: ExpertPalaceScore | undefined,
): SinglePalaceInterpretation {
  const score = palaceScore?.score ?? 60;
  const annualDelta = palaceScore?.annualDelta ?? 0;
  const annualScore = palaceScore?.annualScore ?? score;
  const tierVi = palaceScore?.tierVi ?? scoreTierFromNumber(score);
  const meaning = PALACE_MEANINGS[palace.palaceName];

  const focusMap: Record<string, 'menh' | 'career' | 'finance' | 'family' | 'health'> = {
    'Mệnh': 'menh',
    'Phúc Đức': 'menh',
    'Thiên Di': 'menh',
    'Quan Lộc': 'career',
    'Nô Bộc': 'career',
    'Tài Bạch': 'finance',
    'Điền Trạch': 'finance',
    'Phu Thê': 'family',
    'Tử Tức': 'family',
    'Phụ Mẫu': 'family',
    'Huynh Đệ': 'family',
    'Tật Ách': 'health',
  };

  const starReadings = describePalaceStars(palace, focusMap[palace.palaceName] ?? 'menh');
  const auxNotes = collectAuxNotes(palace, 6);
  const tuanTrietNote =
    palace.tuanTrung || palace.trietLo
      ? `Cung có ${[palace.tuanTrung ? 'Tuần' : '', palace.trietLo ? 'Triệt' : ''].filter(Boolean).join(' & ')}: tiến trình phát triển diễn ra theo hướng chậm chắc, cần kiên trì qua giai đoạn khởi đầu.`
      : null;

  let practicalTip = 'Giữ thế cân bằng, phát huy điểm mạnh của chính tinh chủ cung.';
  if (score >= 76) {
    practicalTip = `Cung ${palace.palaceName} đang có nền tảng tốt (${score}/100). Chủ động tận dụng thế mạnh tại phương diện này để nâng đỡ cho cả gia đình.`;
  } else if (score < 55) {
    practicalTip = `Cung ${palace.palaceName} cần được chăm chút thêm (${score}/100). Nên đi từng bước thận trọng, tránh nóng vội và giữ sự sẻ chia với người thân.`;
  }

  return {
    palaceName: palace.palaceName,
    branchVi: palace.branchVi,
    stemVi: palace.stemVi,
    score,
    tierVi,
    annualDelta,
    annualScore,
    roleDescription: meaning?.roleDescription ?? '',
    starReadings,
    auxNotes,
    tuanTrietNote,
    practicalTip,
  };
}

export function generateDetailedInterpretation(input: InterpretationInput): FullInterpretation {
  const {
    personName,
    temporal,
    ziweiChart,
    palaceScores,
    patterns,
    dinhTap,
    solverReport,
    targetYear,
  } = input;

  const menhPalace = findPalaceByName(ziweiChart, 'Mệnh') ?? ziweiChart.palaces[0];
  const thanPalace = ziweiChart.palaces[ziweiChart.thanBranch] ?? menhPalace;
  const quanPalace = findPalaceByName(ziweiChart, 'Quan Lộc') ?? menhPalace;
  const taiPalace = findPalaceByName(ziweiChart, 'Tài Bạch') ?? menhPalace;
  const dienPalace = findPalaceByName(ziweiChart, 'Điền Trạch') ?? menhPalace;
  const phuThePalace = findPalaceByName(ziweiChart, 'Phu Thê') ?? menhPalace;
  const phucPalace = findPalaceByName(ziweiChart, 'Phúc Đức') ?? menhPalace;
  const tuTucPalace = findPalaceByName(ziweiChart, 'Tử Tức') ?? menhPalace;
  const tatPalace = findPalaceByName(ziweiChart, 'Tật Ách') ?? menhPalace;

  const menhScore = findScoreByName(palaceScores, 'Mệnh');
  const quanScore = findScoreByName(palaceScores, 'Quan Lộc');
  const taiScore = findScoreByName(palaceScores, 'Tài Bạch');
  const dienScore = findScoreByName(palaceScores, 'Điền Trạch');
  const phuTheScore = findScoreByName(palaceScores, 'Phu Thê');
  const phucScore = findScoreByName(palaceScores, 'Phúc Đức');
  const tatScore = findScoreByName(palaceScores, 'Tật Ách');

  const menhMajors = getEffectiveMajorStars(menhPalace).map((s) => s.name);
  const menhStarStr =
    menhMajors.length > 0
      ? menhMajors.join(' – ')
      : `Vô Chính Diệu (mượn ${getEffectiveMajorStars(menhPalace).map((s) => s.name).join(' – ') || 'chính tinh xung chiếu'})`;

  const menhCuc = describeMenhCucRelation(ziweiChart.banMenhNapAmVi, ziweiChart.cucNameVi);

  const headline = `${personName} mang bản mệnh ${ziweiChart.banMenhNapAmVi} (${ziweiChart.yinYangLabelVi}), ${ziweiChart.cucNameVi}, cung Mệnh tại ${menhPalace.branchVi} có ${menhStarStr}; thân cư ${thanPalace.palaceName} (${thanPalace.branchVi}).`;

  const sortedByScore = [...palaceScores].sort((a, b) => b.score - a.score);
  const topPalaces = sortedByScore.slice(0, 3);
  const lowPalaces = [...sortedByScore].reverse().slice(0, 2);

  const highlights: string[] = topPalaces.map(
    (p) => `Cung ${p.palaceName} (${p.branchVi}) đạt ${p.score}/100 (${p.tierVi}): ${p.summaryVi}`,
  );
  for (const pat of patterns.filter((x) => x.effectiveLevel === 'THUONG_CACH' || x.effectiveLevel === 'CAT_CACH').slice(0, 2)) {
    highlights.push(`Cách cục ${pat.nameVi}: ${pat.descriptionVi}`);
  }

  const cautions: string[] = lowPalaces.map(
    (p) =>
      `Cung ${p.palaceName} (${p.branchVi}) ở mức ${p.score}/100 (${p.tierVi})${
        p.satStars.length > 0 ? `, có ${p.satStars.slice(0, 3).join(', ')}` : ''
      }: cần chú ý giữ thế chủ động và thận trọng hơn ở khía cạnh này.`,
  );
  for (const hit of dinhTap.activeHits.filter((h) => h.polarity === 'HUNG').slice(0, 2)) {
    cautions.push(`Vận hạn ${hit.nameVi} (${hit.startAge}–${hit.endAge} tuổi): ${hit.adviceVi}`);
  }

  const monthlyWave = buildMonthlyWave(ziweiChart, palaceScores);
  const daiVanList = buildDaiVanList(
    ziweiChart,
    palaceScores,
    temporal.lunarActive.lunarYear,
    targetYear,
  );
  const currentDaiVan = daiVanList.find((d) => d.isCurrent) ?? daiVanList[0];

  // Chapter 1: Bản Mệnh & Tính Cách
  const ch1Score = menhScore?.score ?? 65;
  const ch1Sections: ChapterSection[] = [
    {
      title: 'Cốt cách cung Mệnh & Ngũ hành Cục',
      content: `${menhCuc.explanation} Thân cư ${thanPalace.palaceName} cho thấy từ tuổi trung niên trở đi, trọng tâm cuộc sống sẽ gắn chặt với phương diện ${PALACE_MEANINGS[thanPalace.palaceName]?.shortTitle.toLowerCase() ?? thanPalace.palaceName}.`,
    },
    {
      title: 'Diễn giải chính tinh tại Mệnh',
      content: describePalaceStars(menhPalace, 'menh').join('\n') || 'Cung Mệnh ở trạng thái ôn hòa, dễ thích nghi với hoàn cảnh.',
    },
  ];
  const ch1Aux = collectAuxNotes(menhPalace, 5);
  if (ch1Aux.length > 0) {
    ch1Sections.push({ title: 'Phụ tinh đồng cung Mệnh', content: ch1Aux.join('\n') });
  }

  // Chapter 2: Sự Nghiệp & Công Danh
  const ch2Score = quanScore?.score ?? 65;
  const ch2Sections: ChapterSection[] = [
    {
      title: `Cung Quan Lộc (${quanPalace.branchVi}) — Hướng phát triển nghề nghiệp`,
      content:
        describePalaceStars(quanPalace, 'career').join('\n') ||
        'Công việc có xu hướng ổn định, phát triển đều theo kinh nghiệm tích lũy.',
    },
    {
      title: 'Phụ tinh & cách trợ lực trong công việc',
      content:
        collectAuxNotes(quanPalace, 5).join('\n') ||
        'Ít phụ tinh xung phá, môi trường làm việc tương đối hài hòa.',
    },
  ];

  // Chapter 3: Tài Chính & Nhà Cửa
  const ch3Score = Math.round(((taiScore?.score ?? 62) + (dienScore?.score ?? 62)) / 2);
  const ch3Sections: ChapterSection[] = [
    {
      title: `Cung Tài Bạch (${taiPalace.branchVi}) — Dòng tiền & Thu nhập`,
      content:
        describePalaceStars(taiPalace, 'finance').join('\n') ||
        'Thu nhập gắn với sự bền bỉ và công sức trực tiếp.',
    },
    {
      title: `Cung Điền Trạch (${dienPalace.branchVi}) — Nhà cửa & Tích sản`,
      content:
        describePalaceStars(dienPalace, 'finance').join('\n') ||
        'Nơi ở ổn định, tích lũy đất đai nhà cửa theo hướng chắc chắn.',
    },
  ];

  // Chapter 4: Tình Duyên & Gia Đạo
  const ch4Score = Math.round(((phuTheScore?.score ?? 62) + (phucScore?.score ?? 62)) / 2);
  const ch4Sections: ChapterSection[] = [
    {
      title: `Cung Phu Thê (${phuThePalace.branchVi}) — Đời sống hôn nhân`,
      content:
        describePalaceStars(phuThePalace, 'family').join('\n') ||
        'Đời sống vợ chồng đề cao sự tôn trọng và sẻ chia hằng ngày.',
    },
    {
      title: `Cung Phúc Đức (${phucPalace.branchVi}) & Tử Tức (${tuTucPalace.branchVi})`,
      content: [
        ...describePalaceStars(phucPalace, 'family').slice(0, 2),
        ...describePalaceStars(tuTucPalace, 'family').slice(0, 2),
      ].join('\n') || 'Nền tảng gia đạo hiền hòa, con cháu có nề nếp.',
    },
  ];

  // Chapter 5: Sức Khỏe & Bình An
  const ch5Score = tatScore?.score ?? 65;
  const ch5Sections: ChapterSection[] = [
    {
      title: `Cung Tật Ách (${tatPalace.branchVi}) — Điểm cần chăm sóc`,
      content:
        describePalaceStars(tatPalace, 'health').join('\n') ||
        'Thể trạng tổng quan ổn định, chú ý sinh hoạt điều độ và khám định kỳ.',
    },
    {
      title: 'Phụ tinh cần lưu ý về sức khỏe',
      content:
        collectAuxNotes(tatPalace, 5).join('\n') ||
        'Không có nhiều sát tinh tập trung tại Tật Ách, khả năng hồi phục tốt.',
    },
  ];

  // Chapter 6: Đại Vận 100 Năm & Năm Xem
  const luuNienPalace = ziweiChart.luuNien
    ? ziweiChart.palaces[ziweiChart.luuNien.luuNienPalaceBranch]
    : undefined;
  const luuNienScore = luuNienPalace ? findScoreByName(palaceScores, luuNienPalace.palaceName) : undefined;
  const ch6Score = luuNienScore?.annualScore ?? currentDaiVan?.score ?? 65;
  const nominalAge = targetYear - temporal.lunarActive.lunarYear + 1;

  const luuSihuaLines = (ziweiChart.luuNien?.luuNienSihua ?? []).map(
    (lh) => `• Lưu ${lh.transform} nhập cung ${lh.palaceName} (${lh.starName})`,
  );

  const polarityLabel = (p: 'CAT' | 'HUNG' | 'TRUNG') =>
    p === 'CAT' ? 'Thuận lợi' : p === 'HUNG' ? 'Cần lưu tâm' : 'Trung hòa';

  const ch6Sections: ChapterSection[] = [
    {
      title: `Đại vận hiện tại (${currentDaiVan.startAge}–${currentDaiVan.endAge} tuổi · ${currentDaiVan.startYear}–${currentDaiVan.endYear})`,
      content: `${currentDaiVan.summary} Giai đoạn này đặt trọng tâm vào cung ${currentDaiVan.palaceName}, định hình nhịp sống trong 10 năm.`,
    },
    {
      title: `Vận hạn năm ${targetYear} (${ziweiChart.luuNien?.yearCanChiVi ?? ''}, ${nominalAge} tuổi mụ)`,
      content: [
        luuNienPalace
          ? `Lưu Niên tại cung ${luuNienPalace.palaceName} (${luuNienPalace.branchVi}), đánh giá năm ${ch6Score}/100 (${scoreTierFromNumber(ch6Score)}).`
          : '',
        ...luuSihuaLines,
        ...dinhTap.activeHits.map(
          (h) => `• ${h.nameVi} (${polarityLabel(h.polarity)}): ${h.detailVi} — ${h.adviceVi}`,
        ),
      ]
        .filter(Boolean)
        .join('\n'),
    },
  ];

  const chapters: InterpretationChapter[] = [
    {
      id: 'menh',
      number: 1,
      title: 'Bản Mệnh & Tính Cách',
      subtitle: `Mệnh tại ${menhPalace.branchVi} · Thân cư ${thanPalace.palaceName}`,
      score: ch1Score,
      tierVi: scoreTierFromNumber(ch1Score),
      summary: menhScore?.summaryVi ?? menhCuc.explanation,
      practicalAdvice: {
        doList: [
          'Phát huy sở trường tự nhiên của chính tinh thủ Mệnh và giữ nếp sống điều độ.',
          `Chú trọng rèn luyện ở khía cạnh ${thanPalace.palaceName} vì đây là nơi hội tụ hậu vận của Thân.`,
        ],
        avoidList: [
          'Tránh đưa ra quyết định lớn lúc nóng giận hoặc mất ngủ kéo dài.',
          'Không so sánh bản thân với người khác khi đang ở giai đoạn Tuần/Triệt thử thách.',
        ],
      },
      sections: ch1Sections,
      citations: filterCitations(solverReport.nodes, ['menh', 'thien_di'], ziweiChart.silo),
    },
    {
      id: 'su-nghiep',
      number: 2,
      title: 'Sự Nghiệp & Công Danh',
      subtitle: `Quan Lộc tại ${quanPalace.branchVi}`,
      score: ch2Score,
      tierVi: scoreTierFromNumber(ch2Score),
      summary: quanScore?.summaryVi ?? 'Sự nghiệp phát triển theo năng lực chuyên môn và chữ tín.',
      practicalAdvice: {
        doList: [
          'Chọn công việc khớp với tính chất chính tinh tại Quan Lộc và tam hợp Mệnh–Tài–Quan.',
          'Xây dựng uy tín từng bước, giữ quan hệ tốt với cộng sự và người dẫn dắt.',
        ],
        avoidList: [
          'Tránh đứng núi này trông núi nọ khi chưa chuẩn bị đủ phương án dự phòng.',
          'Cẩn trọng lời nói và văn bản hành chính nếu cung có Hóa Kỵ hoặc Thiên Hình.',
        ],
      },
      sections: ch2Sections,
      citations: filterCitations(solverReport.nodes, ['quan'], ziweiChart.silo),
    },
    {
      id: 'tai-chinh',
      number: 3,
      title: 'Tài Chính & Nhà Cửa',
      subtitle: `Tài Bạch (${taiPalace.branchVi}) · Điền Trạch (${dienPalace.branchVi})`,
      score: ch3Score,
      tierVi: scoreTierFromNumber(ch3Score),
      summary: `${taiScore?.summaryVi ?? ''} ${dienScore?.summaryVi ?? ''}`.trim(),
      practicalAdvice: {
        doList: [
          'Tách bạch quỹ chi tiêu gia đình và quỹ dự phòng dài hạn.',
          'Ưu tiên tích sản an toàn hoặc tài sản gắn liền giá trị thực.',
        ],
        avoidList: [
          'Hạn chế vay mượn, đứng tên bảo lãnh hoặc đầu tư theo tin đồn.',
          'Kiểm soát chi tiêu bốc đồng vào những tháng có Đại/Tiểu Hao hoặc Song Hao chiếu.',
        ],
      },
      sections: ch3Sections,
      citations: filterCitations(solverReport.nodes, ['tai', 'dien'], ziweiChart.silo),
    },
    {
      id: 'gia-dao',
      number: 4,
      title: 'Tình Duyên & Gia Đạo',
      subtitle: `Phu Thê (${phuThePalace.branchVi}) · Phúc Đức (${phucPalace.branchVi})`,
      score: ch4Score,
      tierVi: scoreTierFromNumber(ch4Score),
      summary: phuTheScore?.summaryVi ?? 'Gia đạo bền vững nhờ lắng nghe và tôn trọng lẫn nhau.',
      practicalAdvice: {
        doList: [
          'Dành thời gian ăn cơm, trò chuyện cùng cha mẹ, vợ chồng và con cái hằng tuần.',
          'Giữ sự thẳng thắn nhẹ nhàng, tránh để hiểu nhầm nhỏ tích tụ thành khoảng cách.',
        ],
        avoidList: [
          'Tránh mang áp lực công việc bên ngoài trút lên người thân trong nhà.',
          'Không bàn chuyện tiền bạc hay góp ý gay gắt trước mặt đông người.',
        ],
      },
      sections: ch4Sections,
      citations: filterCitations(solverReport.nodes, ['phu_the', 'phuc'], ziweiChart.silo),
    },
    {
      id: 'suc-khoe',
      number: 5,
      title: 'Sức Khỏe & Bình An',
      subtitle: `Tật Ách tại ${tatPalace.branchVi}`,
      score: ch5Score,
      tierVi: scoreTierFromNumber(ch5Score),
      summary: tatScore?.summaryVi ?? 'Phòng bệnh chủ động và cân bằng nhịp nghỉ ngơi.',
      practicalAdvice: {
        doList: [
          'Khám sức khỏe định kỳ mỗi năm một lần, duy trì vận động nhẹ nhàng mỗi ngày.',
          'Chăm sóc đúng bộ phận cơ thể tương ứng với sao chính tại Tật Ách.',
        ],
        avoidList: [
          'Tránh thức khuya triền miên, bỏ bữa hoặc lái xe khi đang mệt mỏi.',
          'Không chủ quan với các dấu hiệu kéo dài của cơ thể.',
        ],
      },
      sections: ch5Sections,
      citations: filterCitations(solverReport.nodes, ['tat_ach'], ziweiChart.silo),
    },
    {
      id: 'dai-van',
      number: 6,
      title: `Đại Vận & Vận Hạn Năm ${targetYear}`,
      subtitle: `Đại vận ${currentDaiVan.startAge}–${currentDaiVan.endAge} tuổi · Năm ${ziweiChart.luuNien?.yearCanChiVi ?? targetYear}`,
      score: ch6Score,
      tierVi: scoreTierFromNumber(ch6Score),
      summary: `Năm ${targetYear} (${nominalAge} tuổi mụ) đứng ở cung Lưu Niên ${luuNienPalace?.palaceName ?? ''}, nằm trong Đại vận ${currentDaiVan.palaceName}.`,
      practicalAdvice: {
        doList: [
          'Lên kế hoạch theo từng tháng Âm lịch ở bảng Sóng Vận Hạn để chọn thời điểm thuận lợi.',
          'Tập trung hoàn thành mục tiêu trọng tâm của cung Đại vận hiện tại.',
        ],
        avoidList: [
          'Tránh mở rộng việc lớn vào những tháng điểm thấp hoặc nhiều sát tinh hội chiếu.',
          'Luôn kiểm tra kỹ thủ tục, sức khỏe và giữ hòa khí trong nhà.',
        ],
      },
      sections: ch6Sections,
      citations: [],
    },
  ];

  return {
    headline,
    menhCucRelationTitle: menhCuc.relationTitle,
    menhCucExplanation: menhCuc.explanation,
    highlights,
    cautions,
    palaceScores,
    monthlyWave,
    daiVanList,
    chapters,
    patterns,
    dinhTap,
  };
}

export function formatInterpretationAsText(
  personName: string,
  targetYear: number,
  ziweiChart: ZiweiChartIR,
  interpretation: FullInterpretation,
): string {
  const lines: string[] = [];
  lines.push(`=== LÁ SỐ TỬ VI GIA ĐÌNH: ${personName.toUpperCase()} ===`);
  lines.push(`Trường phái: ${ziweiChart.siloNameVi} | Năm xem hạn: ${targetYear}`);
  lines.push(interpretation.headline);
  lines.push(`${interpretation.menhCucRelationTitle}: ${interpretation.menhCucExplanation}`);
  lines.push('');
  lines.push('--- ĐIỂM NỔI BẬT ---');
  interpretation.highlights.forEach((h) => lines.push(`+ ${h}`));
  lines.push('');
  lines.push('--- ĐIỂM CẦN LƯU TÂM ---');
  interpretation.cautions.forEach((c) => lines.push(`! ${c}`));
  lines.push('');

  for (const ch of interpretation.chapters) {
    lines.push(`--- CHƯƠNG ${ch.number}: ${ch.title.toUpperCase()} (${ch.score}/100 - ${ch.tierVi}) ---`);
    lines.push(ch.summary);
    for (const sec of ch.sections) {
      lines.push(`[${sec.title}]`);
      lines.push(sec.content);
    }
    lines.push(`Nên làm: ${ch.practicalAdvice.doList.join(' ')}`);
    lines.push(`Cần tránh: ${ch.practicalAdvice.avoidList.join(' ')}`);
    lines.push('');
  }

  return lines.join('\n');
}
