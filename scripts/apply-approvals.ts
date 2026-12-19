/**
 * Pakai: npx tsx scripts/apply-approvals.ts <cadangan.json>
 * Membaca cadangan JSON dari halaman Profil > Pengaturan (berisi `moderation`), lalu menaikkan status kartu
 * yang ditandai disetujui di Review menjadi `approved` di content/cards. Tidak menyentuh kartu lain.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { applyApprovals } from '../src/content/approvals';
import { CARDS_DIR, readJson } from './content-io';

const backupPath = process.argv[2];
if (!backupPath) {
  console.error('Pakai: npx tsx scripts/apply-approvals.ts <cadangan.json>');
  process.exit(1);
}
const backup = JSON.parse(readFileSync(backupPath, 'utf8')) as { moderation?: Record<string, { approved?: boolean }> };
const moderation = backup.moderation ?? {};

let total = 0;
const all: string[] = [];
for (const file of readdirSync(CARDS_DIR).filter((f) => f.endsWith('.json'))) {
  const path = join(CARDS_DIR, file);
  const cards = readJson(path) as { id: string; status: 'draft' | 'approved' }[];
  const { cards: next, changed } = applyApprovals(cards, moderation);
  if (changed.length > 0) {
    writeFileSync(path, JSON.stringify(next, null, 2) + '\n');
    total += changed.length;
    all.push(...changed);
  }
}
console.log(`Kartu dinaikkan ke approved: ${total}`);
for (const id of all) console.log(`  - ${id}`);
