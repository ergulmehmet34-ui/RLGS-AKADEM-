import { useMemo } from 'react';
import { ArrowRight, Radar, Swords, TrendingDown } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import {
  PageRoute,
  QuizResultRecord,
  SubjectSlug,
  WrongQuestionRecord,
} from '../types/lgs';

interface WeakTopicRadarProps {
  wrongQuestions: WrongQuestionRecord[];
  quizHistory: QuizResultRecord[];
  onNavigate: (route: PageRoute) => void;
}

export default function WeakTopicRadar({
  wrongQuestions,
  quizHistory,
  onNavigate,
}: WeakTopicRadarProps) {
  const analysis = useMemo(() => {
    const subjectStats = SUBJECTS.map((subject) => {
      let correct = 0;
      let wrong = 0;
      let total = 0;

      for (const record of quizHistory) {
        const b = record.subjectBreakdown?.[subject.slug];
        if (!b) continue;
        correct += b.correct ?? 0;
        wrong += b.wrong ?? 0;
        total += b.total ?? 0;
      }

      const activeMistakes = wrongQuestions.filter(
        (q) => q.subjectSlug === subject.slug && !q.mastered
      );
      const totalMistakeWeight = activeMistakes.reduce(
        (sum, q) => sum + Math.max(1, q.wrongCount),
        0
      );

      const accuracyPct =
        total > 0 ? Math.round((correct / total) * 100) : null;

      return {
        subject,
        correct,
        wrong,
        total,
        accuracyPct,
        activeMistakeCount: activeMistakes.length,
        totalMistakeWeight,
      };
    });

    // Identify weakest units from wrongQuestions with unitId
    const unitMap = new Map<
      string,
      {
        subjectSlug: SubjectSlug;
        subjectName: string;
        unitId: string;
        unitTitle: string;
        weight: number;
        count: number;
      }
    >();

    for (const q of wrongQuestions) {
      if (q.mastered || !q.unitId) continue;
      const subject = SUBJECTS.find((s) => s.slug === q.subjectSlug);
      const unit = subject?.units.find((u) => u.id === q.unitId);
      const key = `${q.subjectSlug}::${q.unitId}`;
      const existing = unitMap.get(key);
      if (existing) {
        existing.weight += Math.max(1, q.wrongCount);
        existing.count += 1;
      } else {
        unitMap.set(key, {
          subjectSlug: q.subjectSlug,
          subjectName: subject?.shortName ?? q.subjectSlug,
          unitId: q.unitId,
          unitTitle: unit?.title ?? q.unitId,
          weight: Math.max(1, q.wrongCount),
          count: 1,
        });
      }
    }

    const weakestUnits = Array.from(unitMap.values())
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);

    const weakestSubjects = [...subjectStats]
      .filter((s) => s.activeMistakeCount > 0 || (s.accuracyPct !== null && s.accuracyPct < 80))
      .sort((a, b) => {
        if (b.totalMistakeWeight !== a.totalMistakeWeight) {
          return b.totalMistakeWeight - a.totalMistakeWeight;
        }
        return (a.accuracyPct ?? 100) - (b.accuracyPct ?? 100);
      });

    const hasData =
      wrongQuestions.some((q) => !q.mastered) ||
      subjectStats.some((s) => s.total > 0);

    return { subjectStats, weakestUnits, weakestSubjects, hasData };
  }, [wrongQuestions, quizHistory]);

  if (!analysis.hasData) return null;

  const topWeak = analysis.weakestSubjects[0];

  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
            <Radar className="h-4 w-4" aria-hidden="true" />
            Kişisel Zayıf Konu Radarı
          </p>
          <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900 sm:text-xl dark:text-slate-100">
            {topWeak
              ? `Öncelikli tekrar alanı: ${topWeak.subject.shortName}`
              : 'Ders Bazlı Hata ve Başarı Dengesi'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'duel' })}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Swords className="h-3.5 w-3.5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
          Arkadaşınla Tekrar Et
        </button>
      </div>

      {/* Subject Bars */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {analysis.subjectStats.map((stat) => {
          const pct = stat.accuracyPct ?? 0;
          const barColor =
            stat.accuracyPct === null
              ? stat.activeMistakeCount > 0
                ? 'bg-rose-500'
                : 'bg-slate-300 dark:bg-slate-700'
              : pct >= 80
                ? 'bg-emerald-500'
                : pct >= 55
                  ? 'bg-amber-500'
                  : 'bg-rose-500';

          return (
            <div
              key={stat.subject.slug}
              className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {stat.subject.shortName}
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                  {stat.accuracyPct !== null ? `%${stat.accuracyPct} doğru` : 'Test yok'}
                  {stat.activeMistakeCount > 0
                    ? ` · ${stat.activeMistakeCount} aktif yanlış`
                    : ''}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all ${barColor}`}
                  style={{
                    width: `${
                      stat.accuracyPct !== null
                        ? Math.max(6, pct)
                        : stat.activeMistakeCount > 0
                          ? Math.min(100, stat.activeMistakeCount * 20)
                          : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Weak Units */}
      {analysis.weakestUnits.length > 0 && (
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400">
            <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
            En Çok Yanlış Çıkan Üniteler
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {analysis.weakestUnits.map((unit) => (
              <button
                key={`${unit.subjectSlug}-${unit.unitId}`}
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'subject-detail',
                    slug: unit.subjectSlug,
                    unitId: unit.unitId,
                  })
                }
                className="flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2.5 text-left transition-colors hover:bg-rose-100/70 dark:border-rose-800/60 dark:bg-rose-950/30 dark:hover:bg-rose-950/50"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-rose-800 dark:text-rose-300">
                    {unit.subjectName} · {unit.count} soru
                  </p>
                  <p className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {unit.unitTitle}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
