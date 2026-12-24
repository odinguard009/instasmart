/** Memeriksa semua kutipan verifikasi di content/cards terhadap content/sources. Gagal bila ada yang tidak cocok. */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { checkQuotes } from '../src/content/verification';
import { bookSchema, checkBookQuotes } from '../src/content/books';

const root = join(import.meta.dirname, '..', 'content');
interface Raw {
  id: string;
  type?: string;
  options?: string[];
  answerIndex?: number;
  verification?: { quotes: { sourceFile: string; quote: string }[] };
  doctrine?: { quotes: { sourceFile: string; quote: string }[] };
}
const cards = readdirSync(join(root, 'cards'))
  .filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(join(root, 'cards', f), 'utf8')) as Raw[])
  .map((c) => ({
    id: c.id,
    verification: c.verification,
    doctrine: c.doctrine,
    keyText: c.type === 'quiz' && c.options && c.answerIndex !== undefined ? c.options[c.answerIndex] : undefined,
  }));
const readSource = (file: string) => {
  const path = join(root, 'sources', file);
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined;
};

const doctrine = cards.filter((c) => c.doctrine);
const problems = [...checkQuotes(cards, readSource), ...checkQuotes(doctrine.map((c) => ({ ...c, verification: c.doctrine })), readSource)];
const verified = cards.filter((c) => c.verification).length;
console.log(`Kartu terverifikasi AI: ${verified}; doktrin: ${doctrine.length}. Masalah kutipan: ${problems.length}.`);
for (const p of problems) console.log(`  - ${p.cardId}: ${p.sourceFile} (${p.reason})`);
const booksDir = join(root, 'books');
const books = existsSync(booksDir) ? readdirSync(booksDir).map((f) => bookSchema.parse(JSON.parse(readFileSync(join(booksDir, f), 'utf8')))) : [];
const bookProblems = checkBookQuotes(books, readSource);
console.log(`Kutipan buku: ${books.flatMap((b) => b.bab).flatMap((c) => c.pokok).filter((p) => p.kutipan).length}. Masalah: ${bookProblems.length}.`);
for (const p of bookProblems) console.log(`  - ${p}`);
if (problems.length > 0 || bookProblems.length > 0) process.exit(1);
