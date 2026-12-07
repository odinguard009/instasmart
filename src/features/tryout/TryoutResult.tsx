import { TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import { scoreTryout, type TryoutQuestion } from '@/domain/tryout';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const pct = (n: number) => `${Math.round(n * 100)}%`;

interface Props {
  mode: TryoutMode;
  seed: string;
  questions: TryoutQuestion[];
  answers: (number | undefined)[];
  onRestart: () => void;
  onMenu: () => void;
}

export function TryoutResult({ mode, seed, questions, answers, onRestart, onMenu }: Props) {
  const result = scoreTryout(questions, answers);
  return (
    <div className="space-y-4 p-4">
      <section aria-label="Ringkasan hasil" className="space-y-2">
        <h2 className="text-lg font-black">Hasil: {result.totalCorrect} benar dari {result.total}</h2>
        <p className="text-xs text-muted">Paket {TRYOUT_CONFIG.modes[mode].label} · kode soal {seed} · dijawab {result.totalAnswered}</p>
        <ul className="space-y-2">
          {result.sections.map((s) => (
            <li key={s.section} className="rounded-xl border border-line p-3 text-sm">
              <div className="flex justify-between font-bold">
                <span>{s.label}</span>
                <span>{s.points} / {s.maxPoints}{s.section === 'skb' ? ' benar' : ' poin'} ({pct(s.ratio)})</span>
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
              {q.needsVerification && (
                <p className="rounded-lg bg-warn/15 px-2.5 py-1.5 text-xs font-semibold text-warn">Belum diverifikasi: cek sumbernya sebelum dihafal.</p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
