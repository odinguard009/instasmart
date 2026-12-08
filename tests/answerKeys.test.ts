import { describe, expect, it } from 'vitest';
import { choiceFromKey } from '@/features/tryout/answerKeys';

describe('pintasan keyboard pilihan jawaban', () => {
  it('huruf A–E (besar atau kecil) memilih indeks yang sesuai', () => {
    expect(choiceFromKey('a', 5)).toBe(0);
    expect(choiceFromKey('E', 5)).toBe(4);
  });

  it('menolak huruf di luar jumlah pilihan soal', () => {
    expect(choiceFromKey('e', 4)).toBeUndefined();
    expect(choiceFromKey('d', 4)).toBe(3);
  });

  it('angka tidak memilih jawaban, supaya hasil hitung yang diketik tidak salah terbaca', () => {
    expect(choiceFromKey('1', 5)).toBeUndefined();
    expect(choiceFromKey('4', 5)).toBeUndefined();
  });

  it('mengabaikan tombol lain', () => {
    expect(choiceFromKey('ArrowLeft', 5)).toBeUndefined();
    expect(choiceFromKey('f', 5)).toBeUndefined();
  });
});
