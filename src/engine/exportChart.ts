import type { NormalizedBirthTemporal } from 'sovana-geo-time';
import type { ZiweiChartIR, ZiweiPalaceIR, ZiweiStarIR } from 'sovana-kernel';
import { CAT_AUX_STARS, SAT_AUX_STARS } from 'sovana-solver';

export interface GridCellPos {
  branchIndex: number;
  row: number;
  col: number;
}

export const PALACE_GRID_LAYOUT: readonly GridCellPos[] = [
  { branchIndex: 5, row: 0, col: 0 }, // Tỵ
  { branchIndex: 6, row: 0, col: 1 }, // Ngọ
  { branchIndex: 7, row: 0, col: 2 }, // Mùi
  { branchIndex: 8, row: 0, col: 3 }, // Thân
  { branchIndex: 4, row: 1, col: 0 }, // Thìn
  { branchIndex: 9, row: 1, col: 3 }, // Dậu
  { branchIndex: 3, row: 2, col: 0 }, // Mão
  { branchIndex: 10, row: 2, col: 3 }, // Tuất
  { branchIndex: 2, row: 3, col: 0 }, // Dần
  { branchIndex: 1, row: 3, col: 1 }, // Sửu
  { branchIndex: 0, row: 3, col: 2 }, // Tý
  { branchIndex: 11, row: 3, col: 3 }, // Hợi
];

export function getTamPhuongBranches(branchIndex: number): {
  self: number;
  opposite: number;
  triadA: number;
  triadB: number;
  all: Set<number>;
} {
  const self = ((branchIndex % 12) + 12) % 12;
  const opposite = (self + 6) % 12;
  const triadA = (self + 4) % 12;
  const triadB = (self + 8) % 12;
  return {
    self,
    opposite,
    triadA,
    triadB,
    all: new Set([self, opposite, triadA, triadB]),
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatStarLabel(s: ZiweiStarIR): string {
  const parts: string[] = [s.name];
  if (s.brightness) parts.push(`(${s.brightness[0]})`);
  if (s.sihuaTransform) parts.push(`[${s.sihuaTransform.replace('Hóa ', '')}]`);
  return parts.join(' ');
}

function splitAuxColumns(palace: ZiweiPalaceIR): { cat: ZiweiStarIR[]; sat: ZiweiStarIR[] } {
  const cat: ZiweiStarIR[] = [];
  const sat: ZiweiStarIR[] = [];
  for (const s of palace.minorStars) {
    if (SAT_AUX_STARS.has(s.name)) {
      sat.push(s);
    } else if (CAT_AUX_STARS.has(s.name)) {
      cat.push(s);
    } else {
      cat.push(s);
    }
  }
  return { cat, sat };
}

export function buildChartSvgString(
  personName: string,
  temporal: NormalizedBirthTemporal,
  chart: ZiweiChartIR,
  targetYear: number,
  hideName = false,
): string {
  const W = 1200;
  const H = 960;
  const pad = 20;
  const cellW = (W - pad * 2) / 4;
  const cellH = (H - pad * 2) / 4;
  const displayName = hideName ? 'Ẩn danh' : personName;

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
  );
  parts.push(`<rect width="${W}" height="${H}" fill="#FBF8F1" />`);
  parts.push(
    `<rect x="${pad}" y="${pad}" width="${W - pad * 2}" height="${H - pad * 2}" fill="#FFFFFF" stroke="#8C2D2B" stroke-width="2.5" />`,
  );

  // Center Thiên Bàn
  const cx = pad + cellW;
  const cy = pad + cellH;
  const cw = cellW * 2;
  const ch = cellH * 2;
  parts.push(
    `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" fill="#FBF8F1" stroke="#C5A059" stroke-width="1.5" />`,
  );
  const centerX = cx + cw / 2;
  parts.push(
    `<text x="${centerX}" y="${cy + 58}" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#8C2D2B">LÁ SỐ TỬ VI GIA ĐÌNH</text>`,
  );
  parts.push(
    `<text x="${centerX}" y="${cy + 94}" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#261C14">${escapeXml(displayName)} · ${chart.gender === 'male' ? 'Nam' : 'Nữ'} (${escapeXml(chart.yinYangLabelVi)})</text>`,
  );

  const infoLines = [
    `Dương lịch: ${temporal.inputEcho.isoWallClock.replace('T', ' ')}`,
    `Âm lịch: ${String(temporal.lunarActive.lunarDay).padStart(2, '0')}/${String(temporal.lunarActive.lunarMonth).padStart(2, '0')}/${temporal.lunarActive.lunarYear}${temporal.lunarActive.isLeapMonth ? ' (Nhuận)' : ''} · Giờ ${temporal.trueSolarTime.shichenBranchVi} (${temporal.trueSolarTime.formattedTime} Mặt Trời)`,
    `Nơi sinh: ${temporal.location.canonicalName}`,
    `Tứ trụ: Năm ${temporal.pillars.lunarYearPillar.labelVi} · Tháng ${temporal.pillars.baziMonthPillar.labelVi} · Ngày ${temporal.pillars.dayPillar.labelVi} · Giờ ${temporal.pillars.hourPillar.labelVi}`,
    `Bản mệnh: ${chart.banMenhNapAmVi} · ${chart.cucNameVi}`,
    `Mệnh chủ: ${chart.menhChuStar} · Thân chủ: ${chart.thanChuStar}`,
    `Trường phái: ${chart.siloNameVi} · Năm xem: ${targetYear} (${chart.luuNien?.yearCanChiVi ?? ''})`,
  ];

  infoLines.forEach((line, idx) => {
    parts.push(
      `<text x="${centerX}" y="${cy + 144 + idx * 34}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#4A3A2C">${escapeXml(line)}</text>`,
    );
  });

  parts.push(
    `<text x="${centerX}" y="${cy + ch - 28}" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#8A7660">Tính toán ngoại tuyến bởi Sovana Core (AGPL-3.0)</text>`,
  );

  // 12 Palaces
  for (const cell of PALACE_GRID_LAYOUT) {
    const p = chart.palaces[cell.branchIndex];
    if (!p) continue;
    const x = pad + cell.col * cellW;
    const y = pad + cell.row * cellH;
    const isMenh = p.isMenh;
    const isLuuNien = chart.luuNien?.luuNienPalaceBranch === p.branchIndex;

    parts.push(
      `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" fill="${isMenh ? '#FFF8EE' : '#FFFFFF'}" stroke="${isMenh ? '#8C2D2B' : '#D4C3A3'}" stroke-width="${isMenh ? 2.2 : 1}" />`,
    );

    // Top bar: Can Chi | Palace Name | Dai Han
    parts.push(
      `<text x="${x + 10}" y="${y + 22}" font-family="sans-serif" font-size="12" fill="#6E5A47">${escapeXml(p.stemVi)} ${escapeXml(p.branchVi)}</text>`,
    );
    parts.push(
      `<text x="${x + cellW / 2}" y="${y + 23}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="${isMenh ? '#8C2D2B' : '#261C14'}">${escapeXml(p.palaceName.toUpperCase())}${p.isThan ? ' [THÂN]' : ''}</text>`,
    );
    parts.push(
      `<text x="${x + cellW - 10}" y="${y + 22}" text-anchor="end" font-family="sans-serif" font-size="12" font-weight="600" fill="#8C2D2B">${p.daiHanStartAge}-${p.daiHanEndAge}</text>`,
    );

    parts.push(
      `<line x1="${x + 8}" y1="${y + 30}" x2="${x + cellW - 8}" y2="${y + 30}" stroke="#EFE4D0" stroke-width="1" />`,
    );

    // Major stars
    const majors = p.voChinhDieu ? p.borrowedMajorStars : p.majorStars;
    majors.slice(0, 2).forEach((s, idx) => {
      const label = (p.voChinhDieu ? '(Mượn) ' : '') + formatStarLabel(s);
      parts.push(
        `<text x="${x + cellW / 2}" y="${y + 52 + idx * 19}" text-anchor="middle" font-family="Georgia, serif" font-size="14.5" font-weight="700" fill="${p.voChinhDieu ? '#7A6857' : '#8C2D2B'}">${escapeXml(label)}</text>`,
      );
    });

    // Aux stars left & right
    const { cat, sat } = splitAuxColumns(p);
    cat.slice(0, 6).forEach((s, idx) => {
      parts.push(
        `<text x="${x + 10}" y="${y + 96 + idx * 16}" font-family="sans-serif" font-size="11.5" fill="#1F5F4B">${escapeXml(formatStarLabel(s))}</text>`,
      );
    });
    sat.slice(0, 6).forEach((s, idx) => {
      parts.push(
        `<text x="${x + cellW - 10}" y="${y + 96 + idx * 16}" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#8C2D2B">${escapeXml(formatStarLabel(s))}</text>`,
      );
    });

    // Bottom status bar
    const flags: string[] = [];
    if (p.tuanTrung) flags.push('TUẦN');
    if (p.trietLo) flags.push('TRIỆT');
    if (isLuuNien) flags.push('LƯU NIÊN');

    parts.push(
      `<text x="${x + 10}" y="${y + cellH - 12}" font-family="sans-serif" font-size="11" fill="#6E5A47">${escapeXml(p.trangSinhStar)} · ${escapeXml(p.thaiTueStar)}</text>`,
    );
    if (flags.length > 0) {
      parts.push(
        `<text x="${x + cellW - 10}" y="${y + cellH - 12}" text-anchor="end" font-family="sans-serif" font-size="11" font-weight="700" fill="#B45309">${escapeXml(flags.join(' · '))}</text>`,
      );
    }
  }

  parts.push('</svg>');
  return parts.join('\n');
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadChartSvg(
  personName: string,
  temporal: NormalizedBirthTemporal,
  chart: ZiweiChartIR,
  targetYear: number,
  hideName = false,
): void {
  const svg = buildChartSvgString(personName, temporal, chart, targetYear, hideName);
  const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const slug = (hideName ? 'la-so' : personName).replace(/[^a-zA-Z0-9\u00C0-\u1EF9]+/g, '-');
  triggerDownload(blob, `tu-vi-${slug}-${targetYear}.svg`);
}

export async function downloadChartPng(
  personName: string,
  temporal: NormalizedBirthTemporal,
  chart: ZiweiChartIR,
  targetYear: number,
  hideName = false,
): Promise<void> {
  const svg = buildChartSvgString(personName, temporal, chart, targetYear, hideName);
  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Không thể render ảnh PNG từ SVG lá số.'));
      image.src = url;
    });

    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = 1200 * scale;
    canvas.height = 960 * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Trình duyệt không hỗ trợ Canvas 2D.');
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0);

    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png'),
    );
    if (!pngBlob) throw new Error('Không thể tạo file PNG.');

    const slug = (hideName ? 'la-so' : personName).replace(/[^a-zA-Z0-9\u00C0-\u1EF9]+/g, '-');
    triggerDownload(pngBlob, `tu-vi-${slug}-${targetYear}.png`);
  } finally {
    URL.revokeObjectURL(url);
  }
}
