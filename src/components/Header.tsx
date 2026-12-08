import { BookOpen, Moon, Plus, Sun, Users, WifiOff } from 'lucide-react';

interface HeaderProps {
  profileCount: number;
  theme: 'light' | 'dark';
  fontScale: number;
  isOffline: boolean;
  onOpenDrawer: () => void;
  onNewProfile: () => void;
  onToggleTheme: () => void;
  onAdjustFont: (delta: number) => void;
}

export function Header({
  profileCount,
  theme,
  fontScale,
  isOffline,
  onOpenDrawer,
  onNewProfile,
  onToggleTheme,
  onAdjustFont,
}: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-seal)] text-white shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-vn text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                Tử Vi Gia Đình
              </h1>
              {isOffline && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <WifiOff className="h-3 w-3" /> Ngoại tuyến
                </span>
              )}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Lập lá số &amp; luận giải chuẩn thiên văn dành riêng cho gia đình
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-seal)]"
          >
            <Users className="h-4 w-4 text-[var(--accent-seal)]" />
            <span>Hồ sơ gia đình ({profileCount})</span>
          </button>

          <button
            type="button"
            onClick={onNewProfile}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-seal)] px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            <span>Lập lá số mới</span>
          </button>

          <div className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5">
            <button
              type="button"
              onClick={() => onAdjustFont(-0.08)}
              disabled={fontScale <= 0.92}
              title="Thu nhỏ chữ"
              className="rounded px-2 py-1 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40"
            >
              A-
            </button>
            <span className="px-1 text-xs text-[var(--text-secondary)]">
              {Math.round(fontScale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => onAdjustFont(0.08)}
              disabled={fontScale >= 1.32}
              title="Phóng to chữ"
              className="rounded px-2 py-1 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Chuyển giao diện tối Sơn Mài' : 'Chuyển giao diện sáng Giấy Dó'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-seal)]"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
