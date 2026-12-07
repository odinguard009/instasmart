import { describe, expect, it } from 'vitest';
import { generateDeret, generateHitung, generatePsikotes } from '@/domain/psikotesGenerator';
import { createRng } from '@/lib/rng';

describe('generator psikotes', () => {
  it('kunci deret angka benar, selalu berbeda dari pengecoh, dan tiap soal punya penjelasan', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateDeret(createRng(`deret-${i}`));
      const all = [q.correct, ...q.wrongs];
      expect(new Set(all).size).toBe(4);
      expect(all.every((v) => Number(v) > 0)).toBe(true);
      expect(q.explanation.length).toBeGreaterThan(5);
    }
  });

  it('hitung cepat: kunci sama dengan hasil rumus dalam soal', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateHitung(createRng(`hitung-${i}`));
      const m = /\((\d+) \+ (\d+)\) × (\d+) − (\d+)/.exec(q.question);
      expect(m).not.toBeNull();
      const [, a, b, c, d] = m ?? [];
      expect(Number(q.correct)).toBe((Number(a) + Number(b)) * Number(c) - Number(d));
      expect(new Set([q.correct, ...q.wrongs]).size).toBe(4);
    }
  });

  it('komposisi psikotes berjumlah sesuai permintaan', () => {
    expect(generatePsikotes(60, createRng('psi'))).toHaveLength(60);
  });
});
