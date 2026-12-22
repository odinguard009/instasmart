/**
 * Pemeriksa kutipan verifikasi: setiap kutipan kartu harus ada secara verbatim (setelah spasi dirapikan)
 * di berkas sumbernya. Fungsi murni; pembacaan berkas dilakukan pemanggil.
 */
export interface QuoteProblem {
  cardId: string;
  sourceFile: string;
  reason: 'sumber-tidak-ada' | 'kutipan-tidak-ditemukan' | 'kutipan-terlalu-pendek' | 'kunci-tidak-di-kutipan';
}

/** Membandingkan teks dengan spasi dan tanda kutip lurus/miring dirapikan, agar salinan dari PDF tetap cocok. */
export function normalizeForQuote(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Kutipan minimal sepanjang ini; kutipan pendek seperti "Hak Milik" tidak membuktikan apa-apa. */
export const MIN_QUOTE_CHARS = 25;
/** Bagian kata kunci (≥3 huruf) yang harus muncul di kutipan. */
export const MIN_KEY_OVERLAP = 0.6;

/**
 * Nama lembaga dan singkatan resminya dipetakan ke satu token. Dicocokkan sebagai frasa utuh, dan yang
 * panjang lebih dulu, agar DPR, DPD, dan DPRD tidak saling lolos.
 */
const ALIASES: readonly [RegExp, string][] = [
  [/\b(dewan perwakilan rakyat daerah|dprd)\b/g, 'dprd'],
  [/\b(dewan perwakilan daerah|dpd)\b/g, 'dpd'],
  [/\b(dewan perwakilan rakyat|dpr)\b/g, 'dpr'],
  [/\b(majelis permusyawaratan rakyat|mpr)\b/g, 'mpr'],
  [/\b(badan pemeriksa keuangan|bpk)\b/g, 'bpk'],
  [/\b(komisi pemilihan umum|kpu)\b/g, 'kpu'],
  [/\b(mahkamah agung|ma)\b/g, 'mahkamahagung'],
  [/\b(mahkamah konstitusi|mk)\b/g, 'mahkamahkonstitusi'],
  [/\b(komisi yudisial|ky)\b/g, 'komisiyudisial'],
];

function words(text: string): string[] {
  // Token alias ditambahkan, kata aslinya tetap dihitung.
  let rest = normalizeForQuote(text).toLowerCase();
  const out = rest.match(/[a-z0-9]{3,}/g) ?? [];
  for (const [re, token] of ALIASES) {
    if (rest.search(re) >= 0) out.push(token);
    rest = rest.replace(re, ' ');
  }
  return out;
}

export function keyOverlap(key: string, quote: string): number {
  const kw = [...new Set(words(key))];
  if (kw.length === 0) return 1;
  const qw = new Set(words(quote));
  return kw.filter((w) => qw.has(w)).length / kw.length;
}

interface VerifiedCard {
  id: string;
  /** Teks kunci jawaban (kartu kuis); dicek terhadap kutipan. */
  keyText?: string;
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
      if (normalizeForQuote(q.quote).length < MIN_QUOTE_CHARS) {
        problems.push({ cardId: card.id, sourceFile: q.sourceFile, reason: 'kutipan-terlalu-pendek' });
        continue;
      }
      if (!normalizeForQuote(raw).includes(normalizeForQuote(q.quote))) {
        problems.push({ cardId: card.id, sourceFile: q.sourceFile, reason: 'kutipan-tidak-ditemukan' });
        continue;
      }
      if (card.keyText !== undefined && keyOverlap(card.keyText, q.quote) < MIN_KEY_OVERLAP) {
        problems.push({ cardId: card.id, sourceFile: q.sourceFile, reason: 'kunci-tidak-di-kutipan' });
      }
    }
  }
  return problems;
}
