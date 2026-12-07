import { describe, expect, it } from 'vitest';
import { TRYOUT_CONFIG } from '@/config/tryout';
import { mergeData, mergeFavorites, mergeHistory, mergeProgress, mergeStreak, parseRemote, toSyncFile, type SyncData } from '@/domain/stateSync';
import { createInitialState, type CardProgress, type TryoutEntry } from '@/state/schema';
import { mergeRemoteState } from '@/state/reducers';

const e = (id: string, at: string, correct = 1): TryoutEntry => ({ id, at, mode: 'skd', correct, total: 2, sections: [] });
const cp = (over: Partial<CardProgress> = {}): CardProgress => ({ seenCount: 1, lastSeen: '2026-12-01', correct: 0, wrong: 0, ...over });
const empty: SyncData = { tryoutHistory: [], progress: {}, favorites: {}, streak: { current: 0, best: 0, lastActiveDate: null } };

describe('riwayat', () => {
  it('gabung berdasarkan id, terbaru di depan, dan tidak menghapus', () => {
    const l = [e('a', '2026-12-07T10:00:00.000Z'), e('b', '2026-12-05T10:00:00.000Z')];
    const r = [e('c', '2026-12-06T10:00:00.000Z'), e('a', '2026-12-07T11:00:00.000Z', 9)];
    expect(mergeHistory(l, r).map((x) => x.id)).toEqual(['a', 'c', 'b']);
    expect(mergeHistory(l, r)[0]?.correct).toBe(9);
  });

  it('dibatasi historyLimit', () => {
    const many = Array.from({ length: TRYOUT_CONFIG.historyLimit + 5 }, (_, i) => e(`n${i}`, `2026-12-07T10:00:00.${String(i).padStart(3, '0')}Z`));
    expect(mergeHistory(many, [])).toHaveLength(TRYOUT_CONFIG.historyLimit);
  });
});

describe('progres dan favorit', () => {
  it('penghitung ambil nilai terbesar; jadwal SM-2 ikut entri lastSeen terbaru', () => {
    const l = { k: cp({ seenCount: 5, correct: 3, lastSeen: '2026-12-01', sm2: { repetitions: 2, intervalDays: 3, easeFactor: 2.5, dueDate: '2026-12-04' } }) };
    const r = { k: cp({ seenCount: 2, correct: 4, wrong: 1, lastSeen: '2026-12-05', sm2: { repetitions: 3, intervalDays: 6, easeFactor: 2.6, dueDate: '2026-12-11' } }) };
    const m = mergeProgress(l, r).k;
    expect(m).toMatchObject({ seenCount: 5, correct: 4, wrong: 1, lastSeen: '2026-12-05' });
    expect(m?.sm2?.dueDate).toBe('2026-12-11');
  });

  it('kartu yang hanya ada di satu sisi tetap ada', () => {
    expect(Object.keys(mergeProgress({ a: cp() }, { b: cp() })).sort()).toEqual(['a', 'b']);
  });

  it('favorit: perubahan dengan updatedAt terbaru menang', () => {
    const f = mergeFavorites(
      { x: { liked: true, saved: false, updatedAt: '2026-12-01T00:00:00Z' } },
      { x: { liked: false, saved: true, updatedAt: '2026-12-02T00:00:00Z' } },
    );
    expect(f.x).toEqual({ liked: false, saved: true, updatedAt: '2026-12-02T00:00:00Z' });
  });

  it('streak: rekor tertinggi dan angka aktif dari hari terakhir', () => {
    const s = mergeStreak({ current: 4, best: 10, lastActiveDate: '2026-12-05' }, { current: 1, best: 3, lastActiveDate: '2026-12-07' });
    expect(s).toEqual({ current: 1, best: 10, lastActiveDate: '2026-12-07' });
  });
});

describe('berkas sinkron', () => {
  it('berkas v2 bisa dibaca kembali utuh', () => {
    const data: SyncData = { ...empty, tryoutHistory: [e('r', '2026-12-07T10:00:00.000Z')], progress: { k: cp() } };
    const parsed = parseRemote(JSON.parse(toSyncFile(data)));
    expect(parsed?.tryoutHistory[0]?.id).toBe('r');
    expect(parsed?.progress.k).toEqual(cp());
    expect(parsed?.dropped).toBe(0);
  });

  it('berkas v1 (hanya riwayat) tetap terbaca; progres kosong', () => {
    const parsed = parseRemote({ version: 1, tryoutHistory: [e('lama', '2026-12-07T10:00:00.000Z')] });
    expect(parsed?.tryoutHistory[0]?.id).toBe('lama');
    expect(parsed?.progress).toEqual({});
  });

  it('versi tak dikenal ditolak; entri rusak dilewati satu per satu', () => {
    expect(parseRemote({ version: 9 })).toBeNull();
    const parsed = parseRemote({ version: 2, tryoutHistory: [{ rusak: 1 }], progress: { ok: cp(), bad: { seenCount: -1 } } });
    expect(Object.keys(parsed?.progress ?? {})).toEqual(['ok']);
    expect(parsed?.dropped).toBe(2);
  });

  it('gabungan data penuh tidak menghapus apa pun dari salah satu sisi', () => {
    const l: SyncData = { ...empty, progress: { a: cp() }, favorites: { a: { liked: true, saved: false, updatedAt: 'x' } } };
    const r: SyncData = { ...empty, progress: { b: cp() } };
    const m = mergeData(l, r);
    expect(Object.keys(m.progress).sort()).toEqual(['a', 'b']);
    expect(Object.keys(m.favorites)).toEqual(['a']);
  });
});

describe('reducer gabung ke state saat ini', () => {
  it('catatan yang selesai saat sinkron berlangsung tidak tertimpa', () => {
    const state = { ...createInitialState(), tryoutHistory: [e('baru', '2026-12-08T11:00:00.000Z')], progress: { p: cp({ seenCount: 7 }) } };
    const merged = mergeRemoteState(state, { ...empty, tryoutHistory: [e('drive', '2026-12-06T10:00:00.000Z')], progress: { p: cp({ seenCount: 2 }) } });
    expect(merged.tryoutHistory.map((x) => x.id)).toEqual(['baru', 'drive']);
    expect(merged.progress.p?.seenCount).toBe(7);
  });
});

describe('tombstone favorit', () => {
  it('pencabutan di perangkat A menang atas favorit lama di Drive', () => {
    const dicabut = { x: { liked: false, saved: false, updatedAt: '2026-12-09T10:00:00Z' } };
    const lama = { x: { liked: true, saved: false, updatedAt: '2026-12-01T10:00:00Z' } };
    expect(mergeFavorites(dicabut, lama).x?.liked).toBe(false);
    expect(mergeFavorites(lama, dicabut).x?.liked).toBe(false);
  });
});
