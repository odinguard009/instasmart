import { describe, expect, it } from 'vitest';
import { createInitialState, type TryoutEntry } from '@/state/schema';
import { reviveState } from '@/state/persistence';
import { recordTryout } from '@/state/reducers';
import { pendingCount, pointRatio, skdEstimate, summarizeMode, toHistoryEntry } from '@/domain/tryoutHistory';
import { TRYOUT_CONFIG } from '@/config/tryout';
import type { TryoutResult } from '@/domain/tryout';

function entry(id: string, mode: TryoutEntry['mode'], correct: number, total: number, sections: TryoutEntry['sections'] = []): TryoutEntry {
  return { id, at: `2026-12-07T10:0${id.length}:00.000Z`, mode, correct, total, sections };
}

describe('riwayat tryout', () => {
  it('reducer mencatat di depan dan membatasi jumlah sesuai config', () => {
    let s = createInitialState();
    for (let i = 0; i < TRYOUT_CONFIG.historyLimit + 5; i++) s = recordTryout(s, entry(`s${i}`, 'skd', 1, 2));
    expect(s.tryoutHistory).toHaveLength(TRYOUT_CONFIG.historyLimit);
    expect(s.tryoutHistory[0]?.id).toBe(`s${TRYOUT_CONFIG.historyLimit + 4}`);
  });

  it('state lama tanpa field tryoutHistory tetap bisa dimuat dengan riwayat kosong', () => {
    const { tryoutHistory: _omit, ...lama } = createInitialState();
    const revived = reviveState(lama);
    expect(revived).not.toBeNull();
    expect(revived?.tryoutHistory).toEqual([]);
  });

  it('toHistoryEntry menyalin hasil per bagian dan total', () => {
    const result: TryoutResult = {
      sections: [{ section: 'twk', label: 'TWK', total: 2, answered: 2, correct: 1, points: 5, maxPoints: 10, unit: 'poin', ratio: 0.5 }],
      totalCorrect: 1,
      totalAnswered: 2,
      total: 2,
    };
    const e = toHistoryEntry('kode', 'skd', result, '2026-12-07T10:00:00.000Z');
    expect(e).toMatchObject({ id: 'kode', mode: 'skd', correct: 1, total: 2 });
    expect(e.sections[0]).toEqual({ section: 'twk', correct: 1, total: 2, points: 5, maxPoints: 10, unit: 'poin' });
  });

  it('perkiraan SKD hanya ada bila ketiga bagian SKD hadir, dan maksimalnya 550', () => {
    const full = entry('a', 'skd', 0, 0, [
      { section: 'twk', correct: 30, total: 30, points: 150, maxPoints: 150, unit: 'poin' },
      { section: 'tiu', correct: 35, total: 35, points: 175, maxPoints: 175, unit: 'poin' },
      { section: 'tkp', correct: 45, total: 45, points: 225, maxPoints: 225, unit: 'poin' },
    ]);
    expect(skdEstimate(full)).toBe(550);
    expect(skdEstimate(entry('b', 'toefl', 5, 10, [{ section: 'toefl', correct: 5, total: 10, points: 5, maxPoints: 10, unit: 'benar' }]))).toBeUndefined();
  });

  it('ringkasan hanya membandingkan mode yang sama', () => {
    const scored = (id: string, mode: TryoutEntry['mode'], c: number, t: number) =>
      entry(id, mode, c, t, [{ section: 'skb', correct: c, total: t, points: c, maxPoints: t, unit: 'benar' }]);
    const list = [scored('x1', 'skd', 60, 100), scored('x2', 'toefl', 29, 30), scored('x3', 'skd', 80, 100)];
    const skd = summarizeMode(list, 'skd');
    expect(skd.count).toBe(2);
    expect(skd.latest?.id).toBe('x1');
    expect(skd.best?.id).toBe('x3');
    expect(summarizeMode(list, 'psikotes').count).toBe(0);
  });

  it('TKP dihitung dari poin skor 1-5, bukan jumlah benar: semua opsi 4 dari 45 soal = 180 dari 225', () => {
    const tkpOnly = entry('t', 'skd', 45, 45, [
      { section: 'twk', correct: 30, total: 30, points: 150, maxPoints: 150, unit: 'poin' },
      { section: 'tiu', correct: 35, total: 35, points: 175, maxPoints: 175, unit: 'poin' },
      { section: 'tkp', correct: 45, total: 45, points: 180, maxPoints: 225, unit: 'poin' },
    ]);
    expect(skdEstimate(tkpOnly)).toBe(505);
    expect(pointRatio(tkpOnly)).toBeCloseTo(505 / 550, 2);
  });

  it('pendingCount: catatan lebih baru dari sinkron terakhir saja; tanpa sinkron semuanya', () => {
    const at = (id: string, when: string): TryoutEntry => ({ id, at: when, mode: 'skd', correct: 1, total: 2, sections: [] });
    const list = [at('p1', '2026-12-07T10:00:00.000Z'), at('p2', '2026-12-08T10:00:00.000Z'), at('p3', '2026-12-09T10:00:00.000Z')];
    expect(pendingCount(list, null)).toBe(3);
    expect(pendingCount(list, '2026-12-08T10:00:00.000Z')).toBe(1);
    expect(pendingCount(list, '2026-12-10T00:00:00.000Z')).toBe(0);
  });
});
