import { afterEach, describe, expect, it, vi } from 'vitest';
import { createHistoryFile, DriveError, listHistoryFiles, readHistoryFile, writeHistoryFile } from '@/lib/driveAppData';

afterEach(() => vi.unstubAllGlobals());

function stub(status: number, body: unknown = {}) {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('klien Drive appDataFolder', () => {
  it('mencari berkas di appDataFolder dengan token Bearer', async () => {
    const f = stub(200, { files: [{ id: 'abc' }] });
    const files = await listHistoryFiles('TOKEN');
    expect(files).toEqual([{ id: 'abc' }]);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('spaces=appDataFolder');
    expect(url).toContain(encodeURIComponent("name='instasmart-riwayat.json'"));
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer TOKEN');
  });

  it('membuat berkas dengan parents appDataFolder', async () => {
    const f = stub(200, { id: 'baru' });
    expect(await createHistoryFile('TOKEN')).toBe('baru');
    const [, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(JSON.parse(String(init.body))).toMatchObject({ parents: ['appDataFolder'] });
  });

  it('menimpa isi berkas lewat uploadType=media', async () => {
    const f = stub(200, {});
    await writeHistoryFile('TOKEN', 'abc', '{"version":1}');
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain('/upload/drive/v3/files/abc?uploadType=media');
    expect(init.method).toBe('PATCH');
  });

  it('membaca isi lewat alt=media', async () => {
    const f = stub(200, { version: 1, tryoutHistory: [] });
    expect(await readHistoryFile('TOKEN', 'abc')).toEqual({ version: 1, tryoutHistory: [] });
    expect((f.mock.calls[0] as unknown as [string])[0]).toContain('alt=media');
  });

  it('memetakan 401, 403, dan status lain ke pesan yang jelas', async () => {
    stub(401);
    await expect(listHistoryFiles('T')).rejects.toMatchObject({ kind: 'auth' });
    stub(403);
    await expect(listHistoryFiles('T')).rejects.toMatchObject({ kind: 'api_off' });
    stub(500);
    const err = await listHistoryFiles('T').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(DriveError);
    expect((err as DriveError).kind).toBe('gagal');
  });
});
