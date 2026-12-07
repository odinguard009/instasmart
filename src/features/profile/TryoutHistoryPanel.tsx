/** Riwayat skor tryout di perangkat ini. Hanya membandingkan mode yang sama; angka SKD ditandai perkiraan. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SECTION_LABEL, TRYOUT_CONFIG, TRYOUT_MODES, type TryoutMode } from '@/config/tryout';
import { skdEstimate, summarizeMode } from '@/domain/tryoutHistory';
import { useStore } from '@/state/store';
import type { TryoutEntry } from '@/state/schema';

const MODE_LABEL: Record<TryoutMode, string> = Object.fromEntries(
  TRYOUT_MODES.map((m) => [m, TRYOUT_CONFIG.modes[m].label]),
) as Record<TryoutMode, string>;

const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

/** Angka utama satu catatan: perkiraan SKD bila ada, selain itu jumlah benar. */
function headline(e: TryoutEntry): string {
  const est = skdEstimate(e);
  return est !== undefined ? `≈ ${est} / 550 (perkiraan)` : `${e.correct} / ${e.total} benar`;
}

function Row({ entry }: { entry: TryoutEntry }) {
  return (
    <li className="rounded-xl border border-line p-3 text-sm">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-bold">{headline(entry)}</span>
        <span className="text-xs text-muted">{dateFmt.format(new Date(entry.at))}</span>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {entry.sections.map((s) => (
          <li key={s.section}>
            {SECTION_LABEL[s.section]}: {s.unit === 'poin' ? `${s.points}/${s.maxPoints} poin` : `${s.correct}/${s.total} benar`}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function TryoutHistoryPanel() {
  const history = useStore((s) => s.tryoutHistory);
  const modes = TRYOUT_MODES.filter((m) => history.some((e) => e.mode === m));
  const [picked, setPicked] = useState<TryoutMode | null>(null);
  const mode = picked && modes.includes(picked) ? picked : modes[0];

  if (history.length === 0 || mode === undefined) {
    return (
      <div className="space-y-3 px-4 py-10 text-center text-sm text-muted">
        <p>Belum ada riwayat. Selesaikan satu tryout, nilainya akan dicatat di sini.</p>
        <Link to="/tryout" className="inline-grid h-11 place-items-center rounded-xl bg-brand px-5 font-black text-white">
          Mulai tryout
        </Link>
      </div>
    );
  }

  const summary = summarizeMode(history, mode);
  const list = history.filter((e) => e.mode === mode).slice(0, 20);
  const latestEst = summary.latest ? skdEstimate(summary.latest) : undefined;

  return (
    <div className="space-y-4 px-4 py-4">
      <div role="radiogroup" aria-label="Mode tryout" className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={m === mode}
            onClick={() => setPicked(m)}
            className={`min-h-11 rounded-full px-3 text-xs font-bold ${m === mode ? 'bg-brand text-white' : 'bg-raised'}`}
          >
            {MODE_LABEL[m]}
          </button>
        ))}
      </div>

      <section aria-label="Ringkasan mode" className="grid grid-cols-2 gap-2 text-sm">
        <div className="rounded-xl bg-raised p-3">
          <p className="text-xs text-muted">Terakhir</p>
          <p className="font-black">{summary.latest ? headline(summary.latest) : '–'}</p>
        </div>
        <div className="rounded-xl bg-raised p-3">
          <p className="text-xs text-muted">Terbaik ({summary.count} tryout)</p>
          <p className="font-black">{summary.best ? headline(summary.best) : '–'}</p>
        </div>
      </section>

      {mode !== 'toefl' && mode !== 'psikotes' && mode !== 'skb' && (
        <p className="text-xs text-muted">
          Target pribadi: total SKD {TRYOUT_CONFIG.skdTarget}.{' '}
          {latestEst !== undefined && latestEst >= TRYOUT_CONFIG.skdTarget ? 'Catatan terakhir sudah mencapai target.' : 'Catatan terakhir belum mencapai target.'}{' '}
          Angka perkiraan, bukan skor resmi.
        </p>
      )}

      <ul className="space-y-2" aria-label={`Riwayat ${MODE_LABEL[mode]}`}>
        {list.map((e) => (
          <Row key={e.id + e.at} entry={e} />
        ))}
      </ul>
      <p className="text-xs text-muted">Riwayat hanya ada di perangkat ini. Untuk memindahkannya ke perangkat lain, pakai Pengaturan → Cadangan progres.</p>
    </div>
  );
}
