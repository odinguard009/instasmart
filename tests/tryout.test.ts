import { describe, expect, it } from 'vitest';
import { modeTotal, TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import { butirKartu } from '../src/config/kisiSkb';
import { library } from '@/content';
import { buildTryout, fromCard, scoreTryout, type TryoutSource } from '@/domain/tryout';
import { generateTiu, TIU_GENERATOR_COUNT } from '@/domain/tiuGenerator';
import { describeFigur } from '@/domain/figuralVisual';
import { createRng } from '@/lib/rng';

const skbTopicIds = new Set(library.topics.filter((t) => t.group === TRYOUT_CONFIG.skbGroup).map((t) => t.id));
const source: TryoutSource = { cards: library.cards, skbTopicIds, excludeIds: new Set() };
const modes = Object.keys(TRYOUT_CONFIG.modes) as TryoutMode[];

const TOTAL: Record<TryoutMode, number> = { gabungan: 100, skd: 100, skb: 100, toefl: 30, psikotes: 60 };

describe('komposisi mode', () => {
  it.each(modes)('mode %s berjumlah sesuai tabel total', (mode) => {
    expect(modeTotal(mode)).toBe(TOTAL[mode]);
  });
  it('mode CPNS tetap 100 soal', () => {
    for (const mode of ['gabungan', 'skd', 'skb'] as const) expect(modeTotal(mode)).toBe(TRYOUT_CONFIG.totalQuestions);
  });
});

describe('durasi per mode', () => {
  it.each(modes)('mode %s punya durasi simulasi positif', (mode) => {
    expect(TRYOUT_CONFIG.modes[mode].timerMinutes).toBeGreaterThan(0);
  });
});

describe('buildTryout', () => {
  it.each(modes)('mode %s menghasilkan soal unik sesuai total, kunci valid, tiap soal berpenjelasan', (mode) => {
    const qs = buildTryout(source, mode, createRng(`uji-${mode}`));
    expect(qs).toHaveLength(TOTAL[mode]);
    expect(new Set(qs.map((q) => q.id)).size).toBe(TOTAL[mode]);
    for (const q of qs) {
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.answerIndex).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex).toBeLessThan(q.options.length);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(5);
      if (q.scores) expect(q.scores[q.answerIndex]).toBe(Math.max(...q.scores));
    }
  });

  it('seed berbeda menghasilkan set soal berbeda; seed sama menghasilkan set yang sama', () => {
    const a = buildTryout(source, 'gabungan', createRng('a')).map((q) => q.question);
    const b = buildTryout(source, 'gabungan', createRng('b')).map((q) => q.question);
    const a2 = buildTryout(source, 'gabungan', createRng('a')).map((q) => q.question);
    expect(a).toEqual(a2);
    expect(a).not.toEqual(b);
  });

  it('mode default (gabungan): soal di luar SKB dan TWK punya penjelasan bahasa bayi', () => {
    for (let n = 0; n < 20; n++) {
      const qs = buildTryout(source, 'gabungan', createRng(`s${n}`));
      expect(qs.filter((q) => q.section !== 'skb' && q.section !== 'twk' && !q.simple)).toHaveLength(0);
    }
  });

  it('membuang kartu yang dilaporkan dan kartu berlabel peraturan lama', () => {
    const first = buildTryout(source, 'skb', createRng('x'));
    const excluded = new Set(first.slice(0, 30).map((q) => q.id));
    const second = buildTryout({ ...source, excludeIds: excluded }, 'skb', createRng('x'));
    expect(second.some((q) => excluded.has(q.id))).toBe(false);
    for (const q of first) expect(TRYOUT_CONFIG.excludedWording.test(`${q.question} ${q.explanation}`)).toBe(false);
  });

  it('posisi kunci tersebar, tidak menumpuk di satu huruf', () => {
    const counts = [0, 0, 0, 0, 0];
    for (let n = 0; n < 10; n++) for (const q of buildTryout(source, 'gabungan', createRng(`p${n}`))) counts[q.answerIndex] = (counts[q.answerIndex] ?? 0) + 1;
    for (const c of counts.slice(0, 4)) expect(c / 1000).toBeLessThan(0.4);
  });
});

describe('scoreTryout', () => {
  const qs = buildTryout(source, 'gabungan', createRng('skor'));
  it('semua benar: TWK/TIU x5, TKP skor tertinggi, SKB 1 per benar', () => {
    const answers = qs.map((q) => q.answerIndex);
    const r = scoreTryout(qs, answers);
    const by = Object.fromEntries(r.sections.map((s) => [s.section, s]));
    expect(by.twk?.points).toBe(55);
    expect(by.tiu?.points).toBe(65);
    expect(by.tkp?.points).toBe(80);
    expect(by.skb?.points).toBe(60);
    expect(r.totalCorrect).toBe(100);
    expect(by.twk?.meetsScaledPassing).toBe(true);
  });
  it('tanpa jawaban bernilai nol dan tidak lolos ambang batas', () => {
    const r = scoreTryout(qs, []);
    expect(r.totalAnswered).toBe(0);
    for (const s of r.sections) {
      expect(s.points).toBe(0);
      if (s.section !== 'skb') expect(s.meetsScaledPassing).toBe(false);
    }
  });
  it('TKP memberi skor sesuai pilihan, bukan hanya benar/salah', () => {
    const idx = qs.findIndex((q) => q.section === 'tkp');
    const q = qs[idx];
    const worst = q?.scores ? q.scores.indexOf(Math.min(...q.scores)) : 0;
    const answers = qs.map(() => undefined) as (number | undefined)[];
    answers[idx] = worst;
    const tkp = scoreTryout(qs, answers).sections.find((s) => s.section === 'tkp');
    expect(tkp?.points).toBe(Math.min(...(q?.scores ?? [1])));
  });
});

describe('generator TIU', () => {
  it('menghasilkan soal valid: empat pilihan unik, kunci ada, bukan pengecoh ganda', () => {
    for (let n = 0; n < 400; n++) {
      for (const g of generateTiu(TIU_GENERATOR_COUNT, createRng(`g${n}`))) {
        const all = [g.correct, ...g.wrongs];
        expect(new Set(all).size, g.question).toBe(4);
        expect(g.simple.length).toBeGreaterThan(20);
      }
    }
  });
  it('kunci deret aritmetika, persen, kecepatan, dan umur dihitung ulang secara mandiri', () => {
    for (let n = 0; n < 300; n++) {
      for (const g of generateTiu(TIU_GENERATOR_COUNT, createRng(`v${n}`))) {
        const nums = (g.question.match(/\d+/g) ?? []).map(Number);
        const deret = /^Tentukan angka berikutnya dari deret: ([\d, ]+), …$/.exec(g.question);
        if (deret && /Selisih tiap suku tetap/.test(g.explanation)) {
          const s = (deret[1] ?? '').split(', ').map(Number);
          expect(Number(g.correct)).toBe((s[4] ?? 0) + ((s[1] ?? 0) - (s[0] ?? 0)));
        }
        if (/^\d+% dari/.test(g.question)) expect(Number(g.correct)).toBe(((nums[0] ?? 0) * (nums[1] ?? 0)) / 100);
        if (/km\/jam selama/.test(g.question)) expect(Number(g.correct)).toBe((nums[0] ?? 0) * (nums[1] ?? 0));
        const umur = /^Umur Ayah (\d+) kali umur Dani. Jumlah umur mereka (\d+)/.exec(g.question);
        if (umur) expect(Number(g.correct)).toBe((Number(umur[2]) / (Number(umur[1]) + 1)) * Number(umur[1]));
      }
    }
  });
});

describe('bank soal terkurasi', () => {
  const curated = library.cards.filter(
    (c): c is Extract<typeof c, { type: 'quiz' }> => c.type === 'quiz' && Boolean(c.simpleExplanation),
  );
  const bySection = (sec: 'twk' | 'tkp' | 'skb' | 'toefl') =>
    curated.filter((c) => (sec === 'skb' ? skbTopicIds.has(c.topicId) : c.topicId === sec));

  it.each(['gabungan', 'skd'] as const)('mode %s tidak memakai soal cadangan di 20 seed berbeda', (mode) => {
    for (let i = 0; i < 20; i++) {
      const qs = buildTryout(source, mode, createRng(`bank-${mode}-${i}`));
      const tanpaSederhana = qs.filter((q) => !q.generated && q.section !== 'skb' && q.section !== 'twk' && !q.simple);
      expect(tanpaSederhana.map((q) => q.id)).toEqual([]);
    }
  });

  it('setiap mode terisi penuh, dan SKB serta TWK hanya berisi kartu yang kuncinya terbukti (doktrin hanya untuk pembagian hukum)', () => {
    for (const mode of modes) {
      for (let i = 0; i < 5; i++) {
        const qs = buildTryout(source, mode, createRng(`bukti-${mode}-${i}`));
        expect(qs.length).toBe(modeTotal(mode));
        const doktrin = new Set(library.cards.filter((c) => c.type === 'quiz' && c.doctrine && butirKartu(c).includes('pembagian-hukum')).map((c) => c.id));
        const tanpaBukti = qs.filter((q) => q.section === 'twk' || q.section === 'skb').filter((q) => q.proof !== 'ai' && !(q.section === 'skb' && q.proof === 'doktrin' && doktrin.has(q.id)));
        expect(tanpaBukti.map((q) => q.id)).toEqual([]);
      }
    }
  });

  it('bank terkurasi cukup untuk kebutuhan mode gabungan dan skd per bagian', () => {
    for (const mode of ['gabungan', 'skd'] as const) {
      const { counts } = TRYOUT_CONFIG.modes[mode];
      expect(bySection('twk').length).toBeGreaterThanOrEqual(counts.twk ?? 0);
      expect(bySection('tkp').length).toBeGreaterThanOrEqual(counts.tkp ?? 0);
      expect(bySection('skb').length).toBeGreaterThanOrEqual('skb' in counts ? counts.skb : 0);
    }
  });

  it('bank TOEFL memuat bacaan dan cukup untuk mode TOEFL', () => {
    expect(bySection('toefl').length).toBeGreaterThanOrEqual(TRYOUT_CONFIG.modes.toefl.counts.toefl ?? 0);
    const bacaan = bySection('toefl').filter((c) => c.passage);
    expect(bacaan.length).toBeGreaterThan(0);
  });

  it('mode psikotes dan toefl tidak memakai soal cadangan', () => {
    const qs = buildTryout(source, 'toefl', createRng('bank-toefl-1'));
    expect(qs.filter((q) => !q.simple)).toEqual([]);
    expect(buildTryout(source, 'psikotes', createRng('bank-psi')).every((q) => q.generated)).toBe(true);
  });

  it('kunci tidak bocor lewat panjang opsi: kunci terpanjang tunggal di bawah 45% per bagian', () => {
    for (const sec of ['twk', 'tkp', 'skb', 'toefl'] as const) {
      const cards = bySection(sec);
      const bocor = cards.filter((c) => {
        const len = c.options.map((o) => o.length);
        const max = Math.max(...len);
        return len[c.answerIndex] === max && len.filter((l) => l === max).length === 1;
      }).length;
      expect(bocor / cards.length, `bagian ${sec}`).toBeLessThan(0.45);
    }
  });
});

describe('bacaan TOEFL', () => {
  it('fromCard menyalin passage dari kartu; soal biasa tidak punya passage', () => {
    const bacaan = library.cards.find((c) => c.type === 'quiz' && Boolean(c.passage));
    expect(bacaan).toBeDefined();
    if (bacaan?.type !== 'quiz') return;
    const q = fromCard(bacaan, 'toefl', createRng('bacaan'));
    expect(q.passage).toBe(bacaan.passage);
    const biasa = library.cards.find((c) => c.type === 'quiz' && !c.passage && c.topicId === 'twk');
    if (biasa?.type === 'quiz') expect(fromCard(biasa, 'twk', createRng('biasa')).passage).toBeUndefined();
  });
});

describe('figural bergambar di Tryout', () => {
  it('mode skd memuat figural bergambar dengan pilihan dan kunci yang konsisten', () => {
    const qs = buildTryout(source, 'skd', createRng('figural-skd'));
    const figs = qs.filter((q) => q.figure);
    expect(figs.length).toBeGreaterThan(0);
    for (const q of figs) {
      expect(q.figure?.options).toHaveLength(q.options.length);
      expect(q.options[q.answerIndex]).toBe(describeFigur(q.figure?.options[q.answerIndex] ?? { sisi: 0, isi: 'putih' }));
    }
  });
});

describe('kualitas pilihan kartu', () => {
  it('setiap kartu kuis punya pilihan yang unik', () => {
    const duplikat = library.cards
      .filter((c) => c.type === 'quiz' && new Set(c.options).size !== c.options.length)
      .map((c) => c.id);
    expect(duplikat).toEqual([]);
  });
});

describe('bentuk dan panjang kunci TKP', () => {
  // Bank tryout = kartu TKP yang punya penjelasan sederhana (yang diutamakan saat menyusun soal).
  const tkp = library.cards.filter((c): c is Extract<typeof c, { type: 'quiz' }> => c.type === 'quiz' && c.topicId === 'tkp' && Boolean(c.simpleExplanation));
  const MEN = /^(me|mem|men|meng|meny|menge|ber|be)/i;

  it('kunci yang satu-satunya bukan kata kerja meN-/ber- tetap jarang (di bawah 6%)', () => {
    const odd = tkp.filter((c) => {
      const flags = c.options.map((o) => MEN.test(o));
      return flags.filter((f) => !f).length === 1 && !flags[c.answerIndex];
    });
    expect(odd.length / tkp.length).toBeLessThan(0.06);
  });

  it('kunci yang satu-satunya paling pendek tetap jarang (di bawah 6%)', () => {
    const shortest = tkp.filter((c) => {
      const lens = c.options.map((o) => o.length);
      const min = Math.min(...lens);
      return lens[c.answerIndex] === min && lens.filter((l) => l === min).length === 1;
    });
    expect(shortest.length / tkp.length).toBeLessThan(0.06);
  });
});

describe('soal kembar', () => {
  it('satu tryout tidak memuat teks soal yang sama dua kali', () => {
    const card = library.cards.find((c) => c.type === 'quiz' && skbTopicIds.has(c.topicId) && c.verification);
    if (!card || card.type !== 'quiz') throw new Error('tidak ada kartu SKB terbukti');
    const twins: TryoutSource = { ...source, cards: [card, { ...card, id: `${card.id}-kembar` }] };
    const skb = buildTryout(twins, 'gabungan', createRng('kembar')).filter((q) => q.section === 'skb');
    expect(skb).toHaveLength(1);
  });
});
