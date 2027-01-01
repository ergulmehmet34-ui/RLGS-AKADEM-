import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  RotateCcw,
  Swords,
  Target,
  XCircle,
} from 'lucide-react';
import { getSubjectBySlug } from '../data/subjects';
import { PageRoute, StudentProgressState } from '../types/lgs';
import {
  getDailyQuestionSet,
  getLast7DaysStatus,
  getLocalDateKey,
  loadDailyStreak,
  saveDailyChallengeResult,
} from '../utils/dailyStreak';
import { buildDuelUrl } from '../utils/duel';
import ShareBar from './ShareBar';

interface DailyChallengeCardProps {
  progress: StudentProgressState;
  onUpdateTargetScore: (score: number) => void;
  onNavigate: (route: PageRoute) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function DailyChallengeCard({
  progress,
  onUpdateTargetScore,
  onNavigate,
}: DailyChallengeCardProps) {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const questions = useMemo(() => getDailyQuestionSet(todayKey), [todayKey]);

  const [streakState, setStreakState] = useState(() => loadDailyStreak());
  const todayRecord = streakState.dailyResults[todayKey];

  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizOpen, setQuizOpen] = useState(false);

  const last7Days = useMemo(() => getLast7DaysStatus(streakState), [streakState]);

  const scoredHistory = useMemo(
    () =>
      progress.quizHistory.filter(
        (item): item is typeof item & { lgsScore: number } =>
          typeof item.lgsScore === 'number' && Number.isFinite(item.lgsScore)
      ),
    [progress.quizHistory]
  );

  const latestScore = scoredHistory[0]?.lgsScore ?? null;
  const bestScore =
    scoredHistory.length > 0
      ? Math.max(...scoredHistory.map((h) => h.lgsScore))
      : null;

  const targetScore = progress.targetScore || 450;
  const progressPct =
    bestScore !== null
      ? Math.min(100, Math.max(0, Math.round((bestScore / targetScore) * 100)))
      : 0;
  const gapToTarget =
    bestScore !== null ? Number((targetScore - bestScore).toFixed(1)) : null;

  const currentQuestion = questions[activeIndex];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const sessionCorrect = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
    0
  );
  const isSessionFinished = answeredCount === questions.length && questions.length > 0;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (answers[questionId] !== undefined) return;
    const nextAnswers = { ...answers, [questionId]: optionIdx };
    setAnswers(nextAnswers);

    const nextAnsweredCount = questions.filter(
      (q) => nextAnswers[q.id] !== undefined
    ).length;
    if (nextAnsweredCount === questions.length) {
      const totalCorrect = questions.reduce(
        (sum, q) => (nextAnswers[q.id] === q.correctIndex ? sum + 1 : sum),
        0
      );
      const updated = saveDailyChallengeResult(
        totalCorrect,
        questions.length,
        questions.map((q) => q.id),
        todayKey
      );
      setStreakState(updated);
    }
  };

  const handleResetDaily = () => {
    setAnswers({});
    setActiveIndex(0);
    setQuizOpen(true);
  };

  const challengeScore = todayRecord?.correct ?? (isSessionFinished ? sessionCorrect : 0);
  const duelShareUrl = useMemo(
    () =>
      buildDuelUrl({
        questionIds: questions.map((q) => q.id),
        score: challengeScore,
        title: 'Günün 5 Sorusu',
      }),
    [questions, challengeScore]
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Daily Streak + 5-Question Challenge */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-400">
                <Flame className="h-4 w-4" aria-hidden="true" />
                Günün Sorusu &amp; Çalışma Serisi
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-slate-100">
                {streakState.currentStreak > 0
                  ? `${streakState.currentStreak} günlük seri sürüyor`
                  : 'Bugün 5 soruyla serini başlat'}
              </h2>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 dark:border-amber-800/60 dark:bg-amber-950/30">
              <Flame
                className="h-5 w-5 text-amber-600 dark:text-amber-400"
                aria-hidden="true"
              />
              <div className="leading-tight">
                <p className="font-mono text-lg font-extrabold text-[#0F2D59] tabular-nums dark:text-amber-300">
                  {streakState.currentStreak}
                </p>
                <p className="text-[11px] font-medium text-amber-900/80 dark:text-amber-200/80">
                  En iyi: {streakState.bestStreak} gün
                </p>
              </div>
            </div>
          </div>

          {/* 7-Day Activity Strip */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="grid flex-1 grid-cols-7 gap-1.5">
              {last7Days.map((day) => (
                <div
                  key={day.dateKey}
                  className={`flex flex-col items-center rounded-lg border px-1 py-2 text-center ${
                    day.active
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : day.isToday
                        ? 'border-amber-400 bg-amber-50/70 text-amber-900 dark:border-amber-600 dark:bg-amber-950/30 dark:text-amber-200'
                        : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-500'
                  }`}
                >
                  <span className="text-[10px] font-bold">{day.label}</span>
                  <span
                    className={`mt-1 h-2 w-2 rounded-full ${
                      day.active
                        ? 'bg-emerald-500'
                        : day.isToday
                          ? 'bg-amber-400'
                          : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Daily Quiz States */}
          {!quizOpen && todayRecord && (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Award
                    className="h-8 w-8 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                      Bugünkü 5 soruyu tamamladın! ({todayRecord.correct} /{' '}
                      {todayRecord.total} doğru)
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300">
                      Aynı soruları arkadaşına gönderip meydan okuyabilir veya tekrar
                      çözebilirsin.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetDaily}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Tekrar Çöz
                </button>
              </div>
              <div className="mt-4 border-t border-emerald-200/80 pt-3 dark:border-emerald-800/60">
                <ShareBar
                  compact
                  label="Aynı Sorularla Arkadaşına Meydan Oku"
                  title="RLGS Akademi — Günün 5 Sorusu"
                  text={`Bugünün 5 sorusunda ${todayRecord.correct}/${todayRecord.total} yaptım! Beni geçebilecek misin?`}
                  url={duelShareUrl}
                />
              </div>
            </div>
          )}

          {!quizOpen && !todayRecord && (
            <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Her gün farklı 5 LGS sorusu seni bekliyor
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  Sadece 3 dakikada çöz, günlük serini koru ve arkadaşlarınla yarış.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuizOpen(true)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-[#0F2D59] transition-colors hover:bg-amber-400"
                >
                  Günün 5 Sorusunu Çöz
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'duel' })}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Swords className="h-3.5 w-3.5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
                  Düello Kur
                </button>
              </div>
            </div>
          )}

          {quizOpen && currentQuestion && !isSessionFinished && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span className="font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                    Soru {activeIndex + 1} / {questions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {getSubjectBySlug(currentQuestion.subjectSlug)?.shortName ??
                      currentQuestion.subjectSlug}
                  </span>
                </div>
                <div className="flex gap-1">
                  {questions.map((q, idx) => {
                    const ans = answers[q.id];
                    const correct = ans !== undefined && ans === q.correctIndex;
                    const wrong = ans !== undefined && ans !== q.correctIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${idx + 1}. soru`}
                        className={`h-2.5 w-6 rounded-full transition-colors ${
                          idx === activeIndex
                            ? 'ring-2 ring-[#0F2D59] ring-offset-1 dark:ring-amber-400 dark:ring-offset-slate-950'
                            : ''
                        } ${
                          correct
                            ? 'bg-emerald-500'
                            : wrong
                              ? 'bg-rose-500'
                              : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed font-medium text-slate-900 dark:text-slate-100">
                {currentQuestion.stem}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentQuestion.options.map((opt, idx) => {
                  const picked = answers[currentQuestion.id];
                  const answered = picked !== undefined;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isPicked = idx === picked;

                  let cls =
                    'border-slate-200 bg-white text-slate-800 hover:border-[#0F2D59]/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-400/50';
                  if (answered) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
                    } else if (isPicked) {
                      cls =
                        'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
                    } else {
                      cls =
                        'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={OPTION_LETTERS[idx]}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(currentQuestion.id, idx)}
                      className={`flex items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs leading-snug font-medium transition-colors ${cls}`}
                    >
                      <span className="flex items-start gap-2">
                        <span className="font-mono font-bold">
                          {OPTION_LETTERS[idx]})
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {answered && isPicked && !isCorrect && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answers[currentQuestion.id] !== undefined && (
                <div className="mt-3 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <p>
                    <strong className="text-slate-900 dark:text-slate-100">
                      Açıklama:
                    </strong>{' '}
                    {currentQuestion.explanation}
                  </p>
                  {activeIndex < questions.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => prev + 1)}
                      className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73]"
                    >
                      Sonraki
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {quizOpen && isSessionFinished && (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  Harika! Skorun: {sessionCorrect} / {questions.length} doğru
                </p>
                <button
                  type="button"
                  onClick={handleResetDaily}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeniden Çöz
                </button>
              </div>
              <div className="mt-3 border-t border-emerald-200 pt-3 dark:border-emerald-800/60">
                <ShareBar
                  compact
                  label="Bu Sorularla Arkadaşına Meydan Oku"
                  title="RLGS Akademi — Günün 5 Sorusu"
                  text={`Bugünün 5 sorusunda ${sessionCorrect}/${questions.length} yaptım! Beni geçebilecek misin?`}
                  url={duelShareUrl}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Target High School Score Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  Hedef Lise Puanı
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  {targetScore} puan hedefi
                </h2>
              </div>
              <div className="rounded-xl bg-[#0F2D59] px-3 py-1.5 text-right text-white">
                <p className="font-mono text-lg font-extrabold tabular-nums text-amber-400">
                  {bestScore !== null ? bestScore.toFixed(1) : '—'}
                </p>
                <p className="text-[10px] text-blue-100">En iyi skor</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Hedefe ilerleme</span>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {bestScore !== null ? `%${progressPct}` : 'İlk deneme bekleniyor'}
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    bestScore !== null && bestScore >= targetScore
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {gapToTarget === null
                  ? 'Bir genel deneme çözdüğünde en iyi puanın ve hedefine kalan fark burada görünür.'
                  : gapToTarget <= 0
                    ? `Tebrikler! Hedef puanını ${Math.abs(gapToTarget).toFixed(1)} puan aştın.`
                    : `Hedefine ulaşmak için en iyi sonucuna göre ${gapToTarget.toFixed(1)} puan kaldı.${
                        latestScore !== null ? ` Son puan: ${latestScore.toFixed(1)}` : ''
                      }`}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="home-target-score"
                  className="font-semibold text-slate-700 dark:text-slate-300"
                >
                  Hedefini ayarla
                </label>
                <span className="font-mono font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {targetScore} / 500
                </span>
              </div>
              <input
                id="home-target-score"
                type="range"
                min={250}
                max={500}
                step={5}
                value={targetScore}
                onChange={(e) => onUpdateTargetScore(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#0F2D59] dark:accent-amber-400"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400">
                <span>250</span>
                <span>375</span>
                <span>500</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'calculator' })}
              className="inline-flex h-9 flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Puan Hesapla
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'planner' })}
              className="inline-flex h-9 flex-1 items-center justify-center rounded-xl bg-[#0F2D59] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap"
            >
              Haftalık Karne
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
