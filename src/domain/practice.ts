import { TRYOUT_CONFIG } from '@/config/tryout';
import type { Card } from '@/content/schema';
import { eligibleCards } from '@/domain/moderation';

export const PRACTICE_SIZE = 20;

/** Pengecoh tempelan atau peraturan lama: saringan yang sama dengan Tryout. */
function flawed(card: Card): boolean {
  if (card.type !== 'quiz') return true;
  if (TRYOUT_CONFIG.excludedWording.test([card.question, ...card.options, card.explanation].join(' '))) return true;
  return card.options.some((option, i) => i !== card.answerIndex && TRYOUT_CONFIG.fillerTail.test(option));
}

/** Bahan latihan: kuis yang kuncinya terbukti (atau latihan TIU/TKP dkk. yang memang tanpa sumber). */
export function practicePool(cards: readonly Card[], moderation: Parameters<typeof eligibleCards>[1]): Card[] {
  return eligibleCards(
    cards.filter((card) => !flawed(card)),
    moderation,
    false,
  );
}
