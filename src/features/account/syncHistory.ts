/**
 * Alur sinkron riwayat: baca semua berkas di Drive, gabungkan dengan lokal, lalu tulis hasil gabungan.
 * Tarik (baca) dikembalikan ke pemanggil untuk digabung ke state yang berlaku saat itu; tulis boleh gagal
 * tanpa membatalkan tarik. Hanya tryoutHistory yang disinkronkan.
 */
import { DriveError, createHistoryFile, listHistoryFiles, readHistoryFile, writeHistoryFile } from '@/lib/driveAppData';
import { mergeHistory, parseRemoteHistory, toHistoryFile } from '@/domain/historySync';
import type { TryoutEntry } from '@/state/schema';

export interface SyncOutcome {
  /** Catatan dari Drive yang harus digabung ke state lokal oleh pemanggil. */
  remote: TryoutEntry[];
  dropped: number;
  saved: boolean;
  saveError?: string;
}

export async function pullAndPush(token: string, local: readonly TryoutEntry[]): Promise<SyncOutcome> {
  const files = await listHistoryFiles(token);
  const remote: TryoutEntry[] = [];
  let dropped = 0;
  for (const file of files) {
    const parsed = parseRemoteHistory(await readHistoryFile(token, file.id));
    if (!parsed) throw new DriveError('gagal', 'Berkas riwayat di Google Drive tidak dikenali. Tidak ada yang diubah.');
    remote.push(...parsed.entries);
    dropped += parsed.dropped;
  }
  const merged = mergeHistory(local, remote);
  try {
    const id = files[0]?.id ?? (await createHistoryFile(token));
    await writeHistoryFile(token, id, toHistoryFile(merged));
    return { remote, dropped, saved: true };
  } catch (error) {
    return { remote, dropped, saved: false, saveError: error instanceof Error ? error.message : 'tidak diketahui' };
  }
}
