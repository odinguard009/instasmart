import { useEffect, useLayoutEffect, useState } from 'react';
import { SECTION_LABEL } from '@/config/tryout';
import type { TryoutQuestion } from '@/domain/tryout';
import { describeFigur } from '@/domain/figuralVisual';
import { FigureSvg } from './FigureSvg';
import { choiceFromKey } from './answerKeys';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function useElapsedSeconds(enabled: boolean): number {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [enabled]);
  return seconds;
}

function clock(totalSeconds: number, minutes: number): string {
  const remaining = minutes * 60 - totalSeconds;
  const abs = Math.abs(remaining);
  const mm = String(Math.floor(abs / 60)).padStart(2, '0');
  const ss = String(abs % 60).padStart(2, '0');
  return `${remaining < 0 ? '+' : ''}${mm}:${ss}`;
}

interface Props {
  questions: TryoutQuestion[];
  timer: boolean;
  /** Durasi simulasi mode ini (menit). */
  minutes: number;
  onFinish: (answers: (number | undefined)[]) => void;
  onQuit: () => void;
}

export function TryoutExam({ questions, timer, minutes, onFinish, onQuit }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => questions.map(() => undefined));
  const [confirming, setConfirming] = useState(false);
  const seconds = useElapsedSeconds(timer);
  const q = questions[index];
  // Tiap pindah soal mulai dari atas, supaya pertanyaannya terlihat.
  useLayoutEffect(() => {
    document.querySelector('main')?.scrollTo({ top: 0 });
  }, [index]);
  const go = (i: number) => {
    setIndex(Math.max(0, Math.min(questions.length - 1, i)));
    setConfirming(false);
  };

  // Pintasan keyboard (desktop): panah kiri/kanan pindah soal, huruf A–E memilih jawaban.
  // Diabaikan saat fokus di kolom isian agar tidak mengganggu pengetikan.
  const optionCount = q?.options.length ?? 0;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft') go(index - 1);
      else if (e.key === 'ArrowRight') go(index + 1);
      else {
        const choice = choiceFromKey(e.key, optionCount);
        if (choice !== undefined) setAnswers((prev) => prev.map((a, n) => (n === index ? choice : a)));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!q) return null;
  const unanswered = answers.filter((a) => a === undefined).length;

  return (
    <div className="space-y-3 p-4 lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-6 lg:space-y-0">
      <div className="min-w-0 space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-bold">Soal {index + 1} / {questions.length}</span>
        <span className="rounded-full bg-raised px-2 py-0.5 text-xs font-semibold">{SECTION_LABEL[q.section]}</span>
        {timer && <span aria-label="Waktu" className="tabular-nums text-muted">{clock(seconds, minutes)}</span>}
      </div>
      {q.passage && <p className="whitespace-pre-line rounded-xl bg-raised p-3 text-sm leading-relaxed">{q.passage}</p>}
      <p className="text-base font-semibold leading-snug">{q.question}</p>
      {q.figure && (
        <div
          className={q.figure.jenis === 'matriks' ? 'grid w-fit grid-cols-3 gap-1' : 'flex flex-wrap items-center gap-2'}
          aria-label="Pola figur"
        >
          {q.figure.stem.map((f, i) => (
            <span key={`stem-${i}`} className="flex items-center gap-2 rounded-lg bg-white p-1 text-lg font-black text-black">
              <span className="sr-only">{describeFigur(f)}</span>
              <FigureSvg figur={f} size={56} />
            </span>
          ))}
          <span className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed border-line text-lg font-black">?</span>
        </div>
      )}
      <ul className="space-y-2" aria-label="Pilihan jawaban">
        {q.options.map((opt, i) => {
          const chosen = answers[index] === i;
          return (
            <li key={`${q.id}-${i}`}>
              <button
                type="button"
                aria-pressed={chosen}
                onClick={() => setAnswers((prev) => prev.map((a, n) => (n === index ? i : a)))}
                className={`flex min-h-11 w-full items-start gap-2 rounded-xl border p-3 text-left text-sm ${chosen ? 'border-brand bg-raised font-semibold' : 'border-line'}`}
              >
                <span className="font-black">{LETTERS[i]}.</span>
                {q.figure && <FigureSvg figur={q.figure.options[i] ?? { sisi: 3, isi: 'putih' }} size={48} />}
                <span>{opt}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex gap-2">
        <button type="button" disabled={index === 0} onClick={() => go(index - 1)} className="h-11 flex-1 rounded-xl bg-raised text-sm font-bold disabled:opacity-40">
          Sebelumnya
        </button>
        <button type="button" disabled={index === questions.length - 1} onClick={() => go(index + 1)} className="h-11 flex-1 rounded-xl bg-raised text-sm font-bold disabled:opacity-40">
          Berikutnya
        </button>
      </div>
      </div>
      <aside className="space-y-3 lg:sticky lg:top-4">
        <p className="hidden text-xs text-muted lg:block">Pintasan: ← → pindah soal, A–E pilih jawaban.</p>
      <nav aria-label="Daftar soal" className="grid grid-cols-10 gap-1 lg:grid-cols-5">
        {questions.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={`Soal ${i + 1}${answers[i] === undefined ? ', belum dijawab' : ', sudah dijawab'}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`h-8 rounded text-[11px] font-bold ${i === index ? 'ring-2 ring-brand' : ''} ${answers[i] === undefined ? 'bg-raised text-muted' : 'bg-brand/80 text-white'}`}
          >
            {i + 1}
          </button>
        ))}
      </nav>
      {!confirming ? (
        <div className="flex gap-2">
          <button type="button" onClick={onQuit} className="h-11 flex-1 rounded-xl border border-line text-sm font-bold">Keluar</button>
          <button type="button" onClick={() => setConfirming(true)} className="h-11 flex-1 rounded-xl bg-brand text-sm font-black text-white">Selesai</button>
        </div>
      ) : (
        <div role="alertdialog" aria-label="Konfirmasi selesai" className="space-y-2 rounded-xl bg-warn/15 p-3 text-sm">
          <p className="font-semibold">
            {unanswered > 0 ? `Masih ${unanswered} soal belum dijawab (bernilai 0). ` : ''}Akhiri tryout dan lihat kunci jawaban?
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setConfirming(false)} className="h-11 flex-1 rounded-xl border border-line font-bold">Lanjut mengerjakan</button>
            <button type="button" onClick={() => onFinish(answers)} className="h-11 flex-1 rounded-xl bg-brand font-black text-white">Ya, selesai</button>
          </div>
        </div>
      )}
      </aside>
    </div>
  );
}
