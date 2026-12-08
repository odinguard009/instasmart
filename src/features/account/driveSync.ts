/**
 * Sinkron data akun ke Google Drive, dipanggil langsung dari klik pengguna (agar pop-up izin tidak diblokir).
 * Dipakai halaman Masuk dan tombol simpan nilai di hasil tryout.
 */
import { DriveError } from '@/lib/driveAppData';
import { saveLastSync } from '@/lib/accountStorage';
import { requestDriveToken } from '@/lib/googleIdentity';
import { browserStorage } from '@/state/persistence';
import { useStore } from '@/state/store';
import { pullAndPush } from './syncState';

export interface SyncSummary {
  remoteRecords: number;
  dropped: number;
  saved: boolean;
  saveError?: string;
  syncedAt: string;
}

export function syncErrorMessage(error: unknown): string {
  if (error instanceof DriveError) return error.message;
  if (error instanceof TypeError) return 'Tidak bisa terhubung ke Google Drive. Periksa koneksi internetmu, lalu coba lagi.';
  return 'Sinkron gagal. Data di perangkat ini tidak diubah.';
}

/**
 * Tarik lalu simpan: baca berkas di Drive, gabung ke state saat ini, lalu tulis hasil gabungan.
 * Harus dipanggil dari handler klik (token diminta dengan pop-up).
 */
export async function runDriveSync(clientId: string, loginHint: string): Promise<SyncSummary> {
  const token = await requestDriveToken(clientId, loginHint);
  const s = useStore.getState();
  const outcome = await pullAndPush(token, { tryoutHistory: s.tryoutHistory, progress: s.progress, favorites: s.favorites, streak: s.streak });
  s.actions.mergeRemoteState(outcome.remote);
  const syncedAt = new Date().toISOString();
  saveLastSync(browserStorage(), syncedAt);
  return {
    remoteRecords: outcome.remote.tryoutHistory.length,
    dropped: outcome.dropped,
    saved: outcome.saved,
    saveError: outcome.saveError,
    syncedAt,
  };
}
