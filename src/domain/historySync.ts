/**
 * Sinkronisasi riwayat tryout ke Google Drive (appDataFolder). Logika gabung dan format berkas, tanpa I/O.
 * Gabungan hanya MENAMBAH: catatan tidak pernah dihapus oleh sinkronisasi.
 */
import { z } from 'zod';
import { TRYOUT_CONFIG } from '@/config/tryout';
import { tryoutEntrySchema, type TryoutEntry } from '@/state/schema';

export const DRIVE_FILE_NAME = 'instasmart-riwayat.json';
export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
export const HISTORY_FILE_VERSION = 1;

/** Bentuk berkas di Drive. Versi disimpan agar format bisa berkembang tanpa merusak berkas lama. */
export const historyFileSchema = z.object({
  version: z.literal(HISTORY_FILE_VERSION),
  tryoutHistory: z.array(z.unknown()),
});

export interface ParsedRemote {
  entries: TryoutEntry[];
  /** Jumlah catatan yang tidak valid dan dilewati (berkas tetap dipakai). */
  dropped: number;
}

/** Membaca berkas dari Drive. Versi tak dikenal ditolak; catatan rusak dilewati satu per satu. */
export function parseRemoteHistory(raw: unknown): ParsedRemote | null {
  const file = historyFileSchema.safeParse(raw);
  if (!file.success) return null;
  const entries: TryoutEntry[] = [];
  let dropped = 0;
  for (const item of file.data.tryoutHistory) {
    const ok = tryoutEntrySchema.safeParse(item);
    if (ok.success) entries.push(ok.data);
    else dropped++;
  }
  return { entries, dropped };
}

/** Gabungan dua daftar berdasarkan id: waktu terbaru menang bila id sama; terbaru di depan; dibatasi historyLimit. */
export function mergeHistory(local: readonly TryoutEntry[], remote: readonly TryoutEntry[], limit: number = TRYOUT_CONFIG.historyLimit): TryoutEntry[] {
  const byId = new Map<string, TryoutEntry>();
  for (const entry of [...local, ...remote]) {
    const current = byId.get(entry.id);
    if (!current || entry.at > current.at) byId.set(entry.id, entry);
  }
  return [...byId.values()].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0)).slice(0, limit);
}

/** Berkas yang akan ditulis ke Drive. */
export function toHistoryFile(entries: readonly TryoutEntry[]): string {
  return JSON.stringify({ version: HISTORY_FILE_VERSION, tryoutHistory: entries });
}
