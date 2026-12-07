/**
 * Alur sinkron: baca semua berkas di Drive, gabungkan dengan data lokal, lalu tulis hasil gabungan.
 * Hasil baca dikembalikan ke pemanggil untuk digabung ke state yang berlaku saat itu. Tulis boleh gagal
 * tanpa membatalkan baca.
 */
import { DriveError, createHistoryFile, listHistoryFiles, readHistoryFile, writeHistoryFile } from '@/lib/driveAppData';
import { mergeData, parseRemote, toSyncFile, type SyncData } from '@/domain/stateSync';

export interface SyncOutcome {
  remote: SyncData;
  dropped: number;
  saved: boolean;
  saveError?: string;
}

export async function pullAndPush(token: string, local: SyncData): Promise<SyncOutcome> {
  const files = await listHistoryFiles(token);
  let remote: SyncData = { tryoutHistory: [], progress: {}, favorites: {}, streak: { current: 0, best: 0, lastActiveDate: null } };
  let dropped = 0;
  for (const file of files) {
    const parsed = parseRemote(await readHistoryFile(token, file.id));
    if (!parsed) throw new DriveError('gagal', 'Berkas data di Google Drive tidak dikenali. Tidak ada yang diubah.');
    remote = mergeData(remote, parsed);
    dropped += parsed.dropped;
  }
  const merged = mergeData(local, remote);
  try {
    const id = files[0]?.id ?? (await createHistoryFile(token));
    await writeHistoryFile(token, id, toSyncFile(merged));
    return { remote, dropped, saved: true };
  } catch (error) {
    return { remote, dropped, saved: false, saveError: error instanceof Error ? error.message : 'tidak diketahui' };
  }
}
