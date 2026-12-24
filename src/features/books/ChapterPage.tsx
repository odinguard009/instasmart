import { Link, useParams } from 'react-router-dom';
import { SubPageHeader } from '@/components/SubPageHeader';
import { chapterById } from './data';

export function ChapterPage() {
  const { id = '' } = useParams();
  const found = chapterById.get(id);
  if (!found) {
    return (
      <div>
        <SubPageHeader title="Buku" fallback="/buku" />
        <p className="p-8 text-center text-sm text-muted">Bab tidak ditemukan.</p>
      </div>
    );
  }
  const { book, chapter } = found;
  const i = book.bab.indexOf(chapter);
  const next = book.bab[i + 1];
  return (
    <div>
      <SubPageHeader title={`Bab ${chapter.no}`} fallback="/buku" />
      <article className="space-y-3 p-4 text-sm leading-relaxed">
        <p className="text-xs text-muted">{book.judul}</p>
        <h2 className="text-lg font-black">{chapter.judul}</h2>
        {chapter.status && (
          <p className="rounded-xl bg-raised p-3 text-xs">
            <span className="font-bold">Status berlaku: </span>
            {chapter.status}
            {chapter.dasarStatus && (
              <span className="mt-1 block text-muted">
                Dasar, Pasal {chapter.dasarStatus.pasal}: “{chapter.dasarStatus.kutipan}”
              </span>
            )}
          </p>
        )}
        <p>{chapter.ringkasan}</p>
        {chapter.pokok.map((point, n) => (
          <section key={n} className="space-y-1.5 rounded-xl border border-line p-3">
            {point.pasal && <h3 className="font-bold">Pasal {point.pasal}</h3>}
            <p>{point.teks}</p>
            {point.kutipan ? (
              <blockquote className="border-l-2 border-brand pl-3 text-xs text-muted">{point.kutipan}</blockquote>
            ) : (
              <p className="text-xs text-warn">Doktrin (belum dicocokkan dengan teks sumber): {point.rujukan}</p>
            )}
          </section>
        ))}
        {chapter.contoh && (
          <p className="rounded-xl bg-raised p-3">
            <span className="font-bold">Contoh (karangan AI): </span>
            {chapter.contoh}
          </p>
        )}
        {chapter.latihan.length > 0 && (
          <Link to={`/latihan/bab/${chapter.id}`} className="flex h-12 items-center justify-center rounded-xl bg-brand font-black text-white">
            Latihan bab ini ({chapter.latihan.length} soal)
          </Link>
        )}
        {next && (
          <Link to={`/buku/${next.id}`} className="flex h-11 items-center justify-center rounded-xl bg-raised font-bold">
            Bab berikutnya: {next.no}
          </Link>
        )}
      </article>
    </div>
  );
}
