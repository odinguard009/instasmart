import { describe, expect, it } from 'vitest';
import type { Card } from '../src/content/schema';
import { checkQuotes } from '../src/content/verification';
import { eligibleCards, proofLevel } from '../src/domain/moderation';
import { buildTryout } from '../src/domain/tryout';
import { TRYOUT_CONFIG } from '../src/config/tryout';
import { butirKartu } from '../src/config/kisiSkb';
import { library } from '../src/content';
import { createRng } from '../src/lib/rng';

const cards = library.cards;
const doctrineOnly = cards.filter((c) => c.doctrine && !c.verification);
const sources = import.meta.glob<string>('../content/sources/*.md', { eager: true, query: '?raw', import: 'default' });
const readSource = (file: string) => sources[`../content/sources/${file}`];

describe('kartu doktrin', () => {
  it('diberi label doktrin dan boleh muncul di latihan', () => {
    expect(doctrineOnly.length).toBeGreaterThan(0);
    for (const card of doctrineOnly) expect(proofLevel(card), card.id).toBe('doktrin');
    expect(eligibleCards(doctrineOnly, {}, false)).toHaveLength(doctrineOnly.length);
  });

  it('kutipannya ada di berkas sumber dan memuat kunci; kutipan palsu gagal', () => {
    const asQuoteCard = (c: Card) => ({ id: c.id, keyText: c.type === 'quiz' ? c.options[c.answerIndex] : undefined, verification: c.doctrine });
    expect(checkQuotes(doctrineOnly.map(asQuoteCard), readSource)).toEqual([]);
    const palsu = { id: 'palsu', verification: { quotes: [{ sourceFile: 'doktrin-pih.md', quote: 'Kalimat ini tidak pernah ditulis di buku mana pun.' }] } };
    expect(checkQuotes([palsu], readSource)).toHaveLength(1);
  });

  it('hanya boleh masuk tryout SKB untuk butir pembagian hukum, yang jawabannya memang ajaran', () => {
    const skbTopicIds = new Set(library.topics.filter((t) => t.group === TRYOUT_CONFIG.skbGroup).map((t) => t.id));
    const boleh = new Set(doctrineOnly.flatMap((c) => (c.type === 'quiz' && butirKartu(c).includes('pembagian-hukum') ? [c.id] : [])));
    expect(boleh.size).toBeGreaterThan(0);
    const dilarang = new Set(doctrineOnly.filter((c) => !boleh.has(c.id)).map((c) => c.id));
    expect(dilarang.size).toBeGreaterThan(0);
    for (let n = 0; n < 20; n++) {
      const tryout = buildTryout({ cards: library.cards, skbTopicIds, excludeIds: new Set() }, 'skb', createRng(`d${n}`));
      expect(tryout.filter((q) => dilarang.has(q.id))).toEqual([]);
    }
  });

  it('soal sejarah hukum (tidak ada di daftar SKB) tidak masuk tryout SKB', () => {
    const sejarah = library.cards.filter((c) => c.id.startsWith('t6-sj-'));
    expect(sejarah.length).toBeGreaterThan(0);
    expect(sejarah.every((c) => c.doctrine && !c.verification)).toBe(true);
    expect(sejarah.filter((c) => c.type === 'quiz' && butirKartu(c).length > 0)).toEqual([]);
  });
});
