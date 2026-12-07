/**
 * SEMUA angka Tryout ada di sini.
 * Komposisi 100 soal adalah PROPORSIONAL dan perkiraan, BUKAN komposisi resmi:
 * SKD resmi 2026 = 110 soal (TWK 30, TIU 35, TKP 45); jumlah soal SKB CAT BKN belum diumumkan.
 */
export type TryoutSection = 'twk' | 'tiu' | 'tkp' | 'skb';
export type TryoutMode = 'gabungan' | 'skd' | 'skb';

export interface ModeConfig {
  label: string;
  description: string;
  counts: Partial<Record<TryoutSection, number>>;
}

export const TRYOUT_CONFIG = {
  totalQuestions: 100,
  /** Pengumuman MA 34/2026: SKD 40%, SKB 60%. Gabungan meniru bobot itu dalam jumlah soal. */
  modes: {
    gabungan: {
      label: 'Gabungan SKD + SKB',
      description: '40 soal SKD (TWK, TIU, TKP) dan 60 soal SKB hukum, meniru bobot 40:60 seleksi MA 2026.',
      counts: { twk: 11, tiu: 13, tkp: 16, skb: 60 },
    },
    skd: {
      label: 'SKD saja',
      description: '100 soal TWK, TIU, dan TKP dengan perbandingan mengikuti SKD resmi 30:35:45.',
      counts: { twk: 27, tiu: 32, tkp: 41 },
    },
    skb: {
      label: 'SKB Kehakiman saja',
      description: '100 soal materi hukum menurut materi pokok SKB Analis Perkara Peradilan (Calon Hakim) MA.',
      counts: { skb: 100 },
    },
  } satisfies Record<TryoutMode, ModeConfig>,
  /** Ambang batas SKD formasi umum 2026 (KepmenPANRB 674/2026) dan skor maksimal resminya. */
  skdOfficial: {
    twk: { questions: 30, max: 150, passing: 65 },
    tiu: { questions: 35, max: 175, passing: 80 },
    tkp: { questions: 45, max: 225, passing: 166 },
  },
  pointsPerCorrect: 5,
  /** Timer hanya simulasi ujian: opsional, mati secara bawaan, tidak pernah menghentikan ujian. */
  timerMinutes: 100,
  /** Kartu yang menandai dirinya sebagai peraturan lama dibuang dari Tryout. */
  excludedWording: /versi lama|kuhap 1981|uu 8\/1981|sudah dicabut/i,
  /** Kelompok topik yang menjadi bahan SKB. */
  skbGroup: 'hukum',
} as const;

export const SECTION_LABEL: Record<TryoutSection, string> = {
  twk: 'TWK',
  tiu: 'TIU',
  tkp: 'TKP',
  skb: 'SKB Hukum',
};
