import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Printer,
  XCircle,
} from 'lucide-react';
import { getLabCountBySubject, getUnitLabGroup } from '../data/interactiveLabs';
import { getPosterIdBySubject } from '../data/printables';
import { getQuestionsBySubject } from '../data/questions';
import { getSubjectAccentTextClass, getSubjectBySlug } from '../data/subjects';
import {
  PageRoute,
  StudentProgressState,
  SubjectSlug,
  WrongQuestionRecord,
} from '../types/lgs';
import SubjectMedia from './SubjectMedia';

interface SubjectDetailPageProps {
  slug: SubjectSlug;
  initialUnitId?: string;
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onSaveNote: (slug: SubjectSlug, content: string) => void;
  onRecordWrongQuestion?: (
    item: Omit<
      WrongQuestionRecord,
      'addedAt' | 'lastWrongAt' | 'wrongCount' | 'mastered'
    >
  ) => void;
  onNavigate: (route: PageRoute) => void;
}

type WorkspaceTab = 'lesson' | 'quiz' | 'notes';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SubjectDetailPage({
  slug,
  initialUnitId,
  progress,
  onToggleUnitComplete,
  onSaveNote,
  onRecordWrongQuestion,
  onNavigate,
}: SubjectDetailPageProps) {
  const subject = getSubjectBySlug(slug);
  const stageRef = useRef<HTMLElement | null>(null);

  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId && subject?.units.some((u) => u.id === initialUnitId)
      ? initialUnitId
      : subject?.units[0]?.id ?? ''
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('lesson');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  useEffect(() => {
    if (!subject) return;
    if (initialUnitId && subject.units.some((u) => u.id === initialUnitId)) {
      setSelectedUnitId(initialUnitId);
    } else {
      setSelectedUnitId(subject.units[0]?.id ?? '');
    }
    setActiveTab('lesson');
    setAnswers({});
  }, [slug, initialUnitId, subject]);

  const subjectQuestions = useMemo(() => getQuestionsBySubject(slug), [slug]);
  const subjectLabCount = useMemo(() => getLabCountBySubject(slug), [slug]);

  if (!subject) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          Ders bulunamadı
        </h1>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white"
        >
          Tüm Derslere Dön
        </button>
      </div>
    );
  }

  const activeUnit =
    subject.units.find((u) => u.id === selectedUnitId) ?? subject.units[0];
  const activeUnitIndex = subject.units.findIndex((u) => u.id === activeUnit.id);
  const prevUnit = activeUnitIndex > 0 ? subject.units[activeUnitIndex - 1] : undefined;
  const nextUnit =
    activeUnitIndex < subject.units.length - 1
      ? subject.units[activeUnitIndex + 1]
      : undefined;

  const activeLabGroup = getUnitLabGroup(activeUnit.id);
  const isUnitCompleted = progress.completedUnitIds.includes(activeUnit.id);
  const completedCount = subject.units.filter((u) =>
    progress.completedUnitIds.includes(u.id)
  ).length;
  const percent = Math.round((completedCount / subject.units.length) * 100);
  const pendingMistakes = progress.wrongQuestions.filter((q) => !q.mastered).length;

  const noteText = progress.notesBySubject[subject.slug] ?? '';
  const answeredCount = subjectQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = subjectQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const quizProgressPct =
    subjectQuestions.length > 0
      ? Math.round((answeredCount / subjectQuestions.length) * 100)
      : 0;

  const selectUnit = (unitId: string) => {
    setSelectedUnitId(unitId);
    setActiveTab('lesson');
    if (stageRef.current) {
      const top = stageRef.current.getBoundingClientRect().top + window.scrollY - 88;
      if (window.scrollY > top) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  };

  const handleNoteChange = (value: string) => {
    onSaveNote(subject.slug, value);
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 1600);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() => onNavigate({ name: 'subjects' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Tüm Dersler
      </button>

      {/* Compact Subject Header */}
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-1 w-full"
          style={{ backgroundColor: subject.accentHex }}
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span
                  className={`font-semibold ${getSubjectAccentTextClass(subject.slug)}`}
                >
                  {subject.sessionLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{subject.questionCount} soru</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Katsayı {subject.coefficient}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{subject.units.length} ünite</span>
                {subjectLabCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{subjectLabCount} etkileşimli sayfa</span>
                  </>
                )}
              </div>

              <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
                {subject.name}
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {subject.description}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
              <div className="w-full max-w-xs">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span className="tabular-nums">
                    {completedCount} / {subject.units.length} ünite tamamlandı
                  </span>
                  <span className="font-mono font-medium tabular-nums">%{percent}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: subject.accentHex,
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {getPosterIdBySubject(subject.slug) && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        name: 'printables',
                        itemId: getPosterIdBySubject(subject.slug),
                      })
                    }
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50/40 px-3.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-900/50"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    Afiş / PDF
                  </button>
                )}
                {subject.slug === 'fen-bilimleri' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ name: 'printables', itemId: 'fen-1-workbook' })
                      }
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/50 px-3.5 text-xs font-semibold text-[#047857] transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                    >
                      1. Ünite Fasikülü (PDF)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ name: 'exams', mode: 'fen-1-deneme-1' })
                      }
                      className="inline-flex h-9 items-center justify-center rounded-lg bg-[#047857] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#065f46] whitespace-nowrap shrink-0"
                    >
                      1. Ünite Denemesi (20 Soru)
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'exams', mode: subject.slug })}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Branş Denemesi Çöz
                </button>
              </div>
            </div>
          </div>

          <div className="hidden border-l border-slate-200 lg:col-span-4 lg:block dark:border-slate-800">
            <SubjectMedia subject={subject} className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* Mobile Unit Switcher */}
      <div className="mt-5 lg:hidden">
        <label
          htmlFor="mobile-unit-select"
          className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
        >
          Ünite Seç ({completedCount}/{subject.units.length} tamamlandı)
        </label>
        <select
          id="mobile-unit-select"
          value={activeUnit.id}
          onChange={(e) => selectUnit(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {subject.units.map((unit) => {
            const done = progress.completedUnitIds.includes(unit.id);
            return (
              <option key={unit.id} value={unit.id}>
                {done ? '✓ ' : ''}
                {unit.order}. {unit.title} ({unit.durationMinutes} dk)
              </option>
            );
          })}
        </select>
      </div>

      {/* Two-Zone Textbook Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-7 lg:mt-7 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Unit Syllabus Rail (Desktop) */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-baseline justify-between gap-2 px-1">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Ünite Listesi
              </h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {completedCount}/{subject.units.length}
              </span>
            </div>

            <ul className="mt-3 space-y-1">
              {subject.units.map((unit) => {
                const isSelected = unit.id === activeUnit.id;
                const done = progress.completedUnitIds.includes(unit.id);
                const labGroup = getUnitLabGroup(unit.id);
                const labCount = labGroup?.items.length ?? 0;

                return (
                  <li key={unit.id}>
                    <button
                      type="button"
                      onClick={() => selectUnit(unit.id)}
                      className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          done
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : isSelected
                              ? 'border-[#0F2D59] bg-white dark:bg-slate-900'
                              : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                        }`}
                        aria-label={done ? 'Tamamlandı' : 'Bekliyor'}
                      >
                        {done && <Check className="h-2.5 w-2.5" />}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-sm leading-snug ${
                            isSelected ? 'font-semibold text-[#0F2D59] dark:text-amber-400' : 'font-normal'
                          }`}
                        >
                          {unit.order}. {unit.title}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                          {unit.durationMinutes} dk
                          {labCount > 0 && ` · ${labCount} etkileşimli`}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Main Learning Stage */}
        <section ref={stageRef} className="lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div
              role="tablist"
              aria-label="Çalışma sekmeleri"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
            >
              {(
                [
                  { id: 'lesson', label: 'Konu Anlatımı' },
                  {
                    id: 'quiz',
                    label: `Konu Testi (${subjectQuestions.length})`,
                  },
                  { id: 'notes', label: 'Notlarım' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'lesson' && (
              <button
                type="button"
                onClick={() => onToggleUnitComplete(activeUnit.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isUnitCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isUnitCompleted ? 'Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            )}
          </div>

          {activeTab === 'lesson' && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">Ünite {activeUnit.order}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Tahmini çalışma: {activeUnit.durationMinutes} dk
                </span>
                {activeLabGroup && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {activeLabGroup.items.length} etkileşimli sayfa
                    </span>
                  </>
                )}
                {isUnitCompleted && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">Tamamlandı</span>
                  </>
                )}
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {activeUnit.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {activeUnit.summary}
              </p>

              {/* Unified Interactive Study Pages */}
              {activeLabGroup && (
                <div className="mt-7 rounded-xl border border-amber-200/80 bg-amber-50/40 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
                  {activeLabGroup.items.length === 1 ? (
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                          {activeUnit.order}. Ünite Etkileşimli Çalışma Sayfası
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {activeLabGroup.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(activeLabGroup.items[0].route)}
                        className="inline-flex h-10 items-center gap-2 self-start rounded-lg bg-amber-500 px-4 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 sm:self-auto"
                      >
                        {activeLabGroup.items[0].label}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                          {activeUnit.order}. Ünite Etkileşimli Çalışma Sayfaları
                        </h3>
                        <span className="font-mono text-xs text-amber-800 tabular-nums dark:text-amber-300">
                          {activeLabGroup.items.length} sayfa
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        {activeLabGroup.description}
                      </p>

                      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {activeLabGroup.items.map((item, idx) => (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => onNavigate(item.route)}
                            className="group flex min-h-[46px] items-center justify-between gap-3 rounded-lg border border-amber-200/70 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-amber-400 hover:bg-amber-50/60 dark:border-amber-800/60 dark:bg-slate-900 dark:hover:border-amber-500/80 dark:hover:bg-amber-950/40"
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span className="font-mono text-[11px] font-semibold text-amber-700 tabular-nums shrink-0 dark:text-amber-400">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="truncate text-sm font-medium text-slate-800 group-hover:text-[#0F2D59] dark:text-slate-200 dark:group-hover:text-amber-400">
                                {item.label}
                              </span>
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-400"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Key Takeaways */}
              <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Önemli Kurallar ve Kazanımlar
                </h3>
                <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                  {activeUnit.keyPoints.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 py-3 text-sm leading-relaxed text-slate-700 first:pt-1 last:pb-0 sm:text-[15px] dark:text-slate-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Formulas if present */}
              {activeUnit.formulas && activeUnit.formulas.length > 0 && (
                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Temel Formüller ve Kalıplar
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeUnit.formulas.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                      >
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                        <p className="mt-1.5 font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                          {item.expression}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Solved Example */}
              <div className="mt-8 rounded-xl border border-amber-200/80 bg-amber-50/35 p-5 sm:p-6 dark:border-amber-800/60 dark:bg-amber-950/25">
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">Çözümlü Örnek</p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {activeUnit.example.question}
                </p>
                <div className="mt-4 border-t border-slate-200/80 pt-4 text-sm leading-relaxed text-slate-700 dark:border-slate-700/80 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Çözüm: </span>
                  {activeUnit.example.solution}
                </div>
                <div className="mt-3 text-sm font-semibold text-[#0F2D59] dark:text-amber-400">
                  Yanıt: {activeUnit.example.answer}
                </div>
              </div>

              {/* Contextual Prev / Next Unit Navigation */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-2 dark:border-slate-800">
                {prevUnit ? (
                  <button
                    type="button"
                    onClick={() => selectUnit(prevUnit.id)}
                    className="group flex flex-col items-start rounded-lg border border-slate-200 px-4 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Önceki Ünite
                    </span>
                    <span className="mt-1 truncate text-sm font-semibold text-slate-900 group-hover:text-[#0F2D59] max-w-full dark:text-slate-100 dark:group-hover:text-amber-400">
                      {prevUnit.order}. {prevUnit.title}
                    </span>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextUnit ? (
                  <button
                    type="button"
                    onClick={() => selectUnit(nextUnit.id)}
                    className="group flex flex-col items-end rounded-lg bg-[#0F2D59] px-4 py-3 text-right text-white transition-colors hover:bg-[#193d73]"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-100">
                      Sonraki Ünite
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 truncate text-sm font-semibold max-w-full">
                      {nextUnit.order}. {nextUnit.title}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab('quiz')}
                    className="flex flex-col items-end rounded-lg bg-[#0F2D59] px-4 py-3 text-right text-white transition-colors hover:bg-[#193d73]"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-100">
                      Pekiştirme
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-sm font-semibold">
                      Konu Testine Geç ({subjectQuestions.length} soru)
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="mt-5 space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {subject.shortName} Konu Testi
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">
                      {answeredCount}/{subjectQuestions.length} yanıtlandı
                    </span>
                    {answeredCount > 0 && (
                      <>
                        <span className="mx-2 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                          {correctCount} doğru
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'mistakes' })}
                      className="text-xs font-semibold text-rose-700 hover:text-rose-900 whitespace-nowrap shrink-0 dark:text-rose-400"
                    >
                      Yanlış Defteri ({pendingMistakes})
                    </button>
                    {answeredCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setAnswers({})}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-slate-100"
                      >
                        Cevapları Sıfırla
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${quizProgressPct}%` }}
                  />
                </div>
              </div>

              {subjectQuestions.map((question, qIndex) => {
                const chosen = answers[question.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === question.correctIndex;

                return (
                  <div
                    key={question.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="tabular-nums">Soru {qIndex + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{question.difficulty} seviye</span>
                    </div>

                    <p className="mt-3 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                      {question.stem}
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-2.5">
                      {question.options.map((option, optionIndex) => {
                        const selected = chosen === optionIndex;
                        const correctOption = question.correctIndex === optionIndex;

                        let styleClass =
                          'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                        if (isAnswered) {
                          if (correctOption) {
                            styleClass =
                              'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                          } else if (selected) {
                            styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                          } else {
                            styleClass =
                              'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={optionIndex}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => {
                              setAnswers((prev) => ({
                                ...prev,
                                [question.id]: optionIndex,
                              }));
                              if (
                                optionIndex !== question.correctIndex &&
                                onRecordWrongQuestion
                              ) {
                                onRecordWrongQuestion({
                                  id: question.id,
                                  subjectSlug: question.subjectSlug,
                                  unitId: question.unitId,
                                  sourceTitle: `${subject.shortName} Konu Testi`,
                                  stem: question.stem,
                                  visual: question.visual,
                                  options: question.options,
                                  correctIndex: question.correctIndex,
                                  wrongChoiceIndex: optionIndex,
                                  explanation: question.explanation,
                                });
                              }
                            }}
                            className={`flex min-h-[44px] items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                          >
                            <span className="flex items-start gap-3">
                              <span className="font-mono text-xs font-semibold opacity-80">
                                {OPTION_LETTERS[optionIndex]})
                              </span>
                              <span>{option}</span>
                            </span>
                            {isAnswered && correctOption && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                Doğru
                              </span>
                            )}
                            {isAnswered && selected && !correctOption && (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                                <XCircle className="h-4 w-4" aria-hidden="true" />
                                Yanlış
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                        <span
                          className={`font-semibold ${
                            isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {isCorrect
                            ? 'Doğru yanıt. '
                            : `Yanlış yanıt (Doğru: ${OPTION_LETTERS[question.correctIndex]}). `}
                        </span>
                        {question.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {subject.shortName} Ders Notlarım
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Unuttuğun kuralları, yanlış yaptığın soru tiplerini veya kısayolları
                    buraya yazabilirsin.
                  </p>
                </div>
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {noteSavedFeedback ? 'Kaydedildi' : 'Otomatik kaydedilir'}
                </span>
              </div>

              <textarea
                value={noteText}
                onChange={(e) => handleNoteChange(e.target.value)}
                rows={12}
                placeholder={`${subject.shortName} dersi için çalışma notlarını buraya yaz...`}
                className="mt-4 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
