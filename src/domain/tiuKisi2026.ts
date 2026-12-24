/**
 * Bentuk soal TIU yang masuk kisi-kisi KepmenPANRB 674/2026: penalaran induktif, analitis,
 * dan perbandingan kuantitatif dua atau tiga data. Kunci selalu DIHITUNG (enumerasi atau hitung nilai).
 */
import { shuffle, type Rng } from '@/lib/rng';
import type { GeneratedQuestion } from './tiuGenerator';

const int = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1));
const pick = <T,>(items: readonly T[], rng: Rng): T => items[Math.floor(rng() * items.length)] as T;

export function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [[...items]];
  return items.flatMap((x, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [x, ...rest]));
}

/* ------------------------------ analitis ------------------------------ */

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis'] as const;
const NAMA = ['Andi', 'Bela', 'Citra', 'Dodi', 'Eka', 'Fajar', 'Gita', 'Hadi'] as const;

interface Syarat { teks: string; cocok: (urutan: readonly string[]) => boolean }

/** Semua syarat yang benar untuk jadwal `asli`; dipakai sebagai bahan petunjuk. */
function syaratBenar(asli: readonly string[]): Syarat[] {
  const out: Syarat[] = [];
  for (const a of asli) {
    for (let h = 0; h < 4; h++) out.push({ teks: `${a} tidak bertugas hari ${HARI[h]}`, cocok: (u) => u[h] !== a });
    for (const b of asli) {
      if (a === b) continue;
      out.push({ teks: `${a} bertugas sebelum ${b}`, cocok: (u) => u.indexOf(a) < u.indexOf(b) });
      out.push({ teks: `${a} bertugas tepat sehari sebelum ${b}`, cocok: (u) => u.indexOf(a) + 1 === u.indexOf(b) });
    }
  }
  return out.filter((s) => s.cocok(asli));
}

/** Jadwal empat orang: petunjuk ditambah sampai jadwalnya tinggal satu. */
export function analitisJadwal(rng: Rng): GeneratedQuestion {
  const orang = shuffle(NAMA, rng).slice(0, 4);
  const asli = shuffle(orang, rng);
  let sisa = permutations(orang);
  const dipakai: Syarat[] = [];
  for (const s of shuffle(syaratBenar(asli), rng)) {
    const lanjut = sisa.filter(s.cocok);
    if (lanjut.length === sisa.length) continue;
    dipakai.push(s);
    sisa = lanjut;
    if (sisa.length === 1) break;
  }
  // Buang petunjuk yang tidak diperlukan agar soal tidak bertele-tele.
  for (const s of [...dipakai]) {
    const tanpa = dipakai.filter((x) => x !== s);
    if (permutations(orang).filter((u) => tanpa.every((x) => x.cocok(u))).length === 1) dipakai.splice(dipakai.indexOf(s), 1);
  }
  const h = int(rng, 0, 3);
  const jawab = asli[h] as string;
  const [w1, w2, w3] = asli.filter((n) => n !== jawab) as [string, string, string];
  return {
    question: `${orang[0]}, ${orang[1]}, ${orang[2]}, dan ${orang[3]} masing-masing piket satu hari, Senin sampai Kamis. Syaratnya: ${dipakai.map((s, i) => `(${i + 1}) ${s.teks}`).join('; ')}. Siapa yang piket hari ${HARI[h]}?`,
    correct: jawab,
    wrongs: [w1, w2, w3],
    explanation: `Hanya satu jadwal yang memenuhi semua syarat: ${asli.map((n, i) => `${HARI[i]} ${n}`).join(', ')}. Jadi hari ${HARI[h]} adalah ${jawab}.`,
    simple: 'Buat tabel nama dan hari. Coret kotak yang dilarang tiap syarat. Kalau tinggal satu kotak kosong, isi, lalu coret lagi yang lain.',
  };
}

/** Memilih tim tiga orang dari lima dengan aturan; tepat satu pilihan sah. */
export function analitisTim(rng: Rng): GeneratedQuestion {
  const [a, b, c, d, e] = shuffle(NAMA, rng).slice(0, 5) as [string, string, string, string, string];
  const orang = [a, b, c, d, e];
  const aturan: { teks: string; cocok: (t: ReadonlySet<string>) => boolean }[] = [
    { teks: `jika ${a} ikut, ${b} harus ikut`, cocok: (t) => !t.has(a) || t.has(b) },
    { teks: `${c} dan ${d} tidak boleh bersama`, cocok: (t) => !(t.has(c) && t.has(d)) },
    { teks: `${e} hanya ikut bila ${c} ikut`, cocok: (t) => !t.has(e) || t.has(c) },
  ];
  const tim: string[][] = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) tim.push([orang[i], orang[j], orang[k]] as string[]);
  const sah = tim.filter((t) => aturan.every((r) => r.cocok(new Set(t))));
  const salah = tim.filter((t) => !aturan.every((r) => r.cocok(new Set(t))));
  const tulis = (t: readonly string[]) => [...t].sort().join(', ');
  const benar = pick(sah, rng);
  const [w1, w2, w3] = shuffle(salah, rng).map(tulis) as [string, string, string];
  return {
    question: `Tim tiga orang dipilih dari ${[...orang].sort().join(', ')}. Aturannya: ${aturan.map((r) => r.teks).join('; ')}. Susunan tim yang memenuhi semua aturan adalah…`,
    correct: tulis(benar),
    wrongs: [w1, w2, w3],
    explanation: `Tim ${tulis(benar)} memenuhi ketiga aturan. Tiga pilihan lain melanggar paling sedikit satu aturan: ${[w1, w2, w3].map((w) => {
      const t = new Set(w.split(', '));
      return `${w} (${aturan.find((r) => !r.cocok(t))?.teks})`;
    }).join('; ')}.`,
    simple: 'Uji pilihan satu per satu terhadap tiap aturan. Begitu satu aturan dilanggar, coret pilihan itu. Yang tersisa adalah jawabannya.',
  };
}

/* ------------------------------ induktif ------------------------------ */

const LAYANAN = ['pendaftaran perkara', 'permohonan salinan putusan', 'pengunjung ruang baca', 'pengaduan layanan', 'konsultasi hukum gratis'] as const;
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei'] as const;

/** Tren naik atau turun yang hampir tetap; jawaban = perkiraan berhati-hati. */
export function induktifTren(rng: Rng): GeneratedQuestion {
  const naik = rng() < 0.5;
  const d = int(rng, 2, 6) * 5;
  const awal = naik ? int(rng, 8, 16) * 5 : int(rng, 32, 40) * 5;
  const data = [0, 1, 2, 3].map((i) => awal + (naik ? 1 : -1) * d * i);
  const lanjut = awal + (naik ? 1 : -1) * d * 4;
  const l = pick(LAYANAN, rng);
  return {
    question: `Jumlah ${l} di sebuah kantor: ${data.map((n, i) => `${BULAN[i]} ${n}`).join(', ')}. Pada masa yang sama kantor mengganti warna seragam. Simpulan yang paling didukung data adalah…`,
    correct: `Jumlahnya cenderung ${naik ? 'naik' : 'turun'} sekitar ${d} per bulan, sehingga ${BULAN[4]} kemungkinan mendekati ${lanjut}.`,
    wrongs: [
      `Jumlah pada ${BULAN[4]} pasti tepat ${lanjut}.`,
      `Penggantian seragam menyebabkan jumlahnya ${naik ? 'naik' : 'turun'}.`,
      `Jumlah pada ${BULAN[4]} kemungkinan ${naik ? 'lebih kecil' : 'lebih besar'} daripada ${BULAN[3]}.`,
    ],
    explanation: `Selisih tiap bulan ${d}, jadi perkiraan ${BULAN[4]} sekitar ${lanjut}. Kata "pasti" melebihi data, dua hal yang bersamaan belum tentu sebab-akibat, dan pilihan terakhir melawan arah tren.`,
    simple: 'Penalaran induktif mencari yang paling mungkin, bukan yang pasti. Curigai kata "pasti" dan tuduhan sebab-akibat tanpa bukti.',
  };
}

const PERCOBAAN = [
  { benda: 'tanaman', hasil: 'tumbuh lebih tinggi', faktor: ['pupuk kompos', 'air dua kali sehari', 'sinar matahari pagi', 'pot tanah liat'] },
  { benda: 'kelas', hasil: 'mendapat nilai rata-rata lebih tinggi', faktor: ['latihan soal harian', 'ruang ber-AC', 'buku cetak baru', 'jadwal pagi'] },
  { benda: 'loket', hasil: 'mempunyai antrean lebih pendek', faktor: ['nomor antrean daring', 'kursi tambahan', 'petugas baru', 'papan petunjuk'] },
] as const;

/** Metode persamaan: satu faktor selalu ada saat hasil muncul dan tidak ada saat hasil tidak muncul. */
export function induktifFaktor(rng: Rng): GeneratedQuestion {
  const p = pick(PERCOBAAN, rng);
  const [x, y, z, w] = shuffle(p.faktor, rng) as [string, string, string, string];
  const kasus = [
    { f: [x, y], ya: true },
    { f: [x, z], ya: true },
    { f: [x, w], ya: true },
    { f: [y, z, w], ya: false },
  ];
  const urut = shuffle(kasus, rng);
  return {
    question: `Empat ${p.benda} diamati. ${urut.map((k, i) => `${p.benda.charAt(0).toUpperCase()}${p.benda.slice(1)} ${i + 1}: ${shuffle(k.f, rng).join(' dan ')}, ${k.ya ? p.hasil : `tidak ${p.hasil}`}`).join('. ')}. Faktor yang paling mungkin berkaitan dengan hasil itu adalah…`,
    correct: x,
    wrongs: [y, z, w],
    explanation: `Faktor "${x}" ada pada setiap ${p.benda} yang ${p.hasil} dan tidak ada pada yang tidak. Ketiga faktor lain juga muncul pada ${p.benda} yang gagal.`,
    simple: 'Cari benda yang selalu hadir waktu hasilnya muncul, dan selalu absen waktu hasilnya tidak muncul. Itu tersangka utamanya.',
  };
}

const SAMPEL = [
  { subjek: 'berkas', ciri: 'lengkap', tempat: 'lemari arsip' },
  { subjek: 'lampu', ciri: 'menyala normal', tempat: 'gudang' },
  { subjek: 'formulir', ciri: 'terisi benar', tempat: 'kotak pendaftaran' },
] as const;

/** Generalisasi dari sampel acak: simpulan yang wajar menyebut "sebagian besar", bukan "semua". */
export function induktifSampel(rng: Rng): GeneratedQuestion {
  const s = pick(SAMPEL, rng);
  const n = pick([40, 50, 60, 80], rng);
  const cacat = int(rng, 2, 4);
  return {
    question: `Dari ${s.tempat} berisi 1.000 ${s.subjek}, diambil acak ${n} ${s.subjek}. Sebanyak ${n - cacat} ${s.ciri} dan ${cacat} tidak. Simpulan yang paling didukung data adalah…`,
    correct: `Sebagian besar ${s.subjek} di ${s.tempat} itu kemungkinan ${s.ciri}.`,
    wrongs: [
      `Semua ${s.subjek} di ${s.tempat} itu ${s.ciri}.`,
      `Tepat ${cacat} ${s.subjek} di ${s.tempat} itu tidak ${s.ciri}.`,
      `Sampel ${n} ${s.subjek} tidak memberi petunjuk apa pun.`,
    ],
    explanation: `Sampel acak dengan ${n - cacat} dari ${n} yang ${s.ciri} mendukung dugaan "sebagian besar". Kata "semua" dibantah oleh ${cacat} contoh, dan jumlah pada sampel bukan jumlah pada seluruh isi.`,
    simple: 'Mencicipi sesendok sup memberi gambaran satu panci, tetapi bukan kepastian. Pilih simpulan yang berhati-hati dan cocok dengan contoh.',
  };
}

/* ----------------------- perbandingan kuantitatif ----------------------- */

const angka = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 3 });

/** Nilai pecahan, persen, atau desimal; `nilai` dalam per-seribu agar pembandingan eksak. */
function bentuk(perSeribu: number, jenis: number): string {
  if (jenis === 0) return `${angka(perSeribu / 10)}%`;
  if (jenis === 1) return angka(perSeribu / 1000);
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
  const f = g(perSeribu, 1000);
  return `${perSeribu / f}/${1000 / f}`;
}

const NILAI = [125, 200, 250, 300, 375, 400, 450, 500, 600, 625, 700, 750, 800, 875] as const;

/** Dua data: P dan Q dihitung, lalu dibandingkan; termasuk varian yang tidak dapat ditentukan. */
export function kuantitatifDua(rng: Rng): GeneratedQuestion {
  const OPSI = ['P > Q', 'P < Q', 'P = Q', 'Hubungan P dan Q tidak dapat ditentukan'] as const;
  const susun = (p: string, q: string, i: number, why: string): GeneratedQuestion => {
    const [w1, w2, w3] = OPSI.filter((_, n) => n !== i) as [string, string, string];
    return {
      question: `${p} ${q} Hubungan yang benar adalah…`,
      correct: OPSI[i] as string,
      wrongs: [w1, w2, w3],
      explanation: why,
      simple: 'Hitung dulu nilai P dan Q sampai satuannya sama, baru dibandingkan. Kalau masih ada lebih dari satu kemungkinan, berarti tidak dapat ditentukan.',
    };
  };
  if (rng() < 0.25) {
    const k = int(rng, 2, 9);
    return susun(`Diketahui x² = ${k * k}.`, `P = x dan Q = ${k - 1}.`, 3, `x bisa ${k} atau -${k}. Bila x = ${k}, P > Q; bila x = -${k}, P < Q. Jadi hubungannya tidak dapat ditentukan.`);
  }
  const a = int(rng, 2, 9) * 10, m = int(rng, 2, 9) * 20;
  const p = (a * m) / 100;
  const beda = pick([-2, 0, 2], rng);
  const [x, y] = [int(rng, 2, 6), int(rng, 1, 9)];
  const q = p + beda;
  const kali = q * x - y;
  return susun(`P = ${a}% dari ${m}.`, `Q = (${angka(kali)} + ${y}) : ${x}.`, p > q ? 0 : p < q ? 1 : 2, `P = ${a}/100 × ${m} = ${angka(p)}. Q = ${angka(kali + y)} : ${x} = ${angka(q)}. Jadi P ${p > q ? '>' : p < q ? '<' : '='} Q.`);
}

/** Tiga data dalam bentuk pecahan, persen, dan desimal; diurutkan. */
export function kuantitatifTiga(rng: Rng): GeneratedQuestion {
  const nilai = shuffle(NILAI, rng).slice(0, 3);
  const jenis = shuffle([0, 1, 2], rng);
  const data = nilai.map((v, i) => ({ nama: ['P', 'Q', 'R'][i] as string, v, t: bentuk(v, jenis[i] as number) }));
  const urut = [...data].sort((a, b) => a.v - b.v);
  const benar = urut.map((d) => d.nama).join(' < ');
  const lain = shuffle(permutations(['P', 'Q', 'R']).map((o) => o.join(' < ')).filter((o) => o !== benar), rng);
  return {
    question: `Diketahui ${data.map((d) => `${d.nama} = ${d.t}`).join(', ')}. Urutan dari yang terkecil adalah…`,
    correct: benar,
    wrongs: [lain[0], lain[1], lain[2]] as [string, string, string],
    explanation: `Samakan ke desimal: ${data.map((d) => `${d.nama} = ${angka(d.v / 1000)}`).join(', ')}. Jadi ${benar}.`,
    simple: 'Ubah semuanya ke bentuk yang sama, misalnya desimal. Setelah bentuknya sama, tinggal lihat mana yang paling kecil.',
  };
}
