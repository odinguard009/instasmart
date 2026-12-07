/**
 * Pemuat Google Identity Services (GIS). Skrip hanya dimuat saat halaman Masuk dibuka, supaya aplikasi
 * tetap offline-first dan tidak menghubungi Google bagi yang tidak masuk.
 * Memakai alur tombol (renderButton) yang masih didukung; One Tap/FedCM tidak dipakai.
 */
const GIS_SRC = 'https://accounts.google.com/gsi/client';

export interface CredentialResponse {
  credential: string;
}

interface GsiId {
  initialize(options: { client_id: string; callback: (response: CredentialResponse) => void; auto_select?: boolean }): void;
  renderButton(parent: HTMLElement, options: { type?: 'standard'; theme?: 'outline' | 'filled_blue' | 'filled_black'; size?: 'large' | 'medium'; text?: 'signin_with'; shape?: 'rectangular' | 'pill'; width?: number; locale?: string }): void;
}

function gisId(): GsiId | undefined {
  return (window as unknown as { google?: { accounts?: { id?: GsiId } } }).google?.accounts?.id;
}

/** Resolve bila GIS siap. Reject bila skrip gagal dimuat (mis. offline atau diblokir). */
export function loadGoogleIdentity(): Promise<GsiId> {
  const ready = gisId();
  if (ready) return Promise.resolve(ready);
  return new Promise<GsiId>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GIS_SRC}"]`);
    const script = existing ?? document.createElement('script');
    const done = () => {
      const id = gisId();
      if (id) resolve(id);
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
