# Roadmap

Hal-hal di bawah ini sengaja BELUM dikerjakan. Urutannya kira-kira dari yang paling bernilai.

## Segera berguna (masih PWA)

- **Verifikasi konten oleh manusia.** Semua kartu masih `draft`. Cocokkan dengan teks resmi, lalu ubah `status` menjadi `approved` di JSON (atau setujui lewat halaman Review). Prioritas: 3018 dari 3814 kartu bertanda `needsVerification`.
- **Kutipan teks resmi di `content/sources/`.** Saat fondasi dibuat, situs peraturan resmi menolak akses otomatis. Isi folder ini dengan teks pasal yang disalin dari sumber resmi, lalu pakai generator.
- **Lebih banyak kartu per sub-topik.** Pustaka sekarang 3814 kartu di 33 topik; banyak topik baru baru berisi 8-16 kartu. Feed tanpa batas akan mendaur ulang kartu lebih cepat untuk topik tipis.
- **Peta cakupan (jujur).** Belum "seluruh ilmu hukum". Sudah ada: pengantar ilmu hukum, HTN, HAN/PTUN, perdata, acara perdata, pidana, acara pidana, pidana khusus, peradilan anak, peradilan militer, peradilan agama, keluarga & waris, dagang/bisnis, internasional, HAM, agraria, ketenagakerjaan, lingkungan, adat, HKI, konsumen & persaingan, etika hakim, ilmu perundang-undangan, pemilu, pajak, siber & PDP, perbankan & pasar modal, hukum kesehatan (enam terakhir masih tipis, 10-17 kartu). Acara pidana KUHAP baru: praperadilan, upaya paksa, keadilan restoratif, dan DPA ditulis dari artikel ulasan (`content/sources/kuhap-2025-praperadilan-rj-dpa.md`), belum dari teks UU; pengakuan bersalah (plea bargain) dan sidang DPA menurut SEMA 1/2026 ditulis dari berita Hukumonline (`content/sources/sema-1-2026-plea-dpa.md`), teks SEMA belum dibaca langsung; upaya hukum atas putusan bebas ditulis sebagai perdebatan dari artikel MARINews dan kolom Hukumonline (`content/sources/kuhap-2025-upaya-hukum-putusan-bebas.md`), nomor pasal belum dicocokkan dengan teks UU; saksi mahkota ditulis dari kolom Hukumonline dan artikel MARINews (`content/sources/kuhap-2025-saksi-mahkota.md`), nomor pasal juga belum dicocokkan; kritik keadilan restoratif di tahap penyelidikan dari artikel opini MARINews (`content/sources/kuhap-2025-rj-penyelidikan.md`); lima penyaring kasasi Pasal 299 ayat (2) dan PERMA 2/2026 (pedoman pemidanaan terorisme) dari MARINews (`content/sources/kuhap-2025-pembatasan-kasasi.md`). SEMA 4/2026 disebut di artikel tetapi belum dibaca. Alasan PK Pasal 318 ayat (5)-(6), PK kedua, dan usulan enam lapis disiplin pemeriksaan PK dari MARINews (`content/sources/kuhap-2025-peninjauan-kembali.md`). Permufakatan jahat, persiapan, dan percobaan KUHP Nasional (Pasal 13-19) beserta indikator batas persiapan/pelaksanaan dari MARINews (`content/sources/kuhp-2023-persiapan-percobaan.md`); plafon sepertiga untuk permufakatan jahat disimpulkan dari urutan dalam artikel, belum dicek ke teks Pasal 13. UU 1/2026 tentang Penyesuaian Pidana (minimum khusus dihapus kecuali HAM berat/terorisme/korupsi/TPPU, pola kumulatif-alternatif, Pasal 3 ayat (7), eksekusi denda) dari dua artikel MARINews (`content/sources/uu-1-2026-penyesuaian-pidana.md`); daftar pasal UU Narkotika yang dicabut berbeda antara metadata BPK dan artikel, belum dicek ke teks resmi. Belum: hukum laut lebih dalam, teknik perancangan peraturan, yurisprudensi pilihan, SEMA/PERMA selain SEMA 1/2026.
- **CPNS: TIU figural** sudah ada di Tryout sebagai gambar (keputusan 84); kartu di feed masih teks (keputusan 83). TIU dan TKP masih sedikit soal per sub-topik.
- **Ekspor status review.** Persetujuan di halaman Review tersimpan lokal; belum ada cara menuliskannya kembali ke file JSON repo selain mengedit manual.
- **Pengukur lebar teks sungguhan** untuk template SVG (sekarang perkiraan per karakter).
- **Sinkron narasi dengan scene** (durasi scene mengikuti lama ucapan) dan pilihan suara.
- **Virtualisasi feed** bila pemakaian sangat panjang (ratusan post) terasa berat di ponsel; sekarang hanya `content-visibility: auto`.
- **Skeleton loader** untuk layar yang dimuat lambat (sekarang teks "Memuat…"; di Chromium desktop rute lazy terbuka hampir seketika, jadi belum diprioritaskan).
- **Cek di ponsel fisik:** inset area aman atas (`pt-safe`) dan gestur geser story baru dites di Chromium dengan emulasi sentuh, belum di perangkat Android sungguhan.
- **Tes komponen terperinci di peramban.** `npm run smoke` sudah jalan di CI sebelum deploy, tetapi hanya cek kasar (error konsol, beberapa teks, screenshot).

- **Periksa ulang bocoran panjang opsi** bila bank diperbesar (tes `bank soal terkurasi` menjaga batas 45% per bagian).
- **Perbarui materi pokok SKB begitu MA menerbitkannya** (SKB CAT 30 Maret - 6 April 2027). Sekarang dipakai daftar 2024. Tambah juga: potensi akademik tertulis dan membaca kitab kuning (calon hakim agama) belum ada.
- **Teks resmi PermenPANRB 18/2026, KepmenPANRB 674/2026, dan UU Perampasan Aset** belum dibaca langsung (hanya ringkasan media).
- **Bank Tryout** (lihat status terbaru di bagian paling bawah). Materi pokok SKB 2026, teks resmi PermenPANRB 18/2026 dan KepmenPANRB 674/2026 belum dapat dibaca langsung. Potensi akademik dan kitab kuning belum ada.

## Fase lanjutan

- **Aplikasi Android native dengan pembatasan aplikasi.** Membungkus PWA (Trusted Web Activity atau Capacitor) dan menambah modul native yang memakai izin statistik pemakaian/aksesibilitas, supaya Instagram bisa dibatasi atau baru terbuka setelah kuota belajar selesai. Ini satu-satunya jalan untuk pemblokiran sungguhan.
- **Render MP4 otomatis.** `scripts/render-reels.ts` sudah bisa merender satu reel secara manual. Lanjutannya: render semua reel di CI, tambah audio narasi (TTS yang lisensinya jelas), dan pakai hasilnya sebagai kartu `video`.
- **Sinkronisasi antar perangkat.** Sekarang hanya export/import JSON manual. Pilihan: berkas di penyimpanan awan milik pengguna, atau backend kecil dengan akun.
- **Paket konten terpisah dari aplikasi**, supaya kartu bisa diperbarui tanpa build ulang.
- **Statistik retensi** (kurva lupa per topik, prediksi kesiapan ujian).

## TOEFL dan psikotes (belum lengkap)
- **Listening TOEFL** disajikan sebagai bacaan, tanpa audio (keputusan 80; `toefl-listening.json`).
- **Written Expression TOEFL** (error identification): 14 kartu di `toefl-written.json`. Target 25 soal per tes belum tercapai.
- **Bank TOEFL**: Reading 50 soal (18 + 12 + 20 kartu), sudah mencapai target. Structure 31 kartu melengkapi kalimat dan 14 error identification; format per tes perlu dicocokkan dengan `content/sources/toefl-itp-level1-format.md`.
- **Psikotes**: deret angka, hitung cepat, Kraepelin, dan analogi verbal sudah dibuat program (`psikotes.test.ts`, `analogi.test.ts`); figural bergambar ada di Tryout. Tes kepribadian belum ada.
- **Timer** sekarang per mode (keputusan 81).

## Login dan riwayat
- **Login Google belum diuji dari ujung ke ujung.** Halaman Masuk menunggu `GOOGLE_CLIENT_ID` (lihat keputusan 76). Tanpa ID itu, halaman hanya menampilkan pesan.
- **Sinkron Drive belum diuji end-to-end.** Butuh Client ID, API Google Drive aktif di proyek yang sama, dan scope `drive.appdata` di layar persetujuan. Klasifikasi scope (sensitif atau tidak) belum dipastikan. Lihat keputusan 77.
- **Verifikasi AI:** pemeriksaan kutipan sudah jalan (64 kartu SKB dan kartu lain, lihat status terbaru). Pengecekan 3 harian dijadwalkan lewat tugas terjadwal (lihat keputusan 79 dan 82).
- **Sinkron otomatis** belum ada; sengaja manual (keputusan 77). Pertimbangkan ulang bila riwayat sering tidak tersinkron.
- **Timer** sekarang per mode (keputusan 81).

## Rencana besar (disetujui 2026-12-08)
- **Selesai:** sinkron Drive v2 (skor, progres, streak, favorit). Lihat keputusan 78.
- **Selesai:** pipeline verifikasi AI (metadata verifikasi per kartu, kutipan verbatim, tanggal dan standar yang dipakai). Pengecekan terjadwal 3 harian dibuat sebagai tugas terjadwal.
- **Berikutnya:** bank soal untuk TWK, TIU, TKP, SKB, TOEFL (termasuk Listening sebagai bacaan, keputusan 80), dan psikotes diperbesar sesuai target di rencana.
- **Sebagian selesai:** timer per mode dan skor per bagian sudah ada. Penyelarasan dengan format terbaru menunggu dokumen resmi.
- **Catatan:** tombstone untuk favorit yang dihapus, dan UI verifikasi di halaman Review.

## Status login dan nilai (diperbarui)
- **GOOGLE_CLIENT_ID belum diatur di repo GitHub (variabel `total_count: 0`).** Tanpa variabel itu, login dan simpan nilai tidak bisa dipakai di situs. Langkah: buat OAuth Client ID tipe Web application di Google Cloud, tambahkan origin `https://odinguard009.github.io` (plus localhost untuk uji lokal), lalu di GitHub: Settings → Secrets and variables → Actions → Variables → `GOOGLE_CLIENT_ID`. Deploy ulang setelahnya.
- Tombol simpan nilai dan halaman Masuk sudah dibangun; belum diuji dari ujung ke ujung dengan akun asli.


## Status terbaru (2026-12-08)
- **Verifikasi SKB:** 91 dari 137 kartu SKB berkutipan verbatim. Terbaru: kartu gugatan sederhana (Pasal 1 angka 1 Perma 4/2019, `content/sources/perma-4-2019-gugatan-sederhana.md`); pilihan jawabannya ditulis ulang agar hanya berisi nilai gugatan. Sebelumnya: dua kartu Perma 1/2016 (`content/sources/perma-1-2016-mediasi.md`). Kartu kewajiban mediasi ditulis ulang: jawaban lama "putusan batal demi hukum" tidak ada di Perma 1/2016 (itu aturan Perma 1/2008); kini sesuai Pasal 3 ayat (4). Kartu jangka waktu mediasi: kata "kerja" dihapus karena Pasal 24 menulis "hari". Sebelumnya: kartu hutan negara (Pasal 1 angka 4 UU 41/1999, `content/sources/uu-41-1999-kehutanan.md`, dari cuplikan BPK, belum dibaca dari berkas penuh) dan kartu uji PP oleh MA (Pasal 24A ayat (1) UUD 1945). Sebelumnya: tiga kartu, yaitu kewenangan PTUN (Pasal 1 angka 10 UU 5/1986, `content/sources/uu-5-1986-ptun.md`), tenggang 90 hari PTUN (Pasal 55 UU 5/1986), dan syarat grasi (Pasal 2 ayat (2) UU 22/2002, `content/sources/uu-22-2002-grasi.md`). Perubahan UU 9/2004, UU 51/2009, dan UU 5/2010 belum dicocokkan untuk pasal-pasal ini. Sebelumnya: satu kartu fidusia (Pasal 14 ayat (3) UU 42/1999, `content/sources/uu-42-1999-fidusia.md`). Sebelumnya: empat kartu HIR (Pasal 118, 125, 163, 164; `content/sources/hir-1926.md` dari salinan JDIH MA). Jawaban tiga kartu HIR disesuaikan dengan teks pasal, dan kartu serta-merta belum bisa dikutip karena Pasal 180 tidak memuat istilah itu. Terakhir ditambah: tiga kartu KUHAP (tersangka Pasal 90 ayat (1), penahanan Pasal 102 ayat (1)-(2), undue delay lewat Pasal 159 ayat (1)); kartu arbitrase (Pasal 59 ayat (3) UU 48/2009, pertanyaan dan jawabannya ditulis ulang agar sesuai teks); HAM berat (Pasal 7 UU 26/2000); kartu Tipikor (Pasal 6 huruf b dan c UU 46/2009, salinan PDF dari UNUD); tiga kartu PKDRT (Pasal 2 ayat (1), 5, 28 UU 23/2004, `content/sources/uu-23-2004-pkdrt.md`); dan tiga kartu TPKS (Pasal 4 ayat (1), 23, 25 UU 12/2022, `content/sources/uu-12-2022-tpks.md`; jawaban "9 jenis" diperbaiki karena Pasal 4 ayat (1) memuat sembilan jenis secara lengkap).
- **Sisa 46 kartu SKB tanpa kutipan**, dibagi dua jenis:
  - Sumber sudah ada di `content/sources/` tetapi pasalnya belum dikutip atau tidak cocok: sebagian besar pasal UU 48/2009 yang dirujuk kartu (Pasal 2, 3, 8, 13, 27) tidak ada di berkas parsialnya; UU 14/1985 (Pasal 30 judex juris tidak memuat istilah yang dimaksud; Pasal 31, 46, 47, 69 belum ada); Pasal 56 UU 2/2004 tidak memuat aturan kasasi; SPPA Pasal 7 ayat (2) (kutipan terpisah per butir, belum bisa lolos ambang kunci); Pengadilan Tipikor Pasal 5 (berkas hanya memuat Pasal 6, 25, dan 26; URL JDIH yang dicoba mengembalikan 404); Pengadilan Pajak; dan KUHP Pasal 1, 3, 65 (tidak ada di berkas).
  - Sumber belum ada: HIR, RBg, Perma, UU Grasi, UU TPKS, UU PKDRT, UU Fidusia, UU Kehutanan, UUD 1945 Pasal 24C, dan UU Perampasan Aset (hanya ringkasan media).
- **Bank SKB** belum mencapai ±300 soal. Penambahan soal baru butuh sumber teks lengkap.
- **Desktop (≥1024 px):** navigasi samping (`SideNav`); feed dan Reels tetap 480 px, Tryout dan Tinjauan 760 px. Ponsel tidak berubah.
- **Pintasan keyboard tryout:** panah kiri/kanan pindah soal, huruf A–E memilih jawaban. Angka tidak dipakai (lihat keputusan 89).
- **Smoke test:** CI lolos penuh. Di lingkungan lokal, langkah `16-review-setujui` sempat menggantung; pada putaran berikutnya lolos penuh tanpa perubahan kode, jadi kemungkinan besar masalah waktu atau keadaan peramban lokal (belum dipastikan). Ditambah cek desktop 1440 px: navigasi samping tampil, navigasi bawah tersembunyi, dan panel nomor soal Tryout tampil.
- **Verifikasi 2026 terhadap JDIH/Lembaran Negara resmi:** belum dilakukan; butuh dokumen resmi.
- **Ditunda atas permintaan pemilik:** login Google (`GOOGLE_CLIENT_ID`).

## Rencana update (2026-12-19)

Dibuat dari pemeriksaan repo dan saran advisor. Cakupan: materi, sistem, UI/UX. Hal di luar repo (hukum di luar isi kartu, politik) tidak masuk rencana ini.

Kondisi awal (pemeriksaan 2026-12-19): build, lint, `npm test` (227 tes), `validate:content` (3.733 kartu, semua draft), `verify:quotes` (91 kartu terverifikasi, 0 masalah kutipan), dan `npm run smoke` (tanpa error konsol) lulus.

Topik paling tipis (jumlah kartu): psikotes 7 (dibantu generator program, jadi bukan prioritas kartu), adat 57, perbankan-pasar-modal 58, siber 60, perundang-undangan 62, asn 64, pajak 67, konsumen-persaingan 70, kebangsaan 72, hki 73, kesehatan 73, agraria 74, peradilan-militer 77, peradilan-agama 80.

**Urutan kerja:**

1. **Verifikasi materi (dampak tertinggi).** 2.937 kartu masih `needsVerification`. Sumber teks resmi diambil satu per satu lewat `content/sources/`. Kartu hanya dinaikkan ke terverifikasi bila kutipan lolos `verify:quotes` (keputusan 82 dan 87). Bila situs resmi menolak akses otomatis, dicatat di sini dan tidak dipaksa.
2. **Kartu baru untuk topik tipis.** Batch 20-30 kartu per commit. Setiap batch: `validate:content` dan `npm test` lulus. Kartu tetap `draft`, wajib `source`, tanpa nomor pasal yang tidak diyakini (`needsVerification: true` bila ragu). Jumlah di README dan ROADMAP disamakan dengan `validate:content` setiap batch.
3. **Sistem.** Penulisan persetujuan dari halaman Review kembali ke JSON (membuka jalan verifikasi manusia). Statistik kesiapan per topik sebagai fungsi murni di `src/domain` dengan tes.
4. **UI/UX.** Skeleton loader untuk layar lambat. Perbaikan dari screenshot smoke. Batasan anti-doomscroll tetap: tanpa angka sosial, notifikasi, timer sesi, dan feed tetap tanpa batas. Tiap perubahan UI punya screenshot sebelum dan sesudah.

**Batasan:** deploy berjalan saat push ke `main`, jadi semua perubahan dikerjakan di branch `update/rencana-2027` dan tidak langsung ke `main`. Subagent dilarang oleh CLAUDE.md repo ini.

**Status:** rencana ini belum dikerjakan isinya. Baseline di atas sudah dijalankan; batch kartu pertama belum dimulai.
- **Batch 1 (2026-12-19):** 13 kartu baru untuk topik adat di `content/cards/adat-03.json`, semua `draft` dan `needsVerification: true`. Sumber: UUD 1945 Pasal 18B ayat (2) dan 28I ayat (3), UU 5/1960 (pasal belum dicek), Putusan MK 35/PUU-X/2012 (kutipan belum dicek), dan sisanya materi buatan sendiri. `validate:content` 3.746 kartu, `npm test` lulus, `verify:quotes` 94 terverifikasi (91 awal + Pasal 18B dari artikel sekunder + amar MK 35/2012 dan UUPA Pasal 5 dari sumber resmi).
- **Smoke ulang (2026-12-19):** `npm run build` dan `npm run smoke` lulus setelah batch 1, tanpa error konsol.
- **Kutipan pertama (2026-12-19):** kartu adat Pasal 18B ayat (2) diberi `verification` dengan kutipan dari `content/sources/uud-1945-18b-masyarakat-adat.md`. Sumbernya artikel sekunder Rechtsvinding, bukan naskah resmi. Naskah resmi masih perlu dicocokkan.
- **Amar MK 35/2012 (2026-12-19):** kartu hutan adat diverifikasi dari ikhtisar resmi MK (`content/sources/mk-35-puu-x-2012-hutan-adat.md`). Kartu UUPA Pasal 5 tidak diverifikasi: dua salinan UU 5/1960 berbeda (BPK tanpa frasa "sepanjang tidak bertentangan dengan kepentingan nasional dan negara", Wikisource dengan frasa itu). Perlu dicek ke naskah resmi.
- **UUPA Pasal 5 (2026-12-19):** kutipan dari salinan BPK (`content/sources/uu-5-1960-uupa-pasal-5.md`) memuat frasa "sepanjang tidak bertentangan dengan kepentingan nasional dan Negara", sama dengan opsi kartu. Konflik dengan salinan Wikisource sudah selesai: pratinjau sebelumnya hanya memotong bagian awal teks BPK.
- **Persetujuan Review ke repo (2026-12-19):** `scripts/apply-approvals.ts` membaca cadangan JSON dari Pengaturan dan menaikkan kartu draft yang disetujui pemilik menjadi `approved`. Diuji dengan tes (`tests/approvals.test.ts`) dan dry-run pada id yang tidak ada. Belum diuji dengan cadangan asli pemilik.
- **Batch 2 (2026-12-19):** 8 kartu kuis baru untuk kebangsaan di `content/cards/kebangsaan-02.json` (Pancasila dan simbol negara), semua `draft` dan `needsVerification: true`. Sumber: rujukan Pembukaan UUD 1945 dan materi buatan sendiri tanpa nomor pasal. `validate:content` 3.754 kartu, `npm test` 230 lulus.
- **Batch 3 (2026-12-19):** 8 kartu kuis baru untuk ASN di `content/cards/asn-04.json` (jenis pegawai, nilai dasar, dan komponen SKD). Semua `draft` dan `needsVerification: true`. Sumber materi buatan sendiri tanpa nomor pasal. Penjelasan nilai dasar perlu dicek ke naskah UU ASN yang berlaku. `validate:content` 3.762 kartu, `npm test` 230 lulus.
- **Batch 4 (2026-12-19):** 8 kartu kuis baru untuk HKI di `content/cards/hki-03.json` (hak cipta, merek, paten, rahasia dagang). Semua `draft` dan `needsVerification: true`. Sumber materi buatan sendiri tanpa nomor pasal. Jangka waktu paten perlu dicek ke undang-undang. `validate:content` 3.770 kartu, `npm test` 230 lulus.
- **Batch 5 (2026-12-19):** 9 kartu kuis baru untuk perbankan dan pasar modal di `content/cards/perbankan-pasar-modal-02.json` (saham, obligasi, bursa, reksa dana, BI, LPS, OJK, intermediasi, dividen). Semua `draft` dan `needsVerification: true`. Sumber materi buatan sendiri tanpa nomor pasal. `validate:content` 3.779 kartu, `npm test` 230 lulus.
- **Batch 6 (2026-12-19):** 9 kartu kuis baru untuk konsumen dan persaingan usaha di `content/cards/konsumen-persaingan-03.json` (hak informasi, iklan menyesatkan, garansi, jalur sengketa, monopoli, kartel, merger, harga predator, tujuan persaingan). Semua `draft` dan `needsVerification: true`. Sumber materi buatan sendiri tanpa nomor pasal. Istilah dan batasan hukum perlu dicek ke UU Perlindungan Konsumen dan UU Persaingan Usaha. `validate:content` 3.788 kartu, `npm test` 230 lulus.
- **Batch 7 (2026-12-19):** 8 kartu kuis baru untuk siber di `content/cards/siber-02.json` (phishing, 2FA, kata sandi, malware, pembaruan, cadangan data, enkripsi, minimisasi data). Semua `draft` dan `needsVerification: true`. Materi keamanan digital umum, tanpa nomor pasal. Kategori data spesifik dan istilah PDP perlu dicek ke undang-undang yang berlaku. `validate:content` 3.797 kartu, `npm test` 230 lulus.
- **Batch 8 (2026-12-19):** 9 kartu kuis baru untuk lingkungan di `content/cards/lingkungan-03.json` (3R, pencemaran, keanekaragaman hayati, AMDAL, pembangunan berkelanjutan, konservasi, gas rumah kaca, limbah B3, pencemar membayar). Semua `draft` dan `needsVerification: true`. Materi umum tanpa nomor pasal. Definisi resmi dan batas baku mutu perlu dicek ke UU Lingkungan Hidup. `validate:content` 3.806 kartu, `npm test` 230 lulus.
- **Batch 9 (2026-12-19):** 8 kartu kuis baru untuk HAM di `content/cards/ham-02.json` (sifat universal, hak sipil dan politik, hak ekonomi-sosial-budaya, kewajiban negara, hak yang tidak dapat dikurangi, genosida, kejahatan terhadap kemanusiaan, Komnas HAM). Semua `draft` dan `needsVerification: true`. Materi umum tanpa nomor pasal. Definisi kejahatan HAM berat perlu dicek ke UU Pengadilan HAM. `validate:content` 3.814 kartu, `npm test` 230 lulus.
- **Pasal 28I ayat (3) (2026-12-19):** kartu adat diverifikasi dengan naskah UUD NRI 1945 dari mkri.id (`content/sources/uud-1945-28i-masyarakat-tradisional.md`). Opsi jawaban diubah menjadi "28I (3)" agar cocok dengan naskah resmi. `verify:quotes` 106 terverifikasi.
- **Sisa kartu adat tanpa kutipan (9):** semua definisi umum (hukum adat tidak tertulis, tanah ulayat, awig-awig, sasi, nagari, sifat dinamis, marga, peran tetua adat, delik adat sebagai pemulihan keseimbangan). Tidak ada pasal atau naskah resmi yang saya temukan untuk kalimat-kalimat ini. Kutipan dari buku teks atau artikel tidak saya pakai sebagai bukti.
- **Peradilan agama, Pasal 54 UU 7/1989 (2026-12-19):** kartu hukum acara diverifikasi dengan teks asli UU 7/1989 dari BPK (`content/sources/uu-7-1989-peradilan-agama-pasal-54.md`). Perubahan oleh UU 3/2006 dan 50/2009 belum dicek untuk pasal ini. `verify:quotes` 106 terverifikasi.
- **Peradilan agama, Pasal 59 ayat (2) UU 7/1989 (2026-12-19):** kartu batal menurut hukum diverifikasi dengan salinan BPHN (`content/sources/uu-7-1989-peradilan-agama-pasal-59.md`). Perubahan UU 3/2006 dan 50/2009 belum dicek. Pasal 70 ayat (2) belum diverifikasi karena teks PDF BPK terpotong dan tidak rapi. `verify:quotes` 106 terverifikasi.
- **Peradilan agama, Pasal 70 ayat (2) UU 7/1989 (2026-12-19):** kartu hak banding istri diverifikasi dengan salinan BPHN (`content/sources/uu-7-1989-peradilan-agama-pasal-70.md`). Perubahan UU 3/2006 dan 50/2009 belum dicek. `verify:quotes` 106 terverifikasi.
- **Peradilan agama, batch verifikasi (2026-12-19):** kartu diverifikasi dengan salinan BPHN UU 7/1989 (`content/sources/uu-7-1989-peradilan-agama-pasal-70-6.md`, `...-pasal-68-80-84.md`, `...-pasal-71-79.md`): Pasal 68 ayat (1), 70 ayat (6), 71 ayat (2), 79, 80 ayat (1), 84 ayat (4). Dua opsi jawaban disesuaikan dengan kata dalam UU ("Kekuatan penetapan gugur", "Tidak dapat dimintakan banding atau kasasi"). Perubahan UU 3/2006 dan 50/2009 belum dicek. `verify:quotes` 106 terverifikasi.
- **Peradilan agama, Pasal 66 ayat (2) dan 73 ayat (1) (2026-12-19):** kartu tempat pengajuan cerai diverifikasi dengan salinan BPHN (`content/sources/uu-7-1989-peradilan-agama-pasal-66-73.md`). Opsi "Termohon (istri)" dan "Penggugat (isteri)" disesuaikan menjadi "Termohon" dan "Penggugat (istri)" mengikuti kata dalam UU. `verify:quotes` 106 terverifikasi.
- **Awig-awig (2026-12-19):** kartu adat diverifikasi dengan definisi di Peraturan Gubernur Bali Nomor 4 Tahun 2020 (`content/sources/pergub-bali-4-2020-awig-awig.md`). Opsi jawaban dan penjelasan diubah mengikuti definisi resmi, karena versi sebelumnya memuat klaim tentang sanksi yang tidak ada di definisi itu. `verify:quotes` 106 terverifikasi.
- **Status pemeriksaan (2026-12-19):** lint, build, `npm test` (230 tes), `verify:quotes` (106 terverifikasi, 0 masalah), dan `validate:content` (3.814 kartu, semua draft) lulus pada `main`. Belum ada perubahan materi baru yang bisa diverifikasi dari sumber resmi.
- **Batch SKD/SKB/psikotes/TOEFL (2026-12-19):** 47 kartu kuis baru, semua `draft` dan `needsVerification: true`:
  - SKB (`content/cards/skb-ma-2024-02.json`, 8 kartu): topik dari materi pokok resmi MA TA 2024 (Pengumuman No. 41/SEK/PENG.KP1.1.6/XI/2024, `https://www.mahkamahagung.go.id/media/13210`). Isi kartu berupa hukum umum (UUD 24 ayat (2), KUHAP 183 dan 184, UU 46/2009, UU 11/2012, UU 37/2004), belum dicek satu per satu ke naskah.
  - TWK (`content/cards/twk-04.json`, 8 kartu): pasal UUD 1945 dan pedoman umum. Belum ada kutipan terverifikasi.
  - TIU (`content/cards/tiu-05.json`, 10 kartu): soal hitung dan logika buatan sendiri. Jawaban sudah dihitung ulang.
  - TKP (`content/cards/tkp-04.json`, 7 kartu): skor 1 sampai 5, jawaban di skor tertinggi. Tidak ada rujukan resmi.
  - Psikotes (`content/cards/psikotes-02.json`, 6 kartu): deret dan klasifikasi buatan sendiri.
  - TOEFL struktur (`content/cards/toefl-structure-02.json`, 8 kartu): tata bahasa umum.
  - **Batas:** aturan SKD 2026 (KepmenPANRB 674/2026: 110 soal, TWK 30, TIU 35, TKP 45, ambang TWK 65, TIU 80, TKP 166) hanya ditemukan di pemberitaan media. Naskah resminya belum dibaca, dan belum dipakai untuk kartu. Tidak ditemukan aturan SKB 2027.
  - `validate:content` 3.861 kartu, `npm test` 230 lulus, `npm run lint` lulus.
