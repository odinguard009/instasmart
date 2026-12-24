/** Latihan per bab buku atau per topik: maksimal 20 soal acak yang kuncinya terbukti. */
import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CardView } from '@/cards/CardView';
import { SubPageHeader } from '@/components/SubPageHeader';
import { library } from '@/content';
import { PRACTICE_SIZE, practicePool } from '@/domain/practice';
import { createRng, shuffle } from '@/lib/rng';
import { useStore } from '@/state/store';
import { chapterById } from './data';

export function PracticePage() {
  const { kind = '', id = '' } = useParams();
  const moderation = useStore((s) => s.moderation);
  const [round, setRound] = useState(() => Date.now());
  const chapter = kind === 'bab' ? chapterById.get(id)?.chapter : undefined;
  const title = chapter ? `Latihan Bab ${chapter.no}` : `Latihan ${library.topicById.get(id)?.shortName ?? ''}`;
  const pool = useMemo(() => {
    const ids = chapter ? new Set(chapter.latihan) : undefined;
    return practicePool(
      library.cards.filter((card) => (ids ? ids.has(card.id) : card.topicId === id)),
      moderation,
    );
  }, [chapter, id, moderation]);
  const picked = useMemo(() => shuffle(pool, createRng(`latihan:${round}`)).slice(0, PRACTICE_SIZE), [pool, round]);

  return (
    <div>
      <SubPageHeader title={title} fallback={chapter ? `/buku/${id}` : '/jelajah'} />
      <p className="p-3 text-xs text-muted" role="status">
        {picked.length === 0 ? 'Belum ada soal yang terbukti untuk bagian ini.' : `${picked.length} soal dari ${pool.length} yang tersedia.`}
      </p>
      {picked.map((card) => (
        <CardView key={`${card.id}-${round}`} card={card} round={round} />
      ))}
      {pool.length > 0 && (
        <button
          type="button"
          onClick={() => {
            setRound(Date.now());
            document.querySelector('main')?.scrollTo({ top: 0 });
          }}
          className="m-4 h-12 w-[calc(100%-2rem)] rounded-xl bg-ink font-bold text-bg"
        >
          Acak soal lagi
        </button>
      )}
    </div>
  );
}
