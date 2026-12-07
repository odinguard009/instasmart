/**
 * Figural bergambar: setiap figur dibentuk dari jumlah sisi dan warna isi. Kunci dihitung program.
 * Data figur disimpan sebagai angka (bukan SVG mentah), lalu dirender komponen aman di UI.
 */
import type { Rng } from '@/lib/rng';
import { shuffle } from '@/lib/rng';

export type Fill = 'hitam' | 'putih';
export interface Figur {
  /** Jumlah sisi poligon: 3 sampai 9 (pengecoh bisa melewati kunci). */
  sisi: number;
  isi: Fill;
}

export interface FiguralVisual {
  /** Empat figur deret: pola sisi bertambah 1 dan warna berselang. */
  stem: Figur[];
  /** Empat pilihan; tepat satu adalah figur berikutnya. */
  options: Figur[];
  answerIndex: number;
  explanation: string;
  simple: string;
}

export function describeFigur(f: Figur): string {
  return `segi-${f.sisi} ${f.isi}`;
}

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

export function generateFiguralVisual(rng: Rng): FiguralVisual {
  const start = int(rng, 3, 4);
  const first: Fill = rng() < 0.5 ? 'hitam' : 'putih';
  const other: Fill = first === 'hitam' ? 'putih' : 'hitam';
  const stem: Figur[] = [0, 1, 2, 3].map((i) => ({ sisi: start + i, isi: i % 2 === 0 ? first : other }));
  const next: Figur = { sisi: start + 4, isi: first };
  const wrongs: Figur[] = [
    { sisi: start + 5, isi: first },
    { sisi: start + 4, isi: other },
    { sisi: start + 3, isi: first },
  ];
  const options = shuffle([next, ...wrongs], rng);
  return {
    stem,
    options,
    answerIndex: options.indexOf(next),
    explanation: `Jumlah sisi bertambah 1 setiap figur (${stem.map((f) => f.sisi).join(', ')}, lalu ${next.sisi}). Warna berganti: ${stem.map((f) => f.isi).join(', ')}, lalu ${first}.`,
    simple: 'Hitung sisi tiap figur: naik satu-satu. Warnanya gantian. Figur kelima harus sisinya lebih banyak satu dan warnanya sama dengan figur pertama.',
  };
}
