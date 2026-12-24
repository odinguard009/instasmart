import { describe, expect, it } from 'vitest';
import { bookSchema, checkBookQuotes } from '../src/content/books';
import { library } from '../src/content';
import { practicePool } from '../src/domain/practice';

const books = Object.values(import.meta.glob<unknown>('../content/books/*.json', { eager: true, import: 'default' })).map((raw) => bookSchema.parse(raw));
const sources = import.meta.glob<string>('../content/sources/*.md', { eager: true, query: '?raw', import: 'default' });
const read = (file: string) => sources[`../content/sources/${file}`];
const headings = Object.values(import.meta.glob<Record<string, { pasal: string; judul: string }[]>>('../content/sources/judul-bagian.json', { eager: true, import: 'default' }))[0] ?? {};
const number = (pasal: string) => Number.parseInt(pasal, 10);

describe('Buku', () => {
  it('setiap kutipan ada di sumbernya, di bawah pasal yang disebut', () => {
    expect(checkBookQuotes(books, read)).toEqual([]);
  });

  it('kutipan di bawah pasal yang salah ditolak', () => {
    const book = structuredClone(books.find((b) => b.id === 'kuhp-1'));
    const point = book?.bab[0]?.pokok[0];
    if (!book || !point) throw new Error('buku kuhp-1 kosong');
    point.pasal = '2';
    expect(checkBookQuotes([book], read)).toHaveLength(1);
  });

  it('rentang pasal bab bersambung tanpa celah dalam satu buku', () => {
    for (const book of books) {
      const ranged = book.bab.filter((c) => c.dari);
      ranged.slice(1).forEach((chapter, i) => {
        const gap = number(chapter.dari ?? '') - number(ranged[i]?.sampai ?? '');
        expect(gap, chapter.id).toBeGreaterThanOrEqual(0);
        expect(gap, chapter.id).toBeLessThanOrEqual(1);
      });
    }
  });

  it('tiap bab punya status berlaku beserta dasarnya', () => {
    for (const chapter of books.flatMap((b) => b.bab)) {
      expect(chapter.status, chapter.id).toBeTruthy();
      // Bab doktrin (tanpa rentang pasal) tidak punya "status berlaku" peraturan.
      if (chapter.dari) expect(chapter.dasarStatus, chapter.id).toBeDefined();
    }
  });

  it('setiap Bagian dan Paragraf dalam bab punya setidaknya satu pokok', () => {
    for (const book of books) {
      const list = headings[book.sumber ?? ''] ?? [];
      for (const chapter of book.bab) {
        if (!chapter.dari) continue;
        const inside = list.filter((h) => number(h.pasal) >= number(chapter.dari ?? '') && number(h.pasal) <= number(chapter.sampai ?? ''));
        inside.forEach((heading, i) => {
          const end = inside[i + 1] ? number(inside[i + 1]?.pasal ?? '') - 1 : number(chapter.sampai ?? '');
          const covered = chapter.pokok.some((p) => number(p.pasal ?? '') >= number(heading.pasal) && number(p.pasal ?? '') <= Math.max(end, number(heading.pasal)));
          expect(covered, `${chapter.id}: ${heading.judul} (Pasal ${heading.pasal}-${end})`).toBe(true);
        });
      }
    }
  });

  it('tiap bab punya soal yang benar-benar tampil di latihan', () => {
    for (const chapter of books.flatMap((b) => b.bab)) {
      const ids = new Set(chapter.latihan);
      const pool = practicePool(library.cards.filter((c) => ids.has(c.id)), {});
      const articles = number(chapter.sampai ?? '') - number(chapter.dari ?? '') + 1;
      expect(pool.length, chapter.id).toBeGreaterThanOrEqual(articles <= 10 ? 1 : 3);
    }
  });

  it('tiap bab punya isi dan soal latihan yang terbukti', () => {
    for (const chapter of books.flatMap((b) => b.bab)) {
      expect(chapter.ringkasan, chapter.id).not.toBe('');
      expect(chapter.pokok.length, chapter.id).toBeGreaterThan(0);
      expect(chapter.latihan.length, chapter.id).toBeGreaterThan(0);
      for (const id of chapter.latihan) {
        const card = library.cardById.get(id);
        expect(card?.type, id).toBe('quiz');
        expect(card?.verification ?? card?.doctrine, id).toBeDefined();
      }
    }
  });
});
