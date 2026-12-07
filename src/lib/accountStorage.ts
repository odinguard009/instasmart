/** Identitas lokal di localStorage (terpisah dari state pengguna). Data rusak dibuang diam-diam. */
import type { KeyValueStorage } from '@/state/persistence';
import { ACCOUNT_STORAGE_KEY } from '@/config/account';
import { accountSchema, type Account } from '@/domain/account';

export function readAccount(storage: KeyValueStorage | undefined): Account | null {
  const raw = storage?.getItem(ACCOUNT_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = accountSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function saveAccount(storage: KeyValueStorage | undefined, account: Account): void {
  storage?.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
}

export function clearAccount(storage: KeyValueStorage | undefined): void {
  storage?.setItem(ACCOUNT_STORAGE_KEY, '');
}
