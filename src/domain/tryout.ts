/** Perakitan dan penilaian Tryout. Fungsi murni: seluruh keacakan datang dari `rng`. */
import { SECTION_LABEL, TRYOUT_CONFIG, type TryoutMode, type TryoutSection } from '@/config/tryout';
import type { Card, CardOf } from '@/content/schema';
import { proofLevel, type ProofLevel } from './moderation';
import { shuffle, type Rng } from '@/lib/rng';
import { generatePsikotes } from './psikotesGenerator';
import { generateTiu, type GeneratedQuestion } from './tiuGenerator';
import { describeFigur, generateFiguralVisual, type Figur, type FiguralVisual } from './figuralVisual';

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
  figure?: { stem: Figur[]; options: Figur[] };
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
    question: 'Figur kelima dari pola berikut adalah…',
    options: v.options.map(describeFigur),
    answerIndex: v.answerIndex,
    explanation: v.explanation,
    simple: v.simple,
    sourceLabel: 'Figural TIU bergambar buatan program; kunci dihitung dari pola sisi dan warna',
    generated: true,
    figure: { stem: v.stem, options: v.options },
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

/** Pilih `count` kartu: kartu dengan penjelasan sederhana lebih dulu, cadangan menyusul bila kurang. */
function drawCards(pool: QuizCard[], count: number, rng: Rng): QuizCard[] {
  const curated = shuffle(pool.filter((c) => c.simpleExplanation), rng);
  const fallback = shuffle(pool.filter((c) => !c.simpleExplanation), rng);
  return uniqueStems([...curated, ...fallback]).slice(0, count);
}

export function buildTryout(source: TryoutSource, mode: TryoutMode, rng: Rng): TryoutQuestion[] {
  const counts = TRYOUT_CONFIG.modes[mode].counts as Partial<Record<TryoutSection, number>>;
  const pools: Record<'twk' | 'tkp' | 'skb' | 'toefl', QuizCard[]> = { twk: [], tkp: [], skb: [], toefl: [] };
  for (const card of source.cards) {
    if (!isEligible(card, source.excludeIds)) continue;
    const section = sectionOf(card, source);
    if (!section || section === 'tiu' || section === 'psikotes') continue;
    if (PROVEN_ONLY.has(section) && (!card.verification || card.options.some((o, i) => i !== card.answerIndex && TRYOUT_CONFIG.fillerTail.test(o)))) continue;
    pools[section].push(card);
  }
  const out: TryoutQuestion[] = [];
  for (const section of SECTIONS) {
    const need = counts[section] ?? 0;
    if (need === 0) continue;
    if (section === 'tiu') {
      // Sekitar sepertiga soal TIU berupa figural bergambar (satu dari empat), sisanya dari generator teks.
      const visuals = Math.floor(need / 4);
      generateTiu(need - visuals, rng).forEach((g, n) => out.push(fromGenerated('tiu', n + 1, rng, g)));
      for (let n = 0; n < visuals; n++) out.push(fromFiguralVisual(n + 1, generateFiguralVisual(rng)));
    } else if (section === 'psikotes') {
      generatePsikotes(need, rng).forEach((g, n) => out.push(fromGenerated('psikotes', n + 1, rng, g)));
    } else {
      // Bagian terbukti diambil acak dari seluruh banknya: bank berpenjelasan sederhananya terlalu kecil, soal akan berulang.
      const picked = PROVEN_ONLY.has(section) ? uniqueStems(shuffle(pools[section], rng)).slice(0, need) : drawCards(pools[section], need, rng);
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

