# Prediksi materi ujian: Analis Perkara Peradilan (Calon Hakim) MA 2026/2027

Disusun 24 Desember 2026. **Ini prediksi, bukan kisi-kisi resmi dan bukan bocoran.** Mahkamah Agung belum menerbitkan materi pokok SKB 2026. Bila terbit, daftar ini harus diganti.

Jalur (umum, agama, atau TUN) belum ditentukan, jadi ketiganya dicakup.

## Yang sudah pasti

| Bagian | Isi | Sumber |
|---|---|---|
| Jadwal | SKD 2–21 Februari 2027; SKB CAT 30 Maret–6 April; SKB non-CAT 3–12 April | Pengumuman MA 34/2026 |
| Nilai akhir | SKD 40%, SKB 60% | Pengumuman MA 34/2026 |
| SKD | 110 soal, 100 menit: TWK 30, TIU 35, TKP 45. Ambang umum 65 / 80 / 166 | KepmenPANRB 674/2026 |
| SKB | CAT BKN 50%, Potensi Akademik tertulis 25%, psikotes 15%, wawancara 10% (jalur agama: wawancara dan kitab kuning) | Pengumuman MA 34/2026 |

Belum diumumkan: jumlah soal SKB CAT, jumlah soal per butir, dan isi Potensi Akademik.

## Dasar prediksi

1. Butir SKD diambil dari KepmenPANRB 674/2026. Ini aturan yang berlaku, jadi butirnya pasti; jumlah soal per butirnya tidak.
2. Butir SKB diambil dari materi pokok MA tahun 2024 (Pengumuman 41/SEK/PENG.KP1.1.6/XI/2024), daftar resmi terdekat.
3. Daftar 2024 menyebut KUHAP lama dan KUHP lama. Keduanya sudah diganti sejak 2 Januari 2026, jadi yang dilatih adalah UU 20/2025 dan UU 1/2023 jo. UU 1/2026.
4. "Tinggi" berarti disebut tersendiri dalam daftar 2024 atau muncul di lebih dari satu butir. "Sedang" dan "pelengkap" adalah undang-undang khusus yang disebut dalam satu deretan panjang. Pembagian ini penilaian kami.

## SKD

| Bagian | Yang diujikan | Bentuk soal yang diperkirakan |
|---|---|---|
| TWK | Nasionalisme, integritas, bela negara, empat konsensus (Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI), bahasa Indonesia | Kasus pendek yang meminta sikap atau nilai yang tepat, isi pasal UUD 1945, kalimat efektif, gagasan utama |
| TIU verbal | Silogisme, penalaran induktif, analitis | Menarik kesimpulan yang pasti benar; menyusun urutan atau posisi dari beberapa syarat |
| TIU numerik | Berhitung, deret angka, perbandingan kuantitatif, soal cerita | Persen, pecahan, perbandingan dua atau tiga data, kecepatan, pekerjaan bersama |
| TIU figural | Serial, analogi, matriks | Gambar berikutnya, pasangan gambar, kotak kosong pada matriks |
| TKP | Pelayanan publik, jejaring kerja, sosial budaya, TIK, profesionalisme, anti-radikalisme | Situasi kerja; semua pilihan bernilai 1–5 |

Prioritas: TKP dan TIU. TKP punya soal terbanyak dan ambang tertinggi; TIU punya ambang 80 dari 175.

## SKB CAT

**Pelajari dulu (peluang tinggi)**

- Hukum acara pidana (KUHAP baru) dan pembuktian pidana
- Hukum acara perdata (HIR/RBg), istilahnya, dan pembuktian perdata
- KUHP Nasional dan KUH Perdata
- Kekuasaan kehakiman dan Mahkamah Agung
- Peradilan umum, agama, dan TUN
- Mediasi, e-Court, SIPP/SIAP/Direktori Putusan, Posbakum
- Peradilan anak, upaya hukum di MA, grasi
- Pengadilan Tipikor, Hubungan Industrial, dan Niaga
- Pembagian dan sumber hukum; asas berlakunya undang-undang

**Setelah itu (sedang)**: peradilan militer, perikanan, HAM, pengadilan pajak, serta UU Tipikor, TPPU, Narkotika, TPPO, Perlindungan Anak, KDRT, TPKS, ITE, Lalu Lintas, Fidusia, Hak Tanggungan, Agraria, Arbitrase, dan Keterbukaan Informasi.

**Bila sempat (pelengkap)**: Minerba, PPLH, Kehutanan, Perpajakan, Partai Politik.

**Bentuk soal yang diperkirakan**: siapa yang berwenang, tenggang waktu, akibat hukum, pengertian istilah, dan kasus pendek yang meminta pengadilan atau upaya hukum yang tepat. Yang mudah menjebak: aturan lama yang sudah diganti, dan "hari kerja" (mediasi) melawan "hari kalender" (e-Court).

## SKB selain CAT

- **Potensi Akademik (25%)**: MA belum menjelaskan isinya. Perkiraan kami: verbal, numerik, dan logika seperti TIU. Latihan terdekat di aplikasi adalah TIU.
- **Psikotes (15%)**: bentuk lazim ada di mode Psikotes. Tes kepribadian dan menggambar tidak tersedia karena tidak punya jawaban benar-salah.
- **Wawancara (10%)**: perkiraan kami seputar alasan menjadi hakim, integritas, kode etik hakim (KEPPH), kesediaan ditempatkan di mana saja, dan pengetahuan hukum dasar.
- **Kitab kuning (jalur agama)**: tidak tersedia di aplikasi; perlu latihan membaca dengan guru.

## Ketersediaan di aplikasi

Setiap butir SKB di atas punya sedikitnya 8 soal yang kuncinya sudah dicocokkan dengan teks sumber; butir berpeluang tinggi sedikitnya 10. Ini dijaga `tests/kisiSkb.test.ts`. Mode "SKB Kehakiman saja" membagi 100 soal menurut prioritas ini.

Kekurangan yang diketahui:

- Teks UU 2/2025 (perubahan Minerba) dan Perma 8/2022 (perubahan sidang pidana elektronik) tidak berhasil didapat, jadi tidak ada soal tentang perubahannya.
- Teks HIR berasal dari salinan pihak ketiga (datahukum.com), bukan naskah resmi.
- UU Perampasan Aset disahkan DPR 19 November 2026; nomor dan teks resminya belum kami periksa, jadi belum ada soalnya.
- TKP tidak punya kunci resmi; skornya penilaian AI.
- Pencocokan dilakukan AI dan mesin, belum ditinjau ahli.

## Sumber

- Pengumuman MA 34/SEK/PENG.KP1.1.2/XI/2026: https://www.mahkamahagung.go.id/media/15383
- Pengumuman MA 41/SEK/PENG.KP1.1.6/XI/2024: https://www.mahkamahagung.go.id/media/13210
- KepmenPANRB 674/2026: https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf
