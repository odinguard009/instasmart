import { TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import { PROOF_TEXT } from '@/domain/moderation';
import { scoreTryout, type TryoutQuestion } from '@/domain/tryout';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const pct = (n: number) => `${Math.round(n * 100)}%`;

/** Keadaan tombol simpan nilai ke akun Google (Drive). */
export interface SaveState {
  signedIn: boolean;
  /** Catatan yang belum tersimpan ke akun. */
  pending: number;
  busy: boolean;
  note: string | null;
  error: string | null;
  onSave: () => void;
}

interface Props {
  mode: TryoutMode;
  seed: string;
  questions: TryoutQuestion[];
  answers: (number | undefined)[];
  save: SaveState;
  onRestart: () => void;
  onMenu: () => void;
}

export function TryoutResult({ mode, seed, questions, answers, save, onRestart, onMenu }: Props) {
  const result = scoreTryout(questions, answers);
  return (
    <div className="space-y-4 p-4">
      <section aria-label="Simpan nilai" className="space-y-2 rounded-xl border border-line p-3 text-sm">
        {save.signedIn ? (
          <>
            <p className="font-bold">Simpan nilai ke akun Google</p>
            <p className="text-xs text-muted">{save.pending > 0 ? `${save.pending} hasil belum tersimpan ke akun.` : 'Semua hasil sudah tersimpan ke akun.'}</p>
            <button type="button" onClick={save.onSave} disabled={save.busy} className="min-h-11 w-full rounded-xl bg-brand font-black text-white disabled:opacity-60">
              {save.busy ? 'Menyimpan…' : 'Simpan nilai ke Google Drive'}
            </button>
          </>
        ) : (
          <p className="text-muted">
            <a href="#/masuk" className="font-bold text-brand underline">Masuk untuk menyimpan nilai ke akun</a>, supaya riwayat tidak hilang saat data peramban dihapus.
          </p>
        )}
        {save.note && <p role="status" className="text-emerald-600 dark:text-emerald-400">{save.note}</p>}
        {save.error && <p role="alert" className="text-red-600 dark:text-red-400">{save.error}</p>}
      </section>
      <section aria-label="Ringkasan hasil" className="space-y-2">
        <h2 className="text-lg font-black">Hasil: {result.totalCorrect} benar dari {result.total}</h2>
        <p className="text-xs text-muted">Paket {TRYOUT_CONFIG.modes[mode].label} · kode soal {seed} · dijawab {result.totalAnswered}</p>
        <ul className="space-y-2">
          {result.sections.map((s) => (
            <li key={s.section} className="rounded-xl border border-line p-3 text-sm">
              <div className="flex justify-between font-bold">
                <span>{s.label}</span>
                <span>{s.points} / {s.maxPoints} {s.unit} ({pct(s.ratio)})</span>
              </div>
              {s.passingRatio !== undefined && (
                <p className={`mt-1 text-xs font-semibold ${s.meetsScaledPassing ? 'text-good' : 'text-bad'}`}>
                  {s.meetsScaledPassing ? 'Di atas' : 'Di bawah'} perkiraan ambang batas SKD ({pct(s.passingRatio)} dari skor maksimal).
                </p>
              )}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted">
          Ambang batas diskalakan dari angka resmi formasi umum 2026 (TWK 65/150, TIU 80/175, TKP 166/225). Ini perkiraan kasar untuk
          jumlah soal yang berbeda dari ujian asli, bukan jaminan lolos.
        </p>
      </section>
      <div className="flex gap-2">
        <button type="button" onClick={onRestart} className="h-11 flex-1 rounded-xl bg-brand text-sm font-black text-white">Tryout baru (soal diacak)</button>
        <button type="button" onClick={onMenu} className="h-11 flex-1 rounded-xl bg-raised text-sm font-bold">Ganti paket</button>
      </div>
      <h2 className="text-base font-black">Kunci jawaban dan penjelasan</h2>
      <ol className="space-y-3">
        {questions.map((q, i) => {
          const picked = answers[i];
          const ok = picked !== undefined && (q.scores ? (q.scores[picked] ?? 0) >= 4 : picked === q.answerIndex);
          return (
            <li key={q.id} className="space-y-1.5 rounded-xl border border-line p-3 text-sm">
              <p className="font-semibold">{i + 1}. {q.question}</p>
              <p className={ok ? 'font-semibold text-good' : 'font-semibold text-bad'}>
                Jawabanmu: {picked === undefined ? 'tidak dijawab' : `${LETTERS[picked]}. ${q.options[picked]}${q.scores ? ` (skor ${q.scores[picked]})` : ''}`}
              </p>
              <p><span className="font-bold">Kunci: {LETTERS[q.answerIndex]}.</span> {q.options[q.answerIndex]}</p>
              {q.simple ? (
                <p className="rounded-lg bg-raised p-2"><span className="font-bold">Penjelasan sederhana: </span>{q.simple}</p>
              ) : (
                <p className="text-xs text-muted">Soal cadangan: belum ada penjelasan bahasa bayi, memakai penjelasan standar di bawah.</p>
              )}
              <p className="text-xs text-muted"><span className="font-bold">Rujukan: </span>{q.explanation}</p>
              <p className="text-xs text-muted">Sumber: {q.sourceLabel}</p>
              {q.proof && (
                <p className={q.proof === 'belum' ? 'rounded-lg bg-warn/15 px-2.5 py-1.5 text-xs font-semibold text-warn' : 'text-xs text-muted'}>{PROOF_TEXT[q.proof]}.</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
