import { describe, expect, it } from 'vitest';
import { describeFigur, FIGURAL_JENIS, generateFiguralVisual } from '@/domain/figuralVisual';
import { generateTiu } from '@/domain/tiuGenerator';
import { analitisJadwal, analitisTim, induktifFaktor, induktifSampel, induktifTren, kuantitatifDua, kuantitatifTiga, permutations } from '@/domain/tiuKisi2026';
import { createRng } from '@/lib/rng';

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis'];

describe('TIU kisi-kisi 2026', () => {
  it('semua bentuk baru punya empat pilihan unik dan teks tanpa undefined', () => {
    for (const g of [analitisJadwal, analitisTim, induktifFaktor, induktifSampel, induktifTren, kuantitatifDua, kuantitatifTiga]) {
      for (let i = 0; i < 200; i++) {
        const q = g(createRng(`${g.name}-${i}`));
        expect(new Set([q.correct, ...q.wrongs]).size, q.question).toBe(4);
        expect(JSON.stringify(q)).not.toMatch(/undefined|NaN/);
      }
    }
  });

  it('analitis jadwal: hanya satu jadwal cocok bila syarat dibaca ulang dari teks soal', () => {
    for (let i = 0; i < 200; i++) {
      const q = analitisJadwal(createRng(`jadwal-${i}`));
      const orang = [q.correct, ...q.wrongs];
      const cocok = permutations(orang).filter((u) =>
        [...q.question.matchAll(/\(\d\) ([^;.]+)/g)].every(([, s = '']) => {
          const larang = /^(\w+) tidak bertugas hari (\w+)$/.exec(s);
          if (larang) return u[HARI.indexOf(larang[2] ?? '')] !== larang[1];
          const tepat = /^(\w+) bertugas tepat sehari sebelum (\w+)$/.exec(s);
          if (tepat) return u.indexOf(tepat[1] ?? '') + 1 === u.indexOf(tepat[2] ?? '');
          const sebelum = /^(\w+) bertugas sebelum (\w+)$/.exec(s);
          if (!sebelum) throw new Error(`syarat tak dikenal: ${s}`);
          return u.indexOf(sebelum[1] ?? '') < u.indexOf(sebelum[2] ?? '');
        }),
      );
      expect(cocok).toHaveLength(1);
      const hari = /piket hari (\w+)\?/.exec(q.question)?.[1] ?? '';
      expect(cocok[0]?.[HARI.indexOf(hari)]).toBe(q.correct);
    }
  });

  it('perbandingan tiga data: urutan kunci benar bila nilainya dihitung ulang dari teks', () => {
    const nilai = (t: string) => {
      if (t.endsWith('%')) return Number(t.slice(0, -1).replace(',', '.')) / 100;
      const [a, b] = t.split('/');
      return b ? Number(a) / Number(b) : Number(t.replace(',', '.'));
    };
    for (let i = 0; i < 200; i++) {
      const q = kuantitatifTiga(createRng(`tiga-${i}`));
      const v = Object.fromEntries([...q.question.matchAll(/([PQR]) = ([\d,/%]+?)(?=[,.] )/g)].map((m) => [m[1], nilai(m[2] ?? '')]));
      const [a, b, c] = q.correct.split(' < ').map((n) => v[n] as number) as [number, number, number];
      expect(a < b && b < c, q.question).toBe(true);
    }
  });

  it('figural: tiap jenis punya empat pilihan berbeda dan matriks konsisten per baris dan kolom', () => {
    for (const jenis of FIGURAL_JENIS) {
      for (let i = 0; i < 200; i++) {
        const q = generateFiguralVisual(createRng(`${jenis}-${i}`), jenis);
        expect(new Set(q.options.map(describeFigur)).size).toBe(4);
        if (jenis !== 'matriks') continue;
        const kunci = q.options[q.answerIndex];
        expect(kunci?.sisi).toBe(q.stem[6]?.sisi);
        expect(kunci?.jumlah).toBe(q.stem[2]?.jumlah);
      }
    }
  });

  it('dua puluh soal TIU teks memuat ketujuh butir verbal dan numerik; analogi kata tidak ada', () => {
    const teks = generateTiu(21, createRng('butir')).map((q) => q.question).join('\n');
    for (const ciri of [/Premis 1/, /paling (didukung|mungkin)/, /piket|Susunan tim|paling pendek/, /% dari/, /deret/, /Hubungan yang benar|terkecil/, /Umur|kecepatan|perbandingan|pekerjaan|nilai ujian/]) expect(teks).toMatch(ciri);
    expect(teks).not.toMatch(/ : .+ = .+ : …/);
  });
});
