import { describe, expect, it } from 'vitest';
import { applyApprovals } from '@/content/approvals';

describe('applyApprovals', () => {
  it('menaikkan draft yang disetujui pemilik menjadi approved', () => {
    const cards = [
      { id: 'a', status: 'draft' as const },
      { id: 'b', status: 'draft' as const },
    ];
    const { cards: out, changed } = applyApprovals(cards, { a: { approved: true } });
    expect(out.map((c) => c.status)).toEqual(['approved', 'draft']);
    expect(changed).toEqual(['a']);
  });

  it('tidak mengubah kartu yang approved: false, tanpa entri, atau sudah approved', () => {
    const cards = [
      { id: 'a', status: 'draft' as const },
      { id: 'b', status: 'draft' as const },
      { id: 'c', status: 'approved' as const },
    ];
    const { cards: out, changed } = applyApprovals(cards, { a: { approved: false }, c: { approved: true } });
    expect(out.map((c) => c.status)).toEqual(['draft', 'draft', 'approved']);
    expect(changed).toEqual([]);
  });

  it('tidak mengubah objek masukan', () => {
    const cards = [{ id: 'a', status: 'draft' as const }];
    applyApprovals(cards, { a: { approved: true } });
    expect(cards[0]?.status).toBe('draft');
  });
});
