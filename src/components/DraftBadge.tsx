import type { Card } from '@/content/schema';
import { PROOF_TEXT, proofLevel } from '@/domain/moderation';
import { useStore } from '@/state/store';
import { Icon } from './Icon';

/** Lencana tingkat bukti. Kartu yang belum terbukti SELALU menampilkan peringatan; jangan disembunyikan. */
export function DraftBadge({ card }: { card: Card }) {
  const level = useStore((s) => proofLevel(card, s.moderation));
  if (level === 'doktrin') {
    return (
      <p className="flex items-start gap-1.5 text-xs font-semibold text-muted">
        <Icon name="shield" className="mt-px h-3.5 w-3.5 shrink-0" />
        <span>
          {PROOF_TEXT.doktrin}. Sumber: {card.doctrine?.standard}.
        </span>
      </p>
    );
  }
  if (level !== 'belum') {
    return (
      <p className={`flex items-center gap-1.5 text-xs font-semibold ${level === 'latihan' ? 'text-muted' : 'text-good'}`}>
        <Icon name={level === 'latihan' ? 'shield' : 'check'} className="h-3.5 w-3.5 shrink-0" /> {PROOF_TEXT[level]}
      </p>
    );
  }
  return (
    <p className="flex items-start gap-1.5 rounded-lg bg-warn/15 px-2.5 py-1.5 text-xs font-semibold text-warn">
      <Icon name="shield" className="mt-px h-3.5 w-3.5 shrink-0" />
      <span>
        {PROOF_TEXT.belum}.{card.needsVerification && ' Pembuat kartu ragu pada detail/versi peraturan di kartu ini.'}
      </span>
    </p>
  );
}
