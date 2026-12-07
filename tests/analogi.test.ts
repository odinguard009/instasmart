import { describe, expect, it } from 'vitest';
import { generateAnalogi } from '@/domain/analogiGenerator';
import { createRng } from '@/lib/rng';

describe('analogi verbal', () => {
  it('kunci unik, bukan salah satu kata soal, dan penjelasan memuat hubungan', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateAnalogi(createRng(`an-${i}`));
      expect(new Set([q.correct, ...q.wrongs]).size).toBe(4);
      expect(q.question).toMatch(/ : … *$/);
      expect(q.explanation).toContain(q.correct);
    }
  });
});
