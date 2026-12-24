import { lazy, Suspense, useEffect, useRef } from 'react';
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from '@/components/BottomNav';
import { SideNav } from '@/components/SideNav';
import { CardDetailPage } from '@/features/explore/CardDetailPage';
import { ExplorePage } from '@/features/explore/ExplorePage';
import { HomePage } from '@/features/home/HomePage';
import { ReelsPage } from '@/features/reels/ReelsPage';
import { useScrollMemory } from '@/lib/useScrollMemory';
import { useActions, useStore } from '@/state/store';

// Layar yang jarang dibuka dimuat saat dibutuhkan, supaya pembukaan awal (Beranda) lebih ringan.
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const SettingsPage = lazy(() => import('@/features/profile/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const ReviewPage = lazy(() => import('@/features/review/ReviewPage').then((m) => ({ default: m.ReviewPage })));
const TryoutPage = lazy(() => import('@/features/tryout/TryoutPage').then((m) => ({ default: m.TryoutPage })));
const AccountPage = lazy(() => import('@/features/account/AccountPage').then((m) => ({ default: m.AccountPage })));
const BooksPage = lazy(() => import('@/features/books/BooksPage').then((m) => ({ default: m.BooksPage })));
const ChapterPage = lazy(() => import('@/features/books/ChapterPage').then((m) => ({ default: m.ChapterPage })));
const PracticePage = lazy(() => import('@/features/books/PracticePage').then((m) => ({ default: m.PracticePage })));
const RenderPage = lazy(() => import('@/features/reels/RenderPage').then((m) => ({ default: m.RenderPage })));

/** Menerapkan tema ke <html> dan mengikuti preferensi sistem bila dipilih. */
function useTheme(): void {
  const theme = useStore((s) => s.settings.theme);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b0b0f' : '#fafafa');
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [theme]);
}

/** Menyiapkan rencana hari ini saat aplikasi dibuka dan saat kembali ke aplikasi di hari yang baru. */
function useDailyPlan(): void {
  const { startDay } = useActions();
  useEffect(() => {
    startDay();
    const onVisible = () => {
      if (document.visibilityState === 'visible') startDay();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [startDay]);
}

/** Kerangka pemuat saat rute baru diunduh. Teks "Memuat…" tetap untuk pembaca layar; animasi berhenti bila pengguna minta gerak dikurangi. */
function RouteSkeleton() {
  return (
    <div role="status" aria-live="polite" className="space-y-4 p-4">
      <span className="sr-only">Memuat…</span>
      <div className="motion-safe:animate-pulse space-y-3" aria-hidden="true">
        <div className="h-4 w-1/3 rounded bg-muted/20" />
        <div className="aspect-square w-full rounded-xl bg-muted/20" />
        <div className="h-3 w-2/3 rounded bg-muted/20" />
      </div>
    </div>
  );
}

/** Area gulir satu rute. Di-remount per rute (key) supaya tiap layar mulai bersih, lalu posisi lamanya dipulihkan. */
function RouteScroller({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLElement>(null);
  useScrollMemory(ref, pathname);
  // Reels mengatur gulirannya sendiri (snap layar penuh); halaman lain bergulir biasa.
  const fullBleed = pathname === '/reels';
  return (
    <main ref={ref} className={`min-h-0 flex-1 ${fullBleed ? 'overflow-hidden' : 'overflow-y-auto'}`}>
      <Suspense fallback={<RouteSkeleton />}>
        <Outlet />
      </Suspense>
    </main>
  );
}

/** Ponsel: satu kolom dengan navigasi bawah. Layar lebar (≥1024 px): navigasi samping dan kolom konten yang lebih lebar. */
// Layar yang butuh ruang lebar di desktop (tryout dengan daftar soal, tinjauan). Feed dan reels tetap sempit.
const WIDE_ROUTES = new Set(['/tryout', '/review']);

function Shell() {
  const { pathname } = useLocation();
  const wide = WIDE_ROUTES.has(pathname);
  return (
    <div className="pt-safe flex h-full bg-bg">
      <SideNav />
      <div className={`mx-auto flex h-full w-full max-w-[480px] flex-col bg-bg ${wide ? 'lg:max-w-[760px]' : 'lg:max-w-[480px]'}`}>
        <RouteScroller key={pathname} pathname={pathname} />
        <BottomNav />
      </div>
    </div>
  );
}

export function App() {
  useTheme();
  useDailyPlan();
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/render/:id"
          element={
            <Suspense fallback={null}>
              <RenderPage />
            </Suspense>
          }
        />
        <Route element={<Shell />}>
          <Route index element={<HomePage />} />
          <Route path="jelajah" element={<ExplorePage />} />
          <Route path="reels" element={<ReelsPage />} />
          {/* Favorit kini tab Disimpan/Disukai di Profil; alamat lama tetap berfungsi. */}
          <Route path="favorit" element={<Navigate to="/profil" replace />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="pengaturan" element={<SettingsPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="buku" element={<BooksPage />} />
          <Route path="buku/:id" element={<ChapterPage />} />
          <Route path="latihan/:kind/:id" element={<PracticePage />} />
          <Route path="tryout" element={<TryoutPage />} />
          <Route path="masuk" element={<AccountPage />} />
          <Route path="kartu/:id" element={<CardDetailPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
