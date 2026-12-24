/**
 * Generator soal TIU (numerik, silogisme, logika). Kunci jawaban DIHITUNG program, bukan ditulis tangan,
 * sehingga tiap Tryout punya soal baru dan kunci tidak mungkin salah ketik.
 * Kelompoknya mengikuti kisi-kisi KepmenPANRB 674/2026: verbal (silogisme, induktif, analitis) dan numerik
 * (berhitung, deret, perbandingan kuantitatif, soal cerita). Analogi kata tidak lagi ada di kisi-kisi 2026.
 * Figural bergambar dibuat di `figuralVisual.ts`.
 */
import type { Rng } from '@/lib/rng';
import { shuffle } from '@/lib/rng';
import { analitisJadwal, analitisTim, induktifFaktor, induktifSampel, induktifTren, kuantitatifDua, kuantitatifTiga } from './tiuKisi2026';

export interface GeneratedQuestion {
  question: string;
  correct: string;
  wrongs: [string, string, string];
  explanation: string;
  simple: string;
}

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T,>(items: readonly T[], rng: Rng): T => items[Math.floor(rng() * items.length)] as T;
const rp = (n: number) => `Rp${n.toLocaleString('id-ID')}`;

/** Menyusun tiga pengecoh unik yang berbeda dari kunci; menambah selisih bila bentrok. */
export function numericWrongs(correct: number, candidates: number[], rng: Rng): [string, string, string] {
  const seen = new Set<number>([correct]);
  const out: number[] = [];
  for (const c of candidates) {
    if (seen.has(c) || c <= 0) continue;
    seen.add(c);
    out.push(c);
  }
  let step = 1;
  while (out.length < 3) {
    const c = correct + (rng() < 0.5 ? -1 : 1) * step++;
    if (seen.has(c) || c <= 0) continue;
    seen.add(c);
    out.push(c);
  }
  return [String(out[0]), String(out[1]), String(out[2])];
}

/** Mengambil tiga pengecoh pertama yang unik dan berbeda dari kunci. */
function uniqueWrongs(candidates: string[], correct: string): [string, string, string] {
  const out = [...new Set(candidates)].filter((c) => c !== correct);
  return [out[0] ?? '', out[1] ?? '', out[2] ?? ''];
}

function aritmetika(rng: Rng): GeneratedQuestion {
  const a = int(rng, 2, 20), d = int(rng, 3, 9);
  const seq = [0, 1, 2, 3, 4].map((i) => a + d * i);
  const next = a + d * 5;
  return {
    question: `Tentukan angka berikutnya dari deret: ${seq.join(', ')}, …`,
    correct: String(next),
    wrongs: numericWrongs(next, [next + d, next - 1, next + 1], rng),
    explanation: `Selisih tiap suku tetap ${d}, sehingga suku berikutnya ${seq[4]} + ${d} = ${next}.`,
    simple: `Lihat angka-angkanya: tiap loncat naik ${d}. Jadi dari ${seq[4]} loncat lagi ${d} jadi ${next}. Seperti naik tangga yang tingginya sama.`,
  };
}

function geometri(rng: Rng): GeneratedQuestion {
  const a = int(rng, 1, 5), r = int(rng, 2, 3);
  const seq = [0, 1, 2, 3].map((i) => a * r ** i);
  const next = a * r ** 4;
  return {
    question: `Tentukan angka berikutnya dari deret: ${seq.join(', ')}, …`,
    correct: String(next),
    wrongs: numericWrongs(next, [(seq[3] ?? 0) + (seq[3] ?? 0) - (seq[2] ?? 0), next - r, (seq[3] ?? 0) * (r + 1)], rng),
    explanation: `Tiap suku dikalikan ${r}: ${seq[3]} x ${r} = ${next}.`,
    simple: `Tiap angka jadi ${r} kali lipat dari angka sebelumnya. ${seq[3]} dikali ${r} jadi ${next}. Seperti sel yang membelah, makin lama makin cepat besar.`,
  };
}

function selisihBertingkat(rng: Rng): GeneratedQuestion {
  const a = int(rng, 1, 10), d0 = int(rng, 1, 3);
  const seq = [a];
  for (let i = 0; i < 4; i++) seq.push((seq[i] ?? 0) + d0 + i);
  const next = (seq[4] ?? 0) + d0 + 4;
  return {
    question: `Tentukan angka berikutnya dari deret: ${seq.join(', ')}, …`,
    correct: String(next),
    wrongs: numericWrongs(next, [next - 1, next + 1, (seq[4] ?? 0) + d0 + 3], rng),
    explanation: `Selisih antar suku bertambah 1 setiap langkah: ${d0}, ${d0 + 1}, ${d0 + 2}, ${d0 + 3}, sehingga selisih berikutnya ${d0 + 4} dan suku berikutnya ${next}.`,
    simple: `Perhatikan loncatannya: ${d0}, lalu ${d0 + 1}, lalu ${d0 + 2}, lalu ${d0 + 3}. Loncatannya makin besar satu-satu. Loncatan berikutnya ${d0 + 4}, jadi ${seq[4]} + ${d0 + 4} = ${next}.`,
  };
}

function selangSeling(rng: Rng): GeneratedQuestion {
  const a = int(rng, 2, 9), da = int(rng, 2, 5), b = int(rng, 20, 40), db = int(rng, 2, 6);
  const seq: number[] = [];
  for (let i = 0; i < 3; i++) seq.push(a + da * i, b - db * i);
  const next = a + da * 3;
  return {
    question: `Tentukan angka berikutnya dari deret: ${seq.join(', ')}, …`,
    correct: String(next),
    wrongs: numericWrongs(next, [b - db * 3, next + da, next - da], rng),
    explanation: `Deret terdiri dari dua pola bergantian. Suku ganjil naik ${da} (${a}, ${a + da}, ${a + 2 * da}), suku genap turun ${db}. Suku berikutnya adalah suku ganjil: ${next}.`,
    simple: `Ada dua barisan yang berselang-seling seperti dua orang bergantian bicara. Satu barisan naik ${da} tiap kali, satunya turun ${db}. Sekarang giliran barisan yang naik, jadi ${a + 2 * da} + ${da} = ${next}.`,
  };
}

function persen(rng: Rng): GeneratedQuestion {
  const p = pick([10, 20, 25, 30, 40, 50, 60, 75], rng);
  const base = pick([80, 120, 160, 200, 240, 400, 600], rng);
  const ans = (p * base) / 100;
  return {
    question: `${p}% dari ${base} adalah …`,
    correct: String(ans),
    wrongs: numericWrongs(ans, [base - ans, (p * base) / 10, ans + 10], rng),
    explanation: `${p}/100 x ${base} = ${ans}.`,
    simple: `Persen artinya "per seratus". Bagi ${base} jadi 100 bagian, ambil ${p} bagian. ${base} ÷ 100 = ${base / 100}, lalu x ${p} = ${ans}.`,
  };
}

function perbandingan(rng: Rng): GeneratedQuestion {
  const [x, y] = pick([[2, 3], [3, 5], [1, 4], [2, 5], [3, 7]] as const, rng);
  const unit = pick([10000, 20000, 50000, 100000], rng);
  const total = (x + y) * unit;
  const ans = x * unit;
  return {
    question: `Uang ${rp(total)} dibagikan kepada Ana dan Beni dengan perbandingan ${x} : ${y}. Bagian Ana adalah …`,
    correct: rp(ans),
    wrongs: uniqueWrongs([y * unit, total / 2, ans + unit, ans + 2 * unit, ans * 2].map(rp), rp(ans)),
    explanation: `Jumlah perbandingan ${x} + ${y} = ${x + y}. Bagian Ana = ${x}/${x + y} x ${rp(total)} = ${rp(ans)}.`,
    simple: `Bayangkan uangnya dipotong jadi ${x + y} bagian sama besar (karena ${x} + ${y} = ${x + y}). Satu bagian = ${rp(unit)}. Ana dapat ${x} bagian, jadi ${rp(ans)}.`,
  };
}

function kecepatan(rng: Rng): GeneratedQuestion {
  const v = pick([40, 50, 60, 70, 80], rng), t = int(rng, 2, 6);
  const s = v * t;
  return {
    question: `Sebuah mobil melaju dengan kecepatan tetap ${v} km/jam selama ${t} jam. Jarak yang ditempuh adalah … km.`,
    correct: String(s),
    wrongs: numericWrongs(s, [v + t, s + v, s - v], rng),
    explanation: `Jarak = kecepatan x waktu = ${v} x ${t} = ${s} km.`,
    simple: `Tiap jam mobil maju ${v} km. Ada ${t} jam, jadi ${v} dikali ${t} sama dengan ${s} km. Jarak = kecepatan x waktu.`,
  };
}

function umur(rng: Rng): GeneratedQuestion {
  const k = int(rng, 2, 4), unit = int(rng, 5, 12);
  const total = (k + 1) * unit;
  const ans = k * unit;
  return {
    question: `Umur Ayah ${k} kali umur Dani. Jumlah umur mereka ${total} tahun. Umur Ayah adalah … tahun.`,
    correct: String(ans),
    wrongs: numericWrongs(ans, [unit, total - 1, ans + unit], rng),
    explanation: `Misal umur Dani x, Ayah ${k}x. ${k}x + x = ${total} sehingga x = ${unit} dan Ayah ${ans} tahun.`,
    simple: `Dani dianggap 1 bagian, Ayah ${k} bagian. Totalnya ${k + 1} bagian = ${total} tahun, jadi 1 bagian = ${unit}. Ayah ${k} bagian = ${ans} tahun.`,
  };
}

function pekerjaan(rng: Rng): GeneratedQuestion {
  const [a, b, t] = pick([[6, 3, 2], [12, 6, 4], [10, 15, 6], [20, 30, 12], [4, 12, 3], [15, 10, 6]] as const, rng);
  return {
    question: `Rina menyelesaikan suatu pekerjaan dalam ${a} hari, Sari dalam ${b} hari. Jika bekerja bersama, pekerjaan selesai dalam … hari.`,
    correct: String(t),
    wrongs: numericWrongs(t, [Math.round((a + b) / 2), a + b, Math.abs(a - b) || 1], rng),
    explanation: `Kecepatan gabungan = 1/${a} + 1/${b} = 1/${t} pekerjaan per hari, sehingga waktu ${t} hari.`,
    simple: `Dalam sehari Rina mengerjakan 1/${a} bagian, Sari 1/${b} bagian. Kalau digabung jadi 1/${t} bagian sehari, jadi selesai dalam ${t} hari. Bekerja berdua pasti lebih cepat dari sendirian.`,
  };
}

function rataRata(rng: Rng): GeneratedQuestion {
  const nums = [int(rng, 60, 90), int(rng, 60, 90), int(rng, 60, 90), int(rng, 60, 90)];
  const avg = int(rng, 70, 85);
  const fifth = avg * 5 - nums.reduce((s, n) => s + n, 0);
  if (fifth < 40 || fifth > 100) return rataRata(rng);
  return {
    question: `Empat nilai ujian: ${nums.join(', ')}. Agar rata-rata lima nilai menjadi ${avg}, nilai kelima harus …`,
    correct: String(fifth),
    wrongs: numericWrongs(fifth, [avg, fifth + 5, fifth - 5], rng),
    explanation: `Jumlah lima nilai = ${avg} x 5 = ${avg * 5}. Jumlah empat nilai = ${nums.reduce((s, n) => s + n, 0)}. Nilai kelima = ${fifth}.`,
    simple: `Rata-rata ${avg} untuk 5 nilai artinya totalnya harus ${avg * 5}. Empat nilai pertama sudah ${nums.reduce((s, n) => s + n, 0)}. Kurangnya ${fifth}, itulah nilai kelima.`,
  };
}

const GROUPS: readonly (readonly [string, string, string])[] = [
  ['kucing', 'hewan', 'makhluk hidup'],
  ['mawar', 'bunga', 'tumbuhan'],
  ['hakim', 'pegawai negeri', 'warga negara'],
  ['guru', 'sarjana', 'orang terdidik'],
  ['apel', 'buah', 'makanan sehat'],
];

/** Premis 1 pada varian "tidak ada" harus benar di dunia nyata: X dan Z saling lepas, Y termasuk Z. */
const DISJOINT_GROUPS: readonly (readonly [string, string, string])[] = [
  ['batu', 'kucing', 'hewan'],
  ['besi', 'mawar', 'tumbuhan'],
  ['meja', 'apel', 'buah'],
];

function silogisme(rng: Rng): GeneratedQuestion {
  const [x, y, z] = pick(GROUPS, rng);
  const variant = int(rng, 0, 2);
  if (variant === 0) {
    return {
      question: `Premis 1: Semua ${x} adalah ${y}. Premis 2: Semua ${y} adalah ${z}. Kesimpulan yang pasti benar adalah …`,
      correct: `Semua ${x} adalah ${z}.`,
      wrongs: [`Semua ${z} adalah ${x}.`, `Tidak ada ${x} yang merupakan ${z}.`, `Semua ${y} adalah ${x}.`],
      explanation: `Silogisme: jika semua X adalah Y dan semua Y adalah Z, maka semua X adalah Z. Kebalikannya tidak pasti benar.`,
      simple: `Seperti boneka matryoshka: ${x} ada di dalam ${y}, dan ${y} ada di dalam ${z}. Jadi ${x} pasti ada di dalam ${z}. Tapi tidak semua ${z} adalah ${x}, karena ruangnya lebih luas.`,
    };
  }
  if (variant === 1) {
    return {
      question: `Premis 1: Semua ${x} adalah ${y}. Premis 2: Benda Q bukan ${y}. Kesimpulan yang pasti benar adalah …`,
      correct: `Benda Q bukan ${x}.`,
      wrongs: [`Benda Q adalah ${x}.`, `Benda Q adalah ${z}.`, `Semua ${y} adalah ${x}.`],
      explanation: `Jika semua X adalah Y dan Q bukan Y, maka Q pasti bukan X (kontraposisi).`,
      simple: `Semua ${x} masuk ke kelompok ${y}. Si Q tidak masuk kelompok ${y}. Berarti Q pasti bukan ${x}, karena kalau ${x}, ia pasti masuk ${y}.`,
    };
  }
  const [dx, dy, dz] = pick(DISJOINT_GROUPS, rng);
  return {
    question: `Premis 1: Tidak ada ${dx} yang menjadi ${dz}. Premis 2: Semua ${dy} adalah ${dz}. Kesimpulan yang pasti benar adalah …`,
    correct: `Tidak ada ${dy} yang merupakan ${dx}.`,
    wrongs: [`Semua ${dy} adalah ${dx}.`, `Sebagian ${dx} adalah ${dy}.`, `Semua ${dx} adalah ${dy}.`],
    explanation: `${dx} tidak pernah menjadi ${dz}, sedangkan semua ${dy} adalah ${dz}. Maka ${dy} tidak mungkin merupakan ${dx}.`,
    simple: `${dx} dan ${dz} tidak pernah bertemu. Semua ${dy} tinggal di wilayah ${dz}. Jadi ${dy} juga tidak pernah bertemu ${dx}. Tidak ada ${dy} yang jadi ${dx}.`,
  };
}

function urutan(rng: Rng): GeneratedQuestion {
  const names = shuffle(['Andi', 'Budi', 'Citra', 'Dewi'], rng);
  const [a, b, c, d] = names as [string, string, string, string];
  return {
    question: `${a} lebih tinggi daripada ${b}. ${b} lebih tinggi daripada ${c}. ${d} lebih pendek daripada ${c}. Siapa yang paling pendek?`,
    correct: d,
    wrongs: [a, b, c],
    explanation: `Urutan tinggi: ${a} > ${b} > ${c} > ${d}. Yang paling pendek ${d}.`,
    simple: `Susun dari yang paling tinggi: ${a}, lalu ${b}, lalu ${c}, lalu ${d}. Orang terakhir di barisan paling pendek, yaitu ${d}.`,
  };
}

type Gen = (rng: Rng) => GeneratedQuestion;

/** Satu entri per butir kisi-kisi; tiap butir mendapat jatah sama, variannya diputar acak. */
const KISI: readonly (readonly Gen[])[] = [
  [silogisme],
  [induktifTren, induktifFaktor, induktifSampel],
  [analitisJadwal, analitisTim, urutan],
  [persen],
  [aritmetika, geometri, selisihBertingkat, selangSeling],
  [kuantitatifDua, kuantitatifTiga],
  [perbandingan, kecepatan, umur, pekerjaan, rataRata],
];

export const TIU_GENERATOR_COUNT = KISI.reduce((n, g) => n + g.length, 0);

/** Menghasilkan n soal; butir kisi-kisi diputar rata agar tidak ada bentuk yang terlewat. */
export function generateTiu(count: number, rng: Rng): GeneratedQuestion[] {
  const out: GeneratedQuestion[] = [];
  const isi = KISI.map((g) => shuffle(g, rng));
  for (let putaran = 0; out.length < count; putaran++) {
    for (const g of shuffle(isi, rng)) {
      if (out.length < count) out.push((g[putaran % g.length] as Gen)(rng));
    }
  }
  return out;
}
