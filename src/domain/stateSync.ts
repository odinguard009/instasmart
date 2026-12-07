/**
 * Sinkron data akun ke Google Drive: riwayat tryout, progres SM-2, streak, dan favorit.
 * Logika gabung dan format berkas, tanpa I/O. Gabungan TIDAK menghapus data milik salah satu sisi.
 */
import { z } from 'zod';
import { TRYOUT_CONFIG } from '@/config/tryout';
import {
  cardProgressSchema,
  favoriteSchema,
  streakSchema,
  tryoutEntrySchema,
  type CardProgress,
  type Favorite,
  type Streak,
  type TryoutEntry,
} from '@/state/schema';

export const DRIVE_FILE_NAME = 'instasmart-riwayat.json';
export const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
export const SYNC_FILE_VERSION = 2;

/** Data yang ikut disinkron. Pengaturan, moderasi, dan rencana harian tetap per perangkat. */
export interface SyncData {
  tryoutHistory: TryoutEntry[];
  progress: Record<string, CardProgress>;
  favorites: Record<string, Favorite>;
  streak: Streak;
}

export interface ParsedRemote extends SyncData {
  /** Catatan yang tidak valid dan dilewati; sisa berkas tetap dipakai. */
  dropped: number;
}

/** Membaca berkas v1 (hanya riwayat) maupun v2. Versi tak dikenal ditolak. */
export function parseRemote(raw: unknown): ParsedRemote | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const version = (raw as { version?: unknown }).version;
  if (version !== 1 && version !== SYNC_FILE_VERSION) return null;
  const body = raw as Record<string, unknown>;
  let dropped = 0;

  const history: TryoutEntry[] = [];
  for (const item of Array.isArray(body.tryoutHistory) ? body.tryoutHistory : []) {
    const ok = tryoutEntrySchema.safeParse(item);
    if (ok.success) history.push(ok.data);
    else dropped++;
  }

  const progress: Record<string, CardProgress> = {};
  if (typeof body.progress === 'object' && body.progress !== null) {
    for (const [id, value] of Object.entries(body.progress)) {
      const ok = cardProgressSchema.safeParse(value);
      if (ok.success) progress[id] = ok.data;
      else dropped++;
    }
  }

  const favorites: Record<string, Favorite> = {};
  if (typeof body.favorites === 'object' && body.favorites !== null) {
    for (const [id, value] of Object.entries(body.favorites)) {
      const ok = favoriteSchema.safeParse(value);
      if (ok.success) favorites[id] = ok.data;
      else dropped++;
    }
  }

  const streakOk = body.streak === undefined ? undefined : streakSchema.safeParse(body.streak);
  const streak: Streak = streakOk?.success ? streakOk.data : { current: 0, best: 0, lastActiveDate: null };
  if (streakOk && !streakOk.success) dropped++;

  return { tryoutHistory: history, progress, favorites, streak, dropped };
}

/** Gabungan riwayat berdasarkan id: waktu terbaru menang bila id sama; terbaru di depan; dibatasi historyLimit. */
export function mergeHistory(local: readonly TryoutEntry[], remote: readonly TryoutEntry[], limit: number = TRYOUT_CONFIG.historyLimit): TryoutEntry[] {
  const byId = new Map<string, TryoutEntry>();
  for (const entry of [...local, ...remote]) {
    const current = byId.get(entry.id);
    if (!current || entry.at > current.at) byId.set(entry.id, entry);
  }
  return [...byId.values()].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0)).slice(0, limit);
}

/**
 * Progres per kartu. Penghitung (dilihat, benar, salah) diambil nilai terbesar: keduanya hanya bertambah.
 * Jadwal SM-2 mengikuti entri dengan `lastSeen` terbaru, karena itu yang paling baru dipelajari.
 */
export function mergeProgress(local: Record<string, CardProgress>, remote: Record<string, CardProgress>): Record<string, CardProgress> {
  const out: Record<string, CardProgress> = { ...local };
  for (const [id, r] of Object.entries(remote)) {
    const l = out[id];
    if (!l) {
      out[id] = r;
      continue;
    }
    const newer = (r.lastSeen ?? '') > (l.lastSeen ?? '') || ((r.lastSeen ?? '') === (l.lastSeen ?? '') && (r.sm2?.repetitions ?? 0) > (l.sm2?.repetitions ?? 0));
    out[id] = {
      seenCount: Math.max(l.seenCount, r.seenCount),
      correct: Math.max(l.correct, r.correct),
      wrong: Math.max(l.wrong, r.wrong),
      lastSeen: newer ? r.lastSeen : l.lastSeen,
      sm2: newer ? r.sm2 : l.sm2,
    };
  }
  return out;
}

/** Favorit: untuk tiap kartu, perubahan dengan `updatedAt` terbaru yang menang. */
export function mergeFavorites(local: Record<string, Favorite>, remote: Record<string, Favorite>): Record<string, Favorite> {
  const out: Record<string, Favorite> = { ...local };
  for (const [id, r] of Object.entries(remote)) {
    const l = out[id];
    if (!l || r.updatedAt > l.updatedAt) out[id] = r;
  }
  return out;
}

/** Streak: hari aktif terakhir yang menang (dan angkanya ikut), sedangkan rekor terbaik selalu yang tertinggi. */
export function mergeStreak(local: Streak, remote: Streak): Streak {
  const l = local.lastActiveDate ?? '';
  const r = remote.lastActiveDate ?? '';
  const later = r > l ? remote : local;
  return { current: later.current, lastActiveDate: later.lastActiveDate, best: Math.max(local.best, remote.best) };
}

export function mergeData(local: SyncData, remote: SyncData): SyncData {
  return {
    tryoutHistory: mergeHistory(local.tryoutHistory, remote.tryoutHistory),
    progress: mergeProgress(local.progress, remote.progress),
    favorites: mergeFavorites(local.favorites, remote.favorites),
    streak: mergeStreak(local.streak, remote.streak),
  };
}

/** Berkas yang ditulis ke Drive (versi 2). */
export function toSyncFile(data: SyncData): string {
  return JSON.stringify({ version: SYNC_FILE_VERSION, ...data });
}

export const syncFileSchema = z.object({ version: z.union([z.literal(1), z.literal(2)]) });
