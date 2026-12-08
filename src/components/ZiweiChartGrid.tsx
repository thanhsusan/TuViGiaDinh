import { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  EyeOff,
  FileImage,
  LayoutGrid,
  List,
  Printer,
} from 'lucide-react';
import type { NormalizedBirthTemporal } from 'sovana-geo-time';
import type { ZiweiChartIR, ZiweiPalaceIR, ZiweiSilo, ZiweiStarIR } from 'sovana-kernel';
import { CAT_AUX_STARS, SAT_AUX_STARS, type ExpertPalaceScore } from 'sovana-solver';
import {
  PALACE_GRID_LAYOUT,
  downloadChartPng,
  downloadChartSvg,
  getTamPhuongBranches,
} from '../engine/exportChart';
import { interpretSinglePalace } from '../engine/interpreter';

interface ZiweiChartGridProps {
  personName: string;
  temporal: NormalizedBirthTemporal;
  ziweiChart: ZiweiChartIR;
  palaceScores: ExpertPalaceScore[];
  silo: ZiweiSilo;
  targetYear: number;
  onChangeSilo: (silo: ZiweiSilo) => void;
  onChangeTargetYear: (year: number) => void;
  onCopyText: () => void;
}

function getSihuaBadgeColor(transform: ZiweiStarIR['sihuaTransform']): string {
  if (transform === 'Hóa Lộc') return 'bg-emerald-600 text-white';
  if (transform === 'Hóa Quyền') return 'bg-amber-600 text-white';
  if (transform === 'Hóa Khoa') return 'bg-sky-600 text-white';
  if (transform === 'Hóa Kỵ') return 'bg-rose-600 text-white';
  return '';
}

function splitAux(palace: ZiweiPalaceIR): { cat: ZiweiStarIR[]; sat: ZiweiStarIR[] } {
  const cat: ZiweiStarIR[] = [];
  const sat: ZiweiStarIR[] = [];
  for (const s of palace.minorStars) {
    if (SAT_AUX_STARS.has(s.name)) sat.push(s);
    else if (CAT_AUX_STARS.has(s.name)) cat.push(s);
    else cat.push(s);
  }
  return { cat, sat };
}

function StarBadge({
  star,
  tone,
  borrowed = false,
}: {
  star: ZiweiStarIR;
  tone: 'major' | 'cat' | 'sat';
  borrowed?: boolean;
}) {
  const colorClass =
    tone === 'major'
      ? borrowed
        ? 'text-[var(--text-secondary)] italic'
        : 'text-[var(--accent-seal)] font-bold'
      : tone === 'cat'
        ? 'text-emerald-700 dark:text-emerald-300'
        : 'text-rose-700 dark:text-rose-300';

  return (
    <div className="flex flex-wrap items-center gap-1 leading-tight">
      <span className={colorClass}>
        {borrowed ? `(M) ${star.name}` : star.name}
      </span>
      {star.brightness && (
        <span className="text-[10px] opacity-75">({star.brightness[0]})</span>
      )}
      {star.sihuaTransform && (
        <span
          className={`rounded px-1 py-0 text-[9px] font-bold ${getSihuaBadgeColor(
            star.sihuaTransform,
          )}`}
        >
          {star.sihuaTransform.replace('Hóa ', '')}
        </span>
      )}
    </div>
  );
}

export function ZiweiChartGrid({
  personName,
  temporal,
  ziweiChart,
  palaceScores,
  silo,
  targetYear,
  onChangeSilo,
  onChangeTargetYear,
  onCopyText,
}: ZiweiChartGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'cards'>('grid');
  const [selectedBranch, setSelectedBranch] = useState<number>(ziweiChart.menhBranch);
  const [hideNameOnExport, setHideNameOnExport] = useState(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const tamPhuong = useMemo(() => getTamPhuongBranches(selectedBranch), [selectedBranch]);
  const selectedPalace = ziweiChart.palaces[selectedBranch] ?? ziweiChart.palaces[0];
  const selectedScore = palaceScores.find((s) => s.branchIndex === selectedPalace.branchIndex);
  const selectedDetail = useMemo(
    () => interpretSinglePalace(selectedPalace, selectedScore),
    [selectedPalace, selectedScore],
  );

  const activeDaiHanBranch = ziweiChart.luuNien?.activeDaiHanPalaceBranch ?? null;
  const luuNienBranch = ziweiChart.luuNien?.luuNienPalaceBranch ?? null;

  const yearOptions = useMemo(() => {
    const base = temporal.lunarActive.lunarYear;
    const list: number[] = [];
    for (let y = Math.max(1950, base); y <= Math.min(2100, base + 95); y++) {
      list.push(y);
    }
    return list;
  }, [temporal.lunarActive.lunarYear]);

  const handlePng = async () => {
    setExportStatus('Đang tạo ảnh PNG...');
    try {
      await downloadChartPng(personName, temporal, ziweiChart, targetYear, hideNameOnExport);
      setExportStatus('Đã tải ảnh PNG lá số.');
    } catch (err) {
      setExportStatus(err instanceof Error ? err.message : 'Lỗi xuất PNG.');
    }
  };

  const renderPalaceCard = (palace: ZiweiPalaceIR, gridPlacement?: { row: number; col: number }) => {
    const isSelected = palace.branchIndex === selectedBranch;
    const isTamPhuong = tamPhuong.all.has(palace.branchIndex);
    const isOpposite = palace.branchIndex === tamPhuong.opposite;
    const isLuuNien = palace.branchIndex === luuNienBranch;
    const isDaiHan = palace.branchIndex === activeDaiHanBranch;
    const { cat, sat } = splitAux(palace);
    const majors = palace.voChinhDieu ? palace.borrowedMajorStars : palace.majorStars;
    const luuDong = ziweiChart.luuNien?.luuDongTinhByBranch[palace.branchIndex] ?? [];

    const gridStyle = gridPlacement
      ? { gridRowStart: gridPlacement.row + 1, gridColumnStart: gridPlacement.col + 1 }
      : undefined;

    return (
      <div
        key={palace.branchIndex}
        style={gridStyle}
        role="button"
        tabIndex={0}
        onClick={() => setSelectedBranch(palace.branchIndex)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedBranch(palace.branchIndex);
          }
        }}
        className={`flex min-h-[225px] cursor-pointer flex-col justify-between border p-2.5 text-left transition ${
          isSelected
            ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)]/8 ring-2 ring-[var(--accent-seal)]'
            : isTamPhuong
              ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/8'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]'
        }`}
      >
        {/* Header cung */}
        <div>
          <div className="flex items-center justify-between gap-1 border-b border-[var(--border-subtle)] pb-1.5">
            <span className="text-[11px] font-medium text-[var(--text-secondary)]">
              {palace.stemVi} {palace.branchVi}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-1">
              <span
                className={`text-xs font-extrabold uppercase tracking-wide ${
                  palace.isMenh ? 'text-[var(--accent-seal)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {palace.palaceName}
              </span>
              {palace.isThan && (
                <span className="rounded bg-[var(--accent-gold)]/20 px-1 text-[10px] font-bold text-[var(--accent-seal)]">
                  THÂN
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold text-[var(--accent-seal)]">
              {palace.daiHanStartAge}–{palace.daiHanEndAge}
            </span>
          </div>

          {/* Tag Lưu Niên / Đại Vận / Xung Chiếu */}
          {(isDaiHan || isLuuNien || isOpposite) && (
            <div className="mt-1 flex flex-wrap gap-1">
              {isDaiHan && (
                <span className="rounded bg-indigo-600/15 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                  ĐV Hiện tại
                </span>
              )}
              {isLuuNien && (
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                  Lưu Niên {targetYear}
                </span>
              )}
              {isOpposite && !isSelected && (
                <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
                  Xung chiếu
                </span>
              )}
            </div>
          )}

          {/* Chính Tinh */}
          <div className="my-2 flex flex-col items-center gap-0.5 text-center text-sm">
            {majors.length === 0 ? (
              <span className="text-xs italic text-[var(--text-secondary)]">Vô Chính Diệu</span>
            ) : (
              majors.map((s) => (
                <StarBadge
                  key={s.name}
                  star={s}
                  tone="major"
                  borrowed={palace.voChinhDieu}
                />
              ))
            )}
          </div>

          {/* Phụ Tinh 2 cột */}
          <div className="grid grid-cols-2 gap-1.5 text-[11px]">
            <div className="space-y-0.5">
              {cat.map((s) => (
                <StarBadge key={s.name} star={s} tone="cat" />
              ))}
            </div>
            <div className="space-y-0.5 text-right">
              {sat.map((s) => (
                <div key={s.name} className="flex justify-end">
                  <StarBadge star={s} tone="sat" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer cung */}
        <div className="mt-2 border-t border-[var(--border-subtle)] pt-1.5 text-[10px] text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span>
              {palace.trangSinhStar} · {palace.thaiTueStar}
            </span>
            <div className="flex gap-1">
              {palace.tuanTrung && (
                <span className="rounded bg-stone-800 px-1 font-bold text-amber-200">TUẦN</span>
              )}
              {palace.trietLo && (
                <span className="rounded bg-stone-800 px-1 font-bold text-rose-200">TRIỆT</span>
              )}
            </div>
          </div>
          {luuDong.length > 0 && (
            <div className="mt-0.5 truncate text-[10px] text-amber-700 dark:text-amber-300">
              Lưu: {luuDong.join(', ')}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Thanh công cụ điều khiển lá số */}
      <div className="no-print surface-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs font-semibold text-[var(--text-secondary)]">Trường phái:</label>
          <select
            value={silo}
            onChange={(e) => onChangeSilo(e.target.value as ZiweiSilo)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            <option value="nam-phai">Nam Phái (Việt Nam)</option>
            <option value="toan-thu">Đẩu Số Toàn Thư</option>
            <option value="bac-phai-phi-tinh">Bắc Phái Phi Tinh</option>
          </select>

          <label className="ml-1 text-xs font-semibold text-[var(--text-secondary)]">Năm xem:</label>
          <select
            value={targetYear}
            onChange={(e) => onChangeTargetYear(Number(e.target.value))}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium ${
                viewMode === 'grid'
                  ? 'bg-[var(--accent-seal)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Lưới 4×4
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium ${
                viewMode === 'cards'
                  ? 'bg-[var(--accent-seal)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Thẻ dọc
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--text-secondary)]">
            <input
              type="checkbox"
              checked={hideNameOnExport}
              onChange={(e) => setHideNameOnExport(e.target.checked)}
              className="accent-[var(--accent-seal)]"
            />
            <EyeOff className="h-3.5 w-3.5" />
            Ẩn tên khi xuất
          </label>

          <button
            type="button"
            onClick={handlePng}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
          >
            <FileImage className="h-3.5 w-3.5 text-[var(--accent-seal)]" />
            Lưu PNG
          </button>

          <button
            type="button"
            onClick={() =>
              downloadChartSvg(personName, temporal, ziweiChart, targetYear, hideNameOnExport)
            }
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
          >
            <Download className="h-3.5 w-3.5" />
            SVG
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
          >
            <Printer className="h-3.5 w-3.5" />
            In / PDF
          </button>

          <button
            type="button"
            onClick={onCopyText}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-seal)] px-2.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
          >
            <Copy className="h-3.5 w-3.5" />
            Chép luận giải
          </button>
        </div>
      </div>

      {exportStatus && (
        <div className="no-print rounded-lg bg-[var(--bg-muted)] px-3 py-2 text-xs text-[var(--text-primary)]">
          {exportStatus}
        </div>
      )}

      {/* Lưới 4x4 hoặc Thẻ dọc */}
      {viewMode === 'grid' ? (
        <div className="overflow-x-auto">
          <div className="grid min-w-[780px] grid-cols-4 grid-rows-4 overflow-hidden rounded-2xl border-2 border-[var(--accent-seal)] bg-[var(--bg-surface)] shadow-md">
            {/* 12 cung */}
            {PALACE_GRID_LAYOUT.map((cell) => {
              const palace = ziweiChart.palaces[cell.branchIndex];
              return palace ? renderPalaceCard(palace, { row: cell.row, col: cell.col }) : null;
            })}

            {/* Thiên Bàn ở giữa */}
            <div className="col-start-2 col-end-4 row-start-2 row-end-4 flex flex-col justify-between border border-[var(--accent-gold)] bg-[var(--bg-canvas)] p-5 text-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[var(--accent-seal)]">
                  Thiên Bàn · {ziweiChart.siloNameVi}
                </div>
                <h3 className="font-serif-vn mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  {personName}
                </h3>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {ziweiChart.gender === 'male' ? 'Nam' : 'Nữ'} · {ziweiChart.yinYangLabelVi}
                </p>
              </div>

              <div className="my-3 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs text-[var(--text-primary)]">
                <div>
                  <span className="text-[var(--text-secondary)]">Dương lịch: </span>
                  <strong>{temporal.inputEcho.isoWallClock.replace('T', ' ')}</strong>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">Âm lịch: </span>
                  <strong>
                    {String(temporal.lunarActive.lunarDay).padStart(2, '0')}/
                    {String(temporal.lunarActive.lunarMonth).padStart(2, '0')}/
                    {temporal.lunarActive.lunarYear}
                    {temporal.lunarActive.isLeapMonth ? ' (Nhuận)' : ''}
                  </strong>{' '}
                  · Giờ <strong>{temporal.trueSolarTime.shichenBranchVi}</strong>
                </div>
                <div>
                  <span className="text-[var(--text-secondary)]">Giờ Mặt Trời thật: </span>
                  <strong>{temporal.trueSolarTime.formattedTime}</strong> ({temporal.location.canonicalName})
                </div>
                <div className="pt-1 text-[11px] text-[var(--text-secondary)]">
                  Tứ trụ: Năm <strong>{temporal.pillars.lunarYearPillar.labelVi}</strong> · Tháng{' '}
                  <strong>{temporal.pillars.baziMonthPillar.labelVi}</strong> · Ngày{' '}
                  <strong>{temporal.pillars.dayPillar.labelVi}</strong> · Giờ{' '}
                  <strong>{temporal.pillars.hourPillar.labelVi}</strong>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="font-bold text-[var(--accent-seal)]">
                  Bản mệnh: {ziweiChart.banMenhNapAmVi} · {ziweiChart.cucNameVi}
                </div>
                <div className="text-[var(--text-secondary)]">
                  Mệnh chủ: <strong>{ziweiChart.menhChuStar}</strong> · Thân chủ:{' '}
                  <strong>{ziweiChart.thanChuStar}</strong>
                </div>
                <div className="text-[var(--text-secondary)]">
                  Năm xem {targetYear}:{' '}
                  <strong>
                    {ziweiChart.luuNien?.yearCanChiVi} ({ziweiChart.luuNien?.nominalAge} tuổi mụ)
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ziweiChart.palaces.map((p) => renderPalaceCard(p))}
        </div>
      )}

      {/* Chi tiết cung đang chọn (bấm bất kỳ cung nào để đọc nhanh) */}
      <div className="surface-card print-break-avoid rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-seal)]">
              Chi tiết cung đang chọn (Tam phương tứ chính được tô sáng)
            </span>
            <h4 className="font-serif-vn mt-0.5 text-lg font-bold text-[var(--text-primary)]">
              Cung {selectedDetail.palaceName} ({selectedDetail.stemVi} {selectedDetail.branchVi})
            </h4>
            <p className="text-xs text-[var(--text-secondary)]">{selectedDetail.roleDescription}</p>
          </div>
          <div className="text-right">
            <div className="text-xl font-extrabold text-[var(--accent-seal)]">
              {selectedDetail.score}/100
            </div>
            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              {selectedDetail.tierVi}{' '}
              {selectedDetail.annualDelta !== 0 &&
                `(Lưu niên ${selectedDetail.annualDelta > 0 ? '+' : ''}${selectedDetail.annualDelta})`}
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-primary)]">
          <div className="rounded-xl bg-[var(--bg-muted)] p-3 text-xs sm:text-sm">
            <strong>Nhận định nhanh:</strong> {selectedDetail.practicalTip}
          </div>

          {selectedDetail.starReadings.length > 0 && (
            <div className="space-y-2">
              {selectedDetail.starReadings.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          )}

          {selectedDetail.auxNotes.length > 0 && (
            <div className="rounded-xl border border-[var(--border-subtle)] p-3">
              <div className="mb-1 text-xs font-bold uppercase text-[var(--text-secondary)]">
                Phụ tinh đáng chú ý
              </div>
              <ul className="list-disc space-y-1 pl-4 text-xs sm:text-sm text-[var(--text-secondary)]">
                {selectedDetail.auxNotes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {selectedDetail.tuanTrietNote && (
            <p className="text-xs italic text-[var(--text-secondary)]">
              {selectedDetail.tuanTrietNote}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
