import { useMemo, useState } from 'react';
import { Calendar, Clock, MapPin, Save, Sparkles } from 'lucide-react';
import { previewDateConversion } from '../engine/chartService';
import {
  FAMILY_ROLE_LABELS,
  FAMILY_ROLE_ORDER,
  type FamilyProfile,
  type FamilyRole,
} from '../engine/familyStore';
import { QUICK_LOCATIONS, SHICHEN_OPTIONS, getProvinceOptions } from '../engine/sovanaLoader';

interface BirthFormProps {
  initialProfile?: FamilyProfile | null;
  onSubmit: (
    profileData: Omit<FamilyProfile, 'id' | 'updatedAt'> & { id?: string },
    saveToFamily: boolean,
  ) => void;
  onLoadSamples: () => void;
}

export function BirthForm({ initialProfile, onSubmit, onLoadSamples }: BirthFormProps) {
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [role, setRole] = useState<FamilyRole>(initialProfile?.role ?? 'bo-me');
  const [gender, setGender] = useState<'male' | 'female'>(initialProfile?.gender ?? 'male');
  const [calendarInput, setCalendarInput] = useState<'solar' | 'lunar'>(
    initialProfile?.calendarInput ?? 'solar',
  );
  const [day, setDay] = useState(initialProfile?.day ?? 15);
  const [month, setMonth] = useState(initialProfile?.month ?? 5);
  const [year, setYear] = useState(initialProfile?.year ?? 1990);
  const [isLeapMonth, setIsLeapMonth] = useState(initialProfile?.isLeapMonth ?? false);
  const [hour, setHour] = useState(initialProfile?.hour ?? 8);
  const [minute, setMinute] = useState(initialProfile?.minute ?? 30);
  const [location, setLocation] = useState(initialProfile?.location ?? 'Hà Nội');
  const [calendarMode, setCalendarMode] = useState<'VN_UTC7' | 'CN_UTC8'>(
    initialProfile?.calendarMode ?? 'VN_UTC7',
  );
  const [note, setNote] = useState(initialProfile?.note ?? '');
  const [saveToFamily, setSaveToFamily] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const provinceList = useMemo(() => {
    try {
      const { provinces63, provinces34 } = getProvinceOptions();
      const set = new Set<string>();
      for (const p of provinces34) set.add(p.shortName || p.name);
      for (const p of provinces63) set.add(p.shortName || p.name);
      return Array.from(set);
    } catch {
      return [...QUICK_LOCATIONS];
    }
  }, []);

  const datePreview = useMemo(() => {
    try {
      return previewDateConversion({
        calendarInput,
        year,
        month,
        day,
        isLeapMonth,
        location,
        calendarMode,
      });
    } catch {
      return null;
    }
  }, [calendarInput, year, month, day, isLeapMonth, location, calendarMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError('Vui lòng nhập họ tên hoặc tên gọi trong gia đình.');
      return;
    }
    if (!datePreview) {
      setError('Ngày sinh không hợp lệ với lịch đã chọn, vui lòng kiểm tra lại.');
      return;
    }
    onSubmit(
      {
        ...(initialProfile?.id ? { id: initialProfile.id } : {}),
        name: name.trim(),
        role,
        gender,
        calendarInput,
        year,
        month,
        day,
        isLeapMonth: calendarInput === 'lunar' ? isLeapMonth : false,
        hour,
        minute,
        location: location.trim() || 'Hà Nội',
        calendarMode,
        note: note.trim() || undefined,
      },
      saveToFamily,
    );
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card mx-auto max-w-3xl space-y-6 rounded-2xl p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <h2 className="font-serif-vn text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {initialProfile ? 'Cập nhật thông tin lá số' : 'Lập lá số Tử Vi cho người thân'}
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Tự động quy đổi Âm – Dương lịch Việt Nam, múi giờ lịch sử và Giờ Mặt Trời thật theo nơi sinh.
          </p>
        </div>

        {!initialProfile && (
          <button
            type="button"
            onClick={onLoadSamples}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/60 bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-seal)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-seal)]" />
            Xem thử bộ mẫu
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/50 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Tên, vai trò, giới tính */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Họ tên / Tên gọi trong nhà
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Bố Hùng, Bé An, Nguyễn Văn A..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-seal)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Vai trò gia đình
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as FamilyRole)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-seal)]"
          >
            {FAMILY_ROLE_ORDER.map((r) => (
              <option key={r} value={r}>
                {FAMILY_ROLE_LABELS[r]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Giới tính & Loại lịch */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Giới tính
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['male', 'female'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  gender === g
                    ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {g === 'male' ? 'Nam' : 'Nữ'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Loại lịch ngày sinh
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['solar', 'lunar'] as const).map((cal) => (
              <button
                key={cal}
                type="button"
                onClick={() => setCalendarInput(cal)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  calendarInput === cal
                    ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                }`}
              >
                {cal === 'solar' ? 'Dương lịch' : 'Âm lịch'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Ngày tháng năm sinh */}
      <div className="surface-muted space-y-3 rounded-xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
          <Calendar className="h-4 w-4 text-[var(--accent-seal)]" />
          <span>Ngày / Tháng / Năm sinh ({calendarInput === 'solar' ? 'Dương lịch' : 'Âm lịch'})</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Ngày</label>
            <input
              type="number"
              min={1}
              max={31}
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Tháng</label>
            <input
              type="number"
              min={1}
              max={12}
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Năm (1900–2100)</label>
            <input
              type="number"
              min={1900}
              max={2100}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        {calendarInput === 'lunar' && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-primary)]">
            <input
              type="checkbox"
              checked={isLeapMonth}
              onChange={(e) => setIsLeapMonth(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-seal)]"
            />
            <span>
              Tháng Nhuận{' '}
              {datePreview?.hasLeapMonthInYear
                ? `(Năm ${year} nhuận tháng ${datePreview.hasLeapMonthInYear})`
                : `(Năm ${year} không có tháng nhuận)`}
            </span>
          </label>
        )}

        <div className="rounded-lg bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-secondary)]">
          {datePreview ? (
            <span>
              Quy đổi: Dương lịch{' '}
              <strong className="text-[var(--text-primary)]">
                {String(datePreview.solar.day).padStart(2, '0')}/
                {String(datePreview.solar.month).padStart(2, '0')}/{datePreview.solar.year}
              </strong>{' '}
              ↔ Âm lịch{' '}
              <strong className="text-[var(--text-primary)]">
                {String(datePreview.lunar.day).padStart(2, '0')}/
                {String(datePreview.lunar.month).padStart(2, '0')}/{datePreview.lunar.year}
                {datePreview.lunar.isLeapMonth ? ' (Tháng Nhuận)' : ''}
              </strong>
            </span>
          ) : (
            <span className="text-red-600">Ngày chưa hợp lệ, vui lòng kiểm tra lại.</span>
          )}
        </div>
      </div>

      {/* Giờ sinh */}
      <div className="surface-muted space-y-3 rounded-xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
          <Clock className="h-4 w-4 text-[var(--accent-seal)]" />
          <span>Giờ sinh (Chọn nhanh 12 Canh giờ hoặc nhập Giờ : Phút)</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Giờ (0–23)</label>
            <input
              type="number"
              min={0}
              max={23}
              value={hour}
              onChange={(e) => setHour(Math.max(0, Math.min(23, Number(e.target.value))))}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Phút (0–59)</label>
            <input
              type="number"
              min={0}
              max={59}
              value={minute}
              onChange={(e) => setMinute(Math.max(0, Math.min(59, Number(e.target.value))))}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="mb-1 block text-xs text-[var(--text-secondary)]">Chọn theo Canh giờ</label>
            <select
              value=""
              onChange={(e) => {
                const idx = Number(e.target.value);
                const opt = SHICHEN_OPTIONS[idx];
                if (opt) {
                  setHour(opt.sampleHour);
                  setMinute(opt.sampleMinute);
                }
              }}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              <option value="">-- Chọn nhanh --</option>
              {SHICHEN_OPTIONS.map((opt, idx) => (
                <option key={`${opt.label}-${idx}`} value={idx}>
                  {opt.label} ({opt.range})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Nơi sinh & tùy chọn */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-seal)]" />
            <span>Nơi sinh (Tính giờ Mặt Trời)</span>
          </label>
          <input
            type="text"
            list="vn-provinces-list"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Nhập tỉnh / thành phố..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-seal)]"
          />
          <datalist id="vn-provinces-list">
            {provinceList.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {QUICK_LOCATIONS.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocation(loc)}
                className={`rounded-full px-2.5 py-0.5 text-xs transition ${
                  location === loc
                    ? 'bg-[var(--accent-seal)] text-white'
                    : 'bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)]">
            Chuẩn lịch Âm &amp; Ghi chú
          </label>
          <select
            value={calendarMode}
            onChange={(e) => setCalendarMode(e.target.value as 'VN_UTC7' | 'CN_UTC8')}
            className="mb-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
          >
            <option value="VN_UTC7">Lịch Việt Nam (UTC+7 mặc định)</option>
            <option value="CN_UTC8">Lịch Bắc Kinh (UTC+8 tham chiếu)</option>
          </select>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ghi chú ngắn (tùy chọn)..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[var(--text-primary)]">
          <input
            type="checkbox"
            checked={saveToFamily}
            onChange={(e) => setSaveToFamily(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-seal)]"
          />
          <span>Lưu vào danh sách Hồ Sơ Gia Đình trên máy</span>
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-seal)] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
        >
          <Save className="h-4 w-4" />
          <span>Lập lá số &amp; Luận giải ngay</span>
        </button>
      </div>
    </form>
  );
}
