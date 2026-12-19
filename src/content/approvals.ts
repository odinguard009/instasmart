/**
 * Menerapkan persetujuan dari halaman Review (cadangan JSON) ke status kartu di content/cards.
 * Hanya kartu draft yang ditandai `approved: true` oleh pemilik yang berubah; fungsi ini murni.
 */
export interface ApprovalCard {
  id: string;
  status: 'draft' | 'approved';
}

export interface ApprovalResult<T extends ApprovalCard> {
  cards: T[];
  /** Id kartu yang statusnya berubah dari draft menjadi approved. */
  changed: string[];
}

export function applyApprovals<T extends ApprovalCard>(
  cards: readonly T[],
  moderation: Readonly<Record<string, { approved?: boolean } | undefined>>,
): ApprovalResult<T> {
  const changed: string[] = [];
  const next = cards.map((card) => {
    if (card.status === 'draft' && moderation[card.id]?.approved === true) {
      changed.push(card.id);
      return { ...card, status: 'approved' as const };
    }
    return card;
  });
  return { cards: next, changed };
}
