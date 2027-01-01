import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { SUBJECTS, getSubjectBySlug } from '../data/subjects';
import {
  PageRoute,
  QuizResultRecord,
  SubjectSlug,
  WrongQuestionRecord,
} from '../types/lgs';
import QuestionVisualBlock from './QuestionVisualBlock';
import WeakTopicRadar from './WeakTopicRadar';

interface MistakesPageProps {
  wrongQuestions: WrongQuestionRecord[];
  quizHistory: QuizResultRecord[];
  onToggleMastered: (id: string) => void;
  onDeleteMistake: (id: string) => void;
  onClearMistakes: (mode: 'mastered' | 'all') => void;
  onNavigate: (route: PageRoute) => void;
}

type StatusFilter = 'pending' | 'mastered' | 'all';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function MistakesPage({
  wrongQuestions,
  quizHistory,
  onToggleMastered,
  onDeleteMistake,
  onClearMistakes,
  onNavigate,
}: MistakesPageProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('pending');
  const [subjectFilter, setSubjectFilter] = useState<SubjectSlug | 'all'>('all');
  const [retryChoices, setRetryChoices] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const pendingCount = useMemo(
    () => wrongQuestions.filter((q) => !q.mastered).length,
    [wrongQuestions]
  );
  const masteredCount = useMemo(
    () => wrongQuestions.filter((q) => q.mastered).length,
    [wrongQuestions]
  );

  const statusScoped = useMemo(() => {
    if (statusFilter === 'pending') return wrongQuestions.filter((q) => !q.mastered);
    if (statusFilter === 'mastered') return wrongQuestions.filter((q) => q.mastered);
    return wrongQuestions;
  }, [wrongQuestions, statusFilter]);

  const subjectCounts = useMemo(() => {
    const map: Partial<Record<SubjectSlug, number>> = {};
    statusScoped.forEach((q) => {
      map[q.subjectSlug] = (map[q.subjectSlug] ?? 0) + 1;
    });
    return map;
  }, [statusScoped]);

  const activeSubjectCount = useMemo(() => {
    const set = new Set<SubjectSlug>();
    wrongQuestions.forEach((q) => {
      if (!q.mastered) set.add(q.subjectSlug);
    });
    return set.size;
  }, [wrongQuestions]);

  const filteredQuestions = useMemo(() => {
    if (subjectFilter === 'all') return statusScoped;
    return statusScoped.filter((q) => q.subjectSlug === subjectFilter);
  }, [statusScoped, subjectFilter]);

  const resetRetryState = (id: string) => {
    setRetryChoices((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
            Kişisel Tekrar Alanı
          </p>
          <h1 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Yanlış Defteri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Konu testlerinde ve denemelerde yanlış yaptığın sorular otomatik olarak
            burada toplanır. Soruları yeniden çöz, çözümünü incele ve öğrendiklerini
            işaretle.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap"
          >
            Denemelere Git
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'subjects' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Dersler
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tekrar Bekleyen</p>
          <p className="mt-1 font-mono text-2xl font-bold text-rose-700 tabular-nums dark:text-rose-400">
            {pendingCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Yeniden çözülmeyi bekleyen soru</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Öğrenilenler</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
            {masteredCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Tamamlandı olarak işaretlenen</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tekrar Gereken Ders</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
            {activeSubjectCount} / {SUBJECTS.length}
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">Aktif yanlışı olan ders sayısı</p>
        </div>
      </div>

      {/* Personal Weak Topic Radar */}
      <WeakTopicRadar
        wrongQuestions={wrongQuestions}
        quizHistory={quizHistory}
        onNavigate={onNavigate}
      />

      {/* Filters & Bulk Actions */}
      {wrongQuestions.length > 0 && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(
                [
                  { id: 'pending', label: `Tekrar Bekleyen (${pendingCount})` },
                  { id: 'mastered', label: `Öğrenilenler (${masteredCount})` },
                  { id: 'all', label: `Tümü (${wrongQuestions.length})` },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(tab.id);
                      setSubjectFilter('all');
                    }}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#0F2D59] shadow-xs dark:bg-slate-900 dark:text-amber-400'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {masteredCount > 0 && (
                <button
                  type="button"
                  onClick={() => onClearMistakes('mastered')}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  Öğrenilenleri Temizle
                </button>
              )}
              {!confirmClearAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Tümünü Sil
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClearMistakes('all');
                      setConfirmClearAll(false);
                      setRetryChoices({});
                      setRevealedIds({});
                    }}
                    className="inline-flex h-8 items-center rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    Evet, Tümünü Sil
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(false)}
                    className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    Vazgeç
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                subjectFilter === 'all'
                  ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:bg-slate-700'
              }`}
            >
              Tüm Dersler ({statusScoped.length})
            </button>
            {SUBJECTS.map((subj) => {
              const count = subjectCounts[subj.slug] ?? 0;
              if (count === 0) return null;
              const active = subjectFilter === subj.slug;
              return (
                <button
                  key={subj.slug}
                  type="button"
                  onClick={() => setSubjectFilter(subj.slug)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {subj.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* List / Empty States */}
      <div className="mt-6 space-y-5">
        {wrongQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-900">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-emerald-600"
              aria-hidden="true"
            />
            <h2 className="font-display mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">
              Yanlış defterin henüz boş
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Ders sayfalarındaki <strong>Konu Testi</strong> bölümünde veya{' '}
              <strong>Denemeler</strong> sayfasında yanlış yaptığın sorular otomatik
              olarak bu deftere eklenecektir.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'exams' })}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white hover:bg-[#193d73]"
              >
                Deneme Çöz
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'subjects' })}
                className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Konu Testlerine Git
              </button>
            </div>
          </div>
        ) : filteredQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Bu filtrede gösterilecek soru yok.
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {statusFilter === 'pending'
                ? 'Harika! Bekleyen yanlışlarını tamamladın.'
                : 'Farklı bir sekme veya ders filtresi seçebilirsin.'}
            </p>
          </div>
        ) : (
          filteredQuestions.map((item) => {
            const subject = getSubjectBySlug(item.subjectSlug);
            const picked = retryChoices[item.id];
            const isRetried = picked !== undefined;
            const isRetryCorrect = picked === item.correctIndex;
            const isRevealed = Boolean(revealedIds[item.id]) || isRetried;

            return (
              <article
                key={item.id}
                className={`rounded-2xl border bg-white p-5 sm:p-6 dark:bg-slate-900 ${
                  item.mastered ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-800/70' : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {/* Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-[#0F2D59] dark:text-amber-400">
                      {subject?.shortName ?? item.subjectSlug}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.sourceTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.lastWrongAt}</span>
                    {item.wrongCount > 1 && (
                      <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[11px] font-bold text-rose-800 dark:text-rose-300">
                        {item.wrongCount}× yanlış
                      </span>
                    )}
                    {item.mastered && (
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                        Öğrenildi
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleMastered(item.id)}
                      className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                        item.mastered
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.mastered ? 'Tekrara Al' : 'Öğrendim'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMistake(item.id)}
                      aria-label="Soruyu defterden sil"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:border-slate-800 dark:text-slate-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Visual if present */}
                {item.visual && (
                  <div className="mt-4">
                    <QuestionVisualBlock visual={item.visual} />
                  </div>
                )}

                {/* Stem */}
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed font-medium text-slate-900 sm:text-base dark:text-slate-100">
                  {item.stem}
                </p>

                {/* Options */}
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.options.map((opt, idx) => {
                    const isCorrectOpt = idx === item.correctIndex;
                    const isPickedOpt = idx === picked;

                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:border-[#0F2D59]/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (isRevealed) {
                      if (isCorrectOpt) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPickedOpt) {
                        cls = 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
                      }
                    }

                    return (
                      <button
                        key={OPTION_LETTERS[idx]}
                        type="button"
                        disabled={isRetried}
                        onClick={() =>
                          setRetryChoices((prev) => ({ ...prev, [item.id]: idx }))
                        }
                        className={`flex items-start justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                      >
                        <span className="flex items-start gap-2">
                          <span className="font-mono font-bold">
                            {OPTION_LETTERS[idx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isRevealed && isCorrectOpt && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {isRetried && isPickedOpt && !isCorrectOpt && (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Controls & Solution */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {!isRetried && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        {revealedIds[item.id] ? (
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {revealedIds[item.id] ? 'Çözümü Gizle' : 'Çözümü Göster'}
                      </button>
                    )}
                    {isRetried && (
                      <button
                        type="button"
                        onClick={() => resetRetryState(item.id)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Yeniden Dene
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Önceki yanlış seçimin:{' '}
                    <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">
                      {OPTION_LETTERS[item.wrongChoiceIndex] ?? '—'}
                    </span>
                  </p>
                </div>

                {isRevealed && (
                  <div
                    className={`mt-3 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                      isRetried && isRetryCorrect
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200'
                    }`}
                  >
                    <p className="font-bold">
                      {isRetried
                        ? isRetryCorrect
                          ? 'Harika, bu kez doğru çözdün!'
                          : `Tekrar yanlış. Doğru yanıt: ${OPTION_LETTERS[item.correctIndex]}.`
                        : `Doğru yanıt: ${OPTION_LETTERS[item.correctIndex]}.`}
                    </p>
                    <p className="mt-1">{item.explanation}</p>
                    {isRetried && isRetryCorrect && !item.mastered && (
                      <button
                        type="button"
                        onClick={() => onToggleMastered(item.id)}
                        className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Öğrendim Olarak İşaretle
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
