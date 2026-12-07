import { describe, expect, it } from 'vitest';
import { TRYOUT_CONFIG } from '@/config/tryout';
import { HISTORY_FILE_VERSION, mergeHistory, parseRemoteHistory, toHistoryFile } from '@/domain/historySync';
import { createInitialState, type TryoutEntry } from '@/state/schema';
import { mergeTryoutHistory } from '@/state/reducers';

const e = (id: string, at: string, correct = 1): TryoutEntry => ({ id, at, mode: 'skd', correct, total: 2, sections: [] });

describe('gabung riwayat', () => {
  it('menggabung berdasarkan id, terbaru di depan, dan tidak menghapus apa pun', () => {
    const local = [e('a', '2026-12-07T10:00:00.000Z'), e('b', '2026-12-05T10:00:00.000Z')];
    const remote = [e('c', '2026-12-06T10:00:00.000Z'), e('a', '2026-12-07T10:00:00.000Z')];
    expect(mergeHistory(local, remote).map((x) => x.id)).toEqual(['a', 'c', 'b']);
  });

  it('id sama: catatan dengan waktu lebih baru yang dipakai', () => {
    const lama = e('x', '2026-12-01T00:00:00.000Z', 1);
    const baru = e('x', '2026-12-02T00:00:00.000Z', 2);
    expect(mergeHistory([lama], [baru])[0]?.correct).toBe(2);
    expect(mergeHistory([baru], [lama])[0]?.correct).toBe(2);
  });

  it('dibatasi historyLimit', () => {
    const many = Array.from({ length: TRYOUT_CONFIG.historyLimit + 10 }, (_, i) => e(`n${i}`, `2026-12-07T10:00:${String(i % 60).padStart(2, '0')}.${String(i).padStart(3, '0')}Z`));
    expect(mergeHistory(many, [])).toHaveLength(TRYOUT_CONFIG.historyLimit);
  });

  it('berkas dengan versi tak dikenal ditolak; catatan rusak dilewati satu per satu', () => {
    expect(parseRemoteHistory({ version: 99, tryoutHistory: [] })).toBeNull();
    const good = e('ok', '2026-12-07T10:00:00.000Z');
    const parsed = parseRemoteHistory({ version: HISTORY_FILE_VERSION, tryoutHistory: [good, { rusak: true }, 'x'] });
    expect(parsed?.entries.map((x) => x.id)).toEqual(['ok']);
    expect(parsed?.dropped).toBe(2);
  });

  it('berkas yang ditulis bisa dibaca kembali', () => {
    const raw = JSON.parse(toHistoryFile([e('r', '2026-12-07T10:00:00.000Z')]));
    expect(parseRemoteHistory(raw)?.entries[0]?.id).toBe('r');
  });

  it('reducer menggabung ke state saat ini: catatan yang selesai saat sinkron tidak tertimpa', () => {
    let state = createInitialState();
    state = { ...state, tryoutHistory: [e('baru-saat-sinkron', '2026-12-07T11:00:00.000Z')] };
    const merged = mergeTryoutHistory(state, [e('dari-drive', '2026-12-06T10:00:00.000Z')]);
    expect(merged.tryoutHistory.map((x) => x.id)).toEqual(['baru-saat-sinkron', 'dari-drive']);
  });
});
