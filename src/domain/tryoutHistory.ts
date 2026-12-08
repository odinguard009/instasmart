/** Riwayat skor tryout: ubah hasil tryout menjadi catatan, dan ringkas catatan per mode. Fungsi murni. */
import { TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import type { TryoutEntry } from '@/state/schema';
import type { TryoutResult } from './tryout';

/** Catatan satu tryout yang selesai. `at` diisi pemanggil agar fungsi ini tetap murni. */
export function toHistoryEntry(seed: string, mode: TryoutMode, result: TryoutResult, at: string): TryoutEntry {
  return {
    id: seed,
    at,
    mode,
    correct: result.totalCorrect,
    total: result.total,
    sections: result.sections.map((s) => ({
      section: s.section,
      correct: s.correct,
      total: s.total,
      points: s.points,
      maxPoints: s.maxPoints,
      unit: s.unit,
    })),
  };
}

/** Persen poin (poin diperoleh / poin maksimal) seluruh catatan. Untuk TKP ini memakai skor 1-5, bukan jumlah benar. */
export function pointRatio(entry: TryoutEntry): number {
  const points = entry.sections.reduce((s, x) => s + x.points, 0);
  const max = entry.sections.reduce((s, x) => s + x.maxPoints, 0);
  return max > 0 ? points / max : 0;
}

/**
 * Perkiraan total SKD (maks 550): poin tiap bagian SKD dibagi poin maksimalnya, lalu dikali skor maksimal resmi.
 * Hanya bisa dihitung bila mode memuat ketiga bagian SKD (gabungan dan skd). Ini PERKIRAAN, bukan skor resmi.
 */
export function skdEstimate(entry: TryoutEntry): number | undefined {
  const bySection = new Map(entry.sections.map((s) => [s.section, s] as const));
  const parts = (['twk', 'tiu', 'tkp'] as const).map((sec) => {
    const s = bySection.get(sec);
    return s && s.maxPoints > 0 ? { ratio: s.points / s.maxPoints, max: TRYOUT_CONFIG.skdOfficial[sec].max } : undefined;
  });
  if (parts.some((p) => p === undefined)) return undefined;
  return Math.round(parts.reduce((sum, p) => sum + (p?.ratio ?? 0) * (p?.max ?? 0), 0));
}

export interface ModeSummary {
  count: number;
  latest?: TryoutEntry;
  /** Catatan dengan persen poin tertinggi. */
  best?: TryoutEntry;
}

/** Ringkasan satu mode. Hanya membandingkan catatan dari mode yang sama, karena jumlah soal tiap mode berbeda. Terbaik = persen poin tertinggi. */
export function summarizeMode(entries: readonly TryoutEntry[], mode: TryoutMode): ModeSummary {
  const same = entries.filter((e) => e.mode === mode);
  const best = same.reduce<TryoutEntry | undefined>((b, e) => (b === undefined || pointRatio(e) > pointRatio(b) ? e : b), undefined);
  return { count: same.length, latest: same[0], best };
}

/**
 * Jumlah catatan yang belum tersimpan ke akun: yang waktunya lebih baru daripada sinkron terakhir.
 * Tanpa sinkron sebelumnya (null), semua catatan dihitung belum tersimpan.
 */
export function pendingCount(entries: readonly TryoutEntry[], lastSync: string | null): number {
  if (lastSync === null) return entries.length;
  return entries.filter((e) => e.at > lastSync).length;
}

