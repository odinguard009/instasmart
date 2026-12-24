# Daftar kartu yang masih bertanda perlu diverifikasi

`kartu-bertanda.csv`: 5102 kartu (diperbarui otomatis oleh skrip). Status ditentukan OTOMATIS dari teks kartu (nomor UU yang disebut), bukan hasil membaca kartu satu per satu.

| status | jumlah | arti |
|---|---|---|
| sumber_ada_belum_terbukti | 2890 | kartu menyebut peraturan yang teksnya pernah dipakai, tetapi kuncinya belum terbukti |
| sumber_belum_ada | 549 | menyebut peraturan yang teksnya belum diambil |
| belum_dipilah | 1233 | tidak menyebut dasar hukum |
| tidak_ada_kunci_hukum | 423 | soal TKP: tidak ada pasal yang bisa membuktikan kunci |

`catatan-manual.csv` berisi temuan hasil membaca (menimpa status otomatis). Status `sumber_ada_belum_terbukti` hanya berarti kartu menyebut peraturan yang kita punya, bukan bahwa pasti bisa dibuktikan.

Catatan: pengecek kutipan hanya mencocokkan kata, bukan makna.

## Audit 24 Desember 2026

- **Sampel 100 kartu belum terbukti** (non-TKP, seed 20261224, dari 5.675): dibaca AI tanpa mencocokkan sumber. Tidak ditemukan kunci yang jelas salah; beberapa soal kabur (mis. adat-g5-053). Artinya kesalahan masih bisa sampai sekitar 3%, bukan nol.
- **Sampel 100 kartu terbukti SKB/TWK** (seed 424242, dari 4.972): kunci dibandingkan dengan kutipannya, tidak ditemukan yang tidak didukung. Ini tidak membuktikan naskah yang dikutip masih berlaku.
- **Pasal yang pernah diubah:** 106 kartu terbukti mengutip pasal yang pernah diubah. Ditinjau per undang-undang: kutipan dari naskah konsolidasi (KUP), berlabel "sebelum diubah/dicabut" (tidak dipakai tryout), atau bunyi yang dipakai tidak berubah. Lemah: 23 kartu akad syariah mengutip Penjelasan Pasal 19 UU 21/2008 naskah 2008, sedangkan Pasal 19 diganti UU 4/2023.
- **Tryout** tidak memakai soal SKB/TWK yang pengecohnya berekor tempelan ("dalam ketentuan yang berlaku" dan sejenisnya) karena jawabannya mudah ditebak. Kartunya tetap ada di Reels dan Ulang.
