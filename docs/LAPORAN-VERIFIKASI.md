# Laporan verifikasi standar dan kartu

Tanggal: 10 Desember 2026 (dijalankan otomatis oleh tugas terjadwal `verifikasi-standar-3-harian`).

## 1. Sumber yang dicek

| Topik | Sumber | Status pemeriksaan |
| --- | --- | --- |
| SKB CPNS Kehakiman MA 2026 (komposisi, bobot, IPK, syarat TOEFL) | https://rekrutmen.mahkamahagung.go.id/cpns2026 (portal resmi MA, diambil 10 Des 2026) | Dibaca langsung. Komposisi SKB (CAT BKN 50%, Potensi Akademik 25%, Psikotes 15%, Wawancara 10%), SKD 40% dan SKB 60%, serta skor TOEFL PBT/ITP minimal 475 untuk calon hakim **cocok** dengan berkas repo `content/sources/cpns-2026-skd-dan-skb-ma.md` (Bagian A). |
| Pengumuman MA No. 34/SEK/PENG.KP1.1.2/XI/2026 | https://www.mahkamahagung.go.id/media/15383 (PDF) | Tidak dibuka ulang pada pemeriksaan ini. Isinya dikutip di berkas repo (diambil 7 Des 2026). Dicocokkan lewat portal MA di atas. |
| Materi pokok SKB 2026 | Belum terbit. Daftar resmi yang ada adalah Pengumuman MA No. 41/SEK/PENG.KP1.1.6/XI/2024. | **Belum diverifikasi** untuk 2026. Daftar 2024 dipakai sebagai acuan terdekat, seperti yang sudah tercatat di repo. |
| Format TOEFL ITP Level 1 (ETS) | https://www.ets.org/toefl/itp/test-content.html (diambil 10 Des 2026) | Dibaca langsung. Level 1: 140 soal, 115 menit, skala 310–677, dengan rincian Listening 50/35 menit, Structure 40/25 menit, Reading 50/55 menit. **Cocok** dengan berkas repo `content/sources/toefl-itp-level1-format.md`. |
| SKD CPNS 2026: komposisi, durasi, passing grade | Pencarian web menemukan ringkasan media (Tirto, Beritasatu, Eduinsights, Detik, Tribun) yang menyebut KepmenPANRB No. 674/2026: TWK 65, TIU 80, TKP 166; 110 soal; 100 menit. | **Belum diverifikasi dari teks peraturan.** Teks KepmenPANRB 674/2026 dan PermenPANRB 18/2026 belum dibuka. Pengambilan halaman sumber sekunder Tribun gagal dibaca. Pembanding: TWK 30 soal, TIU 35 soal, TKP 45 soal seperti di berkas repo (Bagian C). Angka ini tetap ditandai sumber sekunder. |
| Bentuk tes psikotes lazim (SKB Calon Hakim) | Tidak ada sumber resmi yang dibuka pada pemeriksaan ini. | **Belum diverifikasi.** |

Catatan sumber: berkas `content/sources/` adalah salinan repo, bukan teks resmi. Setiap kali dipakai sebagai dasar, laporan ini menyebutkannya.

## 2. Kartu yang diperiksa

- Total kartu di `content/cards/` yang punya field `verification`: **91** kartu (`skb-kehakiman-ma-2026.json`, `skb-verified-batch.json`, `skb-verified-batch-2.json`, `skb-verified-batch-3.json`).
- Pemeriksaan kutipan terhadap berkas di `content/sources/` (`npm run verify:quotes`): **0 masalah**.
- Pemeriksaan kutipan terhadap teks resmi peraturan (UU/Perma/KUHAP) **tidak dilakukan** pada tugas ini. Teks resmi per pasal belum diambil dari peraturan.go.id, JDIH, atau BPK. Pemeriksaan itu bergantung pada akses situs-situs tersebut, yang sebelumnya sudah tercatat menolak akses otomatis.
- Kartu di luar `verification` (misalnya `toefl-itp.json`, `tiu*.json`, `twk*.json`, `tkp*.json`, `psikotes.json`) tidak masuk pemeriksaan kutipan. Status faktanya **belum diverifikasi** pada tugas ini.

## 3. Perubahan

- **Tidak ada perubahan pada kartu.** Tidak ada kutipan yang diubah, tidak ada status yang diubah, dan lencana "Belum diverifikasi" tetap ada.
- Tidak ada kartu baru berstatus `approved`. Status persetujuan hanya boleh diberikan oleh manusia.
- Satu berkas baru: laporan ini (`docs/LAPORAN-VERIFIKASI.md`).

## 4. Hal yang belum bisa diverifikasi

1. Teks resmi KepmenPANRB 674/2026 (passing grade dan komposisi SKD) dan PermenPANRB 18/2026. Hanya ringkasan media yang dibaca.
2. Materi pokok SKB CPNS 2026 (belum terbit; daftar 2024 yang tersedia).
3. Bentuk tes psikotes lazim pada SKB Calon Hakim.
4. Kutipan pasal pada 91 kartu terhadap teks resmi peraturan.
5. Kartu TOEFL, TIU, TWK, TKP, dan psikotes yang tidak punya field `verification`.
6. Pengumuman MA No. 34/SEK/PENG.KP1.1.2/XI/2026 dibaca lewat ringkasan repo, bukan PDF resmi pada pemeriksaan ini.

## 5. Hasil pemeriksaan otomatis

- `npm run verify:quotes`: lulus (91 kartu, 0 masalah).
- `npm test`: lulus (21 berkas tes, 227 tes).
- `npm run lint`: lulus.
