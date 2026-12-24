import type { Book } from '@/content/books';

// Dimuat bersama halaman Buku saja (rute lazy), supaya Beranda tidak ikut berat.
const files = import.meta.glob<Book>('../../../content/books/*.json', { eager: true, import: 'default' });

export const books: Book[] = Object.values(files).sort((a, b) => a.urut - b.urut);
export const chapterById = new Map(books.flatMap((book) => book.bab.map((chapter) => [chapter.id, { book, chapter }] as const)));
