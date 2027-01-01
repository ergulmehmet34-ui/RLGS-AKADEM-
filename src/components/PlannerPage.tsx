import { FormEvent, useMemo, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { SUBJECTS, TOTAL_UNIT_COUNT, getSubjectBySlug } from '../data/subjects';
import {
  DayOfWeek,
  PageRoute,
  StudentProgressState,
  StudyTask,
  SubjectSlug,
} from '../types/lgs';
import WeeklyReportCard from './WeeklyReportCard';

interface PlannerPageProps {
  progress: StudentProgressState;
  onAddTask: (task: Omit<StudyTask, 'id' | 'completed'>) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onResetAllProgress: () => void;
  onNavigate: (route: PageRoute) => void;
}

const DAYS: DayOfWeek[] = [
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
  'Pazar',
];

export default function PlannerPage({
  progress,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onResetAllProgress,
  onNavigate,
}: PlannerPageProps) {
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Pazartesi');
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>('matematik');
  const [title, setTitle] = useState('');
  const [minutes, setMinutes] = useState(40);
  const [confirmReset, setConfirmReset] = useState(false);

  const summary = useMemo(() => {
    const totalTasks = progress.studyTasks.length;
    const completedTasks = progress.studyTasks.filter((t) => t.completed).length;
    const plannedMinutes = progress.studyTasks.reduce((sum, t) => sum + t.minutes, 0);
    const doneMinutes = progress.studyTasks
      .filter((t) => t.completed)
      .reduce((sum, t) => sum + t.minutes, 0);
    return { totalTasks, completedTasks, plannedMinutes, doneMinutes };
  }, [progress.studyTasks]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = title.trim();
    if (!cleaned) return;
    onAddTask({
      day: selectedDay,
      subjectSlug,
      title: cleaned,
      minutes: Math.max(10, Math.min(240, minutes)),
    });
    setTitle('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Haftalık Düzen</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Çalışma Planı ve İlerleme
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Günlük görevlerini planla, tamamladıkça işaretle ve tüm LGS derslerindeki
            ilerlemeni tek tabloda takip et.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {confirmReset ? (
            <>
              <span className="text-xs font-medium text-red-700 dark:text-red-400">
                Tüm ilerleme sıfırlansın mı?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="h-9 rounded-lg bg-red-600 px-3.5 text-xs font-semibold text-white hover:bg-red-700"
              >
                Evet, Sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Vazgeç
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="h-9 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              İlerlemeyi Sıfırla
            </button>
          )}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="mt-8 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tamamlanan Görev</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {summary.completedTasks} / {summary.totalTasks}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Haftalık Plan</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {(summary.plannedMinutes / 60).toFixed(1)} sa
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tamamlanan Süre</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {summary.doneMinutes} dk
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Ünite İlerlemesi</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {progress.completedUnitIds.length} / {TOTAL_UNIT_COUNT}
          </p>
        </div>
      </div>

      {/* Add New Task Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          Yeni Çalışma Görevi Ekle
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value as DayOfWeek)}
            aria-label="Gün seç"
            className="h-10 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none sm:col-span-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          >
            {DAYS.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>

          <select
            value={subjectSlug}
            onChange={(e) => setSubjectSlug(e.target.value as SubjectSlug)}
            aria-label="Ders seç"
            className="h-10 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none sm:col-span-3 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          >
            {SUBJECTS.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.shortName}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Örn: Kareköklü İfadeler 25 yeni nesil soru"
            aria-label="Görev açıklaması"
            className="h-10 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none sm:col-span-4 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
          />

          <input
            type="number"
            min={10}
            max={240}
            step={5}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value) || 30)}
            aria-label="Süre (dakika)"
            className="h-10 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-center font-mono text-sm text-slate-900 tabular-nums focus:border-[#0F2D59] focus:bg-white focus:outline-none sm:col-span-1 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
          />

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white transition-colors hover:bg-[#193d73] sm:col-span-2 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Ekle
          </button>
        </div>
      </form>

      {/* Weekly Schedule Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DAYS.map((day) => {
          const tasks = progress.studyTasks.filter((t) => t.day === day);
          const totalMins = tasks.reduce((sum, t) => sum + t.minutes, 0);

          return (
            <section
              key={day}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-baseline justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">{day}</h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {totalMins} dk
                </span>
              </div>

              {tasks.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  Bu gün için planlanmış görev yok.
                </p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {tasks.map((task) => {
                    const subj = getSubjectBySlug(task.subjectSlug);
                    return (
                      <li
                        key={task.id}
                        className="flex items-start justify-between gap-2.5 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleTask(task.id)}
                          className="flex flex-1 items-start gap-2.5 text-left"
                        >
                          <span
                            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              task.completed
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                            }`}
                            aria-label={task.completed ? 'Tamamlandı' : 'Bekliyor'}
                          >
                            {task.completed && <Check className="h-3 w-3" />}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block text-sm leading-snug ${
                                task.completed
                                  ? 'text-slate-400 line-through'
                                  : 'text-slate-900 font-medium dark:text-slate-100'
                              }`}
                            >
                              {task.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500 tabular-nums dark:text-slate-400">
                              {subj?.shortName} · {task.minutes} dk
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteTask(task.id)}
                          aria-label={`${task.title} görevini sil`}
                          className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {/* Weekly Parent & Teacher Report Card */}
      <WeeklyReportCard progress={progress} />

      {/* Subject Progress Summary Table */}
      <h2 className="mt-12 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
        Ders Bazlı İlerleme Özeti
      </h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3">Ders</th>
              <th className="px-5 py-3">Bölüm</th>
              <th className="px-5 py-3 text-right">Tamamlanan Ünite</th>
              <th className="px-5 py-3 text-right">İlerleme</th>
              <th className="px-5 py-3 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {SUBJECTS.map((subject) => {
              const done = subject.units.filter((u) =>
                progress.completedUnitIds.includes(u.id)
              ).length;
              const percent = Math.round((done / subject.units.length) * 100);
              return (
                <tr key={subject.slug} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                    {subject.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 dark:text-slate-400">{subject.sessionLabel}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-slate-700 tabular-nums dark:text-slate-300">
                    {done} / {subject.units.length}
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                    %{percent}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ name: 'subject-detail', slug: subject.slug })
                      }
                      className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
                    >
                      Dersi Aç
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
