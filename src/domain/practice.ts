import type { Card } from '@/content/schema';
import { eligibleCards } from '@/domain/moderation';

export const PRACTICE_SIZE = 20;

/** Bahan latihan: kuis yang kuncinya terbukti (atau latihan TIU/TKP dkk. yang memang tanpa sumber). */
export function practicePool(cards: readonly Card[], moderation: Parameters<typeof eligibleCards>[1]): Card[] {
  return eligibleCards(
    cards.filter((card) => card.type === 'quiz'),
    moderation,
    false,
  );
}
