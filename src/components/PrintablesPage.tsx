import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  FileText,
  Printer,
} from 'lucide-react';
import {
  getPrintableById,
  PRINTABLE_SHEETS,
  PrintableCategory,
  PrintableSheet,
} from '../data/printables';
import { PageRoute } from '../types/lgs';
import FenUnit1WorkbookView from './FenUnit1WorkbookView';

interface PrintablesPageProps {
  initialItemId?: string;
  onNavigate: (route: PageRoute) => void;
}

const WEEK_DAYS = [
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
  'Pazar',
] as const;

function PrintablePaper({
  sheet,
  inkSaver,
}: {
  sheet: PrintableSheet;
  inkSaver: boolean;
}) {
  const accent = inkSaver ? '#0F172A' : sheet.accentHex;

  return (
    <article
      className={`printable-sheet mx-auto w-full max-w-[794px] rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm print:max-w-none print:rounded-none print:border-0 print:shadow-none ${
        inkSaver ? 'grayscale' : ''
      }`}
    >
      {/* Top Color Accent Stripe */}
      <div
        className="h-2 w-full rounded-t-xl print:rounded-none"
        style={{ backgroundColor: accent }}
      />

      <div className="p-6 sm:p-8 print:p-4">
        {/* Sheet Header */}
        <header className="flex flex-col gap-2 border-b-2 border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p
              className="text-xs font-bold tracking-wide"
              style={{ color: accent }}
            >
              {sheet.badgeText}
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[26px]">
              {sheet.title}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              {sheet.subtitle}
            </p>
          </div>
          <div className="text-left text-[11px] text-slate-500 sm:text-right">
            <p className="font-display text-sm font-extrabold text-slate-900">
              RLGS Akademi
            </p>
            <p className="font-mono tabular-nums">2026–2027 · A4</p>
          </div>
        </header>

        {/* Sheet Body Blocks */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 print:grid-cols-2 print:gap-4">
          {sheet.blocks.map((block) => (
            <section
              key={block.title}
              className={
                block.layout === 'half'
                  ? 'col-span-1'
                  : 'col-span-1 sm:col-span-2 print:col-span-2'
              }
            >
              <h2
                className="mb-2.5 flex items-center gap-2 border-b border-slate-200 pb-1.5 font-display text-sm font-bold text-slate-900"
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                {block.title}
              </h2>

              {block.kind === 'table' && block.headers && block.rows && (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[12px] leading-snug">
                    <thead>
                      <tr style={{ backgroundColor: inkSaver ? '#F1F5F9' : `${accent}12` }}>
                        {block.headers.map((header, hIdx) => (
                          <th
                            key={`${header}-${hIdx}`}
                            className="border border-slate-300 px-2.5 py-2 font-bold text-slate-900"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`border border-slate-300 px-2.5 py-2 text-slate-800 ${
                                cIdx === 0 ? 'font-semibold text-slate-900' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {block.kind === 'formulas' && block.items && (
                <div
                  className={`grid gap-2.5 ${
                    block.layout === 'half'
                      ? 'grid-cols-1'
                      : 'grid-cols-2 sm:grid-cols-4 print:grid-cols-4'
                  }`}
                >
                  {block.items.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-slate-300 bg-slate-50/70 px-3 py-2.5"
                    >
                      <p className="text-[11px] font-semibold text-slate-600">
                        {item.label}
                      </p>
                      <p className="mt-1 font-mono text-[12px] font-bold text-slate-900">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {block.kind === 'list' && block.items && (
                <ul className="space-y-2 text-[12px] leading-snug">
                  {block.items.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-md border border-slate-200 bg-slate-50/60 px-3 py-2"
                    >
                      <p className="font-bold text-slate-900">{item.label}</p>
                      <p className="mt-0.5 text-slate-700">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              )}

              {block.kind === 'timeline' && block.items && (
                <div className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 print:grid-cols-2">
                  {block.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-2.5 border-b border-slate-200 py-1.5 text-[11.5px] leading-snug"
                    >
                      <span
                        className="mt-0.5 font-mono text-[10.5px] font-bold tabular-nums shrink-0 w-[82px]"
                        style={{ color: accent }}
                      >
                        {item.badge}
                      </span>
                      <div>
                        <p className="font-bold text-slate-900">{item.label}</p>
                        <p className="text-slate-700">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {block.kind === 'planner-grid' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 print:grid-cols-3 text-xs">
                    <div className="border-b border-slate-400 pb-1.5">
                      <span className="font-semibold text-slate-600">Öğrenci Adı:</span>
                    </div>
                    <div className="border-b border-slate-400 pb-1.5">
                      <span className="font-semibold text-slate-600">Hafta / Tarih:</span>
                    </div>
                    <div className="border-b border-slate-400 pb-1.5">
                      <span className="font-semibold text-slate-600">Haftalık Soru Hedefi:</span>
                    </div>
                  </div>

                  <table className="w-full border-collapse text-xs">
                    <thead>
                      <tr style={{ backgroundColor: inkSaver ? '#F1F5F9' : `${accent}12` }}>
                        <th className="w-24 border border-slate-300 px-2.5 py-2 text-left font-bold text-slate-900">
                          Gün
                        </th>
                        <th className="border border-slate-300 px-2.5 py-2 text-left font-bold text-slate-900">
                          Ders ve Konu (1. Oturum)
                        </th>
                        <th className="border border-slate-300 px-2.5 py-2 text-left font-bold text-slate-900">
                          Ders ve Konu (2. Oturum)
                        </th>
                        <th className="w-20 border border-slate-300 px-2 py-2 text-center font-bold text-slate-900">
                          Soru
                        </th>
                        <th className="w-16 border border-slate-300 px-2 py-2 text-center font-bold text-slate-900">
                          Süre
                        </th>
                        <th className="w-12 border border-slate-300 px-2 py-2 text-center font-bold text-slate-900">
                          ✓
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {WEEK_DAYS.map((day) => (
                        <tr key={day}>
                          <td className="border border-slate-300 bg-slate-50 px-2.5 py-5 font-bold text-slate-900">
                            {day}
                          </td>
                          <td className="border border-slate-300 px-2.5 py-5" />
                          <td className="border border-slate-300 px-2.5 py-5" />
                          <td className="border border-slate-300 px-2 py-5" />
                          <td className="border border-slate-300 px-2 py-5" />
                          <td className="border border-slate-300 px-2 py-5 text-center">
                            <span className="inline-block h-4 w-4 rounded-xs border border-slate-400" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2">
                    <div className="rounded-lg border border-slate-300 p-3 min-h-[84px]">
                      <p className="text-[11px] font-bold text-slate-800">
                        Bu Hafta Tekrar Edilecek Yanlışlar / Eksikler
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-300 p-3 min-h-[84px]">
                      <p className="text-[11px] font-bold text-slate-800">
                        Hafta Sonu Değerlendirme ve Toplam Çalışma
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {block.kind === 'tracker-grid' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 text-xs">
                    <div className="border-b border-slate-400 pb-1.5">
                      <span className="font-semibold text-slate-600">Öğrenci Adı:</span>
                    </div>
                    <div className="border-b border-slate-400 pb-1.5">
                      <span className="font-semibold text-slate-600">Hedef Lise / Puan:</span>
                    </div>
                  </div>

                  <table className="w-full border-collapse text-[10.5px]">
                    <thead>
                      <tr style={{ backgroundColor: inkSaver ? '#F1F5F9' : `${accent}14` }}>
                        <th className="w-8 border border-slate-300 px-1 py-2 text-center font-bold text-slate-900">
                          #
                        </th>
                        <th className="w-16 border border-slate-300 px-1.5 py-2 text-left font-bold text-slate-900">
                          Tarih
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          TR Net
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          MAT Net
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          FEN Net
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          İNK
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          DİN
                        </th>
                        <th className="border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          İNG
                        </th>
                        <th className="w-14 border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          Toplam
                        </th>
                        <th className="w-14 border border-slate-300 px-1.5 py-2 text-center font-bold text-slate-900">
                          Puan
                        </th>
                        <th className="w-28 border border-slate-300 px-1.5 py-2 text-left font-bold text-slate-900">
                          Eksik Konu
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: 15 }, (_, idx) => (
                        <tr key={idx}>
                          <td className="border border-slate-300 bg-slate-50 px-1 py-2.5 text-center font-mono font-semibold text-slate-700 tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                          <td className="border border-slate-300 px-1.5 py-2.5" />
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="text-[11px] text-slate-600">
                    Hatırlatma: LGS’de 3 yanlış 1 doğruyu götürür.{' '}
                    <span className="font-mono font-semibold text-slate-900">
                      Net = Doğru − (Yanlış ÷ 3)
                    </span>
                  </p>
                </div>
              )}

              {block.kind === 'optical-sheet' && (() => {
                const isGrade7 = block.opticalVariant === 'grade-7';
                const sections = [
                  { name: 'Türkçe', count: 20 },
                  { name: isGrade7 ? 'Sosyal Bilgiler' : 'İnkılap Tarihi', count: 10 },
                  { name: 'Din Kültürü', count: 10 },
                  { name: 'İngilizce', count: 10 },
                  { name: 'Matematik', count: 20 },
                  { name: 'Fen Bilimleri', count: 20 },
                ];
                const letters = ['A', 'B', 'C', 'D'] as const;
                return (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 rounded-lg border border-slate-300 bg-slate-50 p-3 text-[11px] sm:grid-cols-4 print:grid-cols-4">
                      <div className="border-b border-slate-400 pb-0.5 font-semibold text-slate-600">
                        Adı Soyadı:
                      </div>
                      <div className="border-b border-slate-400 pb-0.5 font-semibold text-slate-600">
                        Sınıf / Şube:
                      </div>
                      <div className="border-b border-slate-400 pb-0.5 font-semibold text-slate-600">
                        Okul No:
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-400 pb-0.5 font-semibold text-slate-600">
                        <span>Kitapçık:</span>
                        <span className="flex items-center gap-1.5 font-mono text-[10px]">
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-600">
                            A
                          </span>
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-slate-600">
                            B
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 print:grid-cols-3">
                      {sections.map((sec) => (
                        <div
                          key={sec.name}
                          className="break-inside-avoid rounded-lg border border-slate-300 p-2"
                        >
                          <p className="mb-1.5 border-b border-slate-200 pb-1 text-center text-[11px] font-bold text-[#0F2D59]">
                            {sec.name} ({sec.count})
                          </p>
                          <div className="space-y-0.5">
                            {Array.from({ length: sec.count }, (_, idx) => (
                              <div
                                key={`${sec.name}-${idx}`}
                                className="flex items-center justify-between px-1 text-[10px]"
                              >
                                <span className="w-5 font-mono font-bold text-slate-700 tabular-nums">
                                  {idx + 1}.
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {letters.map((ltr) => (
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

                    <div className="grid grid-cols-4 gap-3 rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-center text-[11px]">
                      {(['Doğru', 'Yanlış', 'Boş', 'Net'] as const).map((label) => (
                        <div key={label}>
                          <p className="font-semibold text-slate-600">{label}</p>
                          <div className="mt-4 border-b border-slate-400" />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {block.note && (
                <p className="mt-2.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[11.5px] leading-snug text-slate-700">
                  <span className="font-bold text-slate-900">Not: </span>
                  {block.note}
                </p>
              )}
            </section>
          ))}
        </div>

        {/* Tip Footer Callout */}
        {sheet.tip && (
          <div className="mt-5 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-[12px] leading-snug text-slate-800">
            <span className="font-bold text-slate-900">Sınav İpucu: </span>
            {sheet.tip}
          </div>
        )}

        {/* Quiet Print Attribution */}
        <footer className="mt-5 flex items-center justify-between border-t border-slate-200 pt-2.5 text-[10.5px] text-slate-500">
          <span>RLGS Akademi · Yazdırılabilir LGS Çalışma Materyali</span>
          <span className="font-mono">Instagram: @rlgsakademi</span>
        </footer>
      </div>
    </article>
  );
}

export default function PrintablesPage({
  initialItemId,
  onNavigate,
}: PrintablesPageProps) {
  const [filter, setFilter] = useState<'all' | PrintableCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    initialItemId && getPrintableById(initialItemId) ? initialItemId : null
  );
  const [inkSaver, setInkSaver] = useState(false);

  useEffect(() => {
    if (initialItemId && getPrintableById(initialItemId)) {
      setSelectedId(initialItemId);
    } else if (!initialItemId) {
      setSelectedId(null);
    }
  }, [initialItemId]);

  const activeSheet = selectedId ? getPrintableById(selectedId) : undefined;
  const activeIndex = activeSheet
    ? PRINTABLE_SHEETS.findIndex((s) => s.id === activeSheet.id)
    : -1;
  const prevSheet = activeIndex > 0 ? PRINTABLE_SHEETS[activeIndex - 1] : undefined;
  const nextSheet =
    activeIndex >= 0 && activeIndex < PRINTABLE_SHEETS.length - 1
      ? PRINTABLE_SHEETS[activeIndex + 1]
      : undefined;

  const filteredSheets =
    filter === 'all'
      ? PRINTABLE_SHEETS
      : PRINTABLE_SHEETS.filter((s) => s.category === filter);

  const posterCount = PRINTABLE_SHEETS.filter((s) => s.category === 'poster').length;
  const workbookCount = PRINTABLE_SHEETS.filter((s) => s.category === 'workbook').length;
  const trackerCount = PRINTABLE_SHEETS.filter((s) => s.category === 'tracker').length;

  const handlePrint = () => {
    window.print();
  };

  if (activeSheet) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 print:m-0 print:max-w-none print:p-0">
        {/* Preview Action Bar (Hidden on Print) */}
        <div className="no-print mb-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedId(null);
                onNavigate({ name: 'printables' });
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Tüm Afişler
            </button>

            <button
              type="button"
              onClick={() => setInkSaver((prev) => !prev)}
              aria-pressed={inkSaver}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                inkSaver
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {inkSaver && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              Mürekkep Dostu (S/B)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {prevSheet && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'printables', itemId: prevSheet.id })
                }
                aria-label="Önceki afiş"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {nextSheet && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'printables', itemId: nextSheet.id })
                }
                aria-label="Sonraki afiş"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {activeSheet.originalPdfUrl && (
              <a
                href={activeSheet.originalPdfUrl}
                download
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Orijinal PDF (63 s.)
              </a>
            )}
            {activeSheet.linkedExamMode && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'exams', mode: activeSheet.linkedExamMode })
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#047857] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#065f46] whitespace-nowrap shrink-0"
              >
                20 Soruluk Deneme
              </button>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-amber-500 px-4 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Yazdır / PDF Kaydet
            </button>
          </div>
        </div>

        <p className="no-print mb-4 text-center text-xs text-slate-500 dark:text-slate-400">
          {activeSheet.category === 'workbook' ? (
            <>
              Aşağıda <strong>8 sayfalık</strong> sade A4 çalışma fasikülü yer alır.{' '}
              <strong>Yazdır / PDF Kaydet</strong> ile temiz PDF oluşturabilir veya
              istersen orijinal 63 sayfalık PDF’i indirebilirsin.
            </>
          ) : (
            <>
              Yazdırma ekranında hedef olarak <strong>“PDF olarak kaydet”</strong>{' '}
              seçeneğini kullandığında temiz A4 PDF elde edersin. Gece modu açık olsa
              bile baskı beyaz kâğıda alınır.
            </>
          )}
        </p>

        {/* Real A4 Sheet or Multi-Page Workbook */}
        {activeSheet.category === 'workbook' ? (
          <FenUnit1WorkbookView inkSaver={inkSaver} />
        ) : (
          <PrintablePaper sheet={activeSheet} inkSaver={inkSaver} />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
          A4 Duvar Afişleri ve Çalışma Şablonları
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          Afişler ve Yazdırılabilir PDF’ler
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Her ders için hazırlanmış tek sayfalık A4 özet afişleri ve kalemle
          doldurulabilen takip çizelgelerini görüntüle; tek tıkla yazdır ya da PDF olarak
          kaydet.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Materyal kategorisi"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
        >
          {(
            [
              { id: 'all', label: `Tümü (${PRINTABLE_SHEETS.length})` },
              { id: 'poster', label: `Ders Afişleri (${posterCount})` },
              { id: 'workbook', label: `Fasiküller (${workbookCount})` },
              { id: 'tracker', label: `Takip Çizelgeleri (${trackerCount})` },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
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

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Tüm sayfalar A4 dikey baskı ve mürekkep dostu siyah-beyaz seçeneğiyle uyumludur.
        </p>
      </div>

      {/* Catalog Grid */}
      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSheets.map((sheet) => (
          <button
            key={sheet.id}
            type="button"
            onClick={() => onNavigate({ name: 'printables', itemId: sheet.id })}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-colors hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-600/70"
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: sheet.accentHex }}
              aria-hidden="true"
            />

            {/* Miniature A4 Preview Illustration */}
            <div className="flex items-center justify-center border-b border-slate-100 bg-slate-50 px-6 py-5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex h-36 w-28 flex-col rounded-sm border border-slate-200 bg-white p-2.5 shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5">
                <div
                  className="h-2 w-full rounded-[1px]"
                  style={{ backgroundColor: sheet.accentHex }}
                />
                <div className="mt-2 h-1.5 w-4/5 rounded-xs bg-slate-800" />
                <div className="mt-1 h-1 w-3/5 rounded-xs bg-slate-300" />

                {sheet.category === 'workbook' ? (
                  <div className="mt-2.5 flex-1 space-y-1.5">
                    <div className="h-2 w-full rounded-[2px] bg-emerald-100" />
                    <div className="h-1.5 w-full rounded-xs bg-slate-200" />
                    <div className="h-1.5 w-4/5 rounded-xs bg-slate-200" />
                    <div className="grid grid-cols-2 gap-1 pt-1">
                      <div className="h-7 rounded-[2px] border border-emerald-200 bg-emerald-50" />
                      <div className="h-7 rounded-[2px] border border-slate-200 bg-slate-50" />
                    </div>
                    <div className="h-1.5 w-3/4 rounded-xs bg-slate-200" />
                  </div>
                ) : sheet.category === 'tracker' ? (
                  <div className="mt-2.5 grid flex-1 grid-cols-4 gap-0.5">
                    {Array.from({ length: 16 }, (_, i) => (
                      <div
                        key={i}
                        className="rounded-[1px] border border-slate-200 bg-slate-50"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-2.5 space-y-1.5">
                    <div className="grid grid-cols-2 gap-1">
                      <div
                        className="h-7 rounded-[2px] border border-slate-200"
                        style={{ backgroundColor: `${sheet.accentHex}14` }}
                      />
                      <div className="h-7 rounded-[2px] border border-slate-200 bg-slate-50" />
                    </div>
                    <div className="h-1.5 w-full rounded-xs bg-slate-200" />
                    <div className="h-1.5 w-5/6 rounded-xs bg-slate-200" />
                    <div className="h-6 rounded-[2px] border border-slate-200 bg-slate-50" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{sheet.badgeText}</span>
              </div>

              <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#0F2D59] dark:text-slate-100 dark:group-hover:text-amber-400">
                {sheet.title}
              </h2>

              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {sheet.summary}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {sheet.pageFormat}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                  Önizle ve Yazdır
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
