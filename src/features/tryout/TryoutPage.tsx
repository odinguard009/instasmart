import { useMemo, useState } from 'react';
import { TRYOUT_CONFIG, type TryoutMode } from '@/config/tryout';
import { library } from '@/content';
import { effectiveStatus } from '@/domain/moderation';
import { buildTryout, scoreTryout, type TryoutQuestion } from '@/domain/tryout';
import { toHistoryEntry } from '@/domain/tryoutHistory';
import { createRng } from '@/lib/rng';
import { SubPageHeader } from '@/components/SubPageHeader';
import { useActions, useStore } from '@/state/store';
import { TryoutExam } from './TryoutExam';
import { TryoutResult } from './TryoutResult';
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

  const excludeIds = useMemo(
    () => new Set(library.cards.filter((c) => effectiveStatus(c, moderation) === 'reported').map((c) => c.id)),
    [moderation],
  );

  const start = (mode: TryoutMode, timer: boolean) => {
    const seed = freshSeed();
    const questions = buildTryout({ cards: library.cards, skbTopicIds: SKB_TOPIC_IDS, excludeIds }, mode, createRng(seed));
    setAnswers(null);
    setSession({ mode, seed, timer, questions });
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
