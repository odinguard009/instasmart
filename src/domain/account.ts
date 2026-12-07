/**
 * Membaca identitas dari ID token Google (JWT) untuk ditampilkan di perangkat ini.
 * PERINGATAN: token tidak diverifikasi tanda tangannya di sini (tidak ada server). Hasilnya hanya
 * identitas lokal, bukan autentikasi yang aman. Email sengaja tidak diambil atau disimpan.
 */
import { z } from 'zod';

export const accountSchema = z.strictObject({
  sub: z.string().min(1).max(64),
  name: z.string().max(120),
  picture: z.string().max(500).optional(),
});
export type Account = z.infer<typeof accountSchema>;

function base64UrlToText(part: string): string {
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const GOOGLE_ISSUERS = ['accounts.google.com', 'https://accounts.google.com'];

/**
 * Mengambil sub, name, dan picture dari JWT. Mengembalikan null bila formatnya salah, audiens (aud)
 * bukan ID klien kita, penerbitnya bukan Google, atau token sudah kedaluwarsa.
 */
export function parseCredential(jwt: string, clientId: string, now: number = Date.now()): Account | null {
  const parts = jwt.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  let payload: unknown;
  try {
    payload = JSON.parse(base64UrlToText(parts[1]));
  } catch {
    return null;
  }
  if (typeof payload !== 'object' || payload === null) return null;
  const claims = payload as Record<string, unknown>;
  if (typeof claims.iss !== 'string' || !GOOGLE_ISSUERS.includes(claims.iss)) return null;
  if (claims.aud !== clientId) return null;
  if (typeof claims.exp !== 'number' || claims.exp * 1000 <= now) return null;
  const parsed = accountSchema.safeParse({
    sub: claims.sub,
    name: typeof claims.name === 'string' ? claims.name : '',
    picture: typeof claims.picture === 'string' ? claims.picture : undefined,
  });
  return parsed.success ? parsed.data : null;
}
