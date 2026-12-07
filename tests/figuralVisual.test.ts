import { describe, expect, it } from 'vitest';
import { describeFigur, generateFiguralVisual } from '@/domain/figuralVisual';
import { createRng } from '@/lib/rng';

describe('figural bergambar (data)', () => {
  it('tepat satu pilihan benar; pilihan lain berbeda dan tidak identik dengan kunci', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateFiguralVisual(createRng(`fv-${i}`));
      const correct = q.options[q.answerIndex];
      expect(correct).toBeDefined();
      const same = q.options.filter((o) => o.sisi === correct?.sisi && o.isi === correct?.isi);
      expect(same).toHaveLength(1);
      expect(new Set(q.options.map(describeFigur)).size).toBe(4);
    }
  });

  it('kunci mengikuti pola: sisi = sisi terakhir + 1, warna = warna figur pertama', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateFiguralVisual(createRng(`pola-${i}`));
      const last = q.stem[3];
      const correct = q.options[q.answerIndex];
      expect(correct?.sisi).toBe((last?.sisi ?? 0) + 1);
      expect(correct?.isi).toBe(q.stem[0]?.isi);
      expect(q.stem.every((f) => f.sisi >= 3 && f.sisi <= 8)).toBe(true);
    }
  });
});
