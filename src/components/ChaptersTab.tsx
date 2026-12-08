import { useState } from 'react';
import { BookMarked, Check, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';
import type { FullInterpretation } from '../engine/interpreter';

interface ChaptersTabProps {
  interpretation: FullInterpretation;
  targetYear: number;
}

export function ChaptersTab({ interpretation, targetYear }: ChaptersTabProps) {
  const [activeChapterId, setActiveChapterId] = useState<string>(
    interpretation.chapters[0]?.id ?? 'menh',
  );
  const [expandedCitations, setExpandedCitations] = useState<Record<string, boolean>>({});
  const [selectedDaiVanIdx, setSelectedDaiVanIdx] = useState<number>(() => {
    const idx = interpretation.daiVanList.findIndex((d) => d.isCurrent);
    return idx >= 0 ? idx : 0;
  });

  const activeChapter =
    interpretation.chapters.find((c) => c.id === activeChapterId) ??
    interpretation.chapters[0];
  const selectedDaiVan =
    interpretation.daiVanList[selectedDaiVanIdx] ?? interpretation.daiVanList[0];

  const toggleCitation = (id: string) => {
    setExpandedCitations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {/* Thanh chọn nhanh 6 chương */}
      <div className="no-print flex flex-wrap gap-2">
        {interpretation.chapters.map((ch) => {
          const isActive = ch.id === activeChapter.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveChapterId(ch.id)}
              className={`rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-white shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-seal)]'
              }`}
            >
              <span>
                {ch.number}. {ch.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Nội dung chương đang xem */}
      {activeChapter && (
        <article className="surface-card rounded-2xl p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-seal)]">
                Chương {activeChapter.number} / 6
              </span>
              <h3 className="font-serif-vn mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {activeChapter.title}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {activeChapter.subtitle}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--bg-muted)] px-3.5 py-2 text-right">
              <div className="text-lg font-extrabold text-[var(--accent-seal)]">
                {activeChapter.score}/100
              </div>
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                {activeChapter.tierVi}
              </div>
            </div>
          </div>

          <p className="mt-4 text-base font-medium leading-relaxed text-[var(--text-primary)]">
            {activeChapter.summary}
          </p>

          {/* Lời khuyên đời thực */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                <Check className="h-4 w-4" />
                <span>Việc Nên Làm</span>
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {activeChapter.practicalAdvice.doList.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-500/35 bg-amber-500/5 p-4">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
                <ShieldAlert className="h-4 w-4" />
                <span>Điều Cần Lưu Ý</span>
              </div>
              <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {activeChapter.practicalAdvice.avoidList.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Các mục phân tích chi tiết */}
          <div className="mt-6 space-y-5">
            {activeChapter.sections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <h4 className="font-serif-vn text-base font-bold text-[var(--accent-seal)]">
                  {sec.title}
                </h4>
                <div className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--text-primary)]">
                  {sec.content}
                </div>
              </div>
            ))}
          </div>

          {/* Thanh 10 Đại Vận (hiện ở Chương 6) */}
          {activeChapter.id === 'dai-van' && (
            <div className="mt-6 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-vn text-base font-bold text-[var(--text-primary)]">
                  Bản Đồ 10 Đại Vận (100 Năm Cuộc Đời)
                </h4>
                <span className="text-xs text-[var(--text-secondary)]">
                  Bấm từng giai đoạn để xem chi tiết (đang highlight vận năm {targetYear})
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {interpretation.daiVanList.map((dv, idx) => {
                  const isSelected = idx === selectedDaiVanIdx;
                  return (
                    <button
                      key={dv.startAge}
                      type="button"
                      onClick={() => setSelectedDaiVanIdx(idx)}
                      className={`rounded-xl border p-2.5 text-left transition ${
                        isSelected
                          ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-white'
                          : dv.isCurrent
                            ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)]/15 text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                      }`}
                    >
                      <div className="text-xs font-extrabold">
                        {dv.startAge}–{dv.endAge} tuổi
                      </div>
                      <div className="text-[11px] opacity-85">
                        {dv.startYear}–{dv.endYear}
                      </div>
                      <div className="mt-1 truncate text-xs font-semibold">
                        {dv.palaceName} ({dv.branchVi})
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedDaiVan && (
                <div className="surface-card rounded-xl p-3.5 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[var(--accent-seal)]">
                      Đại vận {selectedDaiVan.startAge}–{selectedDaiVan.endAge} tuổi (
                      {selectedDaiVan.startYear}–{selectedDaiVan.endYear}) · Cung{' '}
                      {selectedDaiVan.palaceName} ({selectedDaiVan.branchVi})
                    </span>
                    <span className="text-xs font-bold text-[var(--text-secondary)]">
                      {selectedDaiVan.score}/100 · {selectedDaiVan.tierVi}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {selectedDaiVan.summary}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Căn cứ cổ thư từ Solver DAG */}
          {activeChapter.citations.length > 0 && (
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4">
              <button
                type="button"
                onClick={() => toggleCitation(activeChapter.id)}
                className="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-wide text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <BookMarked className="h-4 w-4 text-[var(--accent-seal)]" />
                  Căn cứ sao &amp; Cổ thư đối chiếu ({activeChapter.citations.length} quy tắc khớp)
                </span>
                {expandedCitations[activeChapter.id] ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {expandedCitations[activeChapter.id] && (
                <div className="mt-3 space-y-2.5">
                  {activeChapter.citations.map((cit) => (
                    <div
                      key={cit.id}
                      className="rounded-lg bg-[var(--bg-surface)] p-3 text-xs leading-relaxed"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[var(--accent-seal)]">{cit.id}</span>
                        <span className="text-[11px] text-[var(--text-secondary)]">
                          {cit.source}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-primary)]">{cit.claimVi}</p>
                      {cit.advice && (
                        <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">
                          Gợi ý: {cit.advice}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </article>
      )}
    </div>
  );
}
