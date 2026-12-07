/**
 * Halaman Masuk dengan Google. Login menandai perangkat ini (nama dan foto). Sinkron riwayat tryout bersifat
 * manual: pengguna menekan tombol, lalu riwayat digabung dengan berkas milik pengguna sendiri di Google Drive.
 * Tidak ada server kami yang terlibat, dan login tidak diverifikasi di server.
 */
import { useEffect, useRef, useState } from 'react';
import { GOOGLE_CLIENT_ID } from '@/config/account';
import { SubPageHeader } from '@/components/SubPageHeader';
import { parseCredential, type Account } from '@/domain/account';
import { DriveError } from '@/lib/driveAppData';
import { clearAccount, readAccount, readLastSync, saveAccount, saveLastSync } from '@/lib/accountStorage';
import { loadGoogleIdentity, requestDriveToken } from '@/lib/googleIdentity';
import { browserStorage } from '@/state/persistence';
import { useActions, useStore } from '@/state/store';
import { pullAndPush } from './syncState';

const storage = browserStorage();
const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function syncErrorMessage(error: unknown): string {
  if (error instanceof DriveError) return error.message;
  if (error instanceof TypeError) return 'Tidak bisa terhubung ke Google Drive. Periksa koneksi internetmu, lalu coba lagi.';
  return 'Sinkron gagal. Data di perangkat ini tidak diubah.';
}

export function AccountPage() {
  const [account, setAccount] = useState<Account | null>(() => readAccount(storage));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(() => Boolean(GOOGLE_CLIENT_ID) && readAccount(storage) === null);
  const [syncing, setSyncing] = useState(false);
  const [syncNote, setSyncNote] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(() => readLastSync(storage));
  const buttonRef = useRef<HTMLDivElement>(null);
  const { mergeRemoteState } = useActions();

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || account) return;
    let cancelled = false;
    loadGoogleIdentity()
      .then((gis) => {
        if (cancelled || !buttonRef.current) return;
        gis.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            const identity = parseCredential(response.credential, GOOGLE_CLIENT_ID);
            if (!identity) {
              setError('Token dari Google tidak valid. Coba masuk lagi.');
              return;
            }
            saveAccount(storage, identity);
            setAccount(identity);
          },
        });
        gis.id.renderButton(buttonRef.current, { type: 'standard', theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill', width: 280, locale: 'id' });
      })
      .catch(() => {
        if (!cancelled) setError('Tidak bisa memuat layanan Google. Periksa koneksi internetmu, lalu buka halaman ini lagi.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [account]);

  const signOut = () => {
    clearAccount(storage);
    setError(null);
    setSyncNote(null);
    setSyncError(null);
    setLoading(true);
    setAccount(null);
  };

  const sync = async () => {
    if (!account) return;
    setSyncing(true);
    setSyncNote(null);
    setSyncError(null);
    try {
      const token = await requestDriveToken(GOOGLE_CLIENT_ID, account.sub);
      const s = useStore.getState();
      const outcome = await pullAndPush(token, { tryoutHistory: s.tryoutHistory, progress: s.progress, favorites: s.favorites, streak: s.streak });
      mergeRemoteState(outcome.remote);
      const now = new Date().toISOString();
      saveLastSync(storage, now);
      setLastSync(now);
      const parts = [`Data tersinkron. ${outcome.remote.tryoutHistory.length} catatan riwayat dan ${Object.keys(outcome.remote.progress).length} kartu berprogres dibaca dari Drive.`];
      if (outcome.dropped > 0) parts.push(`${outcome.dropped} catatan rusak dilewati.`);
      if (!outcome.saved) parts.push('Tarik berhasil, tetapi menyimpan ke Drive gagal. Coba sinkron lagi.');
      setSyncNote(parts.join(' '));
    } catch (err) {
      setSyncError(syncErrorMessage(err));
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div>
      <SubPageHeader title="Masuk" fallback="/profil" />
      <div className="space-y-5 px-4 py-6">
        {!GOOGLE_CLIENT_ID ? (
          <p className="rounded-xl bg-warn/15 p-3 text-sm text-warn">
            Masuk dengan Google belum dikonfigurasi di versi ini. Pemilik repo perlu mengatur variabel GOOGLE_CLIENT_ID lalu membangun ulang.
          </p>
        ) : account ? (
          <section aria-label="Akun di perangkat ini" className="space-y-4">
            <div className="flex items-center gap-4">
              {account.picture ? (
                <img src={account.picture} alt="" width={56} height={56} referrerPolicy="no-referrer" className="h-14 w-14 rounded-full" />
              ) : (
                <span className="grid h-14 w-14 place-items-center rounded-full bg-raised font-black">{account.name.slice(0, 1) || '?'}</span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-black">{account.name || 'Pengguna Google'}</p>
                <p className="text-xs text-muted">Masuk di perangkat ini</p>
              </div>
              <button type="button" onClick={signOut} className="min-h-11 rounded-xl bg-raised px-4 text-sm font-bold">
                Keluar
              </button>
            </div>

            <div className="space-y-2 rounded-xl border border-line p-4">
              <p className="font-bold">Skor, progres, dan favorit di Google Drive</p>
              <p className="text-xs text-muted">
                {lastSync ? `Terakhir sinkron: ${dateFmt.format(new Date(lastSync))}` : 'Belum pernah sinkron.'}
              </p>
              <button
                type="button"
                onClick={sync}
                disabled={syncing}
                className="min-h-11 w-full rounded-xl bg-brand text-sm font-black text-white disabled:opacity-60"
              >
                {syncing ? 'Menyinkronkan…' : 'Sinkronkan sekarang'}
              </button>
              {syncNote && <p role="status" className="text-sm text-emerald-600 dark:text-emerald-400">{syncNote}</p>}
              {syncError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{syncError}</p>}
              <p className="text-xs text-muted">
                Sinkron hanya menambah catatan; tidak ada yang dihapus. Menghapus data lokal (Pengaturan → Cadangan progres → Hapus semua data lokal) tidak menghapus berkas di Drive, dan sinkron berikutnya mengembalikannya. Untuk menghapus di Drive: buka Google Drive → Setelan → Kelola aplikasi, lalu hapus data tersembunyi aplikasi ini.
              </p>
            </div>
          </section>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div ref={buttonRef} aria-label="Tombol masuk dengan Google" className="min-h-11" />
            {loading && <p className="text-sm text-muted">Memuat layanan Google…</p>}
          </div>
        )}
        {error && <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm text-red-600 dark:text-red-400">{error}</p>}

        <section className="space-y-2 rounded-xl border border-line p-4 text-sm text-muted">
          <p className="font-bold text-ink">Apa yang terjadi saat masuk?</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Nama dan foto profilmu disimpan di perangkat ini saja.</li>
            <li>Sinkron (skor tryout, progres belajar, streak, dan favorit) memakai folder tersembunyi aplikasi di Google Drive milikmu sendiri. Hanya dilakukan saat kamu menekan tombol.</li>
            <li>Tidak ada server kami yang memverifikasi login. Ini identitas lokal, bukan keamanan.</li>
            <li>Email tidak diambil dan tidak disimpan.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
