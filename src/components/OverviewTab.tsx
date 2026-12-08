import { AlertTriangle, Award, CalendarRange, CheckCircle2, TrendingDown, TrendingUp } from 'lucide-react';
import type { FullInterpretation } from '../engine/interpreter';

interface OverviewTabProps {
  personName: string;
  targetYear: number;
  interpretation: FullInterpretation;
  onGoToChapters: () => void;
  onGoToGrid: () => void;
}

function getScoreBarColor(score: number): string {
  if (score >= 82) return 'bg-emerald-600';
  if (score >= 70) return 'bg-teal-600';
  if (score >= 56) return 'bg-amber-500';
  if (score >= 45) return 'bg-orange-500';
  return 'bg-rose-600';
}

function getTierBadgeStyle(score: number): string {
  if (score >= 82) return 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300';
  if (score >= 70) return 'bg-teal-600/15 text-teal-700 dark:text-teal-300';
  if (score >= 56) return 'bg-amber-500/15 text-amber-800 dark:text-amber-300';
  if (score >= 45) return 'bg-orange-500/15 text-orange-700 dark:text-orange-300';
  return 'bg-rose-600/15 text-rose-700 dark:text-rose-300';
}

function formatPatternLevel(level: string): string {
  const map: Record<string, string> = {
    THUONG_CACH: 'Thượng Cách',
    CAT_CACH: 'Cát Cách',
    TRUNG_CACH: 'Trung Cách',
    PHA_CACH: 'Phá Cách',
    CANH_BAO: 'Cần Lưu Ý',
  };
  return map[level] ?? level;
}

export function OverviewTab({
  personName,
  targetYear,
  interpretation,
  onGoToChapters,
  onGoToGrid,
}: OverviewTabProps) {
  return (
    <div className="space-y-6">
      {/* Bắt Mạch 30 giây */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-seal)]">
              Bắt Mạch Tổng Quan · {personName}
            </span>
            <h3 className="font-serif-vn mt-1 text-xl font-bold text-[var(--text-primary)]">
              Tâm Điểm Lá Số
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onGoToGrid}
              className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
            >
              Xem Lá Số 12 Cung
            </button>
            <button
              type="button"
              onClick={onGoToChapters}
              className="rounded-lg bg-[var(--accent-seal)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
            >
              Đọc 6 Chương Chi Tiết
            </button>
          </div>
        </div>

        <p className="mt-4 text-base font-medium leading-relaxed text-[var(--text-primary)]">
          {interpretation.headline}
        </p>

        <div className="mt-3 rounded-xl bg-[var(--bg-muted)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)]">
          <strong className="text-[var(--accent-seal)]">{interpretation.menhCucRelationTitle}: </strong>
          {interpretation.menhCucExplanation}
        </div>

        {/* Điểm sáng & Cần lưu tâm */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Điểm Sáng &amp; Thế Mạnh</span>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {interpretation.highlights.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-bold text-emerald-600">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              <span>Điểm Cần Lưu Tâm</span>
            </div>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {interpretation.cautions.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="font-bold text-amber-600">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cách cục phát hiện */}
        {interpretation.patterns.length > 0 && (
          <div className="mt-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              <Award className="h-4 w-4 text-[var(--accent-seal)]" />
              <span>Cách Cục Tiêu Biểu Trên Lá Số</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {interpretation.patterns.map((pat) => (
                <div
                  key={pat.id}
                  className="surface-muted rounded-xl p-3 text-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--accent-seal)]">{pat.nameVi}</span>
                    <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      {formatPatternLevel(pat.effectiveLevel)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {pat.descriptionVi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Chỉ số 12 cung */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <h3 className="font-serif-vn text-lg font-bold text-[var(--text-primary)]">
          Chỉ Số Vận Khí 12 Cung &amp; Biến Động Năm {targetYear}
        </h3>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Thang điểm tham khảo (/100) tổng hợp từ độ sáng chính tinh, cát/sát tinh hội chiếu và ảnh hưởng Lưu Niên.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {interpretation.palaceScores.map((p) => (
            <div
              key={p.palaceName}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[var(--text-primary)]">
                    {p.palaceName}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">({p.branchVi})</span>
                </div>

                <div className="flex items-center gap-2">
                  {p.annualDelta !== 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                        p.annualDelta > 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {p.annualDelta > 0 ? (
                        <TrendingUp className="h-3.5 w-3.5" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" />
                      )}
                      {p.annualDelta > 0 ? `+${p.annualDelta}` : p.annualDelta}
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${getTierBadgeStyle(
                      p.score,
                    )}`}
                  >
                    {p.score}/100 · {p.tierVi}
                  </span>
                </div>
              </div>

              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className={`h-full rounded-full transition-all ${getScoreBarColor(p.score)}`}
                  style={{ width: `${p.score}%` }}
                />
              </div>

              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{p.summaryVi}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sóng vận hạn 12 tháng Âm lịch */}
      <section className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <CalendarRange className="h-5 w-5 text-[var(--accent-seal)]" />
          <h3 className="font-serif-vn text-lg font-bold text-[var(--text-primary)]">
            Sóng Vận Hạn 12 Tháng Âm Lịch Năm {targetYear}
          </h3>
        </div>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Theo dõi nhịp thuận – nghịch từng tháng Âm lịch để cả nhà chủ động sắp xếp công việc lớn.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {interpretation.monthlyWave.map((m) => (
            <div
              key={m.lunarMonth}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  Tháng {m.lunarMonth} ÂL
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${getTierBadgeStyle(
                    m.score,
                  )}`}
                >
                  {m.score}/100
                </span>
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Qua cung <strong>{m.palaceName}</strong> ({m.branchVi}) · {m.tierVi}
              </div>
              <div className="mt-2 space-y-1 text-xs leading-relaxed">
                <div className="text-emerald-700 dark:text-emerald-300">
                  <strong>Nên:</strong> {m.shouldDo}
                </div>
                <div className="text-amber-800 dark:text-amber-300">
                  <strong>Tránh:</strong> {m.shouldAvoid}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
