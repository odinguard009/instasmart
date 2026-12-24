# Daftar kartu yang masih bertanda perlu diverifikasi

`kartu-bertanda.csv`: 5152 kartu (diperbarui otomatis oleh skrip). Status ditentukan OTOMATIS dari teks kartu (nomor UU yang disebut), bukan hasil membaca kartu satu per satu.

| status | jumlah | arti |
|---|---|---|
| sumber_ada_belum_terbukti | 3079 | kartu menyebut peraturan yang teksnya pernah dipakai, tetapi kuncinya belum terbukti |
| sumber_belum_ada | 420 | menyebut peraturan yang teksnya belum diambil |
| belum_dipilah | 1228 | tidak menyebut dasar hukum |
| tidak_ada_kunci_hukum | 423 | soal TKP: tidak ada pasal yang bisa membuktikan kunci |

`catatan-manual.csv` berisi temuan hasil membaca (menimpa status otomatis). Status `sumber_ada_belum_terbukti` hanya berarti kartu menyebut peraturan yang kita punya, bukan bahwa pasti bisa dibuktikan.

Catatan: pengecek kutipan hanya mencocokkan kata, bukan makna.

## Audit 24 Desember 2026

- **Sampel 100 kartu belum terbukti** (non-TKP, seed 20261224, dari 5.675): dibaca AI tanpa mencocokkan sumber. Tidak ditemukan kunci yang jelas salah; beberapa soal kabur (mis. adat-g5-053). Artinya kesalahan masih bisa sampai sekitar 3%, bukan nol.
- **Sampel 100 kartu terbukti SKB/TWK** (seed 424242, dari 4.972): kunci dibandingkan dengan kutipannya, tidak ditemukan yang tidak didukung. Ini tidak membuktikan naskah yang dikutip masih berlaku.
- **Pasal yang pernah diubah:** pencocokan otomatis menemukan 122 kartu terbukti yang kutipannya dari naskah lama dan tidak ditemukan utuh dalam undang-undang pengubah yang tersedia. 108 dikembalikan ke "belum terbukti" (termasuk 23 kartu akad syariah); sisanya dipertahankan karena berlabel "sebelum diubah" atau bunyi pasalnya terbukti tetap (KUHP Pasal 8, 458, 466; UU 12/2011 Pasal 9). Pencocokan ini tidak sempurna: 1.355 kartu terbukti tidak menyebut pasangan undang-undang dan pasal yang bisa diperiksa mesin.
- **Keterbatasan sampel:** yang diperiksa hanya apakah kutipan mendukung kunci, bukan apakah hukumnya masih berlaku. Satu soal sampel (htn-g4-006) punya pilihan yang juga bisa dibenarkan; pilihannya sudah diganti.
- **Tryout** tidak memakai soal SKB/TWK yang pengecohnya berekor tempelan ("dalam ketentuan yang berlaku", "pedagang", "kepala desa", dan sejenisnya) karena jawabannya mudah ditebak. Kartunya tetap ada di Reels dan Ulang.
- Banyak pengecoh lain tetap lemah, jadi skor tryout cenderung lebih tinggi daripada ujian asli.

## Buku (mulai 24 Desember 2026)

Halaman Buku dibuat dari `content/books-src/*.txt` oleh `scripts/build-books.py`: kutipan diambil langsung dari `content/sources/` (bukan diketik), lalu dicek `npm run verify:quotes`. Rangkuman, contoh, dan pengecoh soal ditulis AI dan tidak terbukti oleh kutipan. Teks sumber KUHP hasil OCR dan KUHPerdata dari Wikisource; keduanya bukan naskah resmi. Daftar bab: `docs/RENCANA-BUKU.md`.

Sampel baca ulang KUHP Buku Kesatu (24 Desember 2026, acak seed 20261224): 9 pokok dan 9 soal dibandingkan dengan kutipannya; tidak ditemukan rangkuman atau kunci yang bertentangan. Ini pemeriksaan sampel oleh AI, bukan jaminan seluruh isi benar. Sebelumnya diperbaiki: pemisahan pasal di berkas sumber KUHP dan KUHPerdata (pasal hilang menempel ke pasal sebelumnya, sebagian halaman terlewat), Pasal 615-616 yang sudah dihapus tidak bisa dikutip, dan soal yang kuncinya terbaca dari pertanyaan.

Sampel baca ulang KUH Perdata Buku III (24 Desember 2026, seed 30303): 14 pokok dan 12 soal dibandingkan dengan kutipannya; tidak ditemukan kunci yang bertentangan. Koreksi sesudah tinjauan: kutipan Pasal 1296 dan 1754 di sampel itu ternyata terpotong sebelum bagian yang mendukung rangkumannya, dan sudah diperbaiki. Catatan: naskah sumber Wikisource kadang menyalin beda dari terjemahan baku (mis. rumusan syarat tertulis di Pasal 1851). Status tiap bab hanya menyebut pengecualian yang punya dasar tersimpan (SEMA 3/1963); perubahan oleh undang-undang lain belum diperiksa pasal demi pasal.

## PIH tahap 3, gelombang 1 (2026-12-24)

- Bukti "doktrin" = kutipan pendek buku ajar/artikel (peta: `content/books-src/doktrin/pih.txt`), bukan peraturan; tidak masuk tryout.
- Semua pasangan soal-kunci-kutipan gelombang ini dibaca ulang oleh AI; yang salah atau tidak didukung kutipan diperbaiki, dibuang, atau dibiarkan "belum terbukti".
- Belum ditinjau ahli.

## PIH tahap 3, gelombang 2 (2026-12-24)

- Bab PIH 1, 2, 4, 5, 6 ditambahkan. Pasal 433 BW disesuaikan dengan Putusan MK 93/PUU-XX/2022 (teks disalin dari JDIH MA, bukan salinan putusan).
- Kartu kembar disembunyikan. Kartu yang belum terbukti tetap tersembunyi.

## KUHP Buku Kedua, tahap 4 (2026-12-24)

- Isi: 37 bab (Pasal 188–624), satu pokok atau lebih per Bagian/Paragraf, penjelasan per bab bukan per pasal. Ditulis AI, belum ditinjau ahli.
- Banding kata per kata antara salinan UU 1/2023 di repo dan anotasi MK 2026 (`content/sources/asal/mk-anotasi-uu-1-2023.txt`), serta rumusan UU 1/2026 dengan salinan kedua (datacenter.ortax.org, id 26832, pihak ketiga). Kesalahan pindai yang ditemukan diperbaiki (mis. "kategori M" menjadi "kategori VI"; kata "menyerahkan" di Pasal 342 dan "memengaruhi" di Pasal 281 yang hilang). Kedua salinan pembanding juga hasil ekstraksi otomatis; beberapa halaman tidak sejajar (mis. Pasal 376–377) sehingga tidak terbanding.
- Tinjauan advisor menemukan: contoh Pasal 373 yang seharusnya 291, pokok Pasal 318 dan 336 yang tidak sesuai kutipan, dan beberapa delik aduan yang belum dicantumkan. Sudah diperbaiki. Pemeriksaan otomatis tidak menangkap jenis kesalahan ini, jadi masih mungkin ada yang tersisa.
- Sampel baca ulang 30 pokok (seed 7): tidak ditemukan yang bertentangan dengan kutipannya.
- Putusan MK yang dipakai: 275/PUU-XXIII/2025, 27/PUU-XXIV/2026, 282/PUU-XXIII/2025 (dari anotasi MK; pencarian putusan sesudahnya tidak menyeluruh).

## KUH Perdata Buku IV dan II, tahap 5 (2026-12-24)

- Isi: Buku IV 7 bab, Buku II 21 bab. Penjelasan per bab, bukan per pasal. Ditulis AI, belum ditinjau ahli.
- Teks sumber (Wikisource) dibandingkan otomatis dengan anotasi MK. **Kedua salinan bisa salah di tempat yang sama**, jadi kecocokan keduanya bukan bukti teksnya benar.
- Kesalahan sumber yang mengubah makna: Pasal 831 (kata "tidak" hilang), 1150 (barang diserahkan "oleh kreditur"), 1152 (asas inbezitstelling terbalik). Untuk ketiganya dipakai rumusan pembanding dari pihak ketiga (`content/sources/kuhperdata-831/1150/1152-subekti.md`). Pasal 1156 juga tampak keliru ("debitur dapat menuntut") dan tidak dijadikan pokok atau soal.
- Salah salin "dari" menjadi "dan" (sekitar 200 tempat di Buku I-III), serta "pewanis", "wansan", "din", diperbaiki berdasarkan konteks kalimat. Perbaikan ini tidak dibandingkan dengan naskah cetak; mungkin ada yang terlewat.
- Pasal 1966 tidak dipakai (teks terpotong di kedua salinan).
- Belum diperiksa: pasal mana saja dari Buku II yang sudah digeser UUPA; rumusan undang-undang ketenagakerjaan terkini soal upah (dipakai amar MK 67/PUU-XI/2013 dari salinan pihak ketiga); hipotek untuk benda selain tanah; upah dalam Pasal 1968-1969.
- Sampel baca ulang 22 pokok Buku II: tidak ditemukan yang bertentangan; tinjauan advisor sesudahnya menemukan salah salin di kutipan dan dua contoh yang kurang syarat (sudah diperbaiki). Artinya sampel tidak cukup untuk menjamin seluruh isi.

## KUH Perdata Buku I, tahap 5 (2026-12-24)

- Isi: 19 bab (I-XVIII dan XIVA), Pasal 1-498. Penjelasan per bab, bukan per pasal. Ditulis AI, belum ditinjau ahli.
- Status keberlakuan per bab hanya seluas sumber yang dibaca (UU 1/1974, UU 23/2006, SEMA 3/1963, putusan MK yang tercatat di bab). Bab yang tidak ditemukan aturan penggantinya ditandai "belum dipastikan".
- **Koreksi atas kesalahan sendiri:** penggantian "dan" menjadi "dari" yang dilakukan sebelumnya (lihat bagian tahap 5 di atas) sebagian salah, misalnya "keuntungan dan kerugian" menjadi "keuntungan dari kerugian", dan sempat tayang. Seluruh penggantian diperiksa ulang baris per baris; yang salah sudah dikembalikan.
- Berkas Buku I tidak memuat bunyi Pasal 330; dipakai salinan di `content/sources/kuhperdata-330.md` (sumber pihak ketiga yang sama).
- Kutipan pokok dibaca ulang terhadap ringkasannya. Pembacaan pertama melewatkan beberapa (ditemukan tinjauan advisor: Pasal 186, 233, 300, 329b, 331a, 355 dan salah pindai "dan" di Pasal 200 dan 320); sudah diperbaiki. Belum ada pembacaan oleh ahli.
- Buku lain (KUHP, KUHPerdata II-IV) disaring dengan skrip (kata ringkasan yang tidak ada di kutipan); yang tertandai dibaca, dan beberapa kutipan diperpanjang. Saringan kata tidak menangkap semua ketidaksesuaian.

## Tahap 6: Formil & Materiil, PHI, Sejarah Hukum (2026-12-24)

- Isi: 12 bab (3 buku) dengan soal latihan baru dan lama. Ditulis AI, belum ditinjau ahli.
- Sumber konsep: modul Universitas Terbuka ISIP4131 (Deliarnoor), buku ajar PHI (Sulastri), dan satu skripsi UIN Suska (bunyi aturan Jepang 1942, sumber tangan kedua). Semuanya diberi label "doktrin" dan tidak masuk tryout. Kutipan diekstrak otomatis dari PDF; salah ekstraksi (pemenggalan kata, nomor halaman) dirapikan, salah ketik penulis dibiarkan.
- Sumber peraturan: UU 20/2025 (Pasal 4, 361, 362, 369), UU 12/2011, UU 48/2009, UU 5/1986, UU 7/1989, UU 31/1997, KUHP, HIR, KUHPerdata, Aturan Peralihan UUD 1945. Pasal 361, 362, 369 diketik rapi dari PDF jdih.kemnaker.go.id dan dibandingkan kata per kata dengan teks PDF; bedanya hanya salah pindai dan rujukan Lembaran Negara yang dipangkas. Permohonan uji Pasal 361 huruf c ditolak MK (393/PUU-XXIV/2026). Penyisiran putusan MK dicatat di `status-berlaku.md` (cakupannya tidak lengkap).
- Versi pertama (commit 0468406) sempat dikirim sebelum ringkasan dibandingkan dengan kutipannya. Tinjauan advisor menemukan: status Aturan Peralihan yang salah, beberapa teks melebihi kutipan, kutipan tanpa subjek, asas dan sumber hukum yang belum tercakup, serta soal yang menggandakan kartu lama. Sesudah itu seluruh 12 bab dibaca ulang dan diperbaiki. Belum ada pembacaan oleh ahli.
- Sejarah hukum terutama bersandar pada satu buku ajar; tanggal dan nomor Staatsblad tidak dibandingkan dengan sumber primer. Sejarah tidak ada di daftar materi SKB 2024, jadi soal barunya tidak masuk tryout.
- Pasangan materiil-formil untuk TUN, agama, dan militer adalah ringkasan penulis materi, bukan bunyi satu pasal.
- Perubahan sesudah UU 5/1986, UU 7/1989, dan UU 31/1997 diperiksa terbatas: Pasal 47 UU 5/1986 tidak diubah menurut matriks pihak ketiga (regulasiair.com); Pasal 54 UU 7/1989 tidak diubah UU 3/2006 atau UU 50/2009; UU 31/1997 dan Pasal 116 UU 51/2009 terkena putusan MK (lihat `status-berlaku.md`). Pasal lain yang dikutip tidak diperiksa satu per satu.
- RUU Hukum Acara Perdata belum disahkan menurut pencarian Desember 2026 (satu sumber firma hukum, 14 Desember 2026).
- Sapuan salah pindai pada seluruh kutipan buku (pola terbatas) menemukan dan memperbaiki: sisa ", , ," di KUHP Pasal 5, "47O", "7l8", dan koma ganda di KUHPerdata. Sapuan pola tidak menjamin tidak ada salah pindai lain.
