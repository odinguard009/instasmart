/**
 * Klien kecil Google Drive v3 untuk folder tersembunyi appDataFolder. Hanya berkas riwayat milik aplikasi ini.
 * Status HTTP dipetakan ke pesan yang bisa dipahami pengguna; data lokal tidak pernah diubah di sini.
 */
import { DRIVE_FILE_NAME } from '@/domain/historySync';

const API = 'https://www.googleapis.com/drive/v3/files';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';

export class DriveError extends Error {
  constructor(readonly kind: 'auth' | 'api_off' | 'gagal', message: string) {
    super(message);
    this.name = 'DriveError';
  }
}

async function call(url: string, token: string, init: RequestInit = {}): Promise<Response> {
  const res = await fetch(url, { ...init, headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` } });
  if (res.status === 401) throw new DriveError('auth', 'Izin Google Drive sudah kedaluwarsa. Tekan Sinkronkan lagi.');
  if (res.status === 403) throw new DriveError('api_off', 'Drive API belum aktif di proyek Google Cloud, atau akses Drive belum diberikan. Lihat petunjuk pengaturan.');
  if (!res.ok) throw new DriveError('gagal', `Gagal bicara dengan Google Drive (kode ${res.status}). Data di perangkat ini tidak diubah.`);
  return res;
}

export interface HistoryFileRef {
  id: string;
  modifiedTime?: string;
}

/** Semua berkas riwayat milik aplikasi di appDataFolder (bisa lebih dari satu bila dua perangkat sempat membuatnya). */
export async function listHistoryFiles(token: string): Promise<HistoryFileRef[]> {
  const q = encodeURIComponent(`name='${DRIVE_FILE_NAME}'`);
  const res = await call(`${API}?spaces=appDataFolder&q=${q}&fields=files(id,modifiedTime)`, token);
  const body = (await res.json()) as { files?: HistoryFileRef[] };
  return body.files ?? [];
}

export async function readHistoryFile(token: string, id: string): Promise<unknown> {
  const res = await call(`${API}/${encodeURIComponent(id)}?alt=media`, token);
  return res.json();
}

export async function createHistoryFile(token: string): Promise<string> {
  const res = await call(API, token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: DRIVE_FILE_NAME, parents: ['appDataFolder'], mimeType: 'application/json' }),
  });
  const body = (await res.json()) as { id?: string };
  if (!body.id) throw new DriveError('gagal', 'Google Drive tidak mengembalikan id berkas. Data di perangkat ini tidak diubah.');
  return body.id;
}

export async function writeHistoryFile(token: string, id: string, content: string): Promise<void> {
  await call(`${UPLOAD}/${encodeURIComponent(id)}?uploadType=media`, token, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: content,
  });
}
