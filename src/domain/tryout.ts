/** Perakitan dan penilaian Tryout. Fungsi murni: seluruh keacakan datang dari `rng`. */
import { SECTION_LABEL, TRYOUT_CONFIG, type TryoutMode, type TryoutSection } from '@/config/tryout';
import { butirKartu, jatahButir } from '@/config/kisiSkb';
import type { Card, CardOf } from '@/content/schema';
import { proofLevel, type ProofLevel } from './moderation';
import { shuffle, type Rng } from '@/lib/rng';
import { generatePsikotes } from './psikotesGenerator';
import { generateTiu, type GeneratedQuestion } from './tiuGenerator';
import { describeFigur, FIGURAL_JENIS, generateFiguralVisual, type FiguralJenis, type Figur, type FiguralVisual } from './figuralVisual';

export interface TryoutQuestion {
  id: string;
  section: TryoutSection;
  question: string;
  /** Bacaan pendukung (TOEFL Reading); kosong untuk soal biasa. */
  passage?: string;
  options: string[];
  answerIndex: number;
  /** Skor per pilihan (TKP); tidak ada untuk soal benar/salah. */
  scores?: number[];
  explanation: string;
  /** Penjelasan "bahasa bayi". Kosong bila soal berasal dari cadangan tanpa versi sederhana. */
  simple?: string;
  sourceLabel: string;
  /** Tingkat bukti kunci jawaban; soal buatan program tidak punya (kuncinya dihitung). */
  proof?: ProofLevel;
  /** Soal buatan program: kunci dihitung, bukan dari kartu. */
  generated: boolean;
  /** Figural bergambar: data figur untuk dirender (opsi tetap berupa deskripsi teks). */
  figure?: { jenis: FiguralJenis; stem: Figur[]; options: Figur[] };
}

export interface TryoutSource {
  cards: readonly Card[];
  /** Topik yang menjadi bahan SKB (kelompok "hukum"). */
  skbTopicIds: ReadonlySet<string>;
  /** Kartu yang dilaporkan pengguna: tidak boleh dipakai. */
  excludeIds: ReadonlySet<string>;
}

type QuizCard = CardOf<'quiz'>;

/** Bagian yang dinilai benar-salah tanpa bobot 5 poin. */
const ONE_POINT: ReadonlySet<TryoutSection> = new Set<TryoutSection>(['skb', 'toefl', 'psikotes']);
const SECTIONS: readonly TryoutSection[] = ['twk', 'tiu', 'tkp', 'skb', 'toefl', 'psikotes'];

function isSkd(section: TryoutSection): section is 'twk' | 'tiu' | 'tkp' {
  return section === 'twk' || section === 'tiu' || section === 'tkp';
}

function isEligible(card: Card, excluded: ReadonlySet<string>): card is QuizCard {
  if (card.type !== 'quiz' || excluded.has(card.id)) return false;
  const text = `${card.question} ${card.explanation} ${card.options.join(' ')}`;
  return !TRYOUT_CONFIG.excludedWording.test(text);
}

function sectionOf(card: QuizCard, source: TryoutSource): TryoutSection | undefined {
  if (card.topicId === 'twk') return 'twk';
  if (card.topicId === 'tkp') return 'tkp';
  if (card.topicId === 'toefl') return 'toefl';
  return source.skbTopicIds.has(card.topicId) ? 'skb' : undefined;
}

/** Mengacak urutan pilihan dan memetakan ulang kunci serta skor. */
export function fromCard(card: QuizCard, section: TryoutSection, rng: Rng): TryoutQuestion {
  const order = shuffle(card.options.map((_, i) => i), rng);
  return {
    id: card.id,
    section,
    question: card.question,
    passage: card.passage,
    options: order.map((i) => card.options[i] ?? ''),
    answerIndex: order.indexOf(card.answerIndex),
    scores: card.scores ? order.map((i) => card.scores?.[i] ?? 1) : undefined,
    explanation: card.explanation,
    simple: card.simpleExplanation,
    sourceLabel: card.source.reference ? `${card.source.title}, ${card.source.reference}` : card.source.title,
    proof: proofLevel(card),
    generated: false,
  };
}

const GENERATED_SOURCE: Record<'tiu' | 'psikotes', string> = {
  tiu: 'Soal TIU buatan program; kunci dihitung otomatis (kisi-kisi numerik/verbal/logika SKD)',
  psikotes: 'Soal psikotes buatan program; bentuk lazim, bukan kisi-kisi resmi; kunci dihitung otomatis',
};

function fromFiguralVisual(n: number, v: FiguralVisual): TryoutQuestion {
  return {
    id: `tiu-fig-${n}`,
    section: 'tiu',
    question: v.question,
    options: v.options.map(describeFigur),
    answerIndex: v.answerIndex,
    explanation: v.explanation,
    simple: v.simple,
    sourceLabel: 'Figural TIU bergambar buatan program; kunci dihitung dari pola bentuk, jumlah, dan warna',
    generated: true,
    figure: { jenis: v.jenis, stem: v.stem, options: v.options },
  };
}

function fromGenerated(section: 'tiu' | 'psikotes', n: number, rng: Rng, g: GeneratedQuestion): TryoutQuestion {
  const order = shuffle([g.correct, ...g.wrongs].map((text, i) => ({ text, key: i === 0 })), rng);
  return {
    id: `${section}-gen-${n}`,
    section,
    question: g.question,
    options: order.map((o) => o.text),
    answerIndex: order.findIndex((o) => o.key),
    explanation: g.explanation,
    simple: g.simple,
    sourceLabel: GENERATED_SOURCE[section],
    generated: true,
  };
}

/** Bagian yang hanya boleh memakai kartu berkunci terbukti. TKP dan TOEFL tidak punya sumber hukum untuk dikutip. */
const PROVEN_ONLY: ReadonlySet<TryoutSection> = new Set<TryoutSection>(['twk', 'skb']);

/** Buang kartu yang teks soalnya sama (bank punya soal kembar), agar satu tryout tidak mengulang soal. */
function uniqueStems(pool: QuizCard[]): QuizCard[] {
  const seen = new Set<string>();
  return pool.filter((c) => {
    const key = c.question.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Doktrin hanya untuk butir pembagian hukum: pada butir itu jawabannya memang ajaran, bukan pasal. */
function isProvenUsable(card: QuizCard): boolean {
  const terbukti = card.verification !== undefined || (card.doctrine !== undefined && butirKartu(card).includes('pembagian-hukum'));
  return terbukti && !card.options.some((o, i) => i !== card.answerIndex && TRYOUT_CONFIG.fillerTail.test(o));
}

/** Kartu hukum yang boleh masuk soal SKB: terbukti, pilihannya layak, dan soalnya tidak kembar. */
export function usableSkb(cards: readonly Card[], excluded: ReadonlySet<string> = new Set()): QuizCard[] {
  return uniqueStems(cards.filter((c): c is QuizCard => isEligible(c, excluded) && isProvenUsable(c)));
}

/** Pilih `count` kartu: kartu dengan penjelasan sederhana lebih dulu, cadangan menyusul bila kurang. */
function drawCards(pool: QuizCard[], count: number, rng: Rng): QuizCard[] {
  const curated = shuffle(pool.filter((c) => c.simpleExplanation), rng);
  const fallback = shuffle(pool.filter((c) => !c.simpleExplanation), rng);
  return uniqueStems([...curated, ...fallback]).slice(0, count);
}

/** Soal SKB dibagi menurut prediksi butir materi; butir yang kartunya kurang ditutup kartu hukum lain. */
function drawSkb(pool: QuizCard[], count: number, rng: Rng): QuizCard[] {
  const acak = uniqueStems(shuffle(pool, rng));
  const sisa = jatahButir(count);
  const terpilih: QuizCard[] = [];
  const cadangan: QuizCard[] = [];
  for (const card of acak) {
    // Kartu yang cocok dengan beberapa butir mengisi butir yang jatahnya paling banyak tersisa.
    const butir = butirKartu(card).sort((a, b) => (sisa.get(b) ?? 0) - (sisa.get(a) ?? 0))[0];
    if (butir !== undefined && (sisa.get(butir) ?? 0) > 0) {
      sisa.set(butir, (sisa.get(butir) ?? 0) - 1);
      terpilih.push(card);
    } else cadangan.push(card);
  }
  const prioritas = cadangan.filter((c) => butirKartu(c).length > 0);
  return shuffle([...terpilih, ...prioritas, ...cadangan].slice(0, count), rng);
}

/** Mengambil kartu bergiliran per aspek (subtopik), agar semua aspek SKD muncul rata. */
function drawPerAspek(pool: QuizCard[], count: number, rng: Rng): QuizCard[] {
  const per = new Map<string, QuizCard[]>();
  for (const c of drawCards(pool, pool.length, rng)) per.set(c.subTopicId, [...(per.get(c.subTopicId) ?? []), c]);
  const kelompok = shuffle([...per.values()], rng);
  const out: QuizCard[] = [];
  for (let i = 0; out.length < count && kelompok.some((k) => i < k.length); i++) {
    for (const k of kelompok) {
      const c = k[i];
      if (c && out.length < count) out.push(c);
    }
  }
  return shuffle(out, rng);
}

export function buildTryout(source: TryoutSource, mode: TryoutMode, rng: Rng): TryoutQuestion[] {
  const counts = TRYOUT_CONFIG.modes[mode].counts as Partial<Record<TryoutSection, number>>;
  const pools: Record<'twk' | 'tkp' | 'skb' | 'toefl', QuizCard[]> = { twk: [], tkp: [], skb: [], toefl: [] };
  for (const card of source.cards) {
    if (!isEligible(card, source.excludeIds)) continue;
    const section = sectionOf(card, source);
    if (!section || section === 'tiu' || section === 'psikotes') continue;
    if (PROVEN_ONLY.has(section) && !isProvenUsable(card)) continue;
    // TKP memberi skor 1 sampai 5 per pilihan; kartu tanpa skor bukan bentuk TKP.
    if (section === 'tkp' && !card.scores) continue;
    pools[section].push(card);
  }
  const out: TryoutQuestion[] = [];
  for (const section of SECTIONS) {
    const need = counts[section] ?? 0;
    if (need === 0) continue;
    if (section === 'tiu') {
      // Kisi-kisi 2026: 3 dari 10 butir TIU adalah figural. Pembagian resmi per butir tidak diumumkan, jadi dibuat rata.
      const visuals = Math.round((need * 3) / 10);
      generateTiu(need - visuals, rng).forEach((g, n) => out.push(fromGenerated('tiu', n + 1, rng, g)));
      for (let n = 0; n < visuals; n++) out.push(fromFiguralVisual(n + 1, generateFiguralVisual(rng, FIGURAL_JENIS[n % FIGURAL_JENIS.length])));
    } else if (section === 'psikotes') {
      generatePsikotes(need, rng).forEach((g, n) => out.push(fromGenerated('psikotes', n + 1, rng, g)));
    } else {
      const picked =
        section === 'skb' ? drawSkb(pools.skb, need, rng)
        : section === 'toefl' ? drawCards(pools.toefl, need, rng)
        : drawPerAspek(section === 'twk' ? pools.twk.map((c) => ({ ...c, simpleExplanation: undefined })) : pools.tkp, need, rng);
      for (const card of picked) out.push(fromCard(card, section, rng));
    }
  }
  return out;
}

export interface SectionResult {
  section: TryoutSection;
  label: string;
  total: number;
  answered: number;
  correct: number;
  /** Skor mentah: benar x 5 (TWK, TIU), jumlah skor 1-5 (TKP), jumlah benar (SKB, TOEFL, psikotes). */
  points: number;
  maxPoints: number;
  /** Satuan untuk tampilan: "benar" untuk bagian 1 poin, "poin" untuk TWK, TIU, dan TKP. */
  unit: 'benar' | 'poin';
  ratio: number;
  /** Rasio ambang batas SKD resmi (formasi umum); tidak ada untuk bagian selain SKD. */
  passingRatio?: number;
  meetsScaledPassing?: boolean;
}

export interface TryoutResult {
  sections: SectionResult[];
  totalCorrect: number;
  totalAnswered: number;
  total: number;
}

function pointsFor(q: TryoutQuestion, selected: number | undefined): { points: number; correct: boolean } {
  if (selected === undefined) return { points: 0, correct: false };
  const correct = q.scores ? (q.scores[selected] ?? 0) >= 4 : selected === q.answerIndex;
  if (q.section === 'tkp') return { points: q.scores?.[selected] ?? (correct ? 5 : 1), correct };
  if (ONE_POINT.has(q.section)) return { points: correct ? 1 : 0, correct };
  return { points: correct ? TRYOUT_CONFIG.pointsPerCorrect : 0, correct };
}

/** `answers[i]` = indeks pilihan untuk soal ke-i; undefined = tidak dijawab. */
export function scoreTryout(questions: readonly TryoutQuestion[], answers: readonly (number | undefined)[]): TryoutResult {
  const sections: SectionResult[] = [];
  for (const section of SECTIONS) {
    const items = questions.map((q, i) => ({ q, a: answers[i] })).filter(({ q }) => q.section === section);
    if (items.length === 0) continue;
    let points = 0, correct = 0, answered = 0;
    for (const { q, a } of items) {
      const r = pointsFor(q, a);
      points += r.points;
      if (r.correct) correct++;
      if (a !== undefined) answered++;
    }
    const oneEach = ONE_POINT.has(section);
    const maxPoints = items.length * (oneEach ? 1 : TRYOUT_CONFIG.pointsPerCorrect);
    const ratio = points / maxPoints;
    const official = isSkd(section) ? TRYOUT_CONFIG.skdOfficial[section] : undefined;
    const passingRatio = official ? official.passing / official.max : undefined;
    sections.push({
      section, label: SECTION_LABEL[section], total: items.length, answered, correct, points, maxPoints,
      unit: oneEach ? 'benar' : 'poin', ratio,
      passingRatio, meetsScaledPassing: passingRatio === undefined ? undefined : ratio >= passingRatio,
    });
  }
  return {
    sections,
    totalCorrect: sections.reduce((s, r) => s + r.correct, 0),
    totalAnswered: sections.reduce((s, r) => s + r.answered, 0),
    total: questions.length,
  };
}

