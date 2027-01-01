import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  Download,
  FileText,
  FlaskConical,
  Keyboard,
  Loader2,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  BOOKLET_FILTERS,
  BOOKLETS,
  BookletFilterKey,
  BookletItem,
  getBookletById,
} from '../data/booklets';
import { PageRoute } from '../types/lgs';
import { getCachedCoverThumbnail } from '../utils/pdfLoader';
import PdfFlipbookViewer from './PdfFlipbookViewer';

interface BookletsPageProps {
  initialBookletId?: string;
  onNavigate: (route: PageRoute) => void;
}

function BookletCoverPreview({ booklet }: { booklet: BookletItem }) {
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    setCoverUrl(null);
    setFailed(false);

    getCachedCoverThumbnail(booklet.pdfUrl, 560)
      .then((url) => {
        if (!cancelled) setCoverUrl(url);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [booklet.pdfUrl]);

  return (
    <div className="relative flex items-center justify-center bg-slate-100/90 px-6 py-7 dark:bg-slate-800/60">
      {/* Subtle angled booklet wrapper */}
      <div className="relative aspect-[210/297] w-full max-w-[210px] overflow-hidden rounded-r-md rounded-l-[2px] bg-white shadow-[0_14px_28px_-10px_rgba(15,23,42,0.35),inset_4px_0_8px_rgba(15,23,42,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.015]">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`${booklet.subjectLabel} - ${booklet.title} kapak`}
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
        ) : failed ? (
          <div
            className="flex h-full w-full flex-col justify-between p-4 text-white"
            style={{
              background: `linear-gradient(145deg, #0F2D59 0%, ${booklet.accentColor} 100%)`,
            }}
          >
            <span className="text-[10px] font-bold tracking-wider uppercase opacity-80">
              {booklet.gradeLabel} · {booklet.unitLabel}
            </span>
            <div>
              <p className="text-xs font-semibold opacity-90">{booklet.subjectLabel}</p>
              <p className="mt-1 text-base leading-tight font-bold">{booklet.title}</p>
            </div>
            <span className="text-[11px] opacity-80 tabular-nums">
              {booklet.pageCount} sayfa
            </span>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-200/70 text-slate-500 dark:bg-slate-700/60 dark:text-slate-300">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            <span className="text-[11px] font-medium">Kapak yükleniyor…</span>
          </div>
        )}

        {/* Spine shading crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-slate-950/28 via-slate-950/10 to-transparent"
        />
      </div>
    </div>
  );
}

export default function BookletsPage({
  initialBookletId,
  onNavigate,
}: BookletsPageProps) {
  const [filter, setFilter] = useState<BookletFilterKey>('all');
  const activeBooklet = getBookletById(initialBookletId);

  const filteredBooklets =
    filter === 'all'
      ? BOOKLETS
      : filter === 'unite' || filter === 'yazili' || filter === 'mental' || filter === 'etkinlik'
        ? BOOKLETS.filter((b) => b.category === filter)
        : BOOKLETS.filter((b) => b.subjectKey === filter);

  const totalPages = BOOKLETS.reduce((sum, b) => sum + b.pageCount, 0);

  if (activeBooklet) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Top back bar & quick switcher */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'booklets' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-[#0F2D59] dark:text-slate-300 dark:hover:text-amber-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Tüm Kitapçıklar</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {activeBooklet.subjectLabel}:
            </span>
            {BOOKLETS.filter((item) => item.subjectKey === activeBooklet.subjectKey).map((item) => {
              const selected = item.id === activeBooklet.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'booklets', bookletId: item.id })}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selected
                      ? 'bg-[#0F2D59] text-white dark:bg-amber-500 dark:text-[#0F2D59]'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.switcherLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Flipbook */}
        <PdfFlipbookViewer booklet={activeBooklet} />

        {/* Subtle usage guidance + details */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {activeBooklet.summaryLine}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Keyboard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Ok tuşlarıyla (← / →), sayfa kenarlarına tıklayarak veya telefonda kaydırarak sayfa çevirebilirsin.
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {activeBooklet.id === 'mental-aritmetik-7-8' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'mental-math' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400"
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                <span>İnteraktif Kolay İşlemler</span>
              </button>
            )}
            {activeBooklet.id === 'step-up-8-ingilizce' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'step-up-8' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Animasyonlu Step Up 8</span>
              </button>
            )}
            {['bilim-ve-yasam-30-gun', 'fen-5-kesif-kitabi', 'fen-6-kesif-kitabi', 'fen-7-kesif-kitabi'].includes(
              activeBooklet.id
            ) && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'science-life' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <span>
                  {activeBooklet.id === 'bilim-ve-yasam-30-gun'
                    ? 'İnteraktif Bilim ve Yaşam'
                    : 'Bilim ve Yaşam'}
                </span>
              </button>
            )}
            {activeBooklet.id === 'fen-8-kesif-kitabi' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'science-path' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1e3a8a] px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-900 dark:bg-amber-400 dark:text-[#0F2D59] dark:hover:bg-amber-300"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Etkileşimli Bilim Yolu</span>
              </button>
            )}
            {activeBooklet.id === 'ing-8-kesif-kitabi' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'kesif-ing-8' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#7f1d1d] px-4 text-xs font-semibold text-white transition-colors hover:bg-rose-800 dark:bg-amber-400 dark:text-[#0F2D59] dark:hover:bg-amber-300"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Etkileşimli Keşif</span>
              </button>
            )}
            {activeBooklet.id === 'mat-8-kesif-kitabi' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'kesif-mat-8' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#4c1d95] px-4 text-xs font-semibold text-white transition-colors hover:bg-purple-800 dark:bg-amber-400 dark:text-[#0F2D59] dark:hover:bg-amber-300"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Etkileşimli Keşif</span>
              </button>
            )}
            {activeBooklet.id === 'tr-8-kesif-kitabi' && (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'kesif-tr-8' })}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#064e3b] px-4 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-amber-400 dark:text-[#0F2D59] dark:hover:bg-amber-300"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Etkileşimli Keşif</span>
              </button>
            )}
            <a
              href={activeBooklet.pdfUrl}
              download={activeBooklet.downloadName}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Tam PDF İndir ({activeBooklet.pageCount} s.)</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
          RLGS Akademi Yayınları
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
          Kitapçıklar
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          6 dersin ünite kitapçıkları, 1. Dönem 2. yazılı örnekleri, Mental Aritmetik zihinden işlem teknikleri ve İngilizce etkinlik kitapları tek yerde.
          İster ekranda kitap gibi sayfa çevirerek incele, ister PDF olarak indirip yazdır.
        </p>
        <p className="mt-4 text-sm font-medium text-slate-500 tabular-nums dark:text-slate-400">
          {BOOKLETS.length} kitapçık · {totalPages} toplam sayfa · 3.300+ soru · Flipbook, Etkinlikler &amp; PDF
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
        {BOOKLET_FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-amber-500 dark:text-[#0F2D59]'
                  : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Catalog Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredBooklets.map((booklet) => (
          <article
            key={booklet.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Interactive cover click opens flipbook */}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'booklets', bookletId: booklet.id })}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber-500"
              aria-label={`${booklet.title} kitapçığını flip olarak aç`}
            >
              <BookletCoverPreview booklet={booklet} />
            </button>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className={`font-semibold ${booklet.accentTextLight} ${booklet.accentTextDark}`}>
                  {booklet.subjectLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{booklet.gradeLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{booklet.unitLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{booklet.pageCount} sayfa</span>
              </div>

              <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
                {booklet.title}
              </h2>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {booklet.description}
              </p>

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {booklet.summaryLine}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'booklets', bookletId: booklet.id })}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-500 dark:text-[#0F2D59] dark:hover:bg-amber-400"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Flip Olarak Aç</span>
                  </button>
                  <a
                    href={booklet.pdfUrl}
                    download={booklet.downloadName}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>PDF</span>
                  </a>
                </div>
                {booklet.id === 'mental-aritmetik-7-8' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'mental-math' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
                  >
                    <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Kolay İşlemler Bölümünde Çalış</span>
                  </button>
                )}
                {booklet.id === 'step-up-8-ingilizce' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'step-up-8' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 px-3 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-sky-100 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-sky-500/20"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Animasyonlu Step Up 8 Sayfasına Git</span>
                  </button>
                )}
                {['bilim-ve-yasam-30-gun', 'fen-5-kesif-kitabi', 'fen-6-kesif-kitabi', 'fen-7-kesif-kitabi'].includes(
                  booklet.id
                ) && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'science-life' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-teal-300 bg-teal-50 px-3 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-500/40 dark:bg-teal-500/10 dark:text-teal-300 dark:hover:bg-teal-500/20"
                  >
                    <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Bilim ve Yaşam Sayfasına Git</span>
                  </button>
                )}
                {booklet.id === 'fen-8-kesif-kitabi' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'science-path' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 text-xs font-semibold text-blue-900 transition-colors hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Bilim Yolu Sayfasına Git</span>
                  </button>
                )}
                {booklet.id === 'ing-8-kesif-kitabi' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'kesif-ing-8' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Etkileşimli Sayfaya Git</span>
                  </button>
                )}
                {booklet.id === 'mat-8-kesif-kitabi' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'kesif-mat-8' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 text-xs font-semibold text-purple-900 transition-colors hover:bg-purple-100 dark:border-purple-500/40 dark:bg-purple-500/10 dark:text-purple-300 dark:hover:bg-purple-500/20"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Etkileşimli Sayfaya Git</span>
                  </button>
                )}
                {booklet.id === 'tr-8-kesif-kitabi' && (
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'kesif-tr-8' })}
                    className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Etkileşimli Sayfaya Git</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Helpful secondary pointer to printable posters */}
      <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Tek sayfalık konu afişleri ve çalışma kâğıtları mı arıyorsun?
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Yazdırılabilir afişler ve özet föyler bölümünden hızlıca göz atabilirsin.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'printables' })}
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          Afişler ve PDF’ler
        </button>
      </div>
    </section>
  );
}
