import { describe, expect, it } from 'vitest';
import { checkQuotes, keyOverlap, normalizeForQuote } from '@/content/verification';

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

describe('aturan kualitas kutipan', () => {
  it('kutipan di bawah 25 karakter ditolak sebagai terlalu pendek', () => {
    const cards = [{ id: 'pendek', verification: { quotes: [{ sourceFile: 'uu.md', quote: 'Hak Milik' }] } }];
    expect(checkQuotes(cards, read)[0]?.reason).toBe('kutipan-terlalu-pendek');
  });

  it('kunci yang tidak muncul di kutipan ditandai', () => {
    const cards = [{ id: 'salah-kunci', keyText: 'Bank Indonesia menerbitkan uang', verification: { quotes: [{ sourceFile: 'uu.md', quote: 'Pengadilan HAM merupakan pengadilan khusus yang berada di lingkungan Peradilan Umum.' }] } }];
    expect(checkQuotes(cards, read).map((p) => p.reason)).toEqual(['kunci-tidak-di-kutipan']);
  });

  it('keyOverlap: kunci yang kata-katanya ada di kutipan lolos', () => {
    expect(keyOverlap('pengadilan khusus', 'Pengadilan HAM merupakan pengadilan khusus yang berada')).toBe(1);
  });

  it('singkatan lembaga negara disamakan dengan nama lengkapnya', () => {
    expect(keyOverlap('DPR', 'Dewan Perwakilan Rakyat memegang kekuasaan membentuk undang-undang.')).toBe(1);
    expect(keyOverlap('MA, DPR, dan Presiden', 'diajukan oleh Mahkamah Agung, Dewan Perwakilan Rakyat, dan Presiden')).toBe(1);
  });

  it('singkatan tidak cocok dengan lembaga lain yang namanya mirip', () => {
    expect(keyOverlap('DPR', 'Dewan Perwakilan Daerah dapat mengajukan rancangan undang-undang.')).toBe(0);
    expect(keyOverlap('Dewan Perwakilan Rakyat Daerah', 'Dewan Perwakilan Rakyat memegang kekuasaan membentuk undang-undang.')).toBeLessThan(0.6);
    expect(keyOverlap('DPRD', 'Dewan Perwakilan Rakyat memegang kekuasaan membentuk undang-undang.')).toBe(0);
  });
});
