import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { WrittenExamConfig, WrittenScenarioConfig } from '../data/writtenExams';
import { PageRoute } from '../types/lgs';
import BrandLogo from './BrandLogo';

interface WrittenExamPageProps {
  exam: WrittenExamConfig;
  onNavigate: (route: PageRoute) => void;
}

interface SavedDraft {
  answers: Record<string, string>;
  selfScores: Record<string, number>;
  studentName: string;
  studentClass: string;
  studentNo: string;
}

function loadDraft(storageKey: string): SavedDraft {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return {
        answers: {},
        selfScores: {},
        studentName: '',
        studentClass: '',
        studentNo: '',
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedDraft>;
    return {
      answers:
        parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      selfScores:
        parsed.selfScores && typeof parsed.selfScores === 'object'
          ? parsed.selfScores
          : {},
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      studentClass:
        typeof parsed.studentClass === 'string' ? parsed.studentClass : '',
      studentNo: typeof parsed.studentNo === 'string' ? parsed.studentNo : '',
    };
  } catch {
    return {
      answers: {},
      selfScores: {},
      studentName: '',
      studentClass: '',
      studentNo: '',
    };
  }
}

export default function WrittenExamPage({
  exam,
  onNavigate,
}: WrittenExamPageProps) {
  const [scenarioId, setScenarioId] =
    useState<WrittenScenarioConfig['id']>('senaryo-1');
  const [draft, setDraft] = useState<SavedDraft>(() => loadDraft(exam.storageKey));
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(exam.storageKey, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [draft, exam.storageKey]);

  const activeScenario = useMemo(
    () => exam.scenarios.find((s) => s.id === scenarioId) ?? exam.scenarios[0],
    [exam.scenarios, scenarioId]
  );

  const totalPoints = activeScenario.questions.reduce((acc, q) => acc + q.points, 0);
  const scoredTotal = activeScenario.questions.reduce((acc, q) => {
    const val = draft.selfScores[q.id];
    return acc + (typeof val === 'number' ? val : 0);
  }, 0);
  const answeredCount = activeScenario.questions.filter(
    (q) => (draft.answers[q.id] ?? '').trim().length > 0
  ).length;
  const allRevealed = activeScenario.questions.every((q) => revealedIds[q.id]);
  const { theme } = exam;

  const toggleRevealAll = () => {
    if (allRevealed) {
      setRevealedIds((prev) => {
        const next = { ...prev };
        activeScenario.questions.forEach((q) => delete next[q.id]);
        return next;
      });
    } else {
      setRevealedIds((prev) => {
        const next = { ...prev };
        activeScenario.questions.forEach((q) => {
          next[q.id] = true;
        });
        return next;
      });
    }
  };

  const resetScenario = () => {
    setDraft((prev) => {
      const nextAnswers = { ...prev.answers };
      const nextScores = { ...prev.selfScores };
      activeScenario.questions.forEach((q) => {
        delete nextAnswers[q.id];
        delete nextScores[q.id];
      });
      return { ...prev, answers: nextAnswers, selfScores: nextScores };
    });
    setRevealedIds({});
  };

  const backRoute: PageRoute = exam.backRoute ?? { name: 'exams' };
  const backLabel = exam.backLabel ?? 'Denemeler ve Testlere Dön';

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:px-6 print:py-4">
      {/* Top breadcrumb & actions (hidden on print) */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          type="button"
          onClick={() => onNavigate(backRoute)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {backLabel}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleRevealAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {allRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                Cevap Anahtarını Gizle
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Tüm Örnek Cevaplar
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetScenario}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Temizle
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Yazılı Kâğıdını Yazdır
          </button>
        </div>
      </div>

      {/* Scenario Selector (hidden on print) */}
      <div
        className={`mb-6 rounded-xl border p-4 print:hidden ${theme.scenarioWrap}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className={`text-xs font-semibold ${theme.scenarioLabel}`}>
              MEB Ortak Yazılı Senaryoları (Açık Uçlu)
            </p>
            <p className={`mt-0.5 text-sm ${theme.scenarioText}`}>
              {activeScenario.description}
            </p>
          </div>
          <div
            className={`inline-flex shrink-0 rounded-lg border bg-white p-1 dark:bg-slate-900 ${theme.scenarioSelectorBorder}`}
          >
            {exam.scenarios.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  scenarioId === sc.id
                    ? theme.scenarioActiveBtn
                    : `text-slate-700 ${theme.scenarioHoverBtn}`
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Official Exam Paper Header */}
      <header className="rounded-xl border border-slate-300 bg-white p-6 sm:p-7 print:rounded-none print:border-slate-800 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
          <div>
            <div className="mb-3">
              <BrandLogo size="sm" subtitle="Resmî Yazılı Çalışma Kâğıdı" />
            </div>
            <p
              className={`flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase ${theme.headerEyebrow}`}
            >
              <FileText className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
              {exam.subjectLabel} ({activeScenario.label})
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              MEB Senaryolarına Uygun Açık Uçlu Yazılı Örneği
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {activeScenario.subtitle} · Önerilen süre: {exam.suggestedMinutes}{' '}
              dakika · Tüm sorular açık uçlu/kısa cevaplıdır.
              {exam.noteLine ? ` ${exam.noteLine}` : ''}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-center dark:border-slate-700 dark:bg-slate-800/70">
              <p className="text-[10px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                Öz Değerlendirme
              </p>
              <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {scoredTotal}{' '}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  / {totalPoints}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Student Info Strip */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor={`${exam.id}-student-name`}
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Adı Soyadı
            </label>
            <input
              id={`${exam.id}-student-name`}
              type="text"
              value={draft.studentName}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentName: e.target.value }))
              }
              placeholder="Ad Soyad"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor={`${exam.id}-student-class`}
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Sınıf / Şube
            </label>
            <input
              id={`${exam.id}-student-class`}
              type="text"
              value={draft.studentClass}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentClass: e.target.value }))
              }
              placeholder={exam.classPlaceholder ?? 'Örn: 8/A'}
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
          <div>
            <label
              htmlFor={`${exam.id}-student-no`}
              className="text-[11px] font-semibold text-slate-600 dark:text-slate-400"
            >
              Okul No
            </label>
            <input
              id={`${exam.id}-student-no`}
              type="text"
              value={draft.studentNo}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, studentNo: e.target.value }))
              }
              placeholder="Örn: 124"
              className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-sm text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Kazanım Distribution Table */}
        <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-3.5 py-2">Soru</th>
                <th className="px-3.5 py-2">Kazanım Kodu</th>
                <th className="px-3.5 py-2">Ünite / Konu</th>
                <th className="px-3.5 py-2 text-right">Puan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {activeScenario.questions.map((q) => (
                <tr key={q.id}>
                  <td className="px-3.5 py-2 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {q.order}
                  </td>
                  <td className={`px-3.5 py-2 font-mono ${theme.outcomeText}`}>
                    {q.outcomeCode}
                  </td>
                  <td className="px-3.5 py-2 text-slate-700 dark:text-slate-300">{q.unitLabel}</td>
                  <td className="px-3.5 py-2 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {q.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-slate-500 tabular-nums print:hidden dark:text-slate-400">
          {answeredCount} / {activeScenario.questions.length} soru yanıtlandı ·
          Yanıtların tarayıcında otomatik olarak taslak kaydedilir.
        </p>
      </header>

      {/* Open-ended Questions */}
      <div className="mt-6 space-y-5">
        {activeScenario.questions.map((q) => {
          const isRevealed = !!revealedIds[q.id];
          const myScore = draft.selfScores[q.id];
          return (
            <article
              key={q.id}
              className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 print:rounded-none print:border-slate-400 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    Soru {q.order}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className={`font-mono font-medium ${theme.outcomeText}`}>
                    {q.outcomeCode}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">{q.unitLabel}</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {q.points} Puan
                </span>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                {q.stem}
              </p>

              <div className="mt-4">
                <label htmlFor={`answer-${q.id}`} className="sr-only">
                  Soru {q.order} cevabınız
                </label>
                <textarea
                  id={`answer-${q.id}`}
                  rows={4}
                  value={draft.answers[q.id] ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      answers: { ...prev.answers, [q.id]: e.target.value },
                    }))
                  }
                  placeholder={exam.answerPlaceholder}
                  className="w-full rounded-lg border border-slate-300 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none print:min-h-[110px] print:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                />
              </div>

              {/* Reveal & Self-grading bar (hidden on print) */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${theme.revealBtn}`}
                >
                  {isRevealed ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      Örnek Cevabı Gizle
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Örnek Cevap ve Puanlama Anahtarı
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Aldığım Puan:</span>
                  {[0, Math.round(q.points / 2), q.points].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          selfScores: { ...prev.selfScores, [q.id]: pts },
                        }))
                      }
                      className={`h-8 min-w-[38px] rounded-md border px-2 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        myScore === pts
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {pts}
                    </button>
                  ))}
                </div>
              </div>

              {isRevealed && (
                <div
                  className={`mt-4 rounded-lg border p-4 text-xs leading-relaxed sm:text-sm print:hidden ${theme.sampleBox}`}
                >
                  <p
                    className={`flex items-center gap-1.5 font-semibold ${theme.sampleTitle}`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 ${theme.sampleIcon}`}
                      aria-hidden="true"
                    />
                    Örnek Tam Puan Cevabı ({q.points} Puan)
                  </p>
                  <p className="mt-2 whitespace-pre-line">{q.sampleAnswer}</p>
                  <p
                    className={`mt-3 border-t pt-2 text-xs ${theme.sampleDivider} ${theme.sampleMeta}`}
                  >
                    <strong>Puanlama Anahtarı (Aranan Kavramlar):</strong>{' '}
                    {q.rubricKeywords.join(' · ')}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Summary Footer (hidden on print) */}
      <div className="mt-10 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {activeScenario.label} Öz Değerlendirme Özeti
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {scoredTotal} / {totalPoints} Puan
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Yazdır / PDF Kaydet
          </button>
          <button
            type="button"
            onClick={() => onNavigate(backRoute)}
            className="inline-flex h-10 items-center rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            {exam.backRoute ? backLabel : 'Denemelere Dön'}
          </button>
        </div>
      </div>
    </div>
  );
}
