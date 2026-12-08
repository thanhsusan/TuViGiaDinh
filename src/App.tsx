import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Compass,
  Edit3,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import type { ZiweiSilo } from 'sovana-kernel';
import { BirthForm } from './components/BirthForm';
import { ChaptersTab } from './components/ChaptersTab';
import { FamilyDrawer } from './components/FamilyDrawer';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { ZiweiChartGrid } from './components/ZiweiChartGrid';
import { buildFullChart } from './engine/chartService';
import {
  FAMILY_ROLE_LABELS,
  createProfileId,
  deleteFamilyProfile,
  getSampleFamilyProfiles,
  importFamilyProfilesJson,
  loadAppSettings,
  loadFamilyProfiles,
  saveAppSettings,
  saveFamilyProfiles,
  upsertFamilyProfile,
  type AppSettings,
  type FamilyProfile,
} from './engine/familyStore';
import { formatInterpretationAsText } from './engine/interpreter';
import { ensureSovanaReady } from './engine/sovanaLoader';

type ActiveTab = 'overview' | 'grid' | 'chapters';

export function App() {
  const [engineReady, setEngineReady] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false,
  );

  const [settings, setSettings] = useState<AppSettings>(() => loadAppSettings());
  const [profiles, setProfiles] = useState<FamilyProfile[]>(() => loadFamilyProfiles());
  const [activeProfile, setActiveProfile] = useState<FamilyProfile | null>(() => {
    const list = loadFamilyProfiles();
    return list[0] ?? null;
  });
  const [editingProfile, setEditingProfile] = useState<FamilyProfile | null>(null);
  const [showForm, setShowForm] = useState<boolean>(() => loadFamilyProfiles().length === 0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [silo, setSilo] = useState<ZiweiSilo>(() => loadAppSettings().defaultSilo);
  const [targetYear, setTargetYear] = useState<number>(() => new Date().getFullYear());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    ensureSovanaReady()
      .then(() => setEngineReady(true))
      .catch((err) =>
        setEngineError(
          err instanceof Error ? err.message : 'Không thể nạp dữ liệu thiên văn Sovana.',
        ),
      );
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.setProperty('--font-scale', String(settings.fontScale));
    saveAppSettings(settings);
  }, [settings]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const chartBundle = useMemo(() => {
    if (!engineReady || !activeProfile || showForm) return null;
    try {
      return buildFullChart(activeProfile, { silo, targetYear });
    } catch {
      return null;
    }
  }, [engineReady, activeProfile, showForm, silo, targetYear]);

  const handleSaveAndView = (
    data: Omit<FamilyProfile, 'id' | 'updatedAt'> & { id?: string },
    saveToFamily: boolean,
  ) => {
    if (saveToFamily) {
      const updated = upsertFamilyProfile(data);
      setProfiles(updated);
      const saved =
        updated.find((p) => (data.id ? p.id === data.id : p.name === data.name)) ?? updated[0];
      setActiveProfile(saved ?? null);
    } else {
      setActiveProfile({
        ...data,
        id: data.id ?? createProfileId(),
        updatedAt: new Date().toISOString(),
      });
    }
    setEditingProfile(null);
    setShowForm(false);
    setActiveTab('overview');
  };

  const handleDeleteProfile = (id: string) => {
    const updated = deleteFamilyProfile(id);
    setProfiles(updated);
    if (activeProfile?.id === id) {
      const next = updated[0] ?? null;
      setActiveProfile(next);
      if (!next) setShowForm(true);
    }
    showToast('Đã xóa hồ sơ thành viên.');
  };

  const handleImportJson = (jsonText: string, mode: 'merge' | 'replace') => {
    const res = importFamilyProfilesJson(jsonText, mode);
    setProfiles(res.profiles);
    if (!activeProfile && res.profiles[0]) {
      setActiveProfile(res.profiles[0]);
      setShowForm(false);
    }
    showToast(`Đã nhập hồ sơ (${res.totalCount} thành viên).`);
  };

  const handleLoadSamples = () => {
    const samples = getSampleFamilyProfiles();
    const merged = [...samples, ...profiles.filter((p) => !p.id.startsWith('sample-'))];
    saveFamilyProfiles(merged);
    setProfiles(merged);
    setActiveProfile(samples[0]);
    setEditingProfile(null);
    setShowForm(false);
    setDrawerOpen(false);
    setActiveTab('overview');
    showToast('Đã nạp 2 hồ sơ mẫu để tham khảo.');
  };

  const handleCopyText = async () => {
    if (!chartBundle) return;
    const txt = formatInterpretationAsText(
      chartBundle.profile.name,
      chartBundle.targetYear,
      chartBundle.ziweiChart,
      chartBundle.interpretation,
    );
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Đã sao chép toàn bộ bài luận giải vào bộ nhớ tạm.');
    } catch {
      showToast('Trình duyệt chưa cấp quyền clipboard, hãy dùng nút In / PDF.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        profileCount={profiles.length}
        theme={settings.theme}
        fontScale={settings.fontScale}
        isOffline={isOffline}
        onOpenDrawer={() => setDrawerOpen(true)}
        onNewProfile={() => {
          setEditingProfile(null);
          setShowForm(true);
        }}
        onToggleTheme={() =>
          setSettings((prev) => ({
            ...prev,
            theme: prev.theme === 'light' ? 'dark' : 'light',
          }))
        }
        onAdjustFont={(delta) =>
          setSettings((prev) => ({
            ...prev,
            fontScale: Math.max(0.9, Math.min(1.32, Number((prev.fontScale + delta).toFixed(2)))),
          }))
        }
      />

      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-50 rounded-xl bg-[var(--accent-seal)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {!engineReady ? (
          <div className="surface-card mx-auto max-w-lg rounded-2xl p-8 text-center">
            {engineError ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-rose-600">{engineError}</p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="rounded-lg bg-[var(--accent-seal)] px-4 py-2 text-sm font-semibold text-white"
                >
                  Tải lại trang
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Sparkles className="mx-auto h-8 w-8 animate-pulse text-[var(--accent-seal)]" />
                <p className="font-serif-vn text-lg font-bold">
                  Đang nạp lịch thiên văn &amp; dữ liệu Tử Vi ngoại tuyến...
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Chỉ mất một thoáng ở lần mở đầu tiên; những lần sau mở tức thì kể cả khi mất mạng.
                </p>
              </div>
            )}
          </div>
        ) : showForm || !activeProfile ? (
          <div className="space-y-4">
            {activeProfile && (
              <div className="mx-auto flex max-w-3xl justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProfile(null);
                    setShowForm(false);
                  }}
                  className="text-xs font-semibold text-[var(--accent-seal)] underline"
                >
                  ← Quay lại lá số của {activeProfile.name}
                </button>
              </div>
            )}
            <BirthForm
              key={editingProfile?.id ?? 'new'}
              initialProfile={editingProfile}
              onSubmit={handleSaveAndView}
              onLoadSamples={handleLoadSamples}
            />
          </div>
        ) : (
          <div className="space-y-5">
            {/* Thanh chọn nhanh thành viên gia đình */}
            {profiles.length > 0 && (
              <div className="no-print flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  Gia đình:
                </span>
                {profiles.map((p) => {
                  const isActive = p.id === activeProfile.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActiveProfile(p);
                        setShowForm(false);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        isActive
                          ? 'border-[var(--accent-seal)] bg-[var(--accent-seal)] text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-seal)]'
                      }`}
                    >
                      {p.name} ({FAMILY_ROLE_LABELS[p.role]})
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setEditingProfile(activeProfile);
                    setShowForm(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Edit3 className="h-3 w-3" />
                  Sửa người này
                </button>
              </div>
            )}

            {/* 3 Tab chính + Bộ chọn năm nhanh */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === 'overview'
                      ? 'bg-[var(--accent-seal)] text-white shadow-sm'
                      : 'surface-card text-[var(--text-primary)] hover:border-[var(--accent-seal)]'
                  }`}
                >
                  <Compass className="h-4 w-4" />
                  Tổng Quan &amp; Vận Hạn
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('grid')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === 'grid'
                      ? 'bg-[var(--accent-seal)] text-white shadow-sm'
                      : 'surface-card text-[var(--text-primary)] hover:border-[var(--accent-seal)]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                  Lá Số 12 Cung
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('chapters')}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === 'chapters'
                      ? 'bg-[var(--accent-seal)] text-white shadow-sm'
                      : 'surface-card text-[var(--text-primary)] hover:border-[var(--accent-seal)]'
                  }`}
                >
                  <BookOpenText className="h-4 w-4" />
                  Luận Giải 6 Chương
                </button>
              </div>

              <div className="surface-card flex items-center gap-1 rounded-xl px-2 py-1">
                <button
                  type="button"
                  onClick={() => setTargetYear((y) => Math.max(1950, y - 1))}
                  disabled={targetYear <= 1950}
                  title="Năm trước"
                  className="rounded-lg p-1 text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <label className="text-xs font-semibold text-[var(--text-secondary)]">
                  Năm xem:
                </label>
                <select
                  aria-label="Năm xem vận hạn"
                  value={targetYear}
                  onChange={(e) => setTargetYear(Number(e.target.value))}
                  className="rounded-lg bg-[var(--bg-canvas)] px-2 py-1 text-xs font-bold text-[var(--accent-seal)] outline-none"
                >
                  {Array.from({ length: 151 }, (_, i) => 1950 + i).map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setTargetYear((y) => Math.min(2100, y + 1))}
                  disabled={targetYear >= 2100}
                  title="Năm sau"
                  className="rounded-lg p-1 text-[var(--text-primary)] hover:bg-[var(--bg-muted)] disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Nội dung Tab */}
            {chartBundle && (
              <>
                {activeTab === 'overview' && (
                  <OverviewTab
                    personName={chartBundle.profile.name}
                    targetYear={chartBundle.targetYear}
                    interpretation={chartBundle.interpretation}
                    onGoToChapters={() => setActiveTab('chapters')}
                    onGoToGrid={() => setActiveTab('grid')}
                  />
                )}

                {activeTab === 'grid' && (
                  <ZiweiChartGrid
                    personName={chartBundle.profile.name}
                    temporal={chartBundle.temporal}
                    ziweiChart={chartBundle.ziweiChart}
                    palaceScores={chartBundle.interpretation.palaceScores}
                    silo={silo}
                    targetYear={targetYear}
                    onChangeSilo={(nextSilo) => {
                      setSilo(nextSilo);
                      setSettings((prev) => ({ ...prev, defaultSilo: nextSilo }));
                    }}
                    onChangeTargetYear={setTargetYear}
                    onCopyText={handleCopyText}
                  />
                )}

                {activeTab === 'chapters' && (
                  <ChaptersTab
                    interpretation={chartBundle.interpretation}
                    targetYear={chartBundle.targetYear}
                  />
                )}
              </>
            )}
          </div>
        )}
      </main>

      <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4 text-center text-xs text-[var(--text-secondary)]">
        <div className="mx-auto max-w-7xl px-4">
          <p>
            <strong>Tử Vi Gia Đình</strong> · Dữ liệu gia đình chỉ lưu cục bộ trên trình duyệt thiết bị của bạn · Hoạt động ngoại tuyến (PWA).
          </p>
          <p className="mt-1">
            Lõi tính toán thiên văn &amp; an sao:{' '}
            <a
              href="https://github.com/sovana-lab/sovana"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[var(--accent-seal)] underline"
            >
              Sovana Core (sovana-lab/sovana)
            </a>{' '}
            · Giấy phép mã nguồn mở AGPL-3.0-only.
          </p>
        </div>
      </footer>

      <FamilyDrawer
        open={drawerOpen}
        profiles={profiles}
        activeProfileId={activeProfile?.id ?? null}
        onClose={() => setDrawerOpen(false)}
        onSelectProfile={(p) => {
          setActiveProfile(p);
          setEditingProfile(null);
          setShowForm(false);
        }}
        onEditProfile={(p) => {
          setEditingProfile(p);
          setShowForm(true);
        }}
        onDeleteProfile={handleDeleteProfile}
        onImportJson={handleImportJson}
        onLoadSamples={handleLoadSamples}
      />
    </div>
  );
}

export default App;
