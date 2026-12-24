/**
 * Prediksi materi SKB Analis Perkara Peradilan (Calon Hakim) MA 2026/2027.
 * BUKAN kisi-kisi resmi: materi pokok 2026 belum terbit. Daftar butir mengikuti Pengumuman MA
 * No. 41/SEK/PENG.KP1.1.6/XI/2024; KUHP dan KUHAP lama diganti versi yang berlaku sejak 2 Januari 2026.
 * `bobot` adalah jatah latihan pilihan kami (perbandingan antarbutir), bukan jumlah soal resmi.
 */
import type { CardOf } from '@/content/schema';

export type Peluang = 'tinggi' | 'sedang' | 'pelengkap';

export interface ButirSkb {
  id: string;
  label: string;
  /** Nomor butir pada pengumuman 2024: U = kemampuan umum, K = kemampuan khusus. */
  asal: string;
  peluang: Peluang;
  bobot: number;
  /** Cocok bila salah satu berkas kutipan kartu diawali salah satu teks ini. */
  sumber: readonly string[];
  /** Batas tambahan: topik kartu, atau teks rujukan, soal, dan kunci. */
  topik?: readonly string[];
  teks?: RegExp;
  /** Jawabannya memang ajaran (buku ajar), bukan pasal, jadi kartu doktrin boleh masuk tryout. */
  doktrin?: true;
}

export const KISI_SKB: readonly ButirSkb[] = [
  { id: 'kehakiman', label: 'Kekuasaan kehakiman (UUD Pasal 24, UU 48/2009)', asal: 'U1, K4', peluang: 'tinggi', bobot: 6, sumber: ['uu-48-2009', 'tahap6-uu48', 'uud-1945'], teks: /48\/2009|Pasal 2[45][A-C]?\b(?! ayat \(\d\) huruf)/ },
  { id: 'ma', label: 'Mahkamah Agung (UU 14/1985, 5/2004, 3/2009)', asal: 'U2', peluang: 'tinggi', bobot: 4, sumber: ['uu-14-1985', 'uu-5-2004', 'uu-3-2009'] },
  { id: 'peradilan-umum', label: 'Peradilan umum (UU 2/1986, 8/2004, 49/2009)', asal: 'U3', peluang: 'tinggi', bobot: 3, sumber: ['uu-2-1986', 'uu-8-2004', 'uu-49-2009'] },
  { id: 'peradilan-agama', label: "Peradilan agama dan Mahkamah Syar'iyah", asal: 'U3, U4', peluang: 'tinggi', bobot: 3, sumber: ['uu-7-1989', 'uu-3-2006', 'uu-50-2009', 'tahap6-uu7'] },
  { id: 'ptun', label: 'PTUN dan administrasi pemerintahan', asal: 'U3', peluang: 'tinggi', bobot: 3, sumber: ['uu-5-1986', 'uu-9-2004', 'uu-51-2009', 'uu-30-2014', 'tahap6-uu5'] },
  { id: 'militer', label: 'Peradilan militer (UU 31/1997)', asal: 'U3', peluang: 'sedang', bobot: 2, sumber: ['uu-31-1997', 'tahap6-uu31'] },
  { id: 'pengadilan-tipikor', label: 'Pengadilan Tipikor (UU 46/2009)', asal: 'U4', peluang: 'tinggi', bobot: 2, sumber: ['uu-46-2009'] },
  { id: 'phi', label: 'Pengadilan Hubungan Industrial (UU 2/2004)', asal: 'U4, K2', peluang: 'tinggi', bobot: 3, sumber: ['uu-2-2004'] },
  { id: 'perikanan', label: 'Perikanan dan pengadilannya (UU 31/2004, 45/2009)', asal: 'U4, K3', peluang: 'sedang', bobot: 2, sumber: ['uu-31-2004', 'uu-45-2009'] },
  { id: 'niaga', label: 'Pengadilan Niaga, kepailitan, dan PKPU (UU 37/2004)', asal: 'U4, K2, K3', peluang: 'tinggi', bobot: 3, sumber: ['uu-37-2004'] },
  { id: 'ham', label: 'HAM dan Pengadilan HAM (UU 39/1999, 26/2000)', asal: 'U4, K3', peluang: 'sedang', bobot: 2, sumber: ['uu-26-2000', 'uu-39-1999'] },
  { id: 'pengadilan-pajak', label: 'Pengadilan Pajak (UU 14/2002)', asal: 'U4', peluang: 'sedang', bobot: 2, sumber: ['uu-14-2002'] },
  { id: 'pembagian-hukum', label: 'Pembagian hukum dan sumber hukum', asal: 'U5, K5', peluang: 'tinggi', bobot: 4, sumber: ['doktrin-pih', 'doktrin-phi', 'doktrin-formil', 'uu-12-2011', 'uu-13-2022', 'uu-24-2000'], topik: ['pengantar-hukum'], doktrin: true },
  { id: 'asas-berlaku', label: 'Asas berlakunya undang-undang (waktu dan tempat)', asal: 'K4', peluang: 'tinggi', bobot: 3, sumber: ['kuhp-2023', 'uu-1-2023', 'uu-1-2026', 'kuhperdata', 'kuh-perdata', 'uu-1-1847'], teks: /(KUHP|1\/2023)\D{0,40}Pasal ([1-9]|10|11)\b/ },
  { id: 'kuhap', label: 'Hukum acara pidana (KUHAP, UU 20/2025)', asal: 'K1', peluang: 'tinggi', bobot: 10, sumber: ['kuhap-2025', 'uu-20-2025', 'tahap6-kuhap', 'sema-1-2026'] },
  { id: 'bukti-pidana', label: 'Pembuktian perkara pidana', asal: 'K6', peluang: 'tinggi', bobot: 4, sumber: ['kuhap-2025', 'uu-20-2025', 'tahap6-kuhap'], teks: /alat bukti|pembuktian|Keterangan (Saksi|Ahli|Terdakwa)|Pasal 23[5-9]|Pasal 24[0-3]/i },
  { id: 'hir', label: 'Hukum acara perdata (HIR/RBg)', asal: 'K1', peluang: 'tinggi', bobot: 7, sumber: ['hir-', 'rbg-', 'uu-20-1947', 'perma-4-2019', 'perma-2-2015'] },
  { id: 'konsep-perdata', label: 'Istilah acara perdata (eksepsi, replik, jenis putusan, sita)', asal: 'K1, K4', peluang: 'tinggi', bobot: 3, sumber: ['doktrin-acara-perdata'], doktrin: true },
  { id: 'bukti-perdata', label: 'Pembuktian perkara perdata', asal: 'K7', peluang: 'tinggi', bobot: 4, sumber: ['kuhperdata-buku-4', 'kuhperdata', 'kuh-perdata', 'hir-'], teks: /Pasal (18[6-9]\d|19[0-4]\d)\b|HIR Pasal 1(6[2-9]|7\d)|Pasal 1(6[2-9]|7\d) HIR/ },
  { id: 'mediasi', label: 'Mediasi di pengadilan (Perma 1/2016)', asal: 'K1', peluang: 'tinggi', bobot: 4, sumber: ['perma-1-2016', 'perma-3-2022'] },
  { id: 'sppa', label: 'Sistem peradilan pidana anak (UU 11/2012)', asal: 'U4, K1', peluang: 'tinggi', bobot: 4, sumber: ['uu-11-2012'] },
  { id: 'kuhp', label: 'KUHP Nasional (UU 1/2023 jo. 1/2026)', asal: 'K3', peluang: 'tinggi', bobot: 7, sumber: ['kuhp-2023', 'uu-1-2023', 'uu-1-2026'] },
  { id: 'kuhperdata', label: 'KUH Perdata', asal: 'K3', peluang: 'tinggi', bobot: 6, sumber: ['kuhperdata', 'kuh-perdata'] },
  { id: 'upaya-hukum', label: 'Upaya hukum di MA (kasasi, PK)', asal: 'K8', peluang: 'tinggi', bobot: 4, sumber: ['uu-14-1985', 'kuhap-2025', 'uu-20-2025', 'tahap6-kuhap', 'uu-3-2009', 'uu-5-2004'], teks: /kasasi|peninjauan kembali/i },
  { id: 'grasi', label: 'Grasi (UU 22/2002 jo. 5/2010)', asal: 'K9', peluang: 'tinggi', bobot: 3, sumber: ['uu-22-2002', 'uu-5-2010'] },
  { id: 'posbakum', label: 'Bantuan hukum dan Posbakum', asal: 'K10', peluang: 'tinggi', bobot: 3, sumber: ['uu-16-2011', 'perma-1-2014'] },
  { id: 'sipp', label: 'SIPP, SIAP, dan Direktori Putusan', asal: 'K11', peluang: 'tinggi', bobot: 3, sumber: ['sipp-', 'sk-kma-', 'kma-'] },
  { id: 'ecourt', label: 'E-Court dan e-Litigasi', asal: 'K12', peluang: 'tinggi', bobot: 4, sumber: ['perma-7-2022', 'perma-1-2019', 'perma-8-2022', 'perma-4-2020', 'perma-6-2022'] },
  { id: 'tipikor', label: 'UU Tipikor', asal: 'K3', peluang: 'sedang', bobot: 1.5, sumber: ['uu-31-1999', 'uu-20-2001'] },
  { id: 'tppu', label: 'UU TPPU', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-8-2010'] },
  { id: 'narkotika', label: 'UU Narkotika', asal: 'K3', peluang: 'sedang', bobot: 1.5, sumber: ['uu-35-2009'] },
  { id: 'tppo', label: 'UU TPPO', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-21-2007'] },
  { id: 'anak', label: 'UU Perlindungan Anak', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-23-2002', 'uu-35-2014', 'uu-17-2016'] },
  { id: 'kdrt', label: 'UU KDRT', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-23-2004'] },
  { id: 'tpks', label: 'UU TPKS', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-12-2022'] },
  { id: 'ite', label: 'UU ITE', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-11-2008', 'uu-1-2024', 'uu-19-2016'] },
  { id: 'llaj', label: 'UU Lalu Lintas', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-22-2009'] },
  { id: 'minerba', label: 'UU Minerba', asal: 'K3', peluang: 'pelengkap', bobot: 0.5, sumber: ['uu-4-2009', 'uu-3-2020', 'uu-2-2025'] },
  { id: 'pplh', label: 'UU PPLH', asal: 'K3', peluang: 'pelengkap', bobot: 0.5, sumber: ['uu-32-2009'] },
  { id: 'kehutanan', label: 'UU Kehutanan', asal: 'K3', peluang: 'pelengkap', bobot: 0.5, sumber: ['uu-41-1999', 'uu-18-2013'] },
  { id: 'perpajakan', label: 'UU Perpajakan', asal: 'K3', peluang: 'pelengkap', bobot: 0.5, sumber: ['uu-6-1983', 'uu-kup', 'uu-28-2007'] },
  { id: 'fidusia', label: 'UU Fidusia', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-42-1999'] },
  { id: 'hak-tanggungan', label: 'UU Hak Tanggungan', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-4-1996'] },
  { id: 'uupa', label: 'UU Pokok Agraria', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-5-1960'] },
  { id: 'arbitrase', label: 'UU Arbitrase', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-30-1999'] },
  { id: 'kip', label: 'UU Keterbukaan Informasi Publik', asal: 'K3', peluang: 'sedang', bobot: 1, sumber: ['uu-14-2008'] },
  { id: 'parpol', label: 'UU Partai Politik', asal: 'K3', peluang: 'pelengkap', bobot: 0.5, sumber: ['uu-2-2008', 'uu-2-2011'] },
];

/** Semua butir yang diuji kartu ini; kosong bila di luar daftar materi pokok. */
export function butirKartu(card: CardOf<'quiz'>): string[] {
  const berkas = [...(card.verification?.quotes ?? []), ...(card.doctrine?.quotes ?? [])].map((q) => q.sourceFile);
  const teks = `${card.source.reference} ${card.question} ${card.options[card.answerIndex] ?? ''}`;
  return KISI_SKB.filter(
    (b) =>
      berkas.some((f) => b.sumber.some((s) => f.startsWith(s))) &&
      (!b.topik || b.topik.includes(card.topicId)) &&
      (!b.teks || b.teks.test(teks)),
  ).map((b) => b.id);
}

const BUTIR_DOKTRIN = new Set(KISI_SKB.filter((b) => b.doktrin).map((b) => b.id));

/** Kartu bersumber buku ajar hanya boleh masuk tryout untuk butir yang jawabannya memang ajaran. */
export const bolehDoktrin = (card: CardOf<'quiz'>): boolean => butirKartu(card).some((id) => BUTIR_DOKTRIN.has(id));

/** Membagi `total` soal menurut bobot (sisa terbesar), sehingga jumlahnya selalu tepat. */
export function jatahButir(total: number): Map<string, number> {
  const semua = KISI_SKB.reduce((s, b) => s + b.bobot, 0);
  const tepat = KISI_SKB.map((b) => ({ id: b.id, n: (b.bobot / semua) * total }));
  const out = new Map(tepat.map((t) => [t.id, Math.floor(t.n)]));
  const kurang = total - [...out.values()].reduce((s, n) => s + n, 0);
  [...tepat].sort((a, b) => (b.n % 1) - (a.n % 1)).slice(0, kurang).forEach((t) => out.set(t.id, (out.get(t.id) ?? 0) + 1));
  return out;
}
