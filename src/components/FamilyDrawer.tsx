import { useRef, useState } from 'react';
import { Download, Edit3, Sparkles, Trash2, Upload, X } from 'lucide-react';
import {
  FAMILY_ROLE_LABELS,
  FAMILY_ROLE_ORDER,
  exportFamilyProfilesJson,
  type FamilyProfile,
} from '../engine/familyStore';

interface FamilyDrawerProps {
  open: boolean;
  profiles: FamilyProfile[];
  activeProfileId: string | null;
  onClose: () => void;
  onSelectProfile: (profile: FamilyProfile) => void;
  onEditProfile: (profile: FamilyProfile) => void;
  onDeleteProfile: (id: string) => void;
  onImportJson: (jsonText: string, mode: 'merge' | 'replace') => void;
  onLoadSamples: () => void;
}

export function FamilyDrawer({
  open,
  profiles,
  activeProfileId,
  onClose,
  onSelectProfile,
  onEditProfile,
  onDeleteProfile,
  onImportJson,
  onLoadSamples,
}: FamilyDrawerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!open) return null;

  const grouped = FAMILY_ROLE_ORDER.map((role) => ({
    role,
    label: FAMILY_ROLE_LABELS[role],
    items: profiles.filter((p) => p.role === role),
  })).filter((g) => g.items.length > 0);

  const handleExport = () => {
    const json = exportFamilyProfilesJson(profiles);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ho-so-tu-vi-gia-dinh-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('Đã tải file sao lưu JSON về máy.');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImportJson(text, importMode);
      setFeedback('Đã nhập hồ sơ thành công.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Không thể đọc file JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div>
            <h2 className="font-serif-vn text-lg font-bold text-[var(--text-primary)]">
              Hồ Sơ Gia Đình ({profiles.length})
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Lưu 100% trên máy này, bấm tên để xem lá số ngay
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {profiles.length === 0 ? (
            <div className="surface-muted rounded-xl p-5 text-center">
              <p className="text-sm text-[var(--text-secondary)]">
                Chưa có thành viên nào được lưu. Hãy lập lá số đầu tiên hoặc nạp nhanh bộ mẫu để tham khảo.
              </p>
              <button
                type="button"
                onClick={onLoadSamples}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-seal)] px-3 py-1.5 text-sm font-medium text-[var(--accent-seal)] hover:bg-[var(--accent-seal)] hover:text-white"
              >
                <Sparkles className="h-4 w-4" />
                Nạp 2 hồ sơ mẫu
              </button>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.role} className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {group.label}
                </h3>
                <div className="space-y-2">
                  {group.items.map((p) => {
                    const isActive = p.id === activeProfileId;
                    const dateStr = `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')}/${p.year}`;
                    const timeStr = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
                    return (
                      <div
                        key={p.id}
                        className={`surface-card flex items-center justify-between gap-2 rounded-xl p-3 transition ${
                          isActive ? 'ring-2 ring-[var(--accent-seal)]' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProfile(p);
                            onClose();
                          }}
                          className="min-w-0 flex-1 text-left"
                        >
                          <div className="flex items-center gap-2">
                            <span className="truncate font-semibold text-[var(--text-primary)]">
                              {p.name}
                            </span>
                            <span className="rounded bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)]">
                              {p.gender === 'male' ? 'Nam' : 'Nữ'}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {dateStr} ({p.calendarInput === 'lunar' ? 'ÂL' : 'DL'}
                            {p.isLeapMonth ? ' nhuận' : ''}) · {timeStr} · {p.location}
                          </div>
                        </button>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              onEditProfile(p);
                              onClose();
                            }}
                            title="Sửa thông tin"
                            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProfile(p.id)}
                            title="Xóa hồ sơ"
                            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-red-500/10 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
          {feedback && (
            <div className="rounded-lg bg-[var(--bg-muted)] px-3 py-2 text-xs text-[var(--text-primary)]">
              {feedback}
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Khi nhập file sao lưu:</span>
            <select
              value={importMode}
              onChange={(e) => setImportMode(e.target.value as 'merge' | 'replace')}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-xs text-[var(--text-primary)]"
            >
              <option value="merge">Gộp thêm vào danh sách</option>
              <option value="replace">Thay thế toàn bộ</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleExport}
              disabled={profiles.length === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)] disabled:opacity-40"
            >
              <Download className="h-4 w-4" />
              Sao lưu JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
            >
              <Upload className="h-4 w-4" />
              Khôi phục JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
            Mẹo: Gửi file JSON sao lưu qua Zalo để đồng bộ hồ sơ cả nhà sang điện thoại khác chỉ trong 1 chạm.
          </p>
        </div>
      </div>
    </div>
  );
}
