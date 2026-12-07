import { describe, expect, it } from 'vitest';
import { generateFigural } from '@/domain/figuralGenerator';
import { createRng } from '@/lib/rng';

describe('figural deskriptif', () => {
  it('kunci unik, berbeda dari pengecoh, dan penjelasan memuat kunci yang sama', () => {
    for (let i = 0; i < 300; i++) {
      const q = generateFigural(createRng(`fig-${i}`));
      expect(new Set([q.correct, ...q.wrongs]).size).toBe(4);
      expect(q.explanation).toContain(`lalu ${q.correct}`);
    }
  });
});
