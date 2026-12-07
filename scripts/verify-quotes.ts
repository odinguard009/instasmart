/** Memeriksa semua kutipan verifikasi di content/cards terhadap content/sources. Gagal bila ada yang tidak cocok. */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { checkQuotes } from '../src/content/verification';

const root = join(import.meta.dirname, '..', 'content');
const cards = readdirSync(join(root, 'cards'))
  .filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(join(root, 'cards', f), 'utf8')) as { id: string; verification?: { quotes: { sourceFile: string; quote: string }[] } }[]);
const readSource = (file: string) => {
  const path = join(root, 'sources', file);
  return existsSync(path) ? readFileSync(path, 'utf8') : undefined;
};

const problems = checkQuotes(cards, readSource);
const verified = cards.filter((c) => c.verification).length;
console.log(`Kartu terverifikasi AI: ${verified}. Masalah kutipan: ${problems.length}.`);
for (const p of problems) console.log(`  - ${p.cardId}: ${p.sourceFile} (${p.reason})`);
if (problems.length > 0) process.exit(1);
