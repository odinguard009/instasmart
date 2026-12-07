import { describe, expect, it } from 'vitest';
import { checkQuotes, normalizeForQuote } from '@/content/verification';

const sources: Record<string, string> = {
  'uu.md': '## Pasal 2\n\n"Pengadilan HAM merupakan  pengadilan khusus\nyang berada di lingkungan Peradilan Umum."',
};
const read = (f: string) => sources[f];

describe('pemeriksa kutipan verifikasi', () => {
  it('kutipan yang ada verbatim (spasi dan baris dirapikan) lolos', () => {
    const cards = [{ id: 'ok', verification: { quotes: [{ sourceFile: 'uu.md', quote: 'Pengadilan HAM merupakan pengadilan khusus yang berada di lingkungan Peradilan Umum.' }] } }];
    expect(checkQuotes(cards, read)).toEqual([]);
  });

  it('kutipan yang tidak ada di sumber ditolak', () => {
    const cards = [{ id: 'salah', verification: { quotes: [{ sourceFile: 'uu.md', quote: 'Pengadilan HAM bertugas di seluruh dunia.' }] } }];
    expect(checkQuotes(cards, read)).toEqual([{ cardId: 'salah', sourceFile: 'uu.md', reason: 'kutipan-tidak-ditemukan' }]);
  });

  it('berkas sumber yang tidak ada ditolak', () => {
    const cards = [{ id: 'hilang', verification: { quotes: [{ sourceFile: 'tidak-ada.md', quote: 'x' }] } }];
    expect(checkQuotes(cards, read)[0]?.reason).toBe('sumber-tidak-ada');
  });

  it('kartu tanpa verifikasi diabaikan; tanda kutip miring disamakan', () => {
    expect(checkQuotes([{ id: 'polos' }], read)).toEqual([]);
    expect(normalizeForQuote('Hakim\u2019s  “kata”')).toBe("Hakim's \"kata\"");
  });
});
