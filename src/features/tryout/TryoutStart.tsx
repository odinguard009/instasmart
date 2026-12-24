import { useState } from 'react';
import { SECTION_LABEL, TRYOUT_CONFIG, type TryoutMode, type TryoutSection } from '@/config/tryout';

const MODES = Object.keys(TRYOUT_CONFIG.modes) as TryoutMode[];

export function TryoutStart({ onStart }: { onStart: (mode: TryoutMode, timer: boolean) => void }) {
  const [mode, setMode] = useState<TryoutMode>('gabungan');
  const [timer, setTimer] = useState(false);
  return (
    <div className="space-y-4 p-4">
      <p className="text-sm text-muted">
        Setiap tryout dibuka, soalnya diacak ulang (mode CPNS 100 soal). Setelah selesai kamu mendapat kunci jawaban dan penjelasan bahasa bayi.
      </p>
      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-bold">Pilih paket</legend>
        {MODES.map((id) => {
          const cfg = TRYOUT_CONFIG.modes[id];
          const counts = Object.entries(cfg.counts)
            .map(([sec, n]) => `${SECTION_LABEL[sec as TryoutSection]} ${n}`)
            .join(' · ');
          return (
            <label key={id} className={`block min-h-11 cursor-pointer rounded-xl border p-3 ${mode === id ? 'border-brand bg-raised' : 'border-line'}`}>
              <input type="radio" name="paket" className="mr-2" checked={mode === id} onChange={() => setMode(id)} />
              <span className="font-bold">{cfg.label}</span>
              <span className="mt-1 block text-xs text-muted">{cfg.description}</span>
              <span className="mt-1 block text-xs font-semibold">{counts}</span>
            </label>
          );
        })}
      </fieldset>
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" checked={timer} onChange={(e) => setTimer(e.target.checked)} />
        Tampilkan penghitung waktu {TRYOUT_CONFIG.modes[mode].timerMinutes} menit (opsional, tidak menghentikan ujian)
      </label>
      <button type="button" onClick={() => onStart(mode, timer)} className="h-12 w-full rounded-xl bg-brand text-base font-black text-white">
        Mulai tryout
      </button>
      <section className="space-y-1.5 rounded-xl bg-warn/15 p-3 text-xs text-warn" aria-label="Catatan penting">
        <p className="font-bold">Baca dulu, jujur ya</p>
        <ul className="list-disc space-y-1 pl-4">
          <li>Soal dibuat dengan AI dan belum ditinjau ahli. Soal SKB dan TWK hanya diambil dari kartu yang kuncinya sudah dicocokkan AI dengan teks sumber; khusus materi pembagian hukum, sumbernya buku pengantar (berlabel doktrin). TKP, TOEFL, TIU, dan psikotes adalah latihan tanpa sumber resmi; skor TKP adalah penilaian AI, bukan kunci resmi.</li>
          <li>SKD resmi 2026 adalah 110 soal (TWK 30, TIU 35, TKP 45; 100 menit). Komposisi 100 soal di sini hanya perkiraan proporsional.</li>
          <li>
            Materi SKB mengacu materi pokok CAT Analis Perkara Peradilan MA 2024 (materi 2026 belum terbit), disesuaikan ke KUHP
            Nasional dan KUHAP baru yang berlaku sejak 2 Januari 2026. Pembagian soal per materi adalah prediksi kami, bukan kisi-kisi resmi.
          </li>
          <li>TIU mengikuti butir kisi-kisi SKD 2026 (KepmenPANRB 674/2026): silogisme, induktif, analitis, berhitung, deret, perbandingan 2 dan 3 data, soal cerita, serta figural serial, analogi, dan matriks. Jumlah soal per butir tidak diumumkan, jadi dibagi rata. Written Expression TOEFL baru 14 soal pilih bagian salah. Belum tersedia: tes kepribadian dan gambar. TIU dan psikotes dibuat otomatis dengan kunci dihitung program.</li>
        </ul>
      </section>
    </div>
  );
}
