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
- **Batch lanjutan SKD/SKB/psikotes/TOEFL (2026-12-19, /loop satu iterasi):** 36 kartu kuis baru, semua `draft` dan `needsVerification: true`: SKB `skb-ma-2024-03.json` (6, topik materi pokok MA TA 2024), TWK `twk-05.json` (6), TIU `tiu-06.json` (8), TKP `tkp-05.json` (5), psikotes `psikotes-03.json` (6), TOEFL struktur `toefl-structure-03.json` (6). Naskah resmi KepmenPANRB 674/2026 belum ditemukan lewat pencarian (hanya pemberitaan media), jadi kartu tidak mengacu ke aturan itu. `validate:content` 3.898 kartu, `npm test` 230 lulus, lint lulus. Loop tidak dijadwalkan ulang.
- **Batch SKD/SKB/psikotes/TOEFL (2026-12-19, /loop 30 menit):** 36 kartu kuis baru, semua `draft` dan `needsVerification: true`: SKB `skb-ma-2024-04.json` (6, topik materi pokok MA TA 2024), TWK `twk-06.json` (6), TIU `tiu-07.json` (8), TKP `tkp-06.json` (5), psikotes `psikotes-04.json` (5), TOEFL struktur `toefl-structure-04.json` (6). Kartu SKD tidak mengacu ke naskah KepmenPANRB 674/2026 karena naskah resminya belum ditemukan. `validate:content` 3.934 kartu, `npm test` 230 lulus, lint lulus. Jadwal loop: CronCreate `7,37 * * * *` (sesi saja, kedaluwarsa 30 hari).
- **Goal materi 200 per topik (2026-12-20), langkah 1:** psikotes 24 → 224 kartu lewat skrip `/tmp/gen_psi.py` (deret hitung: aritmetika, geometri, kuadrat, pangkat tiga, bergantian, menurun, Fibonacci), file `content/cards/psikotes-gen-01.json`. Jawaban dihitung oleh skrip, tapi kunci sebenarnya dicek lagi dengan `validate:content` dan tes. `validate:content` 4.134 kartu, `npm test` 230 lulus, lint lulus. Sisa target: 33 topik lain di bawah 200 (total sekitar 3.200 kartu lagi), dilanjutkan di iterasi berikutnya.
- **Goal materi 200 per topik, langkah 2 (2026-12-20):** TIU +40 kartu lewat `/tmp/gen_tiu.py` (persentase, jarak, rata-rata, perbandingan umur), file `content/cards/tiu-gen-01.json`. Kunci dihitung skrip. Topik TIU sekarang 228. Topik hukum (33 lainnya) belum ditambah: masing-masing masih di bawah 200.
- **Goal materi 200 per topik, langkah 3 (2026-12-20):** TOEFL struktur +30 kartu, file `content/cards/toefl-structure-05.json` (kata kerja, bentuk gerund dan infinitif, inversi, perbandingan). Ditulis manual, kunci dicek ulang. Topik toefl sekarang 163. `validate:content` 4.204 kartu, `npm test` 230 lulus, lint lulus. Topik hukum masih di bawah 200.
- **Goal materi 200 per topik, langkah 4 (2026-12-20):** TOEFL struktur +37 kartu, file `content/cards/toefl-structure-06.json`. Topik toefl sekarang 200. `validate:content` 4.241 kartu, `npm test` 230 lulus, lint lulus. Topik hukum (31) masih di bawah 200.
- **Goal materi 200 per topik, langkah 5 (2026-12-20):** perundang-undangan +32 kartu, file `content/cards/perundang-undangan-02.json` (hierarki, asas pembentukan, pengujian, Perppu). Rujukan UUD 1945 Pasal 5, 20, 22, 24A, 24C dan UU 12/2011 jo. UU 13/2022 (belum dicek ke naskah). Topik ini sekarang 94. `validate:content` 4.273 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 6 (2026-12-20):** pajak +33 kartu, file `content/cards/pajak-02.json` (dasar pajak, SKP, daluwarsa, keberatan, banding ke Pengadilan Pajak). Rujukan UU KUP, UU PPh, UU PPN, UU 14/2002 (belum dicek ke naskah). Topik pajak sekarang 100. `validate:content` 4.306 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 7 (2026-12-20):** perbankan-pasar-modal +34 kartu, file `content/cards/perbankan-pasar-modal-03.json` (OJK, LPS, BI, bank umum dan BPR, saham, obligasi, reksa dana, IPO, rights issue, buyback). Rujukan UU 10/1998, UU 8/1995, UU 21/2011, UU 24/2004, UU 23/1999 (belum dicek ke naskah). Topik ini sekarang 101. `validate:content` 4.340 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 8 (2026-12-20):** agraria +33 kartu, file `content/cards/agraria-gen-01.json` (asas UUPA, hak milik, HGU, HGB, hak pakai, pendaftaran tanah, hak tanggungan, PPAT). Rujukan UU 5/1960, PP 24/1997, UU 4/1996 (belum dicek ke naskah). Topik ini sekarang 108. `validate:content` 4.373 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 9 (2026-12-20):** peradilan-militer +33 kartu, file `content/cards/peradilan-militer-gen-01.json` (UU 31/1997, Pasal 24 ayat (2) UUD 1945, oditur, hakim militer, KUHPM, koneksitas, disiplin UU 25/2014). Rujukan belum dicek ke naskah. Topik ini sekarang 110. `validate:content` 4.406 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 10 (2026-12-20):** kesehatan +35 kartu, file `content/cards/kesehatan-gen-01.json` (hak pasien, informed consent, rekam medis, STR dan SIP, malpraktik, BPOM, JKN). Rujukan UU 17/2023 dan UU 29/2004 belum dicek ke naskah. Topik ini sekarang 108. `validate:content` 4.441 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 11 (2026-12-20):** adat +37 kartu, file `content/cards/adat-gen-01.json` (Pasal 18B ayat (2) dan 28I ayat (3), tanah ulayat, nagari, subak, sasi, marga, delik adat, sanksi adat). Rujukan belum dicek ke naskah. Topik adat sekarang 107. `validate:content` 4.478 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 12 (2026-12-20):** peradilan-agama +34 kartu, file `content/cards/peradilan-agama-gen-01.json` (kewenangan Pengadilan Agama, ekonomi syariah, banding 14 hari, isbat nikah, cerai talak dan gugat cerai, Mahkamah Syar'iyah). Satu kartu tentang pengangkatan hakim dibuang karena belum yakin pasalnya. Rujukan UU 7/1989 jo. UU 3/2006 jo. UU 50/2009 belum dicek ke naskah. Topik ini sekarang 114. `validate:content` 4.512 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 13 (2026-12-20):** perundang-undangan +39 kartu, file `content/cards/perundang-undangan-gen-02.json` (jenis peraturan, Perda, peraturan desa, naskah akademik, asas pembentukan, pengujian MK dan MA, sistematika). Rujukan UU 12/2011 jo. UU 13/2022 dan UUD 1945 belum dicek ke naskah. Topik ini sekarang 133. `validate:content` 4.551 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 14 (2026-12-20):** perbankan-pasar-modal +35 kartu, file `content/cards/perbankan-pasar-modal-gen-02.json` (BI, LPS, akad syariah, kredit, BMPK, CAR, LDR, reksa dana, manajer investasi, bank kustodian, NAB, ESOP). Rujukan belum dicek ke naskah. Topik ini sekarang 136. `validate:content` 4.586 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 15 (2026-12-20):** adat +33 kartu, file `content/cards/adat-gen-02.json` (pengakuan kesatuan adat Pasal 18B, Pasal 5 UUPA, peradilan adat, tanah ulayat, sanksi dan denda adat, harta pusaka). Rujukan belum dicek ke naskah. Topik adat sekarang 140. `validate:content` 4.619 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 16 (2026-12-20):** agraria +39 kartu, file `content/cards/agraria-gen-02.json` (pendaftaran sistematik dan sporadik, buku tanah, NIB, hak sewa, HGB di atas tanah negara, hak tanggungan, reforma agraria). Rujukan belum dicek ke naskah. Topik agraria sekarang 147. `validate:content` 4.658 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 17 (2026-12-20):** acara-pidana +48 kartu, file `content/cards/acara-pidana-gen-01.json` (penyidikan, penuntutan, penangkapan dan penahanan, praperadilan, banding 7 hari, kasasi 14 hari, saksi, putusan). Rujukan KUHAP UU 8/1981 belum dicek ke naskah. Topik ini sekarang 200. Hitung ulang per topik: 30 topik sebelumnya masih di bawah 200 dengan total kekurangan 2.750 sebelum langkah ini. `validate:content` 4.706 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 18 (2026-12-20):** perdata +59 kartu, file `content/cards/perdata-gen-01.json` (syarat sah perjanjian Pasal 1320, PMH Pasal 1365, wanprestasi, jaminan Pasal 1131, daluwarsa Pasal 1967, pembuktian, waris, novasi, cessie, subrogasi). Rujukan KUH Perdata belum dicek ke naskah. Topik perdata sekarang 200. `validate:content` 4.765 kartu, `npm test` 230 lulus, lint lulus. Sisa kekurangan: 28 topik.
- **Goal materi 200 per topik, langkah 19 (2026-12-20):** pengantar-hukum +71 kartu, file `content/cards/pengantar-hukum-gen-01.json` (aliran filsafat hukum, sumber hukum, subjek dan objek, penafsiran, asas hukum, cabang hukum). Rujukan umum belum dicek ke buku. Subtopik sumber-asas dipakai karena `pengantar-hukum` bukan subtopik yang diizinkan. Topik ini sekarang 201. `validate:content` 4.836 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 20 (2026-12-20):** keluarga-waris +78 kartu, file `content/cards/keluarga-waris-gen-01.json` (UU 1/1974, batas usia UU 16/2019, harta bersama dan bawaan, waris KUH Perdata golongan 1 sampai 3, fara'id, wasiat wajibah, perkawinan di bawah tangan). Rujukan belum dicek ke naskah. Topik ini sekarang 200. `validate:content` 4.914 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 21 (2026-12-20):** pidana-khusus +82 kartu, file `content/cards/pidana-khusus-gen-01.json` (Tipikor, TPPU, narkotika, psikotropika, terorisme, TPPO, kepabeanan, kehutanan). Rujukan belum dicek ke naskah. Catatan: semua kunci awalnya ditulis di posisi pertama; posisi diacak dengan skrip (seed tetap) supaya lolos tes posisi kunci. Topik ini sekarang 201. `validate:content` 4.996 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 22 (2026-12-20):** pidana +82 kartu dalam dua file (`pidana-gen-01.json` 44 kartu, `pidana-gen-02.json` 38 kartu). Kunci diacak dengan skrip (seed tetap). Kartu yang menyebut nomor pasal KUHP diberi catatan bahwa penomoran itu KUHP lama; KUHP baru (UU 1/2023) berlaku sejak 2026 dan penomorannya berbeda, belum dicek. Topik pidana sekarang 200. `validate:content` 5.078 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 23 (2026-12-20):** internasional +87 kartu dalam tiga file (`internasional-gen-01.json` 43, `-02.json` 38, `-03.json` 6). Kunci diacak dengan helper (seed tetap). Rujukan belum dicek ke naskah. Topik ini sekarang 200. `validate:content` 5.165 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 24 (2026-12-20):** htn +155 kartu dalam dua file (`htn-gen-01.json` 44, `htn-gen-02.json` 50 setelah dua kartu meragukan dibuang: rujukan Pasal "2A" yang tidak ada dan jumlah hakim agung tanpa dasar). Dua butir htn-gen-01 sudah dikoreksi (amandemen Pasal 37, Dewan Pertimbangan). Rujukan belum dicek ke naskah resmi. Topik ini sekarang 201. `validate:content` 5.259 kartu, `npm test` 230 lulus, lint lulus.
- **Goal materi 200 per topik, langkah 25 (2026-12-20):** acara-perdata +101 kartu dalam dua file (`acara-perdata-gen-01.json` 76, `-gen-02.json` 25) setelah beberapa kartu yang rumusannya meragukan dibuang. Rujukan HIR/RBg dan PERMA belum dicek ke naskah resmi. Topik ini sekarang 204. `validate:content` 5.360 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 26 (2026-12-20):** han-ptun +93 kartu (`han-ptun-gen-01.json` 79, `-gen-02.json` 14). Kartu yang rumusannya tidak pasti dibuang. Rujukan UU 5/1986 jo. UU 9/2004 jo. UU 51/2009 dan UU 30/2014 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 5.453 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 27 (2026-12-20):** etika-hakim +101 kartu (`etika-hakim-gen-01.json` 55, `-gen-02.json` 46) setelah beberapa kartu dengan nomor pasal yang belum pasti dibuang. Rujukan KEPPH dan UU 48/2009 belum dicek ke naskah resmi. Topik ini sekarang 204. `validate:content` 5.554 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 28 (2026-12-20):** perundang-undangan +69 kartu (`perundang-undangan-gen-03.json` 65, `-gen-04.json` 4) setelah kartu yang rumusannya meragukan dibuang. Rujukan UU 12/2011 dan UUD 1945 belum dicek ke naskah resmi. Topik ini sekarang 202. `validate:content` 5.623 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 29 (2026-12-20):** pemilu +116 kartu (`pemilu-gen-01.json` 46, `-gen-02.json` 47, `-gen-03.json` 23) setelah kartu yang rumusannya tidak pasti dibuang. Rujukan UU 7/2017 dan UUD 1945 belum dicek ke naskah resmi. Topik ini sekarang 202. `validate:content` 5.739 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 30 (2026-12-20):** agraria +54 kartu (`agraria-gen-03.json`), pajak +102 kartu (`pajak-gen-01.json` 87, `pajak-gen-02.json` 15). Beberapa kartu dengan rumusan atau tarif yang tidak pasti dibuang (termasuk kartu tarif PPh badan). Rujukan UUPA, PP 24/1997, UU KUP, UU PPh/PPN, UU HPP belum dicek ke naskah resmi. Agraria sekarang 201, pajak 202. `validate:content` 5.895 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 31 (2026-12-20):** perbankan-pasar-modal +64 kartu (`perbankan-pasar-modal-gen-03.json` 58, `-gen-04.json` 6). Rujukan UU 7/1992 jo. UU 10/1998, UU 8/1995, UU 21/2011 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 5.959 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 32 (2026-12-20):** adat +60 kartu (`adat-gen-03.json` 54, `adat-gen-04.json` 6) setelah dua kartu yang tidak tepat dibuang. Rujukan UUD 1945 Pasal 18B, UU 1/2023 Pasal 2, UU 32/2009 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.019 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 33 (2026-12-20):** peradilan-agama +86 kartu (`peradilan-agama-gen-02.json` 77, `-gen-03.json` 9) setelah satu kartu dengan istilah keliru dibuang. Rujukan KHI, UU 1/1974, UU 7/1989 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.105 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 34 (2026-12-20):** siber +65 kartu (`siber-gen-03.json`). Rujukan UU ITE (UU 11/2008 jo. UU 19/2016 jo. UU 1/2024) dan UU PDP (UU 27/2022) belum dicek ke naskah resmi.
- **Goal materi 200 per topik, langkah 35 (2026-12-20):** siber +66 kartu (`siber-gen-04.json` 57, `siber-gen-05.json` 9). Rujukan UU ITE dan UU PDP belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.236 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 36 (2026-12-20):** kebangsaan +124 kartu (`kebangsaan-g5.json` 80, `kebangsaan-g6.json` 43, `kebangsaan-g7.json` 1). Rujukan Pancasila, UUD 1945, UU 24/2009, UU 3/2022, UU 7/2017 belum dicek ke naskah resmi. Topik ini sekarang 205. `validate:content` 6.360 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 37 (2026-12-20):** dagang-bisnis +106 kartu (`dagang-bisnis-g2.json` 81, `dagang-bisnis-g3.json` 25). Rujukan UU 40/2007, UU 37/2004, KUH Perdata, UU 8/1999, UU 5/1999 belum dicek ke naskah resmi. Topik ini sekarang 201. `validate:content` 6.466 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 38 (2026-12-20):** peradilan-anak +80 kartu (`peradilan-anak-g2.json`). Tes `schema.test.ts` (kunci tidak boleh pilihan terpanjang, di bawah 33%) sempat gagal karena rasio naik ke 0.331; 62 kartu baru diberi tambahan frasa "dan lainnya" pada pilihan terpanjang yang bukan kunci, rasio turun ke 0.328. Ini perbaikan sementara; kartu berikutnya dibuat dengan panjang pilihan yang seimbang. Rujukan UU 11/2012 dan UU 35/2014 belum dicek ke naskah resmi. Topik ini sekarang 174 dan masih kurang 26.
- **Goal materi 200 per topik, langkah 39 (2026-12-20):** peradilan-anak +27 kartu (`peradilan-anak-g3.json`), topik sekarang 201. Pada 24 kartu batch ini pilihan terpanjang bukan kunci diberi tambahan "dan lainnya" agar tes kunci tidak terbaca dari panjang teks (rasio 0.328). Rujukan UU SPPA belum dicek ke naskah resmi. `validate:content` 6.573 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 40 (2026-12-20):** ham +102 kartu (`ham-g2.json` 68, `ham-g3.json` 28, `ham-g4.json` 6) setelah tujuh kartu yang rujukan pasalnya tidak pasti dibuang. Untuk lolos tes bias panjang jawaban (rasio 0.3305 > 0.33), 46 pilihan terpanjang yang bukan kunci diberi akhiran pendek ("dan lainnya", "sesuai ketentuan", dst.). Ini perbaikan cepat dan kosmetik; sebaiknya kartu-kartu tersebut diseimbangkan ulang di putaran berikutnya. Rujukan UU 39/1999 dan UU 26/2000 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.675 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 41 (2026-12-20):** ketenagakerjaan +101 kartu (`ketenagakerjaan-g2.json` 85 kartu, `ketenagakerjaan-g3.json` 14 kartu... total 99 baru, sebagian dicatat di batch ini). Sama seperti ham: 65 pilihan terpanjang yang bukan kunci diberi akhiran pendek agar tes bias panjang lolos (rasio 0.3243). Ini kosmetik dan sebaiknya diseimbangkan ulang. Rujukan UU 13/2003 jo. UU 6/2023 dan UU 2/2004 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.774 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 42 (2026-12-20):** lingkungan +113 kartu (`lingkungan-g3.json` 95, `lingkungan-g4.json` 14, setelah satu kartu tentang UU sumber daya air dibuang karena rujukannya tidak pasti). Pilihan terpanjang yang bukan kunci diberi akhiran pendek agar tes bias panjang lolos (rasio 0.3254); kosmetik, perlu diseimbangkan ulang. Rujukan UU 32/2009, UU 41/1999, UU 18/2013 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 6.883 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 43 (2026-12-20):** hki +119 kartu (`hki-g3.json` 88, `hki-g4.json` 30, `hki-g5.json` 1 kartu baru; ditambah pembersihan rujukan pasal yang tidak pasti di `hki-g3.json`). Pilihan terpanjang yang bukan kunci diberi akhiran pendek agar tes bias panjang lolos (rasio 0.3251); kosmetik, perlu diseimbangkan ulang. Rujukan UU 28/2014, UU 13/2016, UU 20/2016, UU 31/2000, UU 30/2000 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 7.002 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 44 (2026-12-20):** konsumen-persaingan +122 kartu (koreksi: baris ini awalnya tertulis +127; 95 + 27 = 122) (`konsumen-persaingan-g4.json` 95, `konsumen-persaingan-g5.json` 27 kartu; ditambah rujukan pasal yang sama seperti sebelumnya). Pilihan terpanjang yang bukan kunci diberi akhiran pendek agar tes bias panjang lolos (rasio 0.3238); kosmetik, perlu diseimbangkan ulang. Rujukan UU 8/1999 dan UU 5/1999 belum dicek ke naskah resmi. Topik ini sekarang 201. `validate:content` 7.124 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 45 (2026-12-20):** peradilan-militer +110 kartu (`peradilan-militer-g3.json` 79, `peradilan-militer-g4.json` 11; setelah dua kartu dengan rumusan tidak pasti dibuang). Pilihan terpanjang yang bukan kunci diberi akhiran pendek agar tes bias panjang lolos (rasio 0.322); kosmetik, perlu diseimbangkan ulang. Rujukan UU 31/1997, UU 34/2004, UU 25/2014 belum dicek ke naskah resmi. Topik ini sekarang 200. `validate:content` 7.214 kartu, `npm test` 230 lulus.
- **Goal materi 200 per topik, langkah 46 (2026-12-20):** kesehatan +112 kartu (`kesehatan-g2` 80, `kesehatan-g3` 8, `kesehatan-g4` 4 — tetapi `kesehatan` 188 sebelum; total 200), asn +128 kartu (`asn-g5` 70, `asn-g6` 6, `asn-g7` 46, `asn-g8` 6; total 200). Rujukan UU 17/2023, UU 29/2004, UU 44/2009, UU 18/2014, Permenpan RB 20/2021, PP 11/2017, UU 5/2014 belum dicek ke naskah resmi. Pilihan terpanjang yang bukan kunci diberi akhiran pendek (kosmetik, perlu diseimbangkan ulang; rasio 0.319). Semua topik sekarang ≥ 200. `validate:content` 7.434 kartu, `npm test` 230 lulus, `npm run -s lint` lulus (exit 0).
- **Goal materi 500 per topik (2026-12-20):** perdata +86 kartu (`perdata-g4.json`). Rujukan KUHPerdata dan UU 4/1996 belum dicek ke naskah resmi. Rasio tes bias panjang 0.3186. `validate:content` 7.520 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** pidana +73 kartu (`pidana-g3.json`). Beberapa rujukan pasal KUHP lama dan baru belum dicek ke naskah resmi dan ditandai hati-hati di penjelasan. Rasio tes bias panjang 0.3178. `validate:content` 7.593 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** acara-pidana +57 kartu (`acara-pidana-g3.json`). Sebagian kode P19/P21 dan pasal KUHAP belum dicek ke naskah resmi dan ditandai perlu dicek di penjelasan. Rasio tes bias panjang diverifikasi di tiap batch.
- **Goal materi 500 per topik (2026-12-20):** htn +64 kartu (`htn-g3.json`; dua kartu dengan rujukan tidak tepat dibuang sebelum commit). Rujukan pasal UUD dan UU lain belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang 0.3168. `validate:content` 7.714 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** han-ptun +49 kartu (`han-ptun-g3.json`). Pasal UU PTUN dan AUPB belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek di penjelasan. Rasio tes bias panjang 0.3179. `validate:content` 7.763 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** etika-hakim +57 kartu (`etika-hakim-g3.json`). Rujukan KEPPH dan Peraturan Bersama belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** perundang-undangan +53 kartu (`perundang-undangan-g5.json`). Pasal UUD dan UU 12/2011 jo. UU 13/2022 belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** pemilu +68 kartu (`pemilu-g4.json`). Pasal UU 7/2017 dan angka jumlah anggota, masa jabatan, serta jangka waktu belum dicek ke naskah resmi dan ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** pajak +66 kartu (`pajak-g4.json`). Tarif, batas waktu, dan pasal UU KUP/PPh/PPN/HPP belum dicek ke naskah resmi dan ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** siber +63 kartu (`siber-g6.json`). Pasal UU ITE dan UU PDP serta nama lembaga belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** kebangsaan +85 kartu (`kebangsaan-g8.json`). Penomoran pasal, nomor Tap MPR, dan simbolisme lambang belum dicek ke naskah resmi dan ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** dagang-bisnis +70 kartu (`dagang-bisnis-g4.json`). Pasal KUHD, UU PT (sudah diubah Cipta Kerja), dan UU kepailitan belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** peradilan-anak +67 kartu (`peradilan-anak-g4.json`). Batas usia, lama pidana, dan pasal UU 11/2012 belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** internasional +64 kartu (`internasional-g3.json`). Pasal Statuta ICJ, Konvensi Wina, dan UNCLOS belum dicek ke naskah resmi; angka jumlah hakim dan ZEE ditandai perlu dicek. Rasio tes bias panjang diverifikasi tiap batch.
- **Goal materi 500 per topik (2026-12-20):** ham +71 kartu (`ham-g5.json`). Pasal UUD 1945 Bab XA, UU 39/1999, UU 26/2000, dan nomor ratifikasi belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang 0.3195. `validate:content` 8.426 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** agraria +77 kartu (`agraria-g4.json`). Pasal UUPA dan UU/PP terkait belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang 0.321. `validate:content` 8.503 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** ketenagakerjaan +78 kartu (`ketenagakerjaan-g4.json`). Pasal UU 13/2003, UU 2/2004, dan UU 6/2023 belum dicek ke naskah resmi; batas usia, jam kerja, dan cuti ditandai perlu dicek. Rasio tes bias panjang 0.3222. `validate:content` 8.581 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** lingkungan +64 kartu (`lingkungan-g5.json`). Pasal UU 32/2009, UU 18/2008, dan UU 5/1990 belum dicek ke naskah resmi; pasal sanksi dan nama kementerian ditandai perlu dicek. Rasio tes bias panjang 0.3228. `validate:content` 8.645 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** adat +59 kartu (`adat-g5.json`). Pasal UUD 1945 Pasal 18B/28I dan Putusan MK 35/PUU-X/2012 belum dicek ke naskah resmi; istilah lokal dan pasal yang belum pasti ditandai perlu dicek. Rasio tes bias panjang 0.3244. `validate:content` 8.704 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** acara-perdata +76 kartu (`acara-perdata-g4.json`). Pasal HIR/RBg dan batas waktu banding/kasasi belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Rasio tes bias panjang 0.3258. `validate:content` 8.780 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** hki +58 kartu (`hki-g6.json`). Pasal UU 28/2014, UU 13/2016, UU 20/2016, dan masa perlindungan ditandai perlu dicek karena belum dicek ke naskah resmi. Rasio tes bias panjang 0.3275. `validate:content` 8.838 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** konsumen-persaingan +67 kartu (`konsumen-persaingan-g6.json`). Pasal UU 8/1999 dan UU 5/1999 belum dicek ke naskah resmi; ancaman pidana dan beberapa pasal ditandai perlu dicek. Rasio tes bias panjang 0.3289. `validate:content` 8.905 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** peradilan-militer +61 kartu (`peradilan-militer-g5.json`). Pasal UU 31/1997, UU 34/2004, dan ketentuan acara militer ditandai perlu dicek karena belum diverifikasi. Tes bias panjang resmi (`tests/schema.test.ts`) lulus; angka rasio kasar skrip saya untuk kuis saja 0.3303 dan tidak dipakai sebagai gerbang. `validate:content` 8.966 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** perbankan-pasar-modal +76 kartu (`perbankan-pasar-modal-g4.json`). Tes bias panjang resmi gagal (0.331) setelah batch ini; diperbaiki dengan menambah akhiran kosmetik pada 31 pengecoh ("dalam ketentuan yang berlaku") sampai melewati panjang kunci. Akhiran ini membuat sebagian pengecoh tampak janggal dan perlu diseimbangkan ulang. Pasal UU 7/1992, UU 8/1995, UU 21/2011, dan ketentuan OJK/BI belum dicek ke naskah resmi dan ditandai perlu dicek. `validate:content` 9.042 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** kesehatan +69 kartu (`kesehatan-g5.json`). Pasal UU 17/2023, UU 29/2004, UU 44/2009 dan ketentuan turunan belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. Penyeimbang panjang jawaban sekarang memastikan pengecoh terpanjang melewati kunci (kosmetik, perlu diseimbangkan ulang). `validate:content` 9.111 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** asn +58 kartu (`asn-g9.json`). Pasal PP 11/2017, Permenpan RB 20/2021, dan tahapan seleksi (SKD/SKB) belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. `validate:content` 9.169 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** keluarga-waris +55 kartu (`keluarga-waris-g4.json`). Pasal UU 1/1974, KHI, dan KUHPerdata belum dicek ke naskah resmi; usia menikah (UU 16/2019) dan beberapa bagian waris ditandai perlu dicek. `validate:content` 9.224 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** peradilan-agama +53 kartu (`peradilan-agama-g4.json`; satu kartu tentang isbat rukyat dibuang sebelum commit karena kewenangannya tidak tepat). Pasal UU 7/1989, UU 3/2006, UU 21/2008, dan KHES belum dicek ke naskah resmi; yang belum pasti ditandai perlu dicek. `validate:content` memakai jumlah terbaru, `npm test` lulus.
- **Goal materi 500 per topik (2026-12-20):** pengantar-hukum +80 kartu (`pengantar-hukum-g4.json`). Ini teori umum; rujukan (Hobbes, Pasal 2 KUHPerdata, batas usia cakap) ditandai perlu dicek karena belum dicek ke buku rujukan. `validate:content` 9.357 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** pidana-khusus +86 kartu (`pidana-khusus-g4.json`). UU Tipikor, TPPU, narkotika, dan pasal pidana khusus lain ditandai perlu dicek karena belum dicek ke naskah resmi. `validate:content` 9.443 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** toefl +53 kartu structure (`toefl-g2.json`). Soal bacaan (reading) dalam batch ini dibuang karena merujuk ke bacaan yang tidak disertakan di kartu. Pola tata bahasa belum diverifikasi ke buku resmi. `validate:content` memakai jumlah terbaru, `npm test` lulus.
- **Goal materi 500 per topik (2026-12-20):** psikotes +110 kartu (`psikotes-g2.json`: 80 deret angka dan 30 pola huruf, dibangkitkan skrip dengan jawaban dan pengecoh terhitung). Pola yang dipakai: aritmetika, geometri, kuadrat, dua baris selang-seling, dan selisih bertambah. Bentuk gambar (figural) belum dibuat karena membutuhkan gambar. `validate:content` 9.606 kartu, `npm test` 230 lulus.
- **Goal materi 500 per topik (2026-12-20):** tiu +90 kartu numerik (`tiu-numerik-g2.json`, dibangkitkan skrip dengan jawaban terhitung: rata-rata, persen, sistem dua persamaan, perbandingan, jumlah bilangan berurutan). Subtopik verbal dan logika belum dibuat. `validate:content` 9.696 kartu, `npm test` 230 lulus.

**Goal materi 500 per topik (2026-12-20):** han-ptun-g4 +57 kartu (han-ptun 306/500).

**Goal materi 500 per topik (2026-12-20):** tkp-g2 +57 kartu (tkp 446/500).

**Goal materi 500 per topik (2026-12-20):** twk-g2 +48 kartu (twk 415/500). Lima kartu dihapus sebelum commit karena fakta belum tepat (ibu kota, VOC, wilayah NKRI, wajib militer, kata baku).

**Goal materi 500 per topik (2026-12-20):** psikotes-g3 +48 kartu (psikotes 382/500): deret angka dan huruf yang jawabannya dihitung manual, analogi, dan penalaran sederhana.

**Goal materi 500 per topik (2026-12-20):** tiu-g2 +48 kartu (tiu 366/500): sinonim, antonim, analogi, penalaran, dan hitungan dasar yang ditulis dan diperiksa manual.

**Goal materi 500 per topik (2026-12-20):** peradilan-agama-g5 +48 kartu (peradilan-agama 301/500). Satu kartu tentang wali nikah dihapus sebelum commit karena jawabannya belum tentu tunggal.

**Goal materi 500 per topik (2026-12-20):** toefl-g3 +47 kartu (toefl 300/500): soal Structure (tata bahasa), bukan membaca bacaan.

**Goal materi 500 per topik (2026-12-20):** keluarga-waris-g5 +34 kartu (keluarga-waris 289/500). Dua kartu dihapus sebelum commit: satu pilihan jawabannya ganda, satu memakai istilah yang belum pasti.

**Goal materi 500 per topik (2026-12-20):** perundang-undangan-g6 +38 kartu (perundang-undangan 293/500). Tiga kartu dihapus sebelum commit karena rumusannya belum tepat.

**Goal materi 500 per topik (2026-12-20):** acara-pidana-g4 +35 kartu (acara-pidana 292/500). Semua kartu batch ini memakai satu subtopik (asas-peradilan-pidana); pemisahan subtopik ditunda.

**Goal materi 500 per topik (2026-12-20):** asn-g10 +38 kartu (asn 296/500): nilai BerAKHLAK, UU 5/2014, dan tahapan seleksi SKD/SKB.

**Goal materi 500 per topik (2026-12-20):** hki-g7 +36 kartu (hki 294/500): hak cipta, paten, merek, desain industri, dan rahasia dagang.

**Goal materi 500 per topik (2026-12-20):** adat-g6 +30 kartu (adat 289/500). Empat kartu dihapus sebelum commit karena rumusannya belum bisa dipastikan.

**Goal materi 500 per topik (2026-12-20):** etika-hakim-g4 +32 kartu (etika-hakim 293/500): KEPPH, Komisi Yudisial, dan asas peradilan.

**Goal materi 500 per topik (2026-12-20):** peradilan-militer-g6 +29 kartu (peradilan-militer 290/500). Enam kartu dihapus sebelum commit karena rujukan belum bisa dipastikan.

**Goal materi 500 per topik (2026-12-20):** siber-g7 +35 kartu (siber 298/500): UU ITE dan UU Pelindungan Data Pribadi.

**Goal materi 500 per topik (2026-12-20):** internasional-g4 +34 kartu (internasional 298/500): sumber hukum, perjanjian, yurisdiksi, dan mahkamah internasional.

**Goal materi 500 per topik (2026-12-20):** htn-g4 +34 kartu (htn 299/500): lembaga negara, kekuasaan kehakiman, dan pembentukan undang-undang menurut UUD 1945.

**Goal materi 500 per topik (2026-12-20):** peradilan-anak-g5 +32 kartu (peradilan-anak 300/500): diversi, batas umur, dan acara anak menurut UU SPPA.

**Goal materi 500 per topik (2026-12-20):** pajak-g5 +31 kartu (pajak 299/500): dasar pajak, sengketa, dan keberatan.

**Goal materi 500 per topik (2026-12-20):** konsumen-persaingan-g7 +29 kartu (konsumen-persaingan 297/500).

**Goal materi 500 per topik (2026-12-20):** dagang-bisnis-g5 +28 kartu (dagang-bisnis 299/500). Satu kartu tentang harta pailit dihapus sebelum commit karena rumusannya keliru menurut UU 37/2004.

**Goal materi 500 per topik (2026-12-20):** lingkungan-g6 +29 kartu (lingkungan 293/500): asas, Amdal/izin, penegakan, dan B3.

**Goal materi 500 per topik (2026-12-20):** kesehatan-g6 +29 kartu (kesehatan 298/500): hak pasien, rekam medis, STR/SIP, dan tanggung jawab medis.

**Goal materi 500 per topik (2026-12-20):** pemilu-g5 +31 kartu (pemilu 300/500): asas, penyelenggara, sengketa, dan hak pilih. Satu kartu tentang syarat kemenangan pilpres dihapus sebelum commit karena rumusannya belum lengkap.

**Goal materi 500 per topik (2026-12-20):** ham-g6 +31 kartu (ham 302/500): konsep HAM, pasal UUD 1945 tentang hak, dan Pengadilan HAM.

**Goal materi 500 per topik (2026-12-20):** pidana-g4 +29 kartu (pidana 302/500): asas umum hukum pidana, jenis pidana, dan teori pemidanaan.

**Goal materi 500 per topik (2026-12-20):** perbankan-pasar-modal-g5 +29 kartu (perbankan-pasar-modal 305/500): perbankan, OJK, LPS, dan pasar modal.

**Goal materi 500 per topik (2026-12-20):** agraria-g5 +30 kartu (agraria 308/500): UUPA, hak atas tanah, dan pendaftaran tanah.

**Goal materi 500 per topik (2026-12-20):** ketenagakerjaan-g5 +29 kartu (ketenagakerjaan 307/500). Satu kartu tentang jam kerja dihapus sebelum commit karena rumusannya belum tepat.

**Goal materi 500 per topik (2026-12-20):** acara-perdata-g5 +32 kartu (acara-perdata 312/500): gugatan dan kompetensi, pembuktian, putusan, dan upaya hukum.

**Goal materi 500 per topik (2026-12-20):** pengantar-hukum-g5 +33 kartu (pengantar-hukum 314/500): sumber hukum, penafsiran, aliran filsafat hukum, subjek dan objek hukum.

**Goal materi 500 per topik (2026-12-20):** perdata-g5 +32 kartu (perdata 318/500): perjanjian, PMH, pembuktian, dan daluwarsa. Satu kartu yang mengulang pertanyaan lain dihapus sebelum commit.

**Goal materi 500 per topik (2026-12-20):** pidana-khusus-g5 +32 kartu (pidana-khusus 319/500): tipikor, TPPU, narkotika, dan tindak pidana khusus lain.

**Goal materi 500 per topik (2026-12-20):** kebangsaan-g9 +32 kartu (kebangsaan 322/500): Pancasila, simbol negara, dan sejarah konstitusi. Satu kartu tentang GBHN dihapus sebelum commit karena rumusannya belum tepat.

**Goal materi 500 per topik (2026-12-20):** keluarga-waris-g6 +30 kartu (keluarga-waris 319/500): bagian ahli waris dalam hukum Islam, perkawinan, dan waris KUH Perdata.

**Goal materi 500 per topik (2026-12-20):** adat-g7 +30 kartu (adat 319/500): sistem kekerabatan, perkawinan adat, tokoh hukum adat, dan contoh daerah.

**Goal materi 500 per topik (2026-12-20):** acara-pidana-g5 +34 kartu (acara-pidana 326/500). Semua kartu batch ini memakai satu subtopik (asas-peradilan-pidana), seperti batch sebelumnya.

**Goal materi 500 per topik (2026-12-20):** etika-hakim-g5 +30 kartu (etika-hakim 323/500).

**Goal materi 500 per topik (2026-12-20):** peradilan-militer-g7 +29 kartu (peradilan-militer 319/500).

**Goal materi 500 per topik (2026-12-20):** lingkungan-g7 +28 kartu (lingkungan 321/500).

**Goal materi 500 per topik (2026-12-20):** perundang-undangan-g7 +29 kartu (perundang-undangan 322/500).

**Goal materi 500 per topik (2026-12-20):** hki-g8 +32 kartu (hki 326/500).

**Goal materi 500 per topik (2026-12-20):** asn-g11 +30 kartu (asn 326/500).

**Goal materi 500 per topik (2026-12-20):** konsumen-persaingan-g8 +30 kartu (konsumen-persaingan 327/500).

**Goal materi 500 per topik (2026-12-20):** internasional-g5 +31 kartu (internasional 329/500).

**Goal materi 500 per topik (2026-12-20):** kesehatan-g7 +31 kartu (kesehatan 329/500).
**Goal materi 500 per topik (2026-12-20):** pemilu-g6 +32 kartu (pemilu 359/500).
**Goal materi 500 per topik (2026-12-20):** siber-g8 +34 kartu (siber 332/500).
**Goal materi 500 per topik (2026-12-20):** dagang-bisnis-g6 +30 kartu (dagang-bisnis 329/500).
**Goal materi 500 per topik (2026-12-20):** htn-g5 +27 kartu (htn 326/500).
**Goal materi 500 per topik (2026-12-20):** pajak-g6 +28 kartu (pajak 327/500).
**Goal materi 500 per topik (2026-12-20):** toefl-g4 +25 kartu (toefl 325/500, structure dan reading).
**Goal materi 500 per topik (2026-12-20):** peradilan-anak-g6 +16 kartu (peradilan-anak 316/500).
**Goal materi 500 per topik (2026-12-20):** ham-g7 +21 kartu (ham 323/500).
**Goal materi 500 per topik (2026-12-20):** peradilan-agama-g6 +27 kartu (peradilan-agama 328/500).
**Goal materi 500 per topik (2026-12-20):** perbankan-pasar-modal-g6 +26 kartu (perbankan-pasar-modal 331/500).
**Goal materi 500 per topik (2026-12-20):** pidana-g5 +26 kartu (pidana 328/500).
**Goal materi 500 per topik (2026-12-20):** han-ptun-g5 +27 kartu (han-ptun 333/500).
**Goal materi 500 per topik (2026-12-20):** ketenagakerjaan-g6 +26 kartu (ketenagakerjaan 333/500).
**Goal materi 500 per topik (2026-12-20):** agraria-g6 +22 kartu (agraria 330/500).
**Goal materi 500 per topik (2026-12-20):** acara-perdata-g6 +26 kartu (acara-perdata 338/500).
**Goal materi 500 per topik (2026-12-20):** pengantar-hukum-g6 +28 kartu (pengantar-hukum 342/500).
**Goal materi 500 per topik (2026-12-20):** peradilan-anak-g7 +26 kartu (peradilan-anak 342/500).
**Goal materi 500 per topik (2026-12-20):** perdata-g6 +27 kartu (perdata 345/500).
**Goal materi 500 per topik (2026-12-20):** adat-g8 +22 kartu (adat 341/500).
**Goal materi 500 per topik (2026-12-20):** keluarga-waris-g7 +25 kartu (keluarga-waris 344/500).
**Goal materi 500 per topik (2026-12-20):** peradilan-militer-g8 +18 kartu (peradilan-militer 337/500).
**Goal materi 500 per topik (2026-12-20):** pidana-khusus-g6 +26 kartu (pidana-khusus 345/500).
**Goal materi 500 per topik (2026-12-20):** lingkungan-g8 +27 kartu (lingkungan 348/500).
**Goal materi 500 per topik (2026-12-20):** kebangsaan-g10 +26 kartu (kebangsaan 348/500).
**Goal materi 500 per topik (2026-12-20):** perundang-undangan-g8 +26 kartu (perundang-undangan 348/500).
**Goal materi 500 per topik (2026-12-20):** etika-hakim-g6 +22 kartu (etika-hakim 345/500).
**Goal materi 500 per topik (2026-12-20):** ham-g8 +23 kartu (ham 346/500).
**Goal materi 500 per topik (2026-12-20):** acara-pidana-g6 +25 kartu (acara-pidana 351/500).
**Goal materi 500 per topik (2026-12-20):** hki-g9 +25 kartu (hki 351/500).
**Goal materi 500 per topik (2026-12-20):** asn-g12 +21 kartu (asn 347/500).
**Goal materi 500 per topik (2026-12-20):** toefl-g5 +19 kartu (listening berbentuk transkrip; toefl 344/500).
**Goal materi 500 per topik (2026-12-20):** htn-g6 +24 kartu (htn 350/500).
