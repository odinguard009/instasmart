/**
 * ID klien OAuth Web Google. Publik (bukan rahasia): di-build dari variabel VITE_GOOGLE_CLIENT_ID.
 * Kosong = login belum dikonfigurasi, dan halaman Masuk menampilkan pesan, bukan tombol mati.
 */
export const GOOGLE_CLIENT_ID: string = String(import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();

/** Kunci penyimpanan identitas lokal. Sengaja TERPISAH dari state pengguna agar tidak ikut export. */
export const ACCOUNT_STORAGE_KEY = 'instasmart:akun:v1';

export const LAST_SYNC_STORAGE_KEY = 'instasmart:sinkron:v1';
