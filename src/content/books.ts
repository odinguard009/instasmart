/** Halaman "Buku": pembahasan per bab. Berkas di content/books/*.json; tiap berkas satu buku. */
import { z } from 'zod';
import { normalizeForQuote } from './verification';

const pokok = z
  .strictObject({
    pasal: z.string().optional(),
    /** Berkas sumber bila berbeda dari sumber buku (mis. pasal yang diubah UU lain). */
    sumber: z.string().optional(),
    /** Rangkuman bahasa sederhana (ditulis AI). */
    teks: z.string().min(1).max(600),
    /** Kutipan verbatim dari berkas sumber; dicek mesin. */
    kutipan: z.string().min(25).max(900).optional(),
    /** Buku/artikel asal kutipan bila kutipannya bukan bunyi pasal (doktrin). */
    sitasi: z.string().max(200).optional(),
    /** Dasar untuk materi yang tidak berupa bunyi pasal (doktrin). */
    rujukan: z.string().max(300).optional(),
  })
  .refine((p) => Boolean(p.kutipan) !== Boolean(p.rujukan), 'isi tepat satu: kutipan atau rujukan');

const bab = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  no: z.string(),
  judul: z.string(),
  dari: z.string().optional(),
  sampai: z.string().optional(),
  /** Status berlaku bab ini. */
  status: z.string().max(700).optional(),
  /** Bunyi pasal yang mendasari status; dicek mesin seperti kutipan lain. */
  dasarStatus: z
    .array(z.strictObject({ sumber: z.string(), label: z.string(), pasal: z.string().optional(), kutipan: z.string().min(25).max(900) }))
    .optional(),
  ringkasan: z.string().max(1500),
  pokok: z.array(pokok),
  contoh: z.string().max(900).optional(),
  latihan: z.array(z.string()),
});

export const bookSchema = z.strictObject({
  id: z.string(),
  kitab: z.string(),
  urut: z.number(),
  judul: z.string(),
  catatan: z.string().max(900),
  sumber: z.string().optional(),
  bab: z.array(bab).min(1),
});

export type Book = z.infer<typeof bookSchema>;
export type Chapter = Book['bab'][number];

/** Potongan teks berkas sumber milik satu pasal (dari "## Pasal N" sampai pasal berikutnya). */
export function articleText(source: string, pasal: string): string | undefined {
  return source.split(/^## Pasal /m).find((part) => part.startsWith(`${pasal}\n`))?.slice(pasal.length);
}

/** Kutipan buku harus ada verbatim, dan di bawah nomor pasal yang disebut bila sumbernya disusun per pasal. */
export function checkBookQuotes(books: readonly Book[], readSource: (file: string) => string | undefined): string[] {
  const problems: string[] = [];
  for (const book of books) {
    for (const chapter of book.bab) {
      for (const point of [...chapter.pokok, ...(chapter.dasarStatus ?? [])]) {
        if (!point.kutipan) continue;
        const file = point.sumber ?? book.sumber;
        const source = file ? readSource(file) : undefined;
        const text = source && point.pasal ? articleText(source, point.pasal) : source;
        if (!text || !normalizeForQuote(text).includes(normalizeForQuote(point.kutipan))) problems.push(`${chapter.id} Pasal ${point.pasal ?? '-'}`);
      }
    }
  }
  return problems;
}
