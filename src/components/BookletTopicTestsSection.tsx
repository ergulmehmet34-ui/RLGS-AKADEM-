import { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QuizQuestion } from '../types/lgs';
import QuestionVisualBlock from './QuestionVisualBlock';

export interface BookletTopicTestGroup {
  id: string;
  label: string;
  description?: string;
  questions: QuizQuestion[];
}

interface BookletTopicTestsSectionProps {
  storageKey: string;
  sectionTitle: string;
  sectionSubtitle: string;
  tests: BookletTopicTestGroup[];
  accentHex?: string;
}

interface SavedTestStats {
  bestCorrect: number;
  total: number;
  attempts: number;
  lastPlayed: string;
}

type SavedStatsMap = Record<string, SavedTestStats>;

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function readSavedStats(storageKey: string): SavedStatsMap {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as SavedStatsMap) : {};
  } catch {
    return {};
  }
}

function writeSavedStats(storageKey: string, map: SavedStatsMap): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export default function BookletTopicTestsSection({
  storageKey,
  sectionTitle,
  sectionSubtitle,
  tests,
  accentHex = '#0F2D59',
}: BookletTopicTestsSectionProps) {
  const [activeTestId, setActiveTestId] = useState<string>(tests[0]?.id ?? '');
  const [answersByTest, setAnswersByTest] = useState<Record<string, Record<string, number>>>({});
  const [revealedByTest, setRevealedByTest] = useState<Record<string, boolean>>({});
  const [instantMode, setInstantMode] = useState(true);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [savedStats, setSavedStats] = useState<SavedStatsMap>(() =>
    typeof window === 'undefined' ? {} : readSavedStats(storageKey),
  );

  useEffect(() => {
    setSavedStats(readSavedStats(storageKey));
  }, [storageKey]);

  const activeTest = useMemo(
    () => tests.find((t) => t.id === activeTestId) ?? tests[0],
    [tests, activeTestId],
  );

  if (!activeTest) return null;

  const activeAnswers = answersByTest[activeTest.id] ?? {};
  const isFinished = Boolean(revealedByTest[activeTest.id]);
  const totalQuestions = activeTest.questions.length;

  const summary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of activeTest.questions) {
      const chosen = activeAnswers[q.id];
      if (chosen === undefined) continue;
      if (chosen === q.correctIndex) correct += 1;
      else wrong += 1;
    }
    const blank = totalQuestions - correct - wrong;
    const net = Math.max(0, Math.round((correct - wrong / 3) * 100) / 100);
    const pct = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
    return { correct, wrong, blank, net, pct };
  }, [activeTest.questions, activeAnswers, totalQuestions]);

  const answeredCount = summary.correct + summary.wrong;

  const persistResult = (testId: string, correct: number, total: number) => {
    setSavedStats((prev) => {
      const existing = prev[testId];
      const next: SavedStatsMap = {
        ...prev,
        [testId]: {
          bestCorrect: existing ? Math.max(existing.bestCorrect, correct) : correct,
          total,
          attempts: existing ? existing.attempts + 1 : 1,
          lastPlayed: new Date().toISOString(),
        },
      };
      writeSavedStats(storageKey, next);
      return next;
    });
  };

  const handleSelectOption = (q: QuizQuestion, optIndex: number) => {
    if (isFinished) return;
    if (instantMode && activeAnswers[q.id] !== undefined) return;
    setAnswersByTest((prev) => ({
      ...prev,
      [activeTest.id]: {
        ...(prev[activeTest.id] ?? {}),
        [q.id]: optIndex,
      },
    }));
  };

  const handleFinishTest = () => {
    setRevealedByTest((prev) => ({ ...prev, [activeTest.id]: true }));
    persistResult(activeTest.id, summary.correct, totalQuestions);
  };

  const handleResetTest = () => {
    setAnswersByTest((prev) => ({ ...prev, [activeTest.id]: {} }));
    setRevealedByTest((prev) => ({ ...prev, [activeTest.id]: false }));
    setOnlyWrong(false);
  };

  const visibleQuestions =
    onlyWrong && isFinished
      ? activeTest.questions.filter((q) => activeAnswers[q.id] !== q.correctIndex)
      : activeTest.questions;

  const totalBookletQuestions = tests.reduce((acc, t) => acc + t.questions.length, 0);

  return (
    <section
      id="kitapcik-konu-testleri"
      className="mt-12 rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        className="h-1.5 w-full rounded-t-2xl"
        style={{ backgroundColor: accentHex }}
        aria-hidden="true"
      />

      <div className="p-5 sm:p-7">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              <span>Kitapçık Konu Testleri</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="tabular-nums text-slate-600 dark:text-slate-300">
                {tests.length} Test · {totalBookletQuestions} Soru
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              {sectionTitle}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInstantMode((v) => !v)}
              disabled={isFinished}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-50 ${
                instantMode
                  ? 'border-[#0F2D59] bg-[#0F2D59]/8 text-[#0F2D59] dark:border-amber-400/60 dark:bg-amber-400/10 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
              title="Anında Kontrol açıkken her işaretlemede çözüm hemen görünür"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {instantMode ? 'Anında Kontrol: Açık' : 'Sınav Modu: Kapalı'}
            </button>
          </div>
        </div>

        {/* Test selector tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tests.map((test) => {
            const isActive = test.id === activeTest.id;
            const st = savedStats[test.id];
            return (
              <button
                key={test.id}
                type="button"
                onClick={() => {
                  setActiveTestId(test.id);
                  setOnlyWrong(false);
                }}
                className={`flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span className="text-sm font-bold">{test.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white dark:bg-slate-950/15 dark:text-slate-950'
                      : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                  }`}
                >
                  {test.questions.length} soru
                </span>
                {st && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums ${
                      isActive
                        ? 'text-amber-300 dark:text-slate-950'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                    title={`En iyi sonuç: ${st.bestCorrect}/${st.total}`}
                  >
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    {st.bestCorrect}/{st.total}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active test sub-header & progress */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {activeTest.description ? (
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {activeTest.description}
              </span>
            ) : (
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {activeTest.label}
              </span>
            )}
            <span className="mx-2 text-slate-300 dark:text-slate-700">|</span>
            <span className="tabular-nums">
              İşaretlenen: <strong className="text-slate-900 dark:text-slate-100">{answeredCount}</strong> / {totalQuestions}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!isFinished && (
              <button
                type="button"
                onClick={handleFinishTest}
                disabled={answeredCount === 0}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Testi Bitir ve Değerlendir
              </button>
            )}
            {(answeredCount > 0 || isFinished) && (
              <button
                type="button"
                onClick={handleResetTest}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Tekrar Çöz
              </button>
            )}
          </div>
        </div>

        {/* Summary card when finished */}
        {isFinished && (
          <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  <span className="font-bold text-slate-900 dark:text-slate-100">
                    {activeTest.label} Sonucu: %{summary.pct}
                  </span>
                </div>
                <span className="text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {summary.correct} Doğru
                </span>
                <span className="text-xs font-semibold text-rose-700 tabular-nums dark:text-rose-400">
                  {summary.wrong} Yanlış
                </span>
                <span className="text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                  {summary.blank} Boş
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold text-[#0F2D59] tabular-nums shadow-xs dark:bg-slate-900 dark:text-amber-400">
                  {String(summary.net).replace('.', ',')} Net
                </span>
              </div>

              {(summary.wrong > 0 || summary.blank > 0) && (
                <button
                  type="button"
                  onClick={() => setOnlyWrong((v) => !v)}
                  className="inline-flex h-8 items-center justify-center rounded-lg border border-emerald-300 bg-white px-3 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                >
                  {onlyWrong ? 'Tüm Soruları Göster' : 'Sadece Yanlış / Boşları Göster'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Questions list */}
        <div className="mt-6 space-y-5">
          {visibleQuestions.map((q) => {
            const qIndex = activeTest.questions.findIndex((item) => item.id === q.id);
            const chosen = activeAnswers[q.id];
            const showFeedback = isFinished || (instantMode && chosen !== undefined);
            const isCorrect = chosen === q.correctIndex;

            return (
              <article
                key={q.id}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC]/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[#0F2D59] px-2 text-xs font-bold text-white tabular-nums dark:bg-amber-400 dark:text-slate-950">
                      {qIndex + 1}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        q.difficulty === 'Temel'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : q.difficulty === 'Orta'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>

                  {showFeedback && chosen !== undefined && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Doğru
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" /> Yanlış (Doğru:{' '}
                          {OPTION_LETTERS[q.correctIndex]})
                        </>
                      )}
                    </span>
                  )}
                  {isFinished && chosen === undefined && (
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Boş (Doğru: {OPTION_LETTERS[q.correctIndex]})
                    </span>
                  )}
                </div>

                {q.context && (
                  <div className="mt-3 whitespace-pre-line rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                    {q.context}
                  </div>
                )}

                {q.visual && <QuestionVisualBlock visual={q.visual} />}

                <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const right = optIdx === q.correctIndex;

                    let btnClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-[#0F2D59]/50 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-400/50';
                    if (showFeedback) {
                      if (right) {
                        btnClass =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (selected && !right) {
                        btnClass =
                          'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500/70 dark:bg-rose-950/50 dark:text-rose-200';
                      } else {
                        btnClass =
                          'border-slate-200 bg-white/70 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                      }
                    } else if (selected) {
                      btnClass =
                        'border-[#0F2D59] bg-[#0F2D59]/10 text-[#0F2D59] dark:border-amber-400 dark:bg-amber-400/15 dark:text-amber-300';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectOption(q, optIdx)}
                        disabled={isFinished || (instantMode && chosen !== undefined)}
                        className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${btnClass}`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                            showFeedback && right
                              ? 'bg-emerald-600 text-white'
                              : showFeedback && selected && !right
                                ? 'bg-rose-600 text-white'
                                : selected
                                  ? 'bg-[#0F2D59] text-white dark:bg-amber-400 dark:text-slate-950'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {showFeedback && (
                  <div className="mt-3.5 rounded-lg border border-blue-200/80 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <span className="font-bold text-[#0F2D59] dark:text-amber-400">Çözüm: </span>
                    {q.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom Finish bar */}
        {!isFinished && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <p className="text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {answeredCount} / {totalQuestions} soru yanıtlandı.
            </p>
            <button
              type="button"
              onClick={handleFinishTest}
              disabled={answeredCount === 0}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#193d73] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Testi Bitir ve Sonucu Kaydet
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
