const LETTERS = ['a', 'b', 'c', 'd', 'e'];

/**
 * Memetakan tombol huruf A–E ke indeks pilihan. Angka sengaja tidak dipakai: di soal berhitung, angka yang
 * diketik pengguna (mis. "4" sebagai hasil hitung) akan terbaca sebagai pilihan D. Mengembalikan undefined
 * bila bukan huruf pilihan atau melebihi jumlah pilihan soal ini. Fungsi murni supaya bisa dites.
 */
export function choiceFromKey(key: string, optionCount: number): number | undefined {
  const i = LETTERS.indexOf(key.toLowerCase());
  return i >= 0 && i < optionCount ? i : undefined;
}
