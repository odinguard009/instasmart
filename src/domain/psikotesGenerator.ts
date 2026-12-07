/**
 * Generator soal psikotes (deret angka, hitung cepat). Kunci DIHITUNG program, sehingga tidak mungkin salah ketik.
 * Ini bentuk lazim, BUKAN kisi-kisi resmi instansi. Tes kepribadian dan tes gambar tidak dibuat di sini
 * karena tidak punya kunci benar-salah.
 */
import { shuffle, type Rng } from '@/lib/rng';
import { numericWrongs, type GeneratedQuestion } from './tiuGenerator';

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

type Pattern = (rng: Rng) => { seq: number[]; next: number; why: string; simple: string };

const PATTERNS: readonly Pattern[] = [
  (rng) => {
    const a = int(rng, 1, 30);
    const d = int(rng, 2, 12);
    const seq = [0, 1, 2, 3, 4].map((i) => a + i * d);
    return {
      seq,
      next: a + 5 * d,
      why: `Setiap angka ditambah ${d}.`,
      simple: `Naik terus ${d} tiap langkah, seperti tangga yang anak tangganya sama tinggi.`,
    };
  },
  (rng) => {
    const a = int(rng, 1, 6);
    const r = int(rng, 2, 3);
    const seq = [0, 1, 2, 3].map((i) => a * r ** i);
    return {
      seq,
      next: a * r ** 4,
      why: `Setiap angka dikali ${r}.`,
      simple: `Dikali ${r} tiap langkah. Kalau tambah, selisihnya tetap; kalau kali, rasionya tetap.`,
    };
  },
  (rng) => {
    const a = int(rng, 1, 20);
    const d0 = int(rng, 1, 5);
    const s = int(rng, 1, 3);
    const seq = [a];
    let d = d0;
    for (let i = 0; i < 4; i++) {
      seq.push((seq[seq.length - 1] ?? 0) + d);
      d += s;
    }
    return {
      seq,
      next: (seq[seq.length - 1] ?? 0) + d,
      why: `Selisih antarangka naik ${s} tiap langkah (${seq.slice(1).map((v, i) => v - (seq[i] ?? 0)).join(', ')}).`,
      simple: `Selisihnya ikut naik. Lihat dulu berapa selisih tiap dua angka, lalu tebak selisih berikutnya.`,
    };
  },
];

export function generateDeret(rng: Rng): GeneratedQuestion {
  const p = (PATTERNS[int(rng, 0, PATTERNS.length - 1)] ?? PATTERNS[0] as Pattern)(rng);
  const correct = String(p.next);
  return {
    question: `Lanjutkan deret berikut: ${p.seq.join(', ')}, …  Angka berikutnya adalah…`,
    correct,
    wrongs: numericWrongs(p.next, [], rng),
    explanation: p.why,
    simple: p.simple,
  };
}

export function generateHitung(rng: Rng): GeneratedQuestion {
  const a = int(rng, 2, 20);
  const b = int(rng, 2, 20);
  const c = int(rng, 2, 9);
  const d = int(rng, 1, 30);
  const jumlah = a + b;
  const kali = jumlah * c;
  const hasil = kali - d;
  return {
    question: `Hasil dari (${a} + ${b}) × ${c} − ${d} adalah…`,
    correct: String(hasil),
    wrongs: numericWrongs(hasil, [], rng),
    explanation: `Kerjakan kurung dulu: ${a} + ${b} = ${jumlah}. Lalu dikali ${c}: ${kali}. Terakhir dikurangi ${d}: ${hasil}.`,
    simple: `Urutan kerja: kurung, kali, kurang. Jangan langsung dikurangi.`,
  };
}

/** Komposisi psikotes: sekitar 60% deret angka, sisanya hitung cepat; urutan diacak. */
export function generatePsikotes(count: number, rng: Rng): GeneratedQuestion[] {
  const deret = Math.round(count * 0.6);
  const out: GeneratedQuestion[] = [];
  for (let i = 0; i < deret; i++) out.push(generateDeret(rng));
  for (let i = deret; i < count; i++) out.push(generateHitung(rng));
  return shuffle(out, rng);
}
