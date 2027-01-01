import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckSquare, Lock, Printer, Square } from 'lucide-react';
import { YENI_NESIL_12_SAYISAL } from '../data/yeniNesil12Sayisal';
import { YENI_NESIL_12_SOZEL } from '../data/yeniNesil12Sozel';
import { YENI_NESIL_7_SAYISAL } from '../data/yeniNesil7Sayisal';
import { YENI_NESIL_7_SOZEL } from '../data/yeniNesil7Sozel';
import { getSubjectBySlug } from '../data/subjects';
import { PageRoute, QuizQuestion, SubjectSlug } from '../types/lgs';
import {
  YENI_NESIL_12_ANSWER_RELEASE_LABEL,
  isAnswerKeyLocked,
} from '../utils/lgsRanking';
import QuestionVisualBlock from './QuestionVisualBlock';

export type PrintableExamMode = 'yeni-nesil-1-2' | 'yeni-nesil-7-sinif';
type SessionFilter = 'all' | 'sozel' | 'sayisal';

interface PrintableExamBookletPageProps {
  mode: PrintableExamMode;
  onNavigate: (route: PageRoute) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const SOZEL_ORDER: SubjectSlug[] = [
  'turkce',
  'inkilap-tarihi',
  'din-kulturu',
  'ingilizce',
];
const SAYISAL_ORDER: SubjectSlug[] = ['matematik', 'fen-bilimleri'];

function getSubjectLabel(mode: PrintableExamMode, slug: SubjectSlug): string {
  if (mode === 'yeni-nesil-7-sinif' && slug === 'inkilap-tarihi') {
    return 'Sosyal Bilgiler';
  }
  return getSubjectBySlug(slug)?.name ?? slug;
}

function getShortSubjectLabel(mode: PrintableExamMode, slug: SubjectSlug): string {
  if (mode === 'yeni-nesil-7-sinif' && slug === 'inkilap-tarihi') {
    return 'Sosyal Bilgiler';
  }
  return getSubjectBySlug(slug)?.shortName ?? slug;
}

interface SubjectGroup {
  slug: SubjectSlug;
  title: string;
  shortTitle: string;
  session: 'sozel' | 'sayisal';
  questions: QuizQuestion[];
}

function groupBySubject(
  mode: PrintableExamMode,
  sozelQs: QuizQuestion[],
  sayisalQs: QuizQuestion[]
): SubjectGroup[] {
  const groups: SubjectGroup[] = [];
  for (const slug of SOZEL_ORDER) {
    const qs = sozelQs.filter((q) => q.subjectSlug === slug);
    if (qs.length > 0) {
      groups.push({
        slug,
        title: getSubjectLabel(mode, slug),
        shortTitle: getShortSubjectLabel(mode, slug),
        session: 'sozel',
        questions: qs,
      });
    }
  }
  for (const slug of SAYISAL_ORDER) {
    const qs = sayisalQs.filter((q) => q.subjectSlug === slug);
    if (qs.length > 0) {
      groups.push({
        slug,
        title: getSubjectLabel(mode, slug),
        shortTitle: getShortSubjectLabel(mode, slug),
        session: 'sayisal',
        questions: qs,
      });
    }
  }
  return groups;
}

export default function PrintableExamBookletPage({
  mode,
  onNavigate,
}: PrintableExamBookletPageProps) {
  const isGrade7 = mode === 'yeni-nesil-7-sinif';
  const answerLocked = isAnswerKeyLocked(mode);

  const [sessionFilter, setSessionFilter] = useState<SessionFilter>('all');
  const [includeOptical, setIncludeOptical] = useState(true);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(false);

  const examTitle = isGrade7
    ? '7. Sınıf Yeni Nesil Genel Deneme (Maarif Modeli)'
    : '8. Sınıf Yeni Nesil 1–2. Ünite Genel Deneme';

  const examSubtitle = isGrade7
    ? '1. Dönem 2. Yazılıya Kadar · Görselli & Tablolu · 90 Soru'
    : 'LGS Formatı · 1–2. Üniteler · Görselli & Tablolu · 90 Soru';

  const allGroups = useMemo(() => {
    const sozel = isGrade7 ? YENI_NESIL_7_SOZEL : YENI_NESIL_12_SOZEL;
    const sayisal = isGrade7 ? YENI_NESIL_7_SAYISAL : YENI_NESIL_12_SAYISAL;
    return groupBySubject(mode, sozel, sayisal);
  }, [isGrade7, mode]);

  const visibleGroups = useMemo(() => {
    if (sessionFilter === 'all') return allGroups;
    return allGroups.filter((g) => g.session === sessionFilter);
  }, [allGroups, sessionFilter]);

  const sozelGroups = useMemo(
    () => visibleGroups.filter((g) => g.session === 'sozel'),
    [visibleGroups]
  );
  const sayisalGroups = useMemo(
    () => visibleGroups.filter((g) => g.session === 'sayisal'),
    [visibleGroups]
  );

  const totalQuestionCount = visibleGroups.reduce((sum, g) => sum + g.questions.length, 0);

  // Ensure printed PDF renders with clean light-mode ink even when app is in dark mode
  useEffect(() => {
    const restoreAfterPrint = () => {
      if (document.documentElement.dataset.wasDarkPrint === '1') {
        document.documentElement.classList.add('dark');
        delete document.documentElement.dataset.wasDarkPrint;
      }
    };
    const stripBeforePrint = () => {
      if (document.documentElement.classList.contains('dark')) {
        document.documentElement.dataset.wasDarkPrint = '1';
        document.documentElement.classList.remove('dark');
      }
    };
    window.addEventListener('beforeprint', stripBeforePrint);
    window.addEventListener('afterprint', restoreAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', stripBeforePrint);
      window.removeEventListener('afterprint', restoreAfterPrint);
      restoreAfterPrint();
    };
  }, []);

  const handlePrint = () => {
    const wasDark = document.documentElement.classList.contains('dark');
    if (wasDark) {
      document.documentElement.dataset.wasDarkPrint = '1';
      document.documentElement.classList.remove('dark');
    }
    window.requestAnimationFrame(() => {
      window.print();
      window.setTimeout(() => {
        if (document.documentElement.dataset.wasDarkPrint === '1') {
          document.documentElement.classList.add('dark');
          delete document.documentElement.dataset.wasDarkPrint;
        }
      }, 250);
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 print:m-0 print:max-w-none print:p-0">
      {/* Action Bar (Hidden in Print) */}
      <div className="no-print mb-6 space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate(isGrade7 ? { name: 'grade7-hub' } : { name: 'exams' })
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {isGrade7 ? '7. Sınıfa Dön' : 'Denemelere Dön'}
            </button>
            <div>
              <h1 className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
                {examTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                PDF kitapçık önizlemesi · {totalQuestionCount} soru seçili
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#193d73]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Yazdır / PDF Kaydet
          </button>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-slate-800">
          {/* Session Filter */}
          <div className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                { id: 'all', label: 'Tümü (90)' },
                { id: 'sozel', label: 'Sözel (50)' },
                { id: 'sayisal', label: 'Sayısal (40)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSessionFilter(opt.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sessionFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Options */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700 dark:text-slate-300">
            <button
              type="button"
              onClick={() => setIncludeOptical((v) => !v)}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white"
            >
              {includeOptical ? (
                <CheckSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Square className="h-4 w-4 text-slate-400" aria-hidden="true" />
              )}
              Optik Form Ekle
            </button>

            {answerLocked ? (
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Cevap anahtarı: {YENI_NESIL_12_ANSWER_RELEASE_LABEL}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setIncludeAnswerKey((v) => !v)}
                className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white"
              >
                {includeAnswerKey ? (
                  <CheckSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Square className="h-4 w-4 text-slate-400" aria-hidden="true" />
                )}
                Cevap Anahtarı Ekle
              </button>
            )}
          </div>
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          İpucu: Yazdırma ekranında hedef olarak <strong>“PDF olarak kaydet”</strong>{' '}
          seçeneğini tercih edip kenar boşluklarını <strong>Varsayılan</strong> bırakabilirsin.
        </p>
      </div>

      {/* PRINTABLE BOOKLET (Always Light Paper) */}
      <div className="space-y-8 print:space-y-0">
        {/* COVER PAGE */}
        <section className="printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm print:max-w-none print:rounded-none print:border-0 print:shadow-none">
          <div className="h-2.5 w-full rounded-t-xl bg-[#064E3B] print:rounded-none" />
          <div className="p-8 sm:p-12 print:p-8">
            <div className="flex items-start justify-between border-b-2 border-[#0F2D59] pb-5">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#064E3B] uppercase">
                  RLGS Akademi · Deneme Sınavı Kitapçığı
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F2D59]">
                  {examTitle}
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  {examSubtitle}
                </p>
              </div>
              <div className="rounded-lg border-2 border-[#0F2D59] px-4 py-2 text-center">
                <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                  Kitapçık
                </p>
                <p className="font-display text-2xl font-extrabold text-[#0F2D59]">A</p>
              </div>
            </div>

            {/* Subject Distribution Table */}
            <div className="mt-8">
              <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Sınav İçeriği ve Soru Dağılımı
              </h3>
              <table className="mt-3 w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#0F2D59] text-white">
                    <th className="border border-[#0F2D59] px-3 py-2 font-semibold">
                      Oturum
                    </th>
                    <th className="border border-[#0F2D59] px-3 py-2 font-semibold">
                      Ders
                    </th>
                    <th className="border border-[#0F2D59] px-3 py-2 text-right font-semibold">
                      Soru Sayısı
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleGroups.map((g, i) => (
                    <tr
                      key={g.slug}
                      className={i % 2 === 1 ? 'bg-slate-50' : 'bg-white'}
                    >
                      <td className="border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700">
                        {g.session === 'sozel' ? '1. Oturum · Sözel' : '2. Oturum · Sayısal'}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 font-medium text-slate-900">
                        {g.title}
                      </td>
                      <td className="border border-slate-300 px-3 py-2 text-right font-mono font-bold text-[#0F2D59]">
                        {g.questions.length}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-emerald-50 font-bold text-[#064E3B]">
                    <td
                      colSpan={2}
                      className="border border-slate-300 px-3 py-2"
                    >
                      Toplam Soru Sayısı
                    </td>
                    <td className="border border-slate-300 px-3 py-2 text-right font-mono">
                      {totalQuestionCount}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Student Info Box */}
            <div className="mt-8 rounded-xl border-2 border-slate-300 p-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Öğrenci Bilgileri
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
                <div className="border-b border-slate-400 pb-1">
                  <span className="text-xs font-semibold text-slate-500">
                    Adı Soyadı:
                  </span>
                </div>
                <div className="border-b border-slate-400 pb-1">
                  <span className="text-xs font-semibold text-slate-500">
                    Sınıf / Şube:
                  </span>
                </div>
                <div className="border-b border-slate-400 pb-1">
                  <span className="text-xs font-semibold text-slate-500">
                    Okul Numarası:
                  </span>
                </div>
                <div className="border-b border-slate-400 pb-1">
                  <span className="text-xs font-semibold text-slate-500">
                    Tarih:
                  </span>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-8 rounded-xl bg-slate-50 p-5 text-xs leading-relaxed text-slate-700">
              <p className="font-bold text-slate-900">Sınav Kuralları ve Hatırlatmalar</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-4">
                <li>Her sorunun yalnızca bir doğru cevabı vardır.</li>
                <li>
                  Önerilen süre:{' '}
                  <strong>Sözel Bölüm (50 soru) için 75 dakika</strong>,{' '}
                  <strong>Sayısal Bölüm (40 soru) için 80 dakika</strong>.
                </li>
                <li>
                  LGS değerlendirme kuralına göre <strong>3 yanlış 1 doğruyu</strong>{' '}
                  götürür; emin olmadığın soruları boş bırakabilirsin.
                </li>
                {answerLocked && (
                  <li>
                    Bu denemenin cevap anahtarı{' '}
                    <strong>{YENI_NESIL_12_ANSWER_RELEASE_LABEL}</strong> tarihinde
                    erişime açılacaktır.
                  </li>
                )}
              </ul>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-4 text-[11px] text-slate-500">
              <span>RLGS Akademi · Ücretsiz Yazdırılabilir Deneme Kitapçığı</span>
              <span>Başarılar dileriz.</span>
            </div>
          </div>
        </section>

        {/* QUESTIONS — SÖZEL BÖLÜM */}
        {sozelGroups.length > 0 && (
          <section className="printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="mb-6 border-b-2 border-[#0F2D59] pb-2">
              <p className="text-[10px] font-bold tracking-widest text-[#064E3B] uppercase">
                1. Oturum
              </p>
              <h2 className="font-display text-xl font-extrabold text-[#0F2D59]">
                Sözel Bölüm ({sozelGroups.reduce((a, g) => a + g.questions.length, 0)} Soru)
              </h2>
            </div>

            <div className="space-y-8">
              {sozelGroups.map((group) => (
                <div key={group.slug}>
                  <div className="mb-4 flex items-center justify-between rounded-md bg-slate-100 px-3 py-1.5 print:bg-slate-100">
                    <h3 className="font-display text-sm font-bold text-[#0F2D59]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {group.questions.length} Soru
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 print:grid-cols-2">
                    {group.questions.map((q, idx) => (
                      <article
                        key={q.id}
                        className={`break-inside-avoid border-b border-slate-200 pb-4 text-[12px] leading-relaxed ${
                          q.visual ? 'md:col-span-2 print:col-span-2' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F2D59] font-mono text-[10px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            {q.context && (
                              <p className="mb-1.5 whitespace-pre-line text-slate-700">
                                {q.context}
                              </p>
                            )}
                            {q.visual && <QuestionVisualBlock visual={q.visual} />}
                            <p className="font-semibold text-slate-900">{q.stem}</p>
                            <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2 print:grid-cols-2">
                              {q.options.map((opt, oIdx) => (
                                <li key={oIdx} className="text-slate-800">
                                  <strong className="mr-1 font-mono text-[#0F2D59]">
                                    {OPTION_LETTERS[oIdx]})
                                  </strong>
                                  {opt}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* QUESTIONS — SAYISAL BÖLÜM */}
        {sayisalGroups.length > 0 && (
          <section className="printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
            <div className="mb-6 border-b-2 border-[#0F2D59] pb-2">
              <p className="text-[10px] font-bold tracking-widest text-[#064E3B] uppercase">
                2. Oturum
              </p>
              <h2 className="font-display text-xl font-extrabold text-[#0F2D59]">
                Sayısal Bölüm ({sayisalGroups.reduce((a, g) => a + g.questions.length, 0)} Soru)
              </h2>
            </div>

            <div className="space-y-8">
              {sayisalGroups.map((group) => (
                <div key={group.slug}>
                  <div className="mb-4 flex items-center justify-between rounded-md bg-slate-100 px-3 py-1.5 print:bg-slate-100">
                    <h3 className="font-display text-sm font-bold text-[#0F2D59]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-slate-600">
                      {group.questions.length} Soru
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 print:grid-cols-2">
                    {group.questions.map((q, idx) => (
                      <article
                        key={q.id}
                        className={`break-inside-avoid border-b border-slate-200 pb-4 text-[12px] leading-relaxed ${
                          q.visual ? 'md:col-span-2 print:col-span-2' : ''
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0F2D59] font-mono text-[10px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            {q.context && (
                              <p className="mb-1.5 whitespace-pre-line text-slate-700">
                                {q.context}
                              </p>
                            )}
                            {q.visual && <QuestionVisualBlock visual={q.visual} />}
                            <p className="font-semibold text-slate-900">{q.stem}</p>
                            <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2 print:grid-cols-2">
                              {q.options.map((opt, oIdx) => (
                                <li key={oIdx} className="text-slate-800">
                                  <strong className="mr-1 font-mono text-[#0F2D59]">
                                    {OPTION_LETTERS[oIdx]})
                                  </strong>
                                  {opt}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* OPTICAL ANSWER SHEET */}
        {includeOptical && (
          <section className="printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 print:max-w-none print:rounded-none print:border-0 print:p-4 print:shadow-none">
            <div className="flex items-end justify-between border-b-2 border-[#0F2D59] pb-3">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#064E3B] uppercase">
                  RLGS Akademi · Optik Cevap Kâğıdı
                </p>
                <h2 className="mt-1 font-display text-lg font-extrabold text-[#0F2D59]">
                  {examTitle}
                </h2>
              </div>
              <div className="w-56 border-b border-slate-400 pb-0.5 text-[11px] text-slate-500">
                Adı Soyadı:
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 print:grid-cols-3">
              {visibleGroups.map((group) => (
                <div
                  key={`opt-${group.slug}`}
                  className="break-inside-avoid rounded-lg border border-slate-300 p-2.5"
                >
                  <p className="mb-2 border-b border-slate-200 pb-1 text-center text-[11px] font-bold text-[#0F2D59]">
                    {group.shortTitle} ({group.questions.length})
                  </p>
                  <div className="space-y-1">
                    {group.questions.map((q, idx) => (
                      <div
                        key={`opt-row-${q.id}`}
                        className="flex items-center justify-between gap-1 text-[10px]"
                      >
                        <span className="w-5 font-mono font-bold text-slate-700">
                          {idx + 1}.
                        </span>
                        <div className="flex items-center gap-1.5">
                          {OPTION_LETTERS.map((ltr) => (
                            <span
                              key={ltr}
                              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-500 font-mono text-[9px] font-semibold text-slate-700"
                            >
                              {ltr}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-4 gap-3 rounded-lg border border-slate-300 bg-slate-50 p-3 text-center text-xs">
              <div>
                <p className="font-semibold text-slate-500">Doğru</p>
                <div className="mt-4 border-b border-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-500">Yanlış</p>
                <div className="mt-4 border-b border-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-500">Boş</p>
                <div className="mt-4 border-b border-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-500">Net</p>
                <div className="mt-4 border-b border-slate-400" />
              </div>
            </div>
          </section>
        )}

        {/* ANSWER KEY (Strictly hidden while locked!) */}
        {!answerLocked && includeAnswerKey && (
          <section className="printable-sheet workbook-page mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8 print:max-w-none print:rounded-none print:border-0 print:p-4 print:shadow-none">
            <div className="border-b-2 border-[#0F2D59] pb-3">
              <p className="text-[10px] font-bold tracking-widest text-[#064E3B] uppercase">
                RLGS Akademi · Cevap Anahtarı (A Kitapçığı)
              </p>
              <h2 className="mt-1 font-display text-lg font-extrabold text-[#0F2D59]">
                {examTitle}
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 print:grid-cols-3">
              {visibleGroups.map((group) => (
                <div
                  key={`ak-${group.slug}`}
                  className="break-inside-avoid rounded-lg border border-slate-300 p-3"
                >
                  <p className="mb-2 border-b border-slate-200 pb-1 text-center text-xs font-bold text-[#0F2D59]">
                    {group.shortTitle}
                  </p>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]">
                    {group.questions.map((q, idx) => (
                      <div
                        key={`ak-q-${q.id}`}
                        className="flex items-center justify-between border-b border-dotted border-slate-200 py-0.5"
                      >
                        <span className="text-slate-500">{idx + 1}.</span>
                        <span className="font-bold text-[#064E3B]">
                          {OPTION_LETTERS[q.correctIndex]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
