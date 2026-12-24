/**
 * SEMUA angka Tryout ada di sini.
 * Komposisi mode adalah PROPORSIONAL dan perkiraan, BUKAN komposisi resmi:
 * SKD resmi 2026 = 110 soal (TWK 30, TIU 35, TKP 45); jumlah soal SKB CAT BKN belum diumumkan.
 * TOEFL dan psikotes bukan bagian seleksi CPNS; keduanya latihan terpisah dengan jumlah soal sendiri.
 */
export const TRYOUT_SECTIONS = ['twk', 'tiu', 'tkp', 'skb', 'toefl', 'psikotes'] as const;
export type TryoutSection = (typeof TRYOUT_SECTIONS)[number];
export const TRYOUT_MODES = ['gabungan', 'skd', 'skb', 'toefl', 'psikotes'] as const;
export type TryoutMode = (typeof TRYOUT_MODES)[number];

export interface ModeConfig {
  label: string;
  description: string;
  counts: Partial<Record<TryoutSection, number>>;
  /** Durasi simulasi (opsional, menit). Mode CPNS 100 menit; TOEFL 115 menit sesuai ETS; psikotes perkiraan. */
  timerMinutes: number;
}

export const TRYOUT_CONFIG = {
  /** Total mode CPNS (gabungan, skd, skb) berjumlah 100 soal. Mode TOEFL dan psikotes punya jumlah sendiri. */
  totalQuestions: 100,
  /** Pengumuman MA 34/2026: SKD 40%, SKB 60%. Gabungan meniru bobot itu dalam jumlah soal. */
  modes: {
    gabungan: {
      label: 'Gabungan SKD + SKB',
      description: '40 soal SKD (TWK, TIU, TKP) dan 60 soal SKB hukum, meniru bobot 40:60 seleksi MA 2026.',
      counts: { twk: 11, tiu: 13, tkp: 16, skb: 60 },
      timerMinutes: 100,
    },
    skd: {
      label: 'SKD saja',
      description: '100 soal TWK, TIU, dan TKP dengan perbandingan mengikuti SKD resmi 30:35:45.',
      counts: { twk: 27, tiu: 32, tkp: 41 },
      timerMinutes: 100,
    },
    skb: {
      label: 'SKB Kehakiman saja',
      description: '100 soal hukum, dibagi menurut prediksi materi SKB Analis Perkara Peradilan (Calon Hakim) MA. Materi 2026 belum diumumkan.',
      counts: { skb: 100 },
      timerMinutes: 100,
    },
    toefl: {
      label: 'TOEFL ITP (latihan)',
      description: '30 soal acak dari bank Structure, Reading, dan Listening (Listening disajikan sebagai teks, tanpa audio). Belum meniru proporsi ETS; Written Expression baru 14 soal pilih bagian salah. Hasilnya jumlah benar, bukan skor ETS.',
      counts: { toefl: 30 },
      timerMinutes: 115,
    },
    psikotes: {
      label: 'Psikotes (latihan)',
      description: '60 soal deret angka, hitung cepat, penjumlahan gaya Kraepelin, dan analogi verbal, buatan program. Bentuk lazim, bukan kisi-kisi resmi; tidak ada ambang lulus.',
      counts: { psikotes: 60 },
      timerMinutes: 30,
    },
  } satisfies Record<TryoutMode, ModeConfig>,
  /** Ambang batas SKD formasi umum 2026 (KepmenPANRB 674/2026) dan skor maksimal resminya. */
  skdOfficial: {
    twk: { questions: 30, max: 150, passing: 65 },
    tiu: { questions: 35, max: 175, passing: 80 },
    tkp: { questions: 45, max: 225, passing: 166 },
  },
  pointsPerCorrect: 5,
  /** Kartu yang menandai dirinya sebagai peraturan lama dibuang dari Tryout. */
  excludedWording: /versi lama|sudah dicabut|sebelum (dicabut|diubah)/i,
  /** Ekor tempelan yang hanya ada di pengecoh; soal SKB/TWK yang memuatnya terlalu mudah ditebak. */
  fillerTail: /(dalam ketentuan yang berlaku|menurut ketentuan lain|atau sejenisnya|dan lainnya|sesuai ketentuan)$|\b(pedagang|sopir|tukang|tetangga|RT|kepala desa|camat|semata)\b/i,
  /** Kelompok topik yang menjadi bahan SKB. */
  skbGroup: 'hukum',
  /** Jumlah riwayat tryout yang disimpan di perangkat; yang lebih lama dibuang. */
  historyLimit: 200,
  /** Target total SKD pribadi (saran, bukan ambang resmi), dari panduan belajar: 380 lalu 450. */
  skdTarget: 450,
} as const;

/** Jumlah soal sebuah mode, dijumlahkan dari komposisinya. */
export function modeTotal(mode: TryoutMode): number {
  return Object.values(TRYOUT_CONFIG.modes[mode].counts).reduce((s, n) => s + (n ?? 0), 0);
}

export const SECTION_LABEL: Record<TryoutSection, string> = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB Hukum',
  toefl: 'TOEFL',
  psikotes: 'Psikotes',
};
