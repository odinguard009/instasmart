import { Link } from 'react-router-dom';
import { SubPageHeader } from '@/components/SubPageHeader';
import { books } from './data';

export function BooksPage() {
  return (
    <div>
      <SubPageHeader title="Buku" fallback="/" />
      <div className="space-y-3 p-4">
        <p className="rounded-xl bg-warn/15 p-3 text-xs text-warn">Rangkuman ditulis AI dan belum ditinjau ahli. Kutipan pasal dicocokkan otomatis dengan teks sumber; baca kutipannya untuk bunyi aslinya.</p>
        {books.map((book) => (
          <details key={book.id} className="rounded-xl border border-line">
            <summary className="min-h-11 cursor-pointer p-3 font-bold">{book.judul}</summary>
            <p className="px-3 pb-2 text-xs text-muted">{book.catatan}</p>
            <ul>
              {book.bab.map((chapter) => (
                <li key={chapter.id} className="border-t border-line">
                  <Link to={`/buku/${chapter.id}`} className="block min-h-11 p-3 text-sm">
                    <span className="font-bold">Bab {chapter.no}</span> {chapter.judul}
                    {chapter.dari && (
                      <span className="block text-xs text-muted">
                        Pasal {chapter.dari}
                        {chapter.sampai !== chapter.dari && `–${chapter.sampai}`}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
