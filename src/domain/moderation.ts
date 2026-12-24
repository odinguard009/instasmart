/** Status verifikasi efektif = status di file konten + tindakan pengguna (setujui / lapor) yang disimpan lokal. */
import type { Card } from '@/content/schema';
import type { ModerationMap } from '@/state/schema';

export type EffectiveStatus = 'draft' | 'approved' | 'reported';

export function effectiveStatus(card: Card, moderation: ModerationMap): EffectiveStatus {
  const local = moderation[card.id];
  if (local?.reportedAt) return 'reported';
  if (local?.approved === true || (card.status === 'approved' && local?.approved !== false)) return 'approved';
  return 'draft';
}

/**
 * Seberapa bisa isi kartu dipercaya. `status` di konten selalu `draft`, jadi tingkat ini diturunkan dari `verification`.
 * - `manusia`: disetujui pengguna
 * - `ai`: kunci dicocokkan dengan teks sumber oleh AI, belum ditinjau ahli
 * - `doktrin`: kunci dicocokkan dengan kutipan buku ajar/artikel (pendapat penulis, bukan peraturan)
 * - `latihan`: soal latihan yang tidak punya dasar hukum untuk dikutip (TIU, psikotes, TOEFL, TKP)
 * - `belum`: belum terbukti
 */
export type ProofLevel = 'manusia' | 'ai' | 'doktrin' | 'latihan' | 'belum';

const PRACTICE_TOPICS: ReadonlySet<string> = new Set(['tiu', 'psikotes', 'toefl', 'tkp']);

export function proofLevel(card: Card, moderation: ModerationMap = {}): ProofLevel {
  if (effectiveStatus(card, moderation) === 'approved') return 'manusia';
  if (card.verification) return 'ai';
  if (card.doctrine) return 'doktrin';
  return PRACTICE_TOPICS.has(card.topicId) ? 'latihan' : 'belum';
}

export const PROOF_TEXT: Record<ProofLevel, string> = {
  manusia: 'Sudah kamu verifikasi',
  ai: 'Dicocokkan dengan teks sumber oleh AI (belum ditinjau ahli)',
  doktrin: 'Doktrin: dicocokkan dengan buku ajar/artikel oleh AI (pendapat penulis, belum ditinjau ahli)',
  latihan: 'Soal latihan: kunci tidak dicocokkan dengan sumber resmi',
  belum: 'Belum terbukti: cek sumbernya sebelum dihafal',
};

/** Kartu yang boleh muncul: yang dilaporkan salah selalu disembunyikan; yang belum terbukti ikut pengaturan pengguna. */
export function eligibleCards(cards: readonly Card[], moderation: ModerationMap, showUnverified: boolean): Card[] {
  return cards.filter((card) => {
    const status = effectiveStatus(card, moderation);
    return status !== 'reported' && (showUnverified || proofLevel(card, moderation) !== 'belum');
  });
}
