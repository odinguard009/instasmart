# Daftar kartu yang masih bertanda perlu diverifikasi

`kartu-bertanda.csv`: 5435 kartu (diperbarui otomatis oleh skrip). Status ditentukan OTOMATIS dari teks kartu (nomor UU yang disebut), bukan hasil membaca kartu satu per satu.

| status | jumlah | arti |
|---|---|---|
| sumber_ada_belum_terbukti | 3163 | kartu menyebut peraturan yang teksnya pernah dipakai, tetapi kuncinya belum terbukti |
| sumber_belum_ada | 571 | menyebut peraturan yang teksnya belum diambil |
| belum_dipilah | 1271 | tidak menyebut dasar hukum |
| tidak_ada_kunci_hukum | 423 | soal TKP: tidak ada pasal yang bisa membuktikan kunci |

`catatan-manual.csv` berisi temuan hasil membaca (menimpa status otomatis). Status `sumber_ada_belum_terbukti` hanya berarti kartu menyebut peraturan yang kita punya, bukan bahwa pasti bisa dibuktikan.

Catatan: pengecek kutipan hanya mencocokkan kata, bukan makna.
