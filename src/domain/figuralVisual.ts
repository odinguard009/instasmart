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
  /** Banyaknya poligon dalam satu kotak; kosong berarti satu. */
  jumlah?: number;
}

export type FiguralJenis = 'serial' | 'analogi' | 'matriks';

export interface FiguralVisual {
  jenis: FiguralJenis;
  question: string;
  /** serial: empat figur; analogi: tiga figur (A : B = C : ?); matriks: delapan kotak pertama dari 3x3. */
  stem: Figur[];
  /** Empat pilihan; tepat satu benar. */
  options: Figur[];
  answerIndex: number;
  explanation: string;
  simple: string;
}

export function describeFigur(f: Figur): string {
  return `${(f.jumlah ?? 1) > 1 ? `${f.jumlah} buah ` : ''}segi-${f.sisi} ${f.isi}`;
}

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const lawan = (f: Fill): Fill => (f === 'hitam' ? 'putih' : 'hitam');

function susun(benar: Figur, salah: Figur[], rng: Rng): { options: Figur[]; answerIndex: number } {
  const options = shuffle([benar, ...salah], rng);
  return { options, answerIndex: options.indexOf(benar) };
}

function serial(rng: Rng): FiguralVisual {
  const start = int(rng, 3, 4);
  const first: Fill = rng() < 0.5 ? 'hitam' : 'putih';
  const other = lawan(first);
  const stem: Figur[] = [0, 1, 2, 3].map((i) => ({ sisi: start + i, isi: i % 2 === 0 ? first : other }));
  const next: Figur = { sisi: start + 4, isi: first };
  return {
    jenis: 'serial',
    question: 'Figur kelima dari pola berikut adalah…',
    stem,
    ...susun(next, [{ sisi: start + 5, isi: first }, { sisi: start + 4, isi: other }, { sisi: start + 3, isi: first }], rng),
    explanation: `Jumlah sisi bertambah 1 setiap figur (${stem.map((f) => f.sisi).join(', ')}, lalu ${next.sisi}). Warna berganti: ${stem.map((f) => f.isi).join(', ')}, lalu ${first}.`,
    simple: 'Hitung sisi tiap figur: naik satu-satu. Warnanya gantian. Figur kelima harus sisinya lebih banyak satu dan warnanya sama dengan figur pertama.',
  };
}

/** A ke B mengubah jumlah sisi, warna, dan banyaknya; perubahan yang sama dikenakan ke C. */
function analogi(rng: Rng): FiguralVisual {
  const d = int(rng, 1, 2), balik = rng() < 0.5, n = int(rng, 2, 3);
  const ubah = (f: Figur): Figur => ({ sisi: f.sisi + d, isi: balik ? lawan(f.isi) : f.isi, jumlah: n });
  const [sa, sc] = shuffle([3, 4, 5, 6], rng) as [number, number];
  const isiA: Fill = rng() < 0.5 ? 'hitam' : 'putih';
  const a: Figur = { sisi: sa, isi: isiA, jumlah: 1 };
  const c: Figur = { sisi: sc, isi: lawan(isiA), jumlah: 1 };
  const benar = ubah(c);
  return {
    jenis: 'analogi',
    question: 'Figur pertama berubah menjadi figur kedua. Dengan perubahan yang sama, figur ketiga menjadi…',
    stem: [a, ubah(a), c],
    ...susun(benar, [{ ...benar, isi: lawan(benar.isi) }, { ...benar, sisi: c.sisi }, { ...benar, jumlah: n === 2 ? 3 : 2 }], rng),
    explanation: `Perubahan: sisi bertambah ${d}, warna ${balik ? 'berbalik' : 'tetap'}, dan banyaknya dari 1 menjadi ${n}. Segi-${c.sisi} ${c.isi} menjadi ${describeFigur(benar)}.`,
    simple: 'Catat apa saja yang berubah dari gambar satu ke gambar dua: bentuk, warna, jumlah. Kenakan semua perubahan itu ke gambar tiga.',
  };
}

/** Matriks 3x3: baris menentukan bentuk, kolom menentukan banyaknya, warna mengikuti baris atau kolom. */
function matriks(rng: Rng): FiguralVisual {
  const bentuk = shuffle([3, 4, 5, 6, 8], rng).slice(0, 3);
  const jumlah = shuffle([1, 2, 3], rng);
  const warnaBaris = rng() < 0.5;
  const p: Fill = rng() < 0.5 ? 'hitam' : 'putih';
  const warna: Fill[] = [p, lawan(p), p];
  const sel = (b: number, k: number): Figur => ({ sisi: bentuk[b] as number, jumlah: jumlah[k] as number, isi: warna[warnaBaris ? b : k] as Fill });
  const semua = [0, 1, 2].flatMap((b) => [0, 1, 2].map((k) => sel(b, k)));
  const benar = semua[8] as Figur;
  return {
    jenis: 'matriks',
    question: 'Figur yang melengkapi kotak kosong pada matriks 3 x 3 berikut adalah…',
    stem: semua.slice(0, 8),
    ...susun(benar, [{ ...benar, isi: lawan(benar.isi) }, { ...benar, sisi: bentuk[0] as number }, { ...benar, jumlah: jumlah[0] as number }], rng),
    explanation: `Tiap baris punya bentuk yang sama (baris ketiga segi-${benar.sisi}), tiap kolom punya banyak yang sama (kolom ketiga ${benar.jumlah}), dan warna mengikuti ${warnaBaris ? 'baris' : 'kolom'} (${benar.isi}). Jadi ${describeFigur(benar)}.`,
    simple: 'Lihat ke samping untuk menemukan bentuknya, lihat ke atas untuk menemukan jumlahnya, lalu cocokkan warnanya.',
  };
}

const JENIS: Record<FiguralJenis, (rng: Rng) => FiguralVisual> = { serial, analogi, matriks };
export const FIGURAL_JENIS = ['serial', 'analogi', 'matriks'] as const;

export function generateFiguralVisual(rng: Rng, jenis: FiguralJenis = 'serial'): FiguralVisual {
  return JENIS[jenis](rng);
}
