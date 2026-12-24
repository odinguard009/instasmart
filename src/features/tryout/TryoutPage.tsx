import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import { library } from '@/content';
import { effectiveStatus } from '@/domain/moderation';
import { buildTryout, scoreTryout, type TryoutQuestion } from '@/domain/tryout';
import { pendingCount, toHistoryEntry } from '@/domain/tryoutHistory';
import { GOOGLE_CLIENT_ID } from '@/config/account';
import { runDriveSync, syncErrorMessage } from '@/features/account/driveSync';
import { readAccount, readLastSync } from '@/lib/accountStorage';
import { loadGoogleIdentity } from '@/lib/googleIdentity';
import { browserStorage } from '@/state/persistence';
import { createRng } from '@/lib/rng';
import { SubPageHeader } from '@/components/SubPageHeader';
import { useActions, useStore } from '@/state/store';
import { TryoutExam } from './TryoutExam';
import { TryoutResult, type SaveState } from './TryoutResult';
import { TryoutStart } from './TryoutStart';

interface Session {
  mode: TryoutMode;
  seed: string;
  timer: boolean;
  questions: TryoutQuestion[];
}

const SKB_TOPIC_IDS = new Set(library.topics.filter((t) => t.group === TRYOUT_CONFIG.skbGroup).map((t) => t.id));

/** Kode seed baru tiap Tryout dibuka, supaya 100 soalnya selalu acak ulang. */
function freshSeed(): string {
  return `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function TryoutPage() {
  const moderation = useStore((s) => s.moderation);
  const { recordTryout } = useActions();
  const [session, setSession] = useState<Session | null>(null);
  const [answers, setAnswers] = useState<(number | undefined)[] | null>(null);
  const [saveBusy, setSaveBusy] = useState(false);
  const [saveNote, setSaveNote] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const history = useStore((s) => s.tryoutHistory);
  const account = readAccount(browserStorage());

  // Hanya saat sudah masuk: muat layanan Google lebih awal supaya tombol simpan langsung bisa dipakai.
  useEffect(() => {
    if (GOOGLE_CLIENT_ID && account) void loadGoogleIdentity().catch(() => undefined);
  }, [account]);

  const excludeIds = useMemo(
    () => new Set(library.cards.filter((c) => effectiveStatus(c, moderation) === 'reported').map((c) => c.id)),
    [moderation],
  );

  // Menu, ujian, dan hasil berbagi satu area gulir: mulai dari atas setiap kali berganti.
  useLayoutEffect(() => {
    if (session) document.querySelector('main')?.scrollTo({ top: 0 });
  }, [session, answers]);

  const start = (mode: TryoutMode, timer: boolean) => {
    const seed = freshSeed();
    const questions = buildTryout({ cards: library.cards, skbTopicIds: SKB_TOPIC_IDS, excludeIds }, mode, createRng(seed));
    setAnswers(null);
    setSaveNote(null);
    setSaveError(null);
    setSession({ mode, seed, timer, questions });
  };

  // Dipanggil langsung dari klik. Pop-up izin Drive hanya bisa dibuka dari gestur pengguna.
  const saveToAccount = () => {
    if (!account || !GOOGLE_CLIENT_ID) return;
    setSaveBusy(true);
    setSaveNote(null);
    setSaveError(null);
    runDriveSync(GOOGLE_CLIENT_ID, account.sub)
      .then((sum) => {
        setSaveNote(sum.saved ? `Tersimpan ke akun. ${sum.remoteRecords} catatan dibaca dari Drive.` : `Tarik berhasil, tetapi menyimpan ke Drive gagal: ${sum.saveError ?? 'tidak diketahui'}. Coba lagi.`);
      })
      .catch((err: unknown) => setSaveError(syncErrorMessage(err)))
      .finally(() => setSaveBusy(false));
  };

  const save: SaveState = {
    signedIn: Boolean(account && GOOGLE_CLIENT_ID),
    pending: pendingCount(history, readLastSync(browserStorage())),
    busy: saveBusy,
    note: saveNote,
    error: saveError,
    onSave: saveToAccount,
  };

  return (
    <div>
      <SubPageHeader title="Tryout" fallback="/profil" />
      {!session && <TryoutStart onStart={start} />}
      {session && !answers && (
        <TryoutExam
          key={session.seed}
          questions={session.questions}
          timer={session.timer}
          minutes={TRYOUT_CONFIG.modes[session.mode].timerMinutes}
          onFinish={(finished) => {
            // Dicatat hanya di sini: satu kali per sesi, dan tidak saat keluar sebelum selesai.
            recordTryout(toHistoryEntry(session.seed, session.mode, scoreTryout(session.questions, finished), new Date().toISOString()));
            setAnswers(finished);
          }}
          onQuit={() => setSession(null)}
        />
      )}
      {session && answers && (
        <TryoutResult
          mode={session.mode}
          seed={session.seed}
          questions={session.questions}
          answers={answers}
          save={save}
          onRestart={() => start(session.mode, session.timer)}
          onMenu={() => {
            setSession(null);
            setAnswers(null);
          }}
        />
      )}
    </div>
  );
}
