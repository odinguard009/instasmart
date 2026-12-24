import { describe, expect, it } from 'vitest';
import { KISI_SKB, butirKartu, jatahButir } from '../src/config/kisiSkb';
import { TRYOUT_CONFIG } from '../src/config/tryout';
import { library } from '../src/content';
import { usableSkb } from '../src/domain/tryout';

describe('cakupan prediksi materi SKB', () => {
  const hukum = new Set(library.topics.filter((t) => t.group === TRYOUT_CONFIG.skbGroup).map((t) => t.id));
  const jumlah = new Map<string, number>();
  for (const c of usableSkb(library.cards.filter((k) => hukum.has(k.topicId)))) for (const b of butirKartu(c)) jumlah.set(b, (jumlah.get(b) ?? 0) + 1);
  const jatah = jatahButir(100);

  it.each(KISI_SKB.map((b) => [b.id, b.peluang] as const))('butir %s (%s) punya cukup soal terbukti', (id, peluang) => {
    const n = jumlah.get(id) ?? 0;
    expect(n).toBeGreaterThanOrEqual(peluang === 'tinggi' ? 10 : 8);
    expect(n).toBeGreaterThanOrEqual(3 * (jatah.get(id) ?? 0));
  });
});
