import { describe, expect, it } from 'vitest';
import { parseCredential } from '@/domain/account';
import { clearAccount, readAccount, saveAccount } from '@/lib/accountStorage';
import type { KeyValueStorage } from '@/state/persistence';

const CLIENT = 'contoh-id.apps.googleusercontent.com';
const NOW = Date.UTC(2026, 11, 7);

function jwt(claims: Record<string, unknown>): string {
  const enc = (o: unknown) => btoa(JSON.stringify(o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${enc({ alg: 'RS256' })}.${enc(claims)}.sig`;
}
const base = { iss: 'https://accounts.google.com', aud: CLIENT, exp: NOW / 1000 + 3600, sub: '1234567890', name: 'Dina Contoh', picture: 'https://example.com/a.png', email: 'jangan@disimpan.id' };

function memory(): KeyValueStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
}

describe('identitas Google', () => {
  it('mengambil sub, nama, dan foto; email tidak ikut', () => {
    const a = parseCredential(jwt(base), CLIENT, NOW);
    expect(a).toEqual({ sub: '1234567890', name: 'Dina Contoh', picture: 'https://example.com/a.png' });
    expect(JSON.stringify(a)).not.toContain('jangan@disimpan.id');
  });

  it('menolak aud lain, penerbit asing, token kedaluwarsa, dan format salah', () => {
    expect(parseCredential(jwt({ ...base, aud: 'lain' }), CLIENT, NOW)).toBeNull();
    expect(parseCredential(jwt({ ...base, iss: 'https://contoh.id' }), CLIENT, NOW)).toBeNull();
    expect(parseCredential(jwt({ ...base, exp: NOW / 1000 - 1 }), CLIENT, NOW)).toBeNull();
    expect(parseCredential('bukan-jwt', CLIENT, NOW)).toBeNull();
  });

  it('penyimpanan lokal membaca, menulis, dan menghapus; data rusak dianggap kosong', () => {
    const s = memory();
    expect(readAccount(s)).toBeNull();
    saveAccount(s, { sub: '1', name: 'Dina' });
    expect(readAccount(s)).toEqual({ sub: '1', name: 'Dina' });
    clearAccount(s);
    expect(readAccount(s)).toBeNull();
    s.setItem('instasmart:akun:v1', '{rusak');
    expect(readAccount(s)).toBeNull();
  });
});
