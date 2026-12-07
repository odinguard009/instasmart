/**
 * Figural dideskripsikan dengan TEKS (bukan gambar): aplikasi belum punya opsi bergambar.
 * Kunci dihitung program dari aturan pola (jumlah sisi, rotasi, warna). Label di UI harus jujur tentang ini.
 */
import type { Rng } from '@/lib/rng';
import type { GeneratedQuestion } from './tiuGenerator';

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T,>(items: readonly T[], rng: Rng): T => items[Math.floor(rng() * items.length)] as T;

/** Tiga pengecoh bilangan unik dan positif dari kunci. */
function wrongsFrom(correct: number, rng: Rng): [string, string, string] {
  const seen = new Set<number>([correct]);
  const out: number[] = [];
  let step = 1;
  while (out.length < 3) {
    const c = correct + (rng() < 0.5 ? -1 : 1) * step++;
    if (seen.has(c) || c < 1) continue;
    seen.add(c);
    out.push(c);
  }
  return [String(out[0]), String(out[1]), String(out[2])];
}

/** Pola jumlah sisi bertambah tetap: 3, 4, 5, … (kunci = suku berikutnya). */
function sisi(rng: Rng): GeneratedQuestion {
  const start = int(rng, 3, 4);
  const seq = [start, start + 1, start + 2, start + 3];
  const next = start + 4;
  return {
    question: `Figur pertama memiliki ${seq[0]} sisi, figur kedua ${seq[1]} sisi, figur ketiga ${seq[2]} sisi, figur keempat ${seq[3]} sisi. Figur kelima memiliki berapa sisi?`,
    correct: String(next),
    wrongs: wrongsFrom(next, rng),
    explanation: `Jumlah sisi bertambah 1 setiap figur: ${seq.join(', ')}, lalu ${next}.`,
    simple: 'Hitung berapa sisinya, lalu lihat selisih antarfigur. Selisihnya sama, jadi tinggal tambahkan.',
  };
}

/** Pola jumlah titik yang berlipat (ganda): 1, 2, 4, 8 … */
function ganda(rng: Rng): GeneratedQuestion {
  const r = int(rng, 2, 3);
  const a = int(rng, 1, 2);
  const seq = [0, 1, 2, 3].map((i) => a * r ** i);
  const next = a * r ** 4;
  return {
    question: `Figur pertama berisi ${seq[0]} titik, figur kedua ${seq[1]}, figur ketiga ${seq[2]}, figur keempat ${seq[3]}. Figur kelima berisi berapa titik?`,
    correct: String(next),
    wrongs: wrongsFrom(next, rng),
    explanation: `Jumlah titik dikali ${r} setiap figur: ${seq.join(', ')}, lalu ${next}.`,
    simple: 'Lihat berapa kali lipat dari figur sebelumnya. Kalau dikali sama terus, tinggal dikali lagi.',
  };
}

/** Rotasi tetap 90 derajat searah jarum jam: posisi panah berpindah ke arah berikutnya. */
const ARAH = ['atas', 'kanan', 'bawah', 'kiri'] as const;
function rotasi(rng: Rng): GeneratedQuestion {
  const start = int(rng, 0, 3);
  const seq = [0, 1, 2, 3].map((i) => ARAH[(start + i) % 4] ?? 'atas');
  const next = ARAH[(start + 4) % 4] ?? 'atas';
  const wrongs = ARAH.filter((a) => a !== next).slice(0, 3) as [string, string, string];
  return {
    question: `Panah pada figur pertama menunjuk ke ${seq[0]}, figur kedua ke ${seq[1]}, figur ketiga ke ${seq[2]}, figur keempat ke ${seq[3]}. Figur kelima menunjuk ke…`,
    correct: next,
    wrongs,
    explanation: `Panah berputar 90 derajat searah jarum jam setiap figur: ${seq.join(', ')}, lalu ${next}.`,
    simple: 'Panahnya selalu berputar satu langkah ke kanan. Ikuti putarannya.',
  };
}

/** Warna berselang-seling: hitam, putih, hitam, … */
function selang(rng: Rng): GeneratedQuestion {
  const first = pick(['hitam', 'putih'] as const, rng);
  const other = first === 'hitam' ? 'putih' : 'hitam';
  const seq = [first, other, first, other];
  return {
    question: `Warna figur berurutan: ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}. Figur kelima berwarna…`,
    correct: first,
    wrongs: [other, 'merah', 'abu-abu'],
    explanation: `Warna berganti antara hitam dan putih: ${seq.join(', ')}, lalu ${first}.`,
    simple: 'Warnanya gantian. Setelah yang kedua, kembali ke warna pertama.',
  };
}

const PATTERNS = [sisi, ganda, rotasi, selang] as const;

export function generateFigural(rng: Rng): GeneratedQuestion {
  const make = PATTERNS[int(rng, 0, PATTERNS.length - 1)] ?? sisi;
  return make(rng);
}
