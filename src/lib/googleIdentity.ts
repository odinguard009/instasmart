/**
 * Pemuat Google Identity Services (GIS). Skrip hanya dimuat di halaman Masuk, supaya aplikasi tetap
 * offline-first dan tidak menghubungi Google bagi yang tidak masuk.
 * Dua alur: tombol masuk (renderButton) untuk identitas, dan token client untuk izin Drive (appDataFolder).
 * Token akses disimpan HANYA di memori, tidak pernah di penyimpanan lokal.
 */
import { DRIVE_SCOPE } from '@/domain/historySync';
import { DriveError } from './driveAppData';

const GIS_SRC = 'https://accounts.google.com/gsi/client';

export interface CredentialResponse {
  credential: string;
}

export interface TokenResponse {
  access_token?: string;
  error?: string;
  scope?: string;
}

interface GsiId {
  initialize(options: { client_id: string; callback: (response: CredentialResponse) => void; auto_select?: boolean }): void;
  renderButton(parent: HTMLElement, options: { type?: 'standard'; theme?: 'outline' | 'filled_blue' | 'filled_black'; size?: 'large' | 'medium'; text?: 'signin_with'; shape?: 'rectangular' | 'pill'; width?: number; locale?: string }): void;
}

interface GsiOauth2 {
  initTokenClient(config: {
    client_id: string;
    scope: string;
    callback: (response: TokenResponse) => void;
    error_callback?: (error: { type: string }) => void;
    login_hint?: string;
    include_granted_scopes?: boolean;
  }): { requestAccessToken(overrides?: { prompt?: string }): void };
  hasGrantedAllScopes(response: TokenResponse, ...scopes: string[]): boolean;
}

export interface GsiAccounts {
  id: GsiId;
  oauth2: GsiOauth2;
}

function gisAccounts(): GsiAccounts | undefined {
  const accounts = (window as unknown as { google?: { accounts?: Partial<GsiAccounts> } }).google?.accounts;
  return accounts?.id && accounts.oauth2 ? (accounts as GsiAccounts) : undefined;
}

/** Resolve bila GIS siap. Reject bila skrip gagal dimuat (mis. offline atau diblokir). */
export function loadGoogleIdentity(): Promise<GsiAccounts> {
  const ready = gisAccounts();
  if (ready) return Promise.resolve(ready);
  return new Promise<GsiAccounts>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GIS_SRC}"]`);
    const script = existing ?? document.createElement('script');
    const done = () => {
      const accounts = gisAccounts();
      if (accounts) resolve(accounts);
      else reject(new Error('GIS tidak tersedia setelah skrip dimuat'));
    };
    script.addEventListener('load', done, { once: true });
    script.addEventListener('error', () => reject(new Error('Skrip Google gagal dimuat')), { once: true });
    if (!existing) {
      script.src = GIS_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  });
}

function popupMessage(type: string): string {
  if (type === 'popup_failed_to_open') return 'Jendela Google diblokir browser. Izinkan pop-up untuk situs ini, lalu coba lagi.';
  if (type === 'popup_closed') return 'Jendela persetujuan Google ditutup sebelum selesai.';
  return 'Persetujuan Google gagal. Coba lagi.';
}

/**
 * Meminta token akses Drive appDataFolder. Harus dipanggil dari klik pengguna agar pop-up tidak diblokir.
 * `loginHint` = sub akun yang sedang masuk, supaya popup tidak memilih akun Google lain.
 */
export async function requestDriveToken(clientId: string, loginHint: string): Promise<string> {
  const gis = await loadGoogleIdentity();
  return new Promise<string>((resolve, reject) => {
    const client = gis.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      login_hint: loginHint,
      include_granted_scopes: false,
      callback: (response) => {
        if (response.error || !response.access_token) {
          reject(new DriveError('auth', 'Persetujuan Google Drive dibatalkan atau gagal. Coba sinkron lagi.'));
          return;
        }
        if (!gis.oauth2.hasGrantedAllScopes(response, DRIVE_SCOPE)) {
          reject(new DriveError('auth', 'Akses Google Drive belum dicentang. Centang izin untuk data aplikasi tersembunyi, lalu coba lagi.'));
          return;
        }
        resolve(response.access_token);
      },
      error_callback: (error) => reject(new DriveError('auth', popupMessage(error.type))),
    });
    client.requestAccessToken();
  });
}
