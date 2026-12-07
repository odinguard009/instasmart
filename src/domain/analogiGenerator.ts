/**
 * Analogi verbal: "A : B = C : ?". Kunci dipilih dari tabel relasi yang sama dengan pasangan pertama,
 * sehingga kunci dapat diperiksa, dan pengecoh diambil dari relasi lain.
 */
import type { Rng } from '@/lib/rng';
import { shuffle } from '@/lib/rng';
import type { GeneratedQuestion } from './tiuGenerator';

type Pair = readonly [string, string];
interface Relation {
  name: string;
  pairs: readonly Pair[];
}

const RELATIONS: readonly Relation[] = [
  { name: 'lawan kata', pairs: [['panas', 'dingin'], ['tinggi', 'rendah'], ['cepat', 'lambat'], ['terang', 'gelap'], ['kaya', 'miskin'], ['maju', 'mundur']] },
  { name: 'bagian dari', pairs: [['roda', 'mobil'], ['jari', 'tangan'], ['daun', 'pohon'], ['halaman', 'buku'], ['atap', 'rumah'], ['kelopak', 'bunga']] },
  { name: 'jenis dari', pairs: [['mawar', 'bunga'], ['kucing', 'hewan'], ['apel', 'buah'], ['sepeda', 'kendaraan'], ['bayam', 'sayur'], ['merpati', 'burung']] },
  { name: 'alat untuk', pairs: [['pisau', 'memotong'], ['pena', 'menulis'], ['sapu', 'membersihkan'], ['gunting', 'memotong kertas'], ['payung', 'melindungi dari hujan'], ['jam', 'mengukur waktu']] },
  { name: 'tempat untuk', pairs: [['dokter', 'rumah sakit'], ['guru', 'sekolah'], ['hakim', 'pengadilan'], ['pilot', 'bandara'], ['pustakawan', 'perpustakaan'], ['petani', 'sawah']] },
];

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));

export function generateAnalogi(rng: Rng): GeneratedQuestion {
  const rel = RELATIONS[int(rng, 0, RELATIONS.length - 1)] ?? RELATIONS[0];
  if (!rel) throw new Error('tabel relasi kosong');
  const [a, b] = shuffle(rel.pairs, rng).slice(0, 2) as [Pair, Pair];
  const correct = b[1];
  const others = RELATIONS.filter((r) => r !== rel).flatMap((r) => r.pairs.map((p) => p[1]));
  const wrongs = [...new Set(others)].filter((w) => w !== correct && w !== b[0]);
  const picked = shuffle(wrongs, rng).slice(0, 3);
  if (picked.length < 3) throw new Error('pengecoh analogi kurang');
  return {
    question: `${a[0]} : ${a[1]} = ${b[0]} : …`,
    correct,
    wrongs: picked as [string, string, string],
    explanation: `Hubungan ${a[0]} dan ${a[1]} adalah ${rel.name}. Hubungan yang sama berlaku untuk ${b[0]}, sehingga jawabannya ${correct}.`,
    simple: `Cari hubungan dulu: "${a[0]}" dan "${a[1]}" itu ${rel.name}. Terapkan hubungan itu ke "${b[0]}".`,
  };
}
