/**
 * Pemeriksa kutipan verifikasi: setiap kutipan kartu harus ada secara verbatim (setelah spasi dirapikan)
 * di berkas sumbernya. Fungsi murni; pembacaan berkas dilakukan pemanggil.
 */
export interface QuoteProblem {
  cardId: string;
  sourceFile: string;
  reason: 'sumber-tidak-ada' | 'kutipan-tidak-ditemukan';
}

/** Membandingkan teks dengan spasi dan tanda kutip lurus/miring dirapikan, agar salinan dari PDF tetap cocok. */
export function normalizeForQuote(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

interface VerifiedCard {
  id: string;
  verification?: { quotes: { sourceFile: string; quote: string }[] };
}

export function checkQuotes(cards: readonly VerifiedCard[], readSource: (file: string) => string | undefined): QuoteProblem[] {
  const problems: QuoteProblem[] = [];
  for (const card of cards) {
    for (const q of card.verification?.quotes ?? []) {
      const raw = readSource(q.sourceFile);
      if (raw === undefined) {
        problems.push({ cardId: card.id, sourceFile: q.sourceFile, reason: 'sumber-tidak-ada' });
        continue;
      }
      if (!normalizeForQuote(raw).includes(normalizeForQuote(q.quote))) {
        problems.push({ cardId: card.id, sourceFile: q.sourceFile, reason: 'kutipan-tidak-ditemukan' });
      }
    }
  }
  return problems;
}
