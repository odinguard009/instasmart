/**
 * Halaman Masuk dengan Google. Login hanya menandai perangkat ini (nama dan foto). Tidak membuka
 * fitur apa pun, tidak menyinkronkan riwayat antarperangkat, dan tidak diverifikasi di server.
 */
import { useEffect, useRef, useState } from 'react';
import { GOOGLE_CLIENT_ID } from '@/config/account';
import { SubPageHeader } from '@/components/SubPageHeader';
import { parseCredential, type Account } from '@/domain/account';
import { clearAccount, readAccount, saveAccount } from '@/lib/accountStorage';
import { loadGoogleIdentity } from '@/lib/googleIdentity';
import { browserStorage } from '@/state/persistence';

const storage = browserStorage();

export function AccountPage() {
  const [account, setAccount] = useState<Account | null>(() => readAccount(storage));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(() => Boolean(GOOGLE_CLIENT_ID) && readAccount(storage) === null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || account) return;
    let cancelled = false;
    loadGoogleIdentity()
      .then((gis) => {
        if (cancelled || !buttonRef.current) return;
        gis.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            const identity = parseCredential(response.credential, GOOGLE_CLIENT_ID);
            if (!identity) {
              setError('Token dari Google tidak valid. Coba masuk lagi.');
              return;
            }
            saveAccount(storage, identity);
            setAccount(identity);
          },
        });
        gis.renderButton(buttonRef.current, { type: 'standard', theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill', width: 280, locale: 'id' });
      })
      .catch(() => {
        if (!cancelled) setError('Tidak bisa memuat layanan Google. Periksa koneksi internetmu, lalu buka halaman ini lagi.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [account]);

  const signOut = () => {
    clearAccount(storage);
    setError(null);
    setLoading(true);
    setAccount(null);
  };

  return (
    <div>
      <SubPageHeader title="Masuk" fallback="/profil" />
      <div className="space-y-5 px-4 py-6">
        {!GOOGLE_CLIENT_ID ? (
          <p className="rounded-xl bg-warn/15 p-3 text-sm text-warn">
            Masuk dengan Google belum dikonfigurasi di versi ini. Pemilik repo perlu mengatur variabel GOOGLE_CLIENT_ID lalu membangun ulang.
          </p>
        ) : account ? (
          <section aria-label="Akun di perangkat ini" className="flex items-center gap-4">
            {account.picture ? (
              <img src={account.picture} alt="" width={56} height={56} referrerPolicy="no-referrer" className="h-14 w-14 rounded-full" />
            ) : (
              <span className="grid h-14 w-14 place-items-center rounded-full bg-raised font-black">{account.name.slice(0, 1) || '?'}</span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-black">{account.name || 'Pengguna Google'}</p>
              <p className="text-xs text-muted">Masuk di perangkat ini</p>
            </div>
            <button type="button" onClick={signOut} className="min-h-11 rounded-xl bg-raised px-4 text-sm font-bold">
              Keluar
            </button>
          </section>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div ref={buttonRef} aria-label="Tombol masuk dengan Google" className="min-h-11" />
            {loading && <p className="text-sm text-muted">Memuat layanan Google…</p>}
          </div>
        )}
        {error && <p role="alert" className="rounded-xl bg-red-500/15 p-3 text-sm text-red-600 dark:text-red-400">{error}</p>}

        <section className="space-y-2 rounded-xl border border-line p-4 text-sm text-muted">
          <p className="font-bold text-ink">Apa yang terjadi saat masuk?</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Nama dan foto profilmu disimpan di perangkat ini saja.</li>
            <li>Riwayat tryout tetap di perangkat ini dan tidak tersinkron ke perangkat lain.</li>
            <li>Tidak ada server kami yang memverifikasi login. Ini identitas lokal, bukan keamanan.</li>
            <li>Email tidak diambil dan tidak disimpan.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
