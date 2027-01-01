import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  HelpCircle,
  KeyRound,
  Layers,
  Map as MapIcon,
  Paintbrush,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
  Trophy,
  Wrench,
  XCircle,
} from 'lucide-react';
import { ING8_KESIF_BOOK } from '../data/ing8Kesif';
import { MAT8_KESIF_BOOK } from '../data/mat8Kesif';
import { TR8_KESIF_BOOK } from '../data/tr8Kesif';
import type {
  KesifBook,
  KesifBookId,
  KesifCodeTask,
  KesifColorizeData,
  KesifStop,
} from '../data/kesifTypes';
import type { PageRoute } from '../types/lgs';
import { KesifMcqDiagram, KesifPictureIcon } from './KesifVisuals';

interface KesifExplorerPageProps {
  bookId: KesifBookId;
  initialStopId?: number;
  onNavigate: (route: PageRoute) => void;
}

type MainTab = 'map' | 'stop' | 'flashcards' | 'answers';
type TaskKey = 'discover' | 'colorize' | 'build' | 'challenge';

interface ProgressState {
  tasks: Record<number, Partial<Record<TaskKey, boolean>>>;
  learnedCards: Record<string, boolean>;
}

const BOOKS: Record<KesifBookId, KesifBook> = {
  'ing-8': ING8_KESIF_BOOK,
  'mat-8': MAT8_KESIF_BOOK,
  'tr-8': TR8_KESIF_BOOK,
};

const EMPTY_PROGRESS: ProgressState = { tasks: {}, learnedCards: {} };

function loadProgress(storageKey: string): ProgressState {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      tasks: parsed && typeof parsed.tasks === 'object' && parsed.tasks ? parsed.tasks : {},
      learnedCards:
        parsed && typeof parsed.learnedCards === 'object' && parsed.learnedCards
          ? parsed.learnedCards
          : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveProgress(storageKey: string, state: ProgressState): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
}

function norm(value: string, isEnglish?: boolean): string {
  const trimmed = value.trim().replace(/\s+/g, ' ');
  return isEnglish ? trimmed.toLowerCase() : trimmed.toLocaleLowerCase('tr-TR');
}

function normMath(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, '')
    .replace(/°/g, '')
    .replace(/,/g, '.')
    .replace(/%/g, '');
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function uniqueStrings(items: string[]): string[] {
  return Array.from(new Set(items));
}

export default function KesifExplorerPage({
  bookId,
  initialStopId,
  onNavigate,
}: KesifExplorerPageProps) {
  const book = BOOKS[bookId];
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress(book.storageKey));
  const [mainTab, setMainTab] = useState<MainTab>(initialStopId ? 'stop' : 'map');
  const [selectedStopId, setSelectedStopId] = useState<number>(
    initialStopId && book.stops.some((s) => s.id === initialStopId)
      ? initialStopId
      : book.stops[0].id
  );
  const [activeTask, setActiveTask] = useState<TaskKey>('discover');

  useEffect(() => {
    setProgress(loadProgress(book.storageKey));
    const validStop =
      initialStopId && book.stops.some((s) => s.id === initialStopId)
        ? initialStopId
        : book.stops[0].id;
    setSelectedStopId(validStop);
    setMainTab(initialStopId ? 'stop' : 'map');
    setActiveTask('discover');
  }, [bookId, initialStopId, book.storageKey, book.stops]);

  const currentStop = useMemo(
    () => book.stops.find((s) => s.id === selectedStopId) ?? book.stops[0],
    [book.stops, selectedStopId]
  );

  const totalStars = book.stops.length * 4;
  const completedStars = useMemo(() => {
    let count = 0;
    for (const stop of book.stops) {
      const t = progress.tasks[stop.id];
      if (!t) continue;
      if (t.discover) count += 1;
      if (t.colorize) count += 1;
      if (t.build) count += 1;
      if (t.challenge) count += 1;
    }
    return count;
  }, [book.stops, progress.tasks]);

  const totalCards = useMemo(
    () => book.stops.reduce((sum, s) => sum + s.flashcards.length, 0),
    [book.stops]
  );

  const learnedCardsCount = useMemo(
    () => Object.values(progress.learnedCards).filter(Boolean).length,
    [progress.learnedCards]
  );

  const updateTaskStatus = (stopId: number, task: TaskKey, done: boolean) => {
    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        tasks: {
          ...prev.tasks,
          [stopId]: {
            ...(prev.tasks[stopId] ?? {}),
            [task]: done,
          },
        },
      };
      saveProgress(book.storageKey, next);
      return next;
    });
  };

  const toggleLearnedCard = (cardKey: string) => {
    setProgress((prev) => {
      const next: ProgressState = {
        ...prev,
        learnedCards: {
          ...prev.learnedCards,
          [cardKey]: !prev.learnedCards[cardKey],
        },
      };
      saveProgress(book.storageKey, next);
      return next;
    });
  };

  const jumpToStop = (stopId: number, task: TaskKey = 'discover') => {
    setSelectedStopId(stopId);
    setActiveTask(task);
    setMainTab('stop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stopTasks = progress.tasks[currentStop.id] ?? {};
  const stopStarsCount = (['discover', 'colorize', 'build', 'challenge'] as TaskKey[]).filter(
    (k) => Boolean(stopTasks[k])
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Top Header Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm overflow-hidden">
        <div className={`h-2 w-full ${book.accentBarClass}`} />
        <div className="p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'science-life' })}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 text-sm font-semibold whitespace-nowrap shrink-0 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Bilim ve Yaşam&apos;a Dön
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'booklets', bookletId: book.bookletId })}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60 text-sm font-semibold whitespace-nowrap shrink-0 transition"
              >
                <FileText className="w-4 h-4" />
                PDF&apos;yi İncele
              </button>
              <a
                href={book.pdfUrl}
                download={book.downloadName}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-white text-sm font-semibold whitespace-nowrap shrink-0 transition ${book.accentBtnClass}`}
              >
                <Download className="w-4 h-4" />
                PDF İndir
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <span className={`px-2.5 py-1 rounded-lg border ${book.accentSoftClass} ${book.accentBorderClass} ${book.accentTextClass}`}>
                  {book.gradeLabel}
                </span>
                <span className="text-slate-500 dark:text-slate-400">{book.totalLabel}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {book.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {book.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-3 min-w-[140px]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  Kazanılan Yıldız
                </div>
                <div className="mt-1 text-xl font-extrabold text-amber-900 dark:text-amber-100 tabular-nums">
                  {completedStars} / {totalStars}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 px-4 py-3 min-w-[140px]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Layers className="w-3.5 h-3.5" />
                  Flash Kartlar
                </div>
                <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                  {learnedCardsCount} / {totalCards}
                </div>
              </div>
            </div>
          </div>

          {/* Main Navigation Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-slate-100 dark:border-slate-700/80 pt-4">
            {(
              [
                { key: 'map', label: 'Harita', icon: MapIcon },
                {
                  key: 'stop',
                  label: `Durak ${String(currentStop.id).padStart(2, '0')}`,
                  icon: BookOpen,
                },
                { key: 'flashcards', label: 'Flash Kartlar', icon: Layers },
                { key: 'answers', label: 'Cevap Anahtarı', icon: KeyRound },
              ] as const
            ).map(({ key, label, icon: Icon }) => {
              const active = mainTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMainTab(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition ${
                    active
                      ? `${book.accentBtnClass} text-white shadow-sm`
                      : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {mainTab === 'map' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {book.introTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {book.introDesc}
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: '1 · Keşfet', desc: 'Ana fikirleri ve kavramları öğren.', icon: Sparkles },
                { label: '2 · Renklendir', desc: 'Etkileşimli görseli boya ve çöz.', icon: Paintbrush },
                { label: '3 · İnşa Et', desc: 'Kartları doğru kutularla eşleştir.', icon: Wrench },
                { label: '4 · Meydan Oku', desc: 'D/Y, şifre ve LGS sorusuyla sına.', icon: Trophy },
              ].map(({ label, desc, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-3.5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Icon className={`w-4 h-4 ${book.accentTextClass}`} />
                    {label}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {book.stops.map((stop) => {
              const t = progress.tasks[stop.id] ?? {};
              const doneCount = (['discover', 'colorize', 'build', 'challenge'] as TaskKey[]).filter(
                (k) => Boolean(t[k])
              ).length;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => jumpToStop(stop.id, 'discover')}
                  className={`group text-left rounded-3xl border ${stop.borderClass} bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg text-xs font-extrabold text-white tabular-nums ${stop.badgeBgClass}`}
                        >
                          {String(stop.id).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {stop.unitTag}
                        </span>
                      </div>
                      <h3 className={`text-lg font-extrabold ${stop.textClass} dark:text-white`}>
                        {stop.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{stop.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 pt-1">
                      {(['discover', 'colorize', 'build', 'challenge'] as TaskKey[]).map((tk) => (
                        <Star
                          key={tk}
                          className={`w-4 h-4 ${
                            t[tk]
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/70">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {doneCount}/4 görev tamamlandı
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${stop.textClass} group-hover:translate-x-0.5 transition`}>
                      Durağa Git
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {mainTab === 'stop' && (
        <div className="space-y-5">
          {/* Stop Banner & Selector */}
          <div className={`rounded-3xl overflow-hidden shadow-sm border ${currentStop.borderClass} bg-white dark:bg-slate-800`}>
            <div className={`${currentStop.headerBgClass} text-white px-5 sm:px-7 py-5 sm:py-6`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-white/80">
                    DURAK {String(currentStop.id).padStart(2, '0')} · {currentStop.unitTag}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {currentStop.title}
                  </h2>
                  <p className="text-sm text-white/90">
                    {currentStop.subtitle} — {currentStop.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={currentStop.id}
                    onChange={(e) => {
                      const nextId = Number(e.target.value);
                      setSelectedStopId(nextId);
                      setActiveTask('discover');
                    }}
                    aria-label="Durak seç"
                    className="rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 px-3 py-2 text-sm font-semibold focus:outline-none"
                  >
                    {book.stops.map((s) => (
                      <option key={s.id} value={s.id} className="text-slate-900">
                        {String(s.id).padStart(2, '0')} · {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {(['discover', 'colorize', 'build', 'challenge'] as TaskKey[]).map((tk) => (
                  <span
                    key={tk}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                      stopTasks[tk]
                        ? 'bg-amber-400 text-slate-900'
                        : 'bg-white/15 text-white/85'
                    }`}
                  >
                    <Star
                      className={`w-3 h-3 ${stopTasks[tk] ? 'fill-slate-900 text-slate-900' : ''}`}
                    />
                    {tk === 'discover'
                      ? 'Keşfet'
                      : tk === 'colorize'
                      ? 'Renklendir'
                      : tk === 'build'
                      ? 'İnşa Et'
                      : 'Meydan Oku'}
                  </span>
                ))}
                <span className="ml-auto text-xs font-semibold text-white/90 tabular-nums">
                  Bu durakta {stopStarsCount}/4 yıldız
                </span>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2 overflow-x-auto">
              {(
                [
                  { key: 'discover', label: '1 · Keşfet', icon: Sparkles },
                  { key: 'colorize', label: '2 · Renklendir', icon: Paintbrush },
                  { key: 'build', label: '3 · İnşa Et', icon: Wrench },
                  { key: 'challenge', label: '4 · Meydan Oku', icon: Trophy },
                ] as const
              ).map(({ key, label, icon: Icon }) => {
                const active = activeTask === key;
                const done = Boolean(stopTasks[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTask(key)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition ${
                      active
                        ? `${currentStop.badgeBgClass} text-white shadow-sm`
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                    {done && <CheckCircle2 className={`w-4 h-4 ${active ? 'text-amber-200' : 'text-emerald-500'}`} />}
                  </button>
                );
              })}
            </div>

            {/* Active Task Body */}
            <div className="p-5 sm:p-7">
              {activeTask === 'discover' && (
                <DiscoverSection
                  stop={currentStop}
                  isDone={Boolean(stopTasks.discover)}
                  onToggleDone={() =>
                    updateTaskStatus(currentStop.id, 'discover', !stopTasks.discover)
                  }
                  onNext={() => setActiveTask('colorize')}
                />
              )}

              {activeTask === 'colorize' && (
                <ColorizeSection
                  key={`${book.id}-${currentStop.id}-colorize`}
                  stop={currentStop}
                  isEnglish={Boolean(book.isEnglish)}
                  isDone={Boolean(stopTasks.colorize)}
                  onComplete={() => updateTaskStatus(currentStop.id, 'colorize', true)}
                  onNext={() => setActiveTask('build')}
                />
              )}

              {activeTask === 'build' && (
                <BuildSection
                  key={`${book.id}-${currentStop.id}-build`}
                  stop={currentStop}
                  isDone={Boolean(stopTasks.build)}
                  onComplete={() => updateTaskStatus(currentStop.id, 'build', true)}
                  onNext={() => setActiveTask('challenge')}
                />
              )}

              {activeTask === 'challenge' && (
                <ChallengeSection
                  key={`${book.id}-${currentStop.id}-challenge`}
                  stop={currentStop}
                  isEnglish={Boolean(book.isEnglish)}
                  isDone={Boolean(stopTasks.challenge)}
                  onComplete={() => updateTaskStatus(currentStop.id, 'challenge', true)}
                />
              )}
            </div>

            {/* Prev / Next Stop Footer */}
            <div className="px-5 sm:px-7 py-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentStop.id <= 1}
                onClick={() => jumpToStop(currentStop.id - 1, 'discover')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Önceki Durak
              </button>
              <button
                type="button"
                onClick={() => setMainTab('map')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 transition"
              >
                <MapIcon className="w-4 h-4" />
                Haritaya Dön
              </button>
              <button
                type="button"
                disabled={currentStop.id >= book.stops.length}
                onClick={() => jumpToStop(currentStop.id + 1, 'discover')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 transition ${currentStop.badgeBgClass} hover:opacity-95`}
              >
                Sonraki Durak
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {mainTab === 'flashcards' && (
        <FlashcardsSection
          book={book}
          learnedCards={progress.learnedCards}
          onToggleLearned={toggleLearnedCard}
        />
      )}

      {mainTab === 'answers' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Cevap Anahtarı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Tüm durakların Renklendir, İnşa Et ve Meydan Oku çözümleri.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {book.stops.map((stop) => (
              <div
                key={stop.id}
                className={`rounded-2xl border ${stop.borderClass} bg-white dark:bg-slate-800 p-5 shadow-sm space-y-3`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-extrabold text-white tabular-nums ${stop.badgeBgClass}`}
                    >
                      {String(stop.id).padStart(2, '0')}
                    </span>
                    <h3 className={`text-base font-extrabold ${stop.textClass} dark:text-white`}>
                      {stop.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToStop(stop.id, 'discover')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold border ${stop.borderClass} ${stop.softBgClass} ${stop.textClass} dark:bg-slate-900/60 dark:text-slate-100 whitespace-nowrap shrink-0 hover:opacity-90 transition`}
                  >
                    Durağa Git
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 p-3">
                    <span className="font-bold text-slate-900 dark:text-white">Renklendir: </span>
                    {stop.answerSummary.colorize}
                  </div>
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 p-3">
                    <span className="font-bold text-slate-900 dark:text-white">İnşa Et: </span>
                    {stop.answerSummary.build}
                  </div>
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 p-3">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Meydan Oku (A / B):{' '}
                    </span>
                    {stop.answerSummary.tf} · <span className="font-semibold">{stop.answerSummary.code}</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 p-3">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Meydan Oku (C):{' '}
                    </span>
                    {stop.answerSummary.partC}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   1 · KEŞFET
   ============================================================================ */

function DiscoverSection({
  stop,
  isDone,
  onToggleDone,
  onNext,
}: {
  stop: KesifStop;
  isDone: boolean;
  onToggleDone: () => void;
  onNext: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stop.discoverBlocks.map((block, idx) => (
          <div
            key={block.title}
            className={`rounded-2xl border ${stop.borderClass} ${stop.softBgClass} dark:bg-slate-900/60 p-5 space-y-2`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold text-white tabular-nums shrink-0 ${stop.badgeBgClass}`}
              >
                {idx + 1}
              </span>
              <div>
                <h3 className={`text-base font-extrabold ${stop.textClass} dark:text-white`}>
                  {block.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {block.subtitle}
                </p>
              </div>
            </div>
            <ul className="space-y-1.5 pt-1">
              {block.lines.map((line) => (
                <li
                  key={line}
                  className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          {stop.wordBoxTitle}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stop.wordBox.map((item) => (
            <div
              key={item.term}
              className={`rounded-2xl border ${stop.borderClass} bg-white dark:bg-slate-900/50 p-3.5 text-center`}
            >
              <div className={`text-sm font-extrabold ${stop.textClass} dark:text-white`}>
                {item.term}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">{item.meaning}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/80">
        <button
          type="button"
          onClick={onToggleDone}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition ${
            isDone
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'bg-amber-500 hover:bg-amber-600 text-white'
          }`}
        >
          {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Star className="w-4 h-4" />}
          {isDone ? 'Keşfet Yıldızı Alındı' : 'Okudum, Yıldızı Al'}
        </button>

        <button
          type="button"
          onClick={onNext}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${stop.badgeBgClass} hover:opacity-95`}
        >
          Renklendir&apos;e Geç
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   2 · RENKLENDİR (14 Interactive Variants)
   ============================================================================ */

function ColorizeSection({
  stop,
  isEnglish,
  isDone,
  onComplete,
  onNext,
}: {
  stop: KesifStop;
  isEnglish: boolean;
  isDone: boolean;
  onComplete: () => void;
  onNext: () => void;
}) {
  const data = stop.colorize;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {data.instruction}
        </p>
        {isDone && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Tamamlandı
          </span>
        )}
      </div>

      {data.kind === 'pixel-grid' && (
        <PixelGridActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'picture-label' && (
        <PictureLabelActivity
          data={data}
          stop={stop}
          isEnglish={isEnglish}
          onComplete={onComplete}
        />
      )}
      {data.kind === 'bar-pie' && (
        <BarPieActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'spinner-bag' && (
        <SpinnerBagActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'number-lines' && (
        <NumberLinesActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'triangle-elements' && (
        <TriangleElementsActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'congruence-grid' && (
        <CongruenceGridActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'coordinate-reflect' && (
        <CoordinateReflectActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'solid-net' && (
        <SolidNetActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'card-classify' && (
        <CardClassifyActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'paragraph-highlight' && (
        <ParagraphHighlightActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'train-wagons' && (
        <TrainWagonsActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'punctuation-fill' && (
        <PunctuationFillActivity data={data} stop={stop} onComplete={onComplete} />
      )}
      {data.kind === 'logic-houses' && (
        <LogicHousesActivity data={data} stop={stop} onComplete={onComplete} />
      )}

      <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-700/80">
        <button
          type="button"
          onClick={onNext}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${stop.badgeBgClass} hover:opacity-95`}
        >
          İnşa Et&apos;e Geç
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function ActionBar({
  onCheck,
  onShow,
  onReset,
  badgeClass,
  feedback,
}: {
  onCheck: () => void;
  onShow: () => void;
  onReset: () => void;
  badgeClass: string;
  feedback: { ok: boolean; text: string } | null;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <button
        type="button"
        onClick={onCheck}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${badgeClass} hover:opacity-95`}
      >
        <Check className="w-4 h-4" />
        Kontrol Et
      </button>
      <button
        type="button"
        onClick={onShow}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
      >
        <Eye className="w-4 h-4" />
        Cevapları Göster
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
      >
        <RotateCcw className="w-4 h-4" />
        Sıfırla
      </button>
      {feedback && (
        <span
          className={`inline-flex items-center gap-1.5 text-sm font-bold ${
            feedback.ok
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          {feedback.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
          {feedback.text}
        </span>
      )}
    </div>
  );
}

/* 1. Pixel Grid */
function PixelGridActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'pixel-grid' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState(data.legend[0]?.code ?? '');
  const [cells, setCells] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const legendMap = useMemo(() => {
    const m = new Map(data.legend.map((l) => [l.code, l]));
    return m;
  }, [data.legend]);

  const paintCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    setCells((prev) => ({
      ...prev,
      [key]: prev[key] === brush ? '' : brush,
    }));
    setChecked(false);
    setFeedback(null);
  };

  const handleCheck = () => {
    let correct = 0;
    let total = 0;
    data.rows.forEach((row, r) =>
      row.forEach((cell, c) => {
        total += 1;
        if ((cells[`${r}-${c}`] ?? '') === cell.answer) correct += 1;
      })
    );
    setChecked(true);
    const allOk = correct === total;
    if (allOk) {
      onComplete();
      setFeedback({ ok: true, text: `Harika! Gizli resim: ${data.hiddenImageName}` });
    } else {
      setFeedback({
        ok: false,
        text: `${correct}/${total} hücre doğru. Kalanları kontrol et.`,
      });
    }
  };

  const handleShow = () => {
    const next: Record<string, string> = {};
    data.rows.forEach((row, r) =>
      row.forEach((cell, c) => {
        next[`${r}-${c}`] = cell.answer;
      })
    );
    setCells(next);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: `Gizli resim: ${data.hiddenImageName}` });
  };

  const handleReset = () => {
    setCells({});
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
          Fırça:
        </span>
        {data.legend.map((opt) => {
          const active = brush === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setBrush(opt.code)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition ${
                active
                  ? 'border-slate-900 dark:border-white ring-2 ring-slate-900/20 dark:ring-white/30 bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <span className={`w-4 h-4 rounded-md border border-slate-300 dark:border-slate-600 ${opt.swatchClass}`} />
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="grid grid-cols-9 gap-1 min-w-[660px]">
          {data.rows.map((row, r) =>
            row.map((cell, c) => {
              const key = `${r}-${c}`;
              const chosen = cells[key];
              const opt = chosen ? legendMap.get(chosen) : undefined;
              const isWrong = checked && chosen !== cell.answer;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => paintCell(r, c)}
                  className={`min-h-[52px] px-1 py-1.5 rounded-lg border text-[11px] font-bold leading-tight text-center transition ${
                    opt
                      ? `${opt.cellClass} ${opt.textClass ?? 'text-slate-900'}`
                      : 'bg-white dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                  } ${isWrong ? 'ring-2 ring-rose-500 border-rose-500' : ''}`}
                >
                  {cell.expr}
                </button>
              );
            })
          )}
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 2. Picture Label (İngilizce) */
function PictureLabelActivity({
  data,
  stop,
  isEnglish,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'picture-label' }>;
  stop: KesifStop;
  isEnglish: boolean;
  onComplete: () => void;
}) {
  const [labels, setLabels] = useState<Record<number, string>>({});
  const [colored, setColored] = useState(false);
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCheck = () => {
    let correct = 0;
    data.items.forEach((item) => {
      if (norm(labels[item.id] ?? '', isEnglish) === norm(item.answer, isEnglish)) {
        correct += 1;
      }
    });
    setChecked(true);
    const allOk = correct === data.items.length;
    if (allOk) {
      setColored(true);
      onComplete();
      setFeedback({ ok: true, text: 'Tebrikler! Tüm görseller doğru ve renklendirildi.' });
    } else {
      setFeedback({ ok: false, text: `${correct}/${data.items.length} doğru. Tekrar dene.` });
    }
  };

  const handleShow = () => {
    const next: Record<number, string> = {};
    data.items.forEach((i) => {
      next[i.id] = i.answer;
    });
    setLabels(next);
    setColored(true);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Cevaplar gösterildi ve görseller renklendirildi.' });
  };

  const handleReset = () => {
    setLabels({});
    setColored(false);
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
        {data.colorGuide}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.items.map((item) => {
          const val = labels[item.id] ?? '';
          const ok = norm(val, isEnglish) === norm(item.answer, isEnglish);
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 bg-white dark:bg-slate-900/50 flex flex-col items-center gap-3 transition ${
                checked
                  ? ok
                    ? 'border-emerald-400 dark:border-emerald-600'
                    : 'border-rose-400 dark:border-rose-600'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="w-full flex items-center justify-between text-xs font-bold">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${stop.badgeBgClass}`}>
                  {item.id}
                </span>
                {item.colorLabel && (
                  <span className="text-slate-500 dark:text-slate-400">{item.colorLabel}</span>
                )}
              </div>
              <div className="w-28 h-28 flex items-center justify-center">
                <KesifPictureIcon
                  iconKey={item.iconKey}
                  filled={colored || (checked && ok)}
                  targetFill={item.targetFill}
                />
              </div>
              <select
                value={val}
                onChange={(e) => {
                  setLabels((prev) => ({ ...prev, [item.id]: e.target.value }));
                  setChecked(false);
                  setFeedback(null);
                }}
                aria-label={`Görsel ${item.id} etiketi`}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm font-semibold"
              >
                <option value="">Seçiniz...</option>
                {data.wordBox.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 3. Bar + Pie (Matematik Durak 4) */
function BarPieActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'bar-pie' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [barHeights, setBarHeights] = useState<Record<string, number>>({});
  const [sectorPick, setSectorPick] = useState<Record<number, string>>({});
  const [pct, setPct] = useState('');
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const orderedBySector = useMemo(
    () => [...data.rows].sort((a, b) => a.sectorId - b.sectorId),
    [data.rows]
  );

  const rowByLabel = useMemo(() => new Map(data.rows.map((r) => [r.label, r])), [data.rows]);

  const pieSlices = useMemo(() => {
    let cursor = 0;
    return orderedBySector.map((row) => {
      const start = cursor;
      const end = cursor + row.angle;
      cursor = end;
      const mid = start + row.angle / 2;
      const labelPos = polarToCartesian(110, 110, 62, mid);
      return { row, start, end, labelPos };
    });
  }, [orderedBySector]);

  const handleCheck = () => {
    const barsOk = data.rows.every((r) => (barHeights[r.label] ?? 0) === r.value);
    const sectorsOk = data.rows.every((r) => sectorPick[r.sectorId] === r.label);
    const pctOk = normMath(pct) === normMath(data.percentAnswer);
    setChecked(true);
    if (barsOk && sectorsOk && pctOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Sütun grafiği, daire dilimleri ve yüzde doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${barsOk ? 'Sütunlar ✓' : 'Sütunları kontrol et'} · ${sectorsOk ? 'Dilimler ✓' : 'Dilimleri kontrol et'} · ${pctOk ? 'Yüzde ✓' : 'Yüzdeyi kontrol et'}`,
      });
    }
  };

  const handleShow = () => {
    const nextBars: Record<string, number> = {};
    const nextSectors: Record<number, string> = {};
    data.rows.forEach((r) => {
      nextBars[r.label] = r.value;
      nextSectors[r.sectorId] = r.label;
    });
    setBarHeights(nextBars);
    setSectorPick(nextSectors);
    setPct(data.percentAnswer);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setBarHeights({});
    setSectorPick({});
    setPct('');
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Table + Interactive Bar Chart */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {data.rows.map((r) => (
              <div key={r.label} className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-100">
                  <span className={`w-3 h-3 rounded-full ${r.swatchClass}`} />
                  {r.label}
                </span>
                <span className="tabular-nums text-slate-600 dark:text-slate-300">{r.value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Her sporun sütun yüksekliğini ayarla (0 – 10):
            </p>
            <div className="grid grid-cols-4 gap-3 pt-2">
              {data.rows.map((r) => {
                const h = barHeights[r.label] ?? 0;
                return (
                  <div key={r.label} className="flex flex-col items-center gap-2">
                    <div className="w-full h-40 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col-reverse p-1 gap-0.5">
                      {Array.from({ length: 10 }, (_, idx) => {
                        const level = idx + 1;
                        const active = level <= h;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => {
                              setBarHeights((prev) => ({
                                ...prev,
                                [r.label]: prev[r.label] === level ? level - 1 : level,
                              }));
                              setChecked(false);
                              setFeedback(null);
                            }}
                            aria-label={`${r.label} ${level}`}
                            className={`flex-1 w-full rounded-sm transition ${
                              active ? r.swatchClass : 'bg-transparent hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                      {r.label}: {h}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pie Chart + Sector Matching */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <svg viewBox="0 0 220 220" className="w-48 h-48 shrink-0">
              {pieSlices.map(({ row, start, end, labelPos }) => {
                const pickedLabel = sectorPick[row.sectorId];
                const pickedRow = pickedLabel ? rowByLabel.get(pickedLabel) : undefined;
                return (
                  <g key={row.sectorId}>
                    <path
                      d={describeSlice(110, 110, 95, start, end)}
                      fill={pickedRow ? pickedRow.fillHex : '#e2e8f0'}
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                    <circle cx={labelPos.x} cy={labelPos.y} r="13" fill="#0f172a" />
                    <text
                      x={labelPos.x}
                      y={labelPos.y + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {row.sectorId}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="w-full space-y-2">
              {orderedBySector.map((row) => (
                <div key={row.sectorId} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {row.sectorId}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 w-10 tabular-nums">
                    {row.angle}°
                  </span>
                  <select
                    value={sectorPick[row.sectorId] ?? ''}
                    onChange={(e) => {
                      setSectorPick((prev) => ({ ...prev, [row.sectorId]: e.target.value }));
                      setChecked(false);
                      setFeedback(null);
                    }}
                    className={`flex-1 rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1.5 text-sm font-semibold ${
                      checked
                        ? sectorPick[row.sectorId] === row.label
                          ? 'border-emerald-500'
                          : 'border-rose-500'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    <option value="">Spor seç...</option>
                    {data.rows.map((opt) => (
                      <option key={opt.label} value={opt.label}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/70">
            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {data.percentQuestion}
            </span>
            <input
              type="text"
              value={pct}
              onChange={(e) => {
                setPct(e.target.value);
                setChecked(false);
                setFeedback(null);
              }}
              placeholder="Örn: %37,5"
              className="w-32 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1.5 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 4. Spinner + Bag (Matematik Durak 5) */
function SpinnerBagActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'spinner-bag' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [spinnerBrush, setSpinnerBrush] = useState(data.spinnerCounts[0]?.key ?? '');
  const [bagBrush, setBagBrush] = useState(data.bagCounts[0]?.key ?? '');
  const [slices, setSlices] = useState<string[]>(() => Array(data.spinnerSlices).fill(''));
  const [balls, setBalls] = useState<string[]>(() => Array(data.bagTotal).fill(''));
  const [spinAns, setSpinAns] = useState('');
  const [bagAns, setBagAns] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const spinnerHex = useMemo(
    () => new Map(data.spinnerCounts.map((c) => [c.key, c.fillHex])),
    [data.spinnerCounts]
  );
  const bagHex = useMemo(
    () => new Map(data.bagCounts.map((c) => [c.key, c.fillHex])),
    [data.bagCounts]
  );

  const ballPositions = [
    [60, 56], [100, 56], [140, 56],
    [42, 92], [80, 92], [120, 92], [158, 92],
    [60, 128], [100, 128], [140, 128],
    [80, 162], [120, 162],
  ];

  const handleCheck = () => {
    const spinOk = data.spinnerCounts.every(
      (c) => slices.filter((s) => s === c.key).length === c.count
    );
    const bagOk = data.bagCounts.every(
      (c) => balls.filter((b) => b === c.key).length === c.count
    );
    const q1Ok = normMath(spinAns) === normMath(data.spinnerAnswer) || normMath(spinAns) === '2/8';
    const q2Ok = normMath(bagAns) === normMath(data.bagAnswer) || normMath(bagAns) === '2/12';

    if (spinOk && bagOk && q1Ok && q2Ok) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Çark, torba ve olasılık cevapları doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${spinOk ? 'Çark ✓' : 'Çark sayıları eksik/hatalı'} · ${bagOk ? 'Torba ✓' : 'Torba sayıları eksik/hatalı'} · ${q1Ok && q2Ok ? 'Sorular ✓' : 'Olasılık kesirlerini kontrol et'}`,
      });
    }
  };

  const handleShow = () => {
    const nextSlices: string[] = [];
    data.spinnerCounts.forEach((c) => {
      for (let i = 0; i < c.count; i += 1) nextSlices.push(c.key);
    });
    const nextBalls: string[] = [];
    data.bagCounts.forEach((c) => {
      for (let i = 0; i < c.count; i += 1) nextBalls.push(c.key);
    });
    setSlices(nextSlices);
    setBalls(nextBalls);
    setSpinAns(data.spinnerAnswer);
    setBagAns(data.bagAnswer);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setSlices(Array(data.spinnerSlices).fill(''));
    setBalls(Array(data.bagTotal).fill(''));
    setSpinAns('');
    setBagAns('');
    setFeedback(null);
  };

  const sliceAngle = 360 / data.spinnerSlices;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Spinner */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">a) Çark</h4>
            <div className="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
              {data.spinnerClues.map((cl) => (
                <span key={cl} className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">
                  {cl}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.spinnerCounts.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setSpinnerBrush(c.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                  spinnerBrush === c.key
                    ? 'border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-700'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${c.swatchClass}`} />
                {c.label} ({slices.filter((s) => s === c.key).length})
              </button>
            ))}
          </div>
          <div className="flex justify-center">
            <svg viewBox="0 0 220 220" className="w-52 h-52 cursor-pointer">
              {slices.map((val, i) => (
                <path
                  key={i}
                  d={describeSlice(110, 110, 96, i * sliceAngle, (i + 1) * sliceAngle)}
                  fill={val ? spinnerHex.get(val) ?? '#e2e8f0' : '#f1f5f9'}
                  stroke="#1e293b"
                  strokeWidth="2"
                  onClick={() => {
                    setSlices((prev) => {
                      const next = [...prev];
                      next[i] = next[i] === spinnerBrush ? '' : spinnerBrush;
                      return next;
                    });
                    setFeedback(null);
                  }}
                />
              ))}
              <circle cx="110" cy="110" r="6" fill="#0f172a" />
            </svg>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {data.spinnerQuestion}
            </span>
            <input
              type="text"
              value={spinAns}
              onChange={(e) => setSpinAns(e.target.value)}
              placeholder="Örn: 1/4"
              className="w-24 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1 text-sm font-semibold"
            />
          </div>
        </div>

        {/* Bag */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
              b) Torba ({data.bagTotal} top)
            </h4>
            <div className="flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
              {data.bagClues.map((cl) => (
                <span key={cl} className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">
                  {cl}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.bagCounts.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setBagBrush(c.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                  bagBrush === c.key
                    ? 'border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-700'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full ${c.swatchClass}`} />
                {c.label} ({balls.filter((b) => b === c.key).length})
              </button>
            ))}
          </div>
          <div className="flex justify-center">
            <svg viewBox="0 0 200 190" className="w-52 h-48 cursor-pointer">
              <rect x="65" y="10" width="70" height="16" rx="6" fill="#d6c6b2" stroke="#1e293b" strokeWidth="2" />
              <path
                d="M 45 26 Q 10 95 28 176 L 172 176 Q 190 95 155 26 Z"
                fill="#fef3e2"
                stroke="#1e293b"
                strokeWidth="2.5"
              />
              {ballPositions.slice(0, data.bagTotal).map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="14"
                  fill={balls[i] ? bagHex.get(balls[i]) ?? '#fff' : '#ffffff'}
                  stroke="#1e293b"
                  strokeWidth="2"
                  onClick={() => {
                    setBalls((prev) => {
                      const next = [...prev];
                      next[i] = next[i] === bagBrush ? '' : bagBrush;
                      return next;
                    });
                    setFeedback(null);
                  }}
                />
              ))}
            </svg>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {data.bagQuestion}
            </span>
            <input
              type="text"
              value={bagAns}
              onChange={(e) => setBagAns(e.target.value)}
              placeholder="Örn: 1/6"
              className="w-24 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 5. Number Lines (Matematik Durak 8) */
function NumberLinesActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'number-lines' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const summaryOptions = useMemo(() => uniqueStrings(data.items.map((i) => i.summary)), [data.items]);

  const toX = (n: number) => 20 + ((n + 5) / 10) * 280;

  const handleCheck = () => {
    let ok = 0;
    const nextReveal: Record<number, boolean> = {};
    data.items.forEach((item) => {
      if ((picked[item.id] ?? '') === item.summary) {
        ok += 1;
        nextReveal[item.id] = true;
      }
    });
    setRevealed((prev) => ({ ...prev, ...nextReveal }));
    if (ok === data.items.length) {
      onComplete();
      setFeedback({ ok: true, text: 'Mükemmel! Tüm sayı doğrusunu doğru eşleştirdin.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${data.items.length} doğru. Seçimlerini gözden geçir.` });
    }
  };

  const handleShow = () => {
    const nextPick: Record<number, string> = {};
    const nextRev: Record<number, boolean> = {};
    data.items.forEach((i) => {
      nextPick[i.id] = i.summary;
      nextRev[i.id] = true;
    });
    setPicked(nextPick);
    setRevealed(nextRev);
    onComplete();
    setFeedback({ ok: true, text: 'Çözümler sayı doğrusu üzerinde gösterildi.' });
  };

  const handleReset = () => {
    setPicked({});
    setRevealed({});
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {data.items.map((item) => {
          const isShown = Boolean(revealed[item.id]);
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center"
            >
              <div className="lg:col-span-2 flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${stop.badgeBgClass}`}>
                  {item.id}
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">{item.expr}</span>
              </div>

              <div className="lg:col-span-6 overflow-x-auto">
                <svg viewBox="0 0 320 46" className="w-full min-w-[260px] h-11">
                  <line x1="12" y1="22" x2="308" y2="22" stroke="#64748b" strokeWidth="2" />
                  <polygon points="10,22 18,17 18,27" fill="#64748b" />
                  <polygon points="310,22 302,17 302,27" fill="#64748b" />
                  {Array.from({ length: 11 }, (_, idx) => {
                    const n = idx - 5;
                    const x = toX(n);
                    return (
                      <g key={n}>
                        <line x1={x} y1="17" x2={x} y2="27" stroke="#64748b" strokeWidth="1.5" />
                        <text x={x} y="41" textAnchor="middle" fontSize="10" fill="#64748b">
                          {n}
                        </text>
                      </g>
                    );
                  })}
                  {isShown && (
                    <>
                      {item.direction === 'right' && (
                        <line x1={toX(item.boundary)} y1="22" x2="304" y2="22" stroke="#16a34a" strokeWidth="5" />
                      )}
                      {item.direction === 'left' && (
                        <line x1="16" y1="22" x2={toX(item.boundary)} y2="22" stroke="#16a34a" strokeWidth="5" />
                      )}
                      {item.direction === 'between' && item.boundary2 !== undefined && (
                        <line
                          x1={toX(item.boundary)}
                          y1="22"
                          x2={toX(item.boundary2)}
                          y2="22"
                          stroke="#16a34a"
                          strokeWidth="5"
                        />
                      )}
                      <circle
                        cx={toX(item.boundary)}
                        cy="22"
                        r="5.5"
                        fill={item.inclusive ? '#16a34a' : '#ffffff'}
                        stroke="#16a34a"
                        strokeWidth="2.5"
                      />
                      {item.direction === 'between' && item.boundary2 !== undefined && (
                        <circle
                          cx={toX(item.boundary2)}
                          cy="22"
                          r="5.5"
                          fill={item.inclusive2 ? '#16a34a' : '#ffffff'}
                          stroke="#16a34a"
                          strokeWidth="2.5"
                        />
                      )}
                    </>
                  )}
                </svg>
              </div>

              <div className="lg:col-span-4">
                <select
                  value={picked[item.id] ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPicked((prev) => ({ ...prev, [item.id]: val }));
                    setRevealed((prev) => ({ ...prev, [item.id]: false }));
                    setFeedback(null);
                  }}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-xs font-semibold"
                >
                  <option value="">Çözüm gösterimini seç...</option>
                  {summaryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 6. Triangle Elements (Matematik Durak 9) */
function TriangleElementsActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'triangle-elements' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [hyp, setHyp] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const colorMap = useMemo(() => new Map(data.options.map((o) => [o.code, o.strokeHex])), [data.options]);

  const handleCheck = () => {
    const allItems = data.items.every((i) => picks[i.id] === i.answer);
    const hypOk = normMath(hyp).replace('cm', '') === normMath(data.hypotenuseAnswer).replace('cm', '');
    if (allItems && hypOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Üçgen elemanları ve hipotenüs doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${allItems ? 'Elemanlar ✓' : 'Eleman seçimlerini kontrol et'} · ${hypOk ? 'Hipotenüs ✓' : 'Hipotenüsü kontrol et'}`,
      });
    }
  };

  const handleShow = () => {
    const next: Record<number, string> = {};
    data.items.forEach((i) => {
      next[i.id] = i.answer;
    });
    setPicks(next);
    setHyp(data.hypotenuseAnswer);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setPicks({});
    setHyp('');
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {data.options.map((opt) => (
          <span
            key={opt.code}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <span className={`w-3.5 h-3.5 rounded-full ${opt.swatchClass}`} />
            {opt.label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 flex justify-center">
          <svg viewBox="0 0 380 190" className="w-full max-w-md h-auto">
            {/* Triangle ABC */}
            <polygon points="105,18 22,165 188,165" fill="none" stroke="#334155" strokeWidth="2.5" />
            {/* 1: Kenarortay (A to midpoint of BC=105,165) */}
            <line x1="105" y1="18" x2="105" y2="165" stroke={colorMap.get(picks[1] ?? '') ?? '#64748b'} strokeWidth={picks[1] ? 4.5 : 2} />
            <circle cx="117" cy="84" r="10" fill="#1e293b" />
            <text x="117" y="88" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">1</text>
            {/* 2: Açıortay from B */}
            <line x1="22" y1="165" x2="152" y2="102" stroke={colorMap.get(picks[2] ?? '') ?? '#64748b'} strokeWidth={picks[2] ? 4.5 : 2} />
            <circle cx="88" cy="119" r="10" fill="#1e293b" />
            <text x="88" y="123" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">2</text>
            {/* 3: Yükseklik from C to AB */}
            <line x1="188" y1="165" x2="54" y2="109" stroke={colorMap.get(picks[3] ?? '') ?? '#64748b'} strokeWidth={picks[3] ? 4.5 : 2} />
            <circle cx="143" cy="134" r="10" fill="#1e293b" />
            <text x="143" y="138" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">3</text>
            <text x="105" y="13" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">A</text>
            <text x="12" y="170" fontSize="12" fontWeight="700" fill="#334155">B</text>
            <text x="194" y="170" fontSize="12" fontWeight="700" fill="#334155">C</text>

            {/* Right Triangle 6-8-10 */}
            <polygon points="240,70 240,165 356,165" fill="none" stroke="#334155" strokeWidth="2" />
            <rect x="240" y="153" width="12" height="12" fill="none" stroke="#334155" strokeWidth="1.5" />
            {/* 4: Hipotenüs */}
            <line x1="240" y1="70" x2="356" y2="165" stroke={colorMap.get(picks[4] ?? '') ?? '#64748b'} strokeWidth={picks[4] ? 5 : 2.5} />
            <circle cx="310" cy="105" r="10" fill="#1e293b" />
            <text x="310" y="109" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">4</text>
            {/* 5: Dik kenar (8 cm) */}
            <line x1="240" y1="165" x2="356" y2="165" stroke={colorMap.get(picks[5] ?? '') ?? '#64748b'} strokeWidth={picks[5] ? 5 : 2.5} />
            <circle cx="298" cy="150" r="10" fill="#1e293b" />
            <text x="298" y="154" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">5</text>
            <text x="215" y="122" fontSize="11" fill="#334155" fontWeight="600">6 cm</text>
            <text x="298" y="182" textAnchor="middle" fontSize="11" fill="#334155" fontWeight="600">8 cm</text>
          </svg>
        </div>

        <div className="space-y-2.5">
          {data.items.map((item) => (
            <div key={item.id} className="flex items-center gap-2.5">
              <span className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${stop.badgeBgClass}`}>
                {item.id}
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex-1">
                {item.label}
              </span>
              <select
                value={picks[item.id] ?? ''}
                onChange={(e) => {
                  setPicks((prev) => ({ ...prev, [item.id]: e.target.value }));
                  setFeedback(null);
                }}
                className="w-40 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1.5 text-sm font-semibold"
              >
                <option value="">Seç...</option>
                {data.options.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
          <div className="flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-700/70">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {data.hypotenuseQuestion}
            </span>
            <input
              type="text"
              value={hyp}
              onChange={(e) => setHyp(e.target.value)}
              placeholder="Örn: 10 cm"
              className="w-28 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1.5 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 7. Congruence Grid (Matematik Durak 10) */
function CongruenceGridActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'congruence-grid' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState<'congruent' | 'similar' | 'none'>('congruent');
  const [painted, setPainted] = useState<Record<number, 'congruent' | 'similar' | 'none'>>({});
  const [ratio, setRatio] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const shapeFill = (id: number) => {
    const r = painted[id];
    if (r === 'congruent') return '#93c5fd';
    if (r === 'similar') return '#fde047';
    return '#f8fafc';
  };

  const paint = (id: number) => {
    setPainted((prev) => ({ ...prev, [id]: prev[id] === brush ? 'none' : brush }));
    setFeedback(null);
  };

  const handleCheck = () => {
    const shapesOk = data.shapes.every((s) => (painted[s.id] ?? 'none') === s.role);
    const ratioOk = normMath(ratio) === normMath(data.ratio);
    if (shapesOk && ratioOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Eş şekiller, benzer şekiller ve oran doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${shapesOk ? 'Şekiller ✓' : 'Şekillerin boyasını kontrol et'} · ${ratioOk ? 'Oran ✓' : 'Oranı kontrol et (küçük ÷ büyük)'}`,
      });
    }
  };

  const handleShow = () => {
    const next: Record<number, 'congruent' | 'similar' | 'none'> = {};
    data.shapes.forEach((s) => {
      next[s.id] = s.role;
    });
    setPainted(next);
    setRatio(data.ratio);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setPainted({});
    setRatio('');
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setBrush('congruent')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
            brush === 'congruent'
              ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-200'
              : 'border-slate-200 dark:border-slate-700'
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-full bg-blue-500" />
          Eş Şekiller (Mavi)
        </button>
        <button
          type="button"
          onClick={() => setBrush('similar')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
            brush === 'similar'
              ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
              : 'border-slate-200 dark:border-slate-700'
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
          Benzer Şekiller (Sarı)
        </button>
        <button
          type="button"
          onClick={() => setBrush('none')}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
            brush === 'none'
              ? 'border-slate-900 dark:border-white bg-slate-100 dark:bg-slate-700'
              : 'border-slate-200 dark:border-slate-700'
          }`}
        >
          Silgi
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-3 overflow-x-auto">
        <svg viewBox="0 0 540 220" className="w-full min-w-[460px] h-auto cursor-pointer">
          {/* Grid */}
          {Array.from({ length: 28 }, (_, i) => (
            <line key={`v-${i}`} x1={i * 20} y1="0" x2={i * 20} y2="220" stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 20} x2="540" y2={i * 20} stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {/* 1: Right triangle 3x2 */}
          <g onClick={() => paint(1)}>
            <polygon points="20,40 20,80 80,80" fill={shapeFill(1)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="20" cy="30" r="9" fill="#991b1b" />
            <text x="20" y="34" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">1</text>
          </g>
          {/* 2: Rect 1x2 */}
          <g onClick={() => paint(2)}>
            <rect x="140" y="40" width="20" height="40" fill={shapeFill(2)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="140" cy="30" r="9" fill="#991b1b" />
            <text x="140" y="34" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">2</text>
          </g>
          {/* 3: Right triangle 2x3 (congruent to 1) */}
          <g onClick={() => paint(3)}>
            <polygon points="220,40 220,100 260,100" fill={shapeFill(3)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="220" cy="30" r="9" fill="#991b1b" />
            <text x="220" y="34" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">3</text>
          </g>
          {/* 4: Rect 3x2 */}
          <g onClick={() => paint(4)}>
            <rect x="320" y="40" width="60" height="40" fill={shapeFill(4)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="320" cy="30" r="9" fill="#991b1b" />
            <text x="320" y="34" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">4</text>
          </g>
          {/* 5: Rect 2x4 (similar to 2) */}
          <g onClick={() => paint(5)}>
            <rect x="440" y="40" width="40" height="80" fill={shapeFill(5)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="440" cy="30" r="9" fill="#991b1b" />
            <text x="440" y="34" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">5</text>
          </g>
          {/* 6: Parallelogram */}
          <g onClick={() => paint(6)}>
            <polygon points="80,140 140,140 120,180 60,180" fill={shapeFill(6)} stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="60" cy="130" r="9" fill="#991b1b" />
            <text x="60" y="134" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">6</text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        {data.shapes.map((s) => (
          <span key={s.id} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">
            {s.id}: {s.dims}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-slate-900 dark:text-white">
          Benzerlik oranı (küçük ÷ büyük):
        </span>
        <input
          type="text"
          value={ratio}
          onChange={(e) => setRatio(e.target.value)}
          placeholder="Örn: 1/2"
          className="w-28 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-1.5 text-sm font-semibold"
        />
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 8. Coordinate Reflection (Matematik Durak 11) */
function CoordinateReflectActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'coordinate-reflect' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const cx = 175;
  const cy = 175;
  const step = 22;
  const pt = (p: [number, number]) => `${cx + p[0] * step},${cy - p[1] * step}`;
  const poly = (pts: { A: [number, number]; B: [number, number]; C: [number, number] }) =>
    `${pt(pts.A)} ${pt(pts.B)} ${pt(pts.C)}`;

  const normCoord = (v: string) => v.trim().replace(/\s+/g, '').replace(/[()]/g, '');

  const handleCheck = () => {
    let ok = 0;
    const total = data.transforms.length * 3;
    const nextVis: Record<string, boolean> = {};
    data.transforms.forEach((tr) => {
      let trOk = true;
      (['A', 'B', 'C'] as const).forEach((vertex) => {
        const expected = `${tr.points[vertex][0]},${tr.points[vertex][1]}`;
        if (normCoord(inputs[`${tr.key}-${vertex}`] ?? '') === expected) {
          ok += 1;
        } else {
          trOk = false;
        }
      });
      if (trOk) nextVis[tr.key] = true;
    });
    setVisible((prev) => ({ ...prev, ...nextVis }));
    if (ok === total) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Tüm yansıma koordinatları doğru.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${total} köşe doğru. Örn: -5, -1` });
    }
  };

  const handleShow = () => {
    const nextInputs: Record<string, string> = {};
    const nextVis: Record<string, boolean> = {};
    data.transforms.forEach((tr) => {
      nextVis[tr.key] = true;
      (['A', 'B', 'C'] as const).forEach((v) => {
        nextInputs[`${tr.key}-${v}`] = `${tr.points[v][0]}, ${tr.points[v][1]}`;
      });
    });
    setInputs(nextInputs);
    setVisible(nextVis);
    onComplete();
    setFeedback({ ok: true, text: 'Tüm görüntüler koordinat düzleminde çizildi.' });
  };

  const handleReset = () => {
    setInputs({});
    setVisible({});
    setFeedback(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-3 flex justify-center">
        <svg viewBox="0 0 350 350" className="w-full max-w-[340px] h-auto">
          {Array.from({ length: 15 }, (_, i) => {
            const k = i - 7;
            const pos = cx + k * step;
            return (
              <g key={k}>
                <line x1={pos} y1={cy - 7 * step} x2={pos} y2={cy + 7 * step} stroke="#e2e8f0" strokeWidth="1" />
                <line x1={cx - 7 * step} y1={pos} x2={cx + 7 * step} y2={pos} stroke="#e2e8f0" strokeWidth="1" />
              </g>
            );
          })}
          <line x1={cx - 7.3 * step} y1={cy} x2={cx + 7.3 * step} y2={cy} stroke="#0f172a" strokeWidth="2" />
          <line x1={cx} y1={cy - 7.3 * step} x2={cx} y2={cy + 7.3 * step} stroke="#0f172a" strokeWidth="2" />
          <text x={cx + 7.2 * step} y={cy - 6} fontSize="11" fontWeight="700" fill="#0f172a">x</text>
          <text x={cx + 6} y={cy - 7 * step} fontSize="11" fontWeight="700" fill="#0f172a">y</text>

          {/* Base Triangle */}
          <polygon points={poly(data.basePoints)} fill="#c084fc" fillOpacity="0.45" stroke="#6b21a8" strokeWidth="2.5" />
          {(['A', 'B', 'C'] as const).map((v) => (
            <text
              key={v}
              x={cx + data.basePoints[v][0] * step - 8}
              y={cy - data.basePoints[v][1] * step - 4}
              fontSize="11"
              fontWeight="700"
              fill="#581c87"
            >
              {v}
            </text>
          ))}

          {data.transforms.map(
            (tr) =>
              visible[tr.key] && (
                <polygon
                  key={tr.key}
                  points={poly(tr.points)}
                  fill={tr.fillHex}
                  fillOpacity="0.4"
                  stroke={tr.strokeHex}
                  strokeWidth="2.5"
                />
              )
          )}
        </svg>
      </div>

      <div className="space-y-4">
        {data.transforms.map((tr) => (
          <div key={tr.key} className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <span className={`w-3.5 h-3.5 rounded-full ${tr.swatchClass}`} />
                {tr.label}
              </span>
              <button
                type="button"
                onClick={() => setVisible((prev) => ({ ...prev, [tr.key]: !prev[tr.key] }))}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
              >
                {visible[tr.key] ? 'Gizle' : 'Çiz'}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['A', 'B', 'C'] as const).map((v) => (
                <label key={v} className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                  {v}&apos;
                  <input
                    type="text"
                    value={inputs[`${tr.key}-${v}`] ?? ''}
                    onChange={(e) => {
                      setInputs((prev) => ({ ...prev, [`${tr.key}-${v}`]: e.target.value }));
                      setFeedback(null);
                    }}
                    placeholder="x, y"
                    className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs font-semibold"
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
        <ActionBar
          onCheck={handleCheck}
          onShow={handleShow}
          onReset={handleReset}
          badgeClass={stop.badgeBgClass}
          feedback={feedback}
        />
      </div>
    </div>
  );
}

/* 9. Solid Net (Matematik Durak 12) */
function SolidNetActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'solid-net' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [partPicks, setPartPicks] = useState<Record<number, string>>({});
  const [netPicks, setNetPicks] = useState<Record<string, 'taban' | 'yanal' | ''>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const netFill = (id: 'top' | 'middle' | 'bottom') => {
    const val = netPicks[id];
    if (val === 'taban') return '#fca5a5';
    if (val === 'yanal') return '#93c5fd';
    return '#f8fafc';
  };

  const toggleNet = (id: 'top' | 'middle' | 'bottom') => {
    setNetPicks((prev) => {
      const cur = prev[id] ?? '';
      const next: 'taban' | 'yanal' | '' = cur === '' ? 'taban' : cur === 'taban' ? 'yanal' : '';
      return { ...prev, [id]: next };
    });
    setFeedback(null);
  };

  const handleCheck = () => {
    const partsOk = data.parts.every((p) => partPicks[p.id] === p.answer);
    const netOk = data.netTargets.every((n) => netPicks[n.id] === n.answer);
    if (partsOk && netOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Silindir, koni ve açınım boyaması doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${partsOk ? 'Parçalar ✓' : '1–5 etiketlerini kontrol et'} · ${netOk ? 'Açınım ✓' : 'Açınımda tabanları kırmızı, yanal yüzü mavi yap'}`,
      });
    }
  };

  const handleShow = () => {
    const nextParts: Record<number, string> = {};
    data.parts.forEach((p) => {
      nextParts[p.id] = p.answer;
    });
    const nextNet: Record<string, 'taban' | 'yanal' | ''> = {};
    data.netTargets.forEach((n) => {
      nextNet[n.id] = n.answer;
    });
    setPartPicks(nextParts);
    setNetPicks(nextNet);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setPartPicks({});
    setNetPicks({});
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 flex flex-col items-center gap-3">
          <svg viewBox="0 0 360 170" className="w-full max-w-sm h-auto">
            {/* Cylinder */}
            <ellipse cx="85" cy="36" rx="45" ry="14" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="40" y1="36" x2="40" y2="128" stroke="#0f172a" strokeWidth="2.5" />
            <line x1="130" y1="36" x2="130" y2="128" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M 40 128 A 45 14 0 0 0 130 128" fill="none" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M 40 128 A 45 14 0 0 1 130 128" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="85" y1="36" x2="85" y2="128" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="85" cy="36" r="10" fill="#86198f" />
            <text x="85" y="40" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">1</text>
            <circle cx="108" cy="86" r="10" fill="#86198f" />
            <text x="108" y="90" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">2</text>
            <circle cx="72" cy="76" r="10" fill="#86198f" />
            <text x="72" y="80" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">3</text>

            {/* Cone */}
            <path d="M 270 22 L 222 128 A 48 13 0 0 0 318 128 Z" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2.5" />
            <path d="M 222 128 A 48 13 0 0 1 318 128" fill="none" stroke="#0f172a" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="286" cy="24" r="10" fill="#86198f" />
            <text x="286" y="28" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">4</text>
            <circle cx="312" cy="82" r="10" fill="#86198f" />
            <text x="312" y="86" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">5</text>
          </svg>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.parts.map((p) => (
              <div key={p.id} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-fuchsia-800 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {p.id}
                </span>
                <select
                  value={partPicks[p.id] ?? ''}
                  onChange={(e) => {
                    setPartPicks((prev) => ({ ...prev, [p.id]: e.target.value }));
                    setFeedback(null);
                  }}
                  className="flex-1 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs font-semibold"
                >
                  <option value="">Seç...</option>
                  {data.partOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Cylinder Net */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-4 flex flex-col items-center gap-2">
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300 text-center">
            Silindirin açınımına tıklayarak boya: 1 tık Kırmızı (taban), 2 tık Mavi (yanal yüz)
          </p>
          <svg viewBox="0 0 260 220" className="w-56 h-48 cursor-pointer">
            <circle cx="130" cy="36" r="28" fill={netFill('top')} stroke="#0f172a" strokeWidth="2.5" onClick={() => toggleNet('top')} />
            <rect x="42" y="64" width="176" height="88" rx="4" fill={netFill('middle')} stroke="#0f172a" strokeWidth="2.5" onClick={() => toggleNet('middle')} />
            <circle cx="130" cy="180" r="28" fill={netFill('bottom')} stroke="#0f172a" strokeWidth="2.5" onClick={() => toggleNet('bottom')} />
          </svg>
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 10. Card Classify (Türkçe: Balık, Bulut, Yaprak, Kitap, Tabela, Balon, Trafik Işığı) */
function CardClassifyActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'card-classify' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState(data.categories[0]?.code ?? '');
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [extraPicks, setExtraPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const catMap = useMemo(() => new Map(data.categories.map((c) => [c.code, c])), [data.categories]);

  const handleCheck = () => {
    let ok = 0;
    let total = 0;
    data.items.forEach((item) => {
      total += 1;
      if (picks[item.id] === item.answer) ok += 1;
      if (item.extraAnswer) {
        total += 1;
        if (extraPicks[item.id] === item.extraAnswer) ok += 1;
      }
    });
    setChecked(true);
    if (ok === total) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Tüm kartları doğru sınıflandırdın.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${total} doğru. İşaretlenenleri kontrol et.` });
    }
  };

  const handleShow = () => {
    const next: Record<number, string> = {};
    const nextExtra: Record<number, string> = {};
    data.items.forEach((i) => {
      next[i.id] = i.answer;
      if (i.extraAnswer) nextExtra[i.id] = i.extraAnswer;
    });
    setPicks(next);
    setExtraPicks(nextExtra);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Cevaplar gösterildi.' });
  };

  const handleReset = () => {
    setPicks({});
    setExtraPicks({});
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
          Seçili Renk:
        </span>
        {data.categories.map((cat) => (
          <button
            key={cat.code}
            type="button"
            onClick={() => setBrush(cat.code)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition ${
              brush === cat.code
                ? 'border-slate-900 dark:border-white ring-2 ring-slate-900/20 bg-white dark:bg-slate-900 text-slate-900 dark:text-white'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded-full ${cat.swatchClass}`} />
            {cat.label}
          </button>
        ))}
      </div>

      {data.extraInstruction && (
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {data.extraInstruction}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.items.map((item) => {
          const chosen = picks[item.id];
          const cat = chosen ? catMap.get(chosen) : undefined;
          const isMainWrong = checked && chosen !== item.answer;
          const isExtraWrong = Boolean(
            checked && item.extraAnswer && extraPicks[item.id] !== item.extraAnswer
          );
          const cardShapeClass =
            data.visualType === 'cloud' || data.visualType === 'balloon'
              ? 'rounded-3xl'
              : data.visualType === 'leaf'
              ? 'rounded-tr-3xl rounded-bl-3xl rounded-tl-lg rounded-br-lg'
              : 'rounded-2xl';
          return (
            <div
              key={item.id}
              className={`border-2 p-4 transition flex flex-col gap-3 ${cardShapeClass} ${
                cat
                  ? `${cat.activeClass}`
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-800 dark:text-slate-100'
              } ${isMainWrong ? 'ring-2 ring-rose-500' : ''}`}
            >
              <button
                type="button"
                onClick={() => {
                  setPicks((prev) => ({
                    ...prev,
                    [item.id]: prev[item.id] === brush ? '' : brush,
                  }));
                  setChecked(false);
                  setFeedback(null);
                }}
                className="text-left flex items-start gap-3 w-full"
              >
                <span className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${stop.badgeBgClass}`}>
                  {item.id}
                </span>
                <div className="flex-1 space-y-1">
                  <div className="text-sm font-semibold leading-snug">{item.text}</div>
                  <div className="text-[11px] font-bold opacity-75">
                    {cat ? cat.label : 'Boyamak için tıkla'}
                  </div>
                </div>
                {data.visualType === 'traffic-light' && (
                  <div className="w-6 rounded-full bg-slate-800 p-1 flex flex-col gap-1 shrink-0">
                    <span className={`w-4 h-4 rounded-full ${chosen === 'bozuk' ? 'bg-red-500' : 'bg-slate-600'}`} />
                    <span className={`w-4 h-4 rounded-full ${chosen === 'dogru' ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                  </div>
                )}
              </button>

              {item.extraOptions && item.extraAnswer && (
                <div className={`flex items-center gap-2 pt-2 border-t border-black/10 dark:border-white/10 ${isExtraWrong ? 'text-rose-600' : ''}`}>
                  <span className="text-xs font-bold opacity-80">Nesne durumu:</span>
                  {item.extraOptions.map((eo) => (
                    <button
                      key={eo}
                      type="button"
                      onClick={() => {
                        setExtraPicks((prev) => ({ ...prev, [item.id]: eo }));
                        setChecked(false);
                        setFeedback(null);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition ${
                        extraPicks[item.id] === eo
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                          : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {eo}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 11. Paragraph Highlight (Türkçe Durak 3) */
function ParagraphHighlightActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'paragraph-highlight' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState(data.categories[0]?.code ?? '');
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [topic, setTopic] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const catMap = useMemo(() => new Map(data.categories.map((c) => [c.code, c])), [data.categories]);

  const handleCheck = () => {
    const ok = data.sentences.filter((s) => picks[s.id] === s.answer).length;
    setChecked(true);
    if (ok === data.sentences.length) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Ana fikir, yardımcı fikir ve akışı bozan cümle doğru.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${data.sentences.length} cümle doğru.` });
    }
  };

  const handleShow = () => {
    const next: Record<number, string> = {};
    data.sentences.forEach((s) => {
      next[s.id] = s.answer;
    });
    setPicks(next);
    setShowSample(true);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Cevaplar ve örnek başlık gösterildi.' });
  };

  const handleReset = () => {
    setPicks({});
    setTopic('');
    setTitleInput('');
    setShowSample(false);
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {data.categories.map((cat) => (
          <button
            key={cat.code}
            type="button"
            onClick={() => setBrush(cat.code)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
              brush === cat.code
                ? 'border-slate-900 dark:border-white bg-white dark:bg-slate-900 ring-2 ring-slate-900/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded-full ${cat.swatchClass}`} />
            {cat.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5 space-y-2.5">
        <h4 className="text-base font-extrabold text-amber-700 dark:text-amber-300">{data.title}</h4>
        {data.sentences.map((s) => {
          const cat = picks[s.id] ? catMap.get(picks[s.id]) : undefined;
          const wrong = checked && picks[s.id] !== s.answer;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setPicks((prev) => ({ ...prev, [s.id]: prev[s.id] === brush ? '' : brush }));
                setChecked(false);
                setFeedback(null);
              }}
              className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-start gap-3 transition ${
                cat
                  ? cat.activeClass
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100'
              } ${wrong ? 'ring-2 ring-rose-500' : ''}`}
            >
              <span className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${stop.badgeBgClass}`}>
                {s.id}
              </span>
              <span className="text-sm font-semibold flex-1">{s.text}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
          {data.topicQuestion}
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Kendi cevabını yaz..."
            className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm"
          />
        </label>
        <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
          Başlık önerin:
          <input
            type="text"
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            placeholder="Kendi başlığını yaz..."
            className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm"
          />
        </label>
      </div>

      {showSample && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-xs font-semibold text-amber-900 dark:text-amber-200">
          Örnek Konu: {data.topicSample} · Örnek Başlık: {data.titleSample}
        </div>
      )}

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 12. Train Wagons (Türkçe Durak 8) */
function TrainWagonsActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'train-wagons' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState(data.categories[0]?.code ?? '');
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [hiddenNo, setHiddenNo] = useState('');
  const [hiddenSubj, setHiddenSubj] = useState('');
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const catMap = useMemo(() => new Map(data.categories.map((c) => [c.code, c])), [data.categories]);

  const handleCheck = () => {
    let ok = 0;
    let total = 0;
    data.trains.forEach((tr) =>
      tr.wagons.forEach((w, idx) => {
        total += 1;
        if (picks[`${tr.id}-${idx}`] === w.answer) ok += 1;
      })
    );
    const hiddenOk =
      hiddenNo.trim() === String(data.hiddenSentenceNo) &&
      norm(hiddenSubj) === norm(data.hiddenSubject);
    setChecked(true);
    if (ok === total && hiddenOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Tüm tren vagonları ve gizli özne doğru.' });
    } else {
      setFeedback({
        ok: false,
        text: `${ok}/${total} vagon doğru · Gizli özne: ${hiddenOk ? '✓' : 'kontrol et'}`,
      });
    }
  };

  const handleShow = () => {
    const next: Record<string, string> = {};
    data.trains.forEach((tr) =>
      tr.wagons.forEach((w, idx) => {
        next[`${tr.id}-${idx}`] = w.answer;
      })
    );
    setPicks(next);
    setHiddenNo(String(data.hiddenSentenceNo));
    setHiddenSubj(data.hiddenSubject);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setPicks({});
    setHiddenNo('');
    setHiddenSubj('');
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {data.categories.map((cat) => (
          <button
            key={cat.code}
            type="button"
            onClick={() => setBrush(cat.code)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
              brush === cat.code
                ? 'border-slate-900 dark:border-white bg-white dark:bg-slate-900 ring-2 ring-slate-900/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            }`}
          >
            <span className={`w-3.5 h-3.5 rounded-full ${cat.swatchClass}`} />
            {cat.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {data.trains.map((tr) => (
          <div
            key={tr.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-3 flex flex-wrap items-center gap-2"
          >
            <span className={`w-8 h-8 rounded-xl text-white text-xs font-extrabold flex items-center justify-center shrink-0 ${stop.badgeBgClass}`}>
              {tr.id}
            </span>
            {tr.wagons.map((w, idx) => {
              const key = `${tr.id}-${idx}`;
              const cat = picks[key] ? catMap.get(picks[key]) : undefined;
              const wrong = checked && picks[key] !== w.answer;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPicks((prev) => ({ ...prev, [key]: prev[key] === brush ? '' : brush }));
                    setChecked(false);
                    setFeedback(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl border-2 text-sm font-bold transition ${
                    cat
                      ? cat.activeClass
                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                  } ${wrong ? 'ring-2 ring-rose-500' : ''}`}
                >
                  {w.text}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          Gizli özneli cümle no:
          <input
            type="text"
            value={hiddenNo}
            onChange={(e) => setHiddenNo(e.target.value)}
            placeholder="?"
            className="w-16 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-bold"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          Öznesi:
          <input
            type="text"
            value={hiddenSubj}
            onChange={(e) => setHiddenSubj(e.target.value)}
            placeholder="ben/sen..."
            className="w-28 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-bold"
          />
        </label>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 13. Punctuation Fill (Türkçe Durak 12) */
function PunctuationFillActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'punctuation-fill' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [brush, setBrush] = useState(data.legend[0]?.symbol ?? '');
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const legendMap = useMemo(() => new Map(data.legend.map((l) => [l.symbol, l])), [data.legend]);

  const handleCheck = () => {
    let ok = 0;
    let total = 0;
    data.sentences.forEach((s) =>
      s.answers.forEach((ans, idx) => {
        total += 1;
        if (picks[`${s.id}-${idx}`] === ans) ok += 1;
      })
    );
    setChecked(true);
    if (ok === total) {
      onComplete();
      setFeedback({ ok: true, text: 'Mükemmel! Tüm noktalama işaretleri doğru.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${total} boşluk doğru.` });
    }
  };

  const handleShow = () => {
    const next: Record<string, string> = {};
    data.sentences.forEach((s) =>
      s.answers.forEach((ans, idx) => {
        next[`${s.id}-${idx}`] = ans;
      })
    );
    setPicks(next);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Tüm işaretler yerleştirildi.' });
  };

  const handleReset = () => {
    setPicks({});
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {data.legend.map((item) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setBrush(item.symbol)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
              brush === item.symbol
                ? 'border-slate-900 dark:border-white bg-white dark:bg-slate-900 ring-2 ring-slate-900/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
            }`}
          >
            <span className={`w-4 h-4 rounded-full ${item.swatchClass}`} />
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {data.sentences.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 px-4 py-3 flex flex-wrap items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100"
          >
            <span className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center mr-1.5 shrink-0 ${stop.badgeBgClass}`}>
              {s.id}
            </span>
            {s.parts.map((part, idx) => {
              const key = `${s.id}-${idx}`;
              const hasBlank = idx < s.answers.length;
              const chosen = picks[key];
              const info = chosen ? legendMap.get(chosen) : undefined;
              const wrong = checked && hasBlank && chosen !== s.answers[idx];
              return (
                <React.Fragment key={key}>
                  <span>{part}</span>
                  {hasBlank && (
                    <button
                      type="button"
                      onClick={() => {
                        setPicks((prev) => ({
                          ...prev,
                          [key]: prev[key] === brush ? '' : brush,
                        }));
                        setChecked(false);
                        setFeedback(null);
                      }}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-extrabold transition ${
                        info
                          ? info.activeClass
                          : 'border-slate-400 dark:border-slate-500 bg-slate-50 dark:bg-slate-800 text-slate-400'
                      } ${wrong ? 'ring-2 ring-rose-500' : ''}`}
                    >
                      {chosen || '○'}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          Hatırla
        </div>
        <div className="text-xs font-medium text-amber-900 dark:text-amber-100 flex flex-wrap gap-x-4 gap-y-1">
          {data.rememberNotes.map((n) => (
            <span key={n}>• {n}</span>
          ))}
        </div>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* 14. Logic Houses (Türkçe Durak 14) */
function LogicHousesActivity({
  data,
  stop,
  onComplete,
}: {
  data: Extract<KesifColorizeData, { kind: 'logic-houses' }>;
  stop: KesifStop;
  onComplete: () => void;
}) {
  const [personPick, setPersonPick] = useState<Record<number, string>>({});
  const [colorPick, setColorPick] = useState<Record<number, string>>({});
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const colorMap = useMemo(() => new Map(data.colors.map((c) => [c.code, c.fillHex])), [data.colors]);

  const handleCheck = () => {
    const housesOk = data.houses.every(
      (h) => personPick[h.number] === h.person && colorPick[h.number] === h.colorCode
    );
    const q1Ok = norm(q1) === norm(data.q1Answer);
    const q2Ok = norm(q2) === norm(data.q2Answer);
    if (housesOk && q1Ok && q2Ok) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! 5 evi ve soruları doğru çözdün.' });
    } else {
      setFeedback({
        ok: false,
        text: `${housesOk ? 'Evler ✓' : 'Ev eşleştirmelerini kontrol et'} · ${q1Ok && q2Ok ? 'Sorular ✓' : 'Soruları kontrol et'}`,
      });
    }
  };

  const handleShow = () => {
    const np: Record<number, string> = {};
    const nc: Record<number, string> = {};
    data.houses.forEach((h) => {
      np[h.number] = h.person;
      nc[h.number] = h.colorCode;
    });
    setPersonPick(np);
    setColorPick(nc);
    setQ1(data.q1Answer);
    setQ2(data.q2Answer);
    onComplete();
    setFeedback({ ok: true, text: 'Çözüm gösterildi.' });
  };

  const handleReset = () => {
    setPersonPick({});
    setColorPick({});
    setQ1('');
    setQ2('');
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          İpuçları
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs font-semibold text-amber-950 dark:text-amber-100">
          {data.clues.map((c, i) => (
            <li key={c}>
              {i + 1}. {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {data.houses.map((h) => {
          const fill = colorMap.get(colorPick[h.number] ?? '') ?? '#f1f5f9';
          return (
            <div
              key={h.number}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-3 flex flex-col items-center gap-2"
            >
              <svg viewBox="0 0 100 90" className="w-20 h-18">
                <polygon points="50,8 10,44 90,44" fill="#d97706" stroke="#1e293b" strokeWidth="2.5" />
                <rect x="20" y="44" width="60" height="40" fill={fill} stroke="#1e293b" strokeWidth="2.5" />
                <rect x="42" y="60" width="16" height="24" fill="#fff" stroke="#1e293b" strokeWidth="2" />
                <circle cx="50" cy="30" r="10" fill="#1e293b" />
                <text x="50" y="34" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="700">
                  {h.number}
                </text>
              </svg>
              <select
                value={colorPick[h.number] ?? ''}
                onChange={(e) => setColorPick((prev) => ({ ...prev, [h.number]: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-2 py-1 text-xs font-semibold"
              >
                <option value="">Renk...</option>
                {data.colors.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <select
                value={personPick[h.number] ?? ''}
                onChange={(e) => setPersonPick((prev) => ({ ...prev, [h.number]: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-2 py-1 text-xs font-semibold"
              >
                <option value="">Kişi...</option>
                {data.people.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block text-sm font-bold text-slate-800 dark:text-slate-100">
          {data.q1}
          <input
            type="text"
            value={q1}
            onChange={(e) => setQ1(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-semibold"
          />
        </label>
        <label className="block text-sm font-bold text-slate-800 dark:text-slate-100">
          {data.q2}
          <input
            type="text"
            value={q2}
            onChange={(e) => setQ2(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-semibold"
          />
        </label>
      </div>

      <ActionBar
        onCheck={handleCheck}
        onShow={handleShow}
        onReset={handleReset}
        badgeClass={stop.badgeBgClass}
        feedback={feedback}
      />
    </div>
  );
}

/* ============================================================================
   3 · İNŞA ET
   ============================================================================ */

function BuildSection({
  stop,
  isDone,
  onComplete,
  onNext,
}: {
  stop: KesifStop;
  isDone: boolean;
  onComplete: () => void;
  onNext: () => void;
}) {
  const data = stop.build;
  const options = useMemo(() => uniqueStrings(data.options), [data.options]);
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCheck = () => {
    const ok = data.items.filter((i) => selected[i.id] === i.answer).length;
    setChecked(true);
    if (ok === data.items.length) {
      onComplete();
      setFeedback({ ok: true, text: 'Harika! Tüm eşleştirmeler doğru, yıldızı kazandın.' });
    } else {
      setFeedback({ ok: false, text: `${ok}/${data.items.length} doğru. Kırmızı kutuları düzelt.` });
    }
  };

  const handleShow = () => {
    const next: Record<number, string> = {};
    data.items.forEach((i) => {
      next[i.id] = i.answer;
    });
    setSelected(next);
    setChecked(true);
    onComplete();
    setFeedback({ ok: true, text: 'Doğru kartlar yerleştirildi.' });
  };

  const handleReset = () => {
    setSelected({});
    setChecked(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {data.instruction}
        </p>
        {isDone && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Tamamlandı
          </span>
        )}
      </div>

      <div className="space-y-3">
        {data.items.map((item) => {
          const val = selected[item.id] ?? '';
          const ok = val === item.answer;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 transition ${
                checked
                  ? ok
                    ? 'border-emerald-400 dark:border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20'
                    : 'border-rose-400 dark:border-rose-600 bg-rose-50/50 dark:bg-rose-950/20'
                  : `${stop.borderClass} ${stop.softBgClass} dark:bg-slate-900/50`
              }`}
            >
              <div className="flex items-start gap-3">
                <span className={`w-7 h-7 rounded-full text-white text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${stop.badgeBgClass}`}>
                  {item.id}
                </span>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 pt-1">
                  {item.prompt}
                </span>
              </div>
              <select
                value={val}
                onChange={(e) => {
                  setSelected((prev) => ({ ...prev, [item.id]: e.target.value }));
                  setChecked(false);
                  setFeedback(null);
                }}
                className="w-full md:w-56 rounded-xl border border-dashed border-slate-400 dark:border-slate-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 text-sm font-bold shrink-0"
              >
                <option value="">Kart seç...</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/80">
        <ActionBar
          onCheck={handleCheck}
          onShow={handleShow}
          onReset={handleReset}
          badgeClass={stop.badgeBgClass}
          feedback={feedback}
        />
        <button
          type="button"
          onClick={onNext}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${stop.badgeBgClass} hover:opacity-95`}
        >
          Meydan Oku&apos;ya Geç
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   4 · MEYDAN OKU (A: D/Y, B: Şifre, C: Yeni Nesil Soru / Yazma)
   ============================================================================ */

function ChallengeSection({
  stop,
  isEnglish,
  isDone,
  onComplete,
}: {
  stop: KesifStop;
  isEnglish: boolean;
  isDone: boolean;
  onComplete: () => void;
}) {
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [tfChecked, setTfChecked] = useState(false);

  const [codeComplete, setCodeComplete] = useState(false);

  const [mcqPick, setMcqPick] = useState<'A' | 'B' | 'C' | 'D' | ''>('');
  const [writingText, setWritingText] = useState('');
  const [showSampleNote, setShowSampleNote] = useState(false);

  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const trueLabel = isEnglish ? 'T' : 'D';
  const falseLabel = isEnglish ? 'F' : 'Y';

  const checkAll = () => {
    const tfOk = stop.trueFalse.every((item) => tfAnswers[item.id] === item.answer);
    const partCOk =
      stop.partC.kind === 'mcq' ? mcqPick === stop.partC.answer : writingText.trim().length >= 5;
    setTfChecked(true);
    if (tfOk && codeComplete && partCOk) {
      onComplete();
      setFeedback({ ok: true, text: 'Tebrikler! Meydan Oku yıldızını kazandın.' });
    } else {
      setFeedback({
        ok: false,
        text: `A: ${tfOk ? '✓' : 'kontrol et'} · B: ${codeComplete ? '✓' : 'şifreyi çöz'} · C: ${partCOk ? '✓' : stop.partC.kind === 'mcq' ? 'şıkkı seç' : 'kısa yanıt yaz'}`,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Part A */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            A) {isEnglish ? 'True or False?' : 'Doğru / Yanlış'}
          </h3>
          {isDone && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Tamamlandı
            </span>
          )}
        </div>
        <div className="space-y-2">
          {stop.trueFalse.map((item) => {
            const pick = tfAnswers[item.id];
            const isCorrect = tfChecked && pick === item.answer;
            const isWrong = tfChecked && pick !== item.answer;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border px-4 py-3 flex items-center justify-between gap-3 ${
                  isCorrect
                    ? 'border-emerald-400 dark:border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20'
                    : isWrong
                    ? 'border-rose-400 dark:border-rose-600 bg-rose-50/50 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50'
                }`}
              >
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  <strong className="mr-1.5 tabular-nums">{item.id}.</strong>
                  {item.statement}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  {[true, false].map((val) => {
                    const active = pick === val;
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        onClick={() => {
                          setTfAnswers((prev) => ({ ...prev, [item.id]: val }));
                          setTfChecked(false);
                          setFeedback(null);
                        }}
                        className={`w-9 h-9 rounded-full border-2 text-xs font-extrabold transition ${
                          active
                            ? `${stop.badgeBgClass} border-transparent text-white`
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {val ? trueLabel : falseLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part B */}
      <CodeTaskBlock
        codeTask={stop.codeTask}
        stop={stop}
        isEnglish={isEnglish}
        onSolvedChange={setCodeComplete}
      />

      {/* Part C */}
      <div className="space-y-3">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          C) {stop.partC.kind === 'mcq' ? 'Yeni Nesil Soru' : stop.partC.title}
        </h3>
        {stop.partC.kind === 'mcq' ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className={`${stop.partC.diagram ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-4`}>
              <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                {stop.partC.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {stop.partC.options.map((opt) => {
                  const chosen = mcqPick === opt.key;
                  const showResult = mcqPick !== '';
                  const isRight = stop.partC.kind === 'mcq' && opt.key === stop.partC.answer;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        setMcqPick(opt.key);
                        setFeedback(null);
                      }}
                      className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-semibold flex items-center gap-2.5 transition ${
                        showResult && chosen && isRight
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                          : showResult && chosen && !isRight
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                          : chosen
                          ? `${stop.borderClass} ${stop.softBgClass} ${stop.textClass}`
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${stop.badgeBgClass} text-white`}>
                        {opt.key}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
              {mcqPick !== '' && (
                <div
                  className={`rounded-xl p-3 text-xs font-semibold ${
                    mcqPick === stop.partC.answer
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {mcqPick === stop.partC.answer ? 'Doğru! ' : `Doğru cevap: ${stop.partC.answer}. `}
                  {stop.partC.explanation}
                </div>
              )}
            </div>
            {stop.partC.diagram && (
              <div className="lg:col-span-5 flex justify-center">
                <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 w-full max-w-[260px]">
                  <KesifMcqDiagram type={stop.partC.diagram} />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5 space-y-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {stop.partC.prompt}
            </p>
            <textarea
              value={writingText}
              onChange={(e) => setWritingText(e.target.value)}
              rows={3}
              placeholder="Write your answer here..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowSampleNote((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:underline"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showSampleNote ? 'Örnek notu gizle' : 'Örnek cevabı / ipucunu gör'}
            </button>
            {showSampleNote && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3 text-xs font-medium text-amber-900 dark:text-amber-200">
                {stop.partC.sampleNote}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/80">
        <button
          type="button"
          onClick={checkAll}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${stop.badgeBgClass} hover:opacity-95`}
        >
          <Star className="w-4 h-4" />
          Meydan Oku&apos;yu Tamamla
        </button>
        {feedback && (
          <span
            className={`inline-flex items-center gap-1.5 text-sm font-bold ${
              feedback.ok
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {feedback.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {feedback.text}
          </span>
        )}
      </div>
    </div>
  );
}

function CodeTaskBlock({
  codeTask,
  stop,
  isEnglish,
  onSolvedChange,
}: {
  codeTask: KesifCodeTask;
  stop: KesifStop;
  isEnglish: boolean;
  onSolvedChange: (solved: boolean) => void;
}) {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [letterChoices, setLetterChoices] = useState<Record<number, string>>({});
  const [mathValues, setMathValues] = useState<Record<number, string>>({});

  useEffect(() => {
    setSelectedIndices([]);
    setLetterChoices({});
    setMathValues({});
    onSolvedChange(false);
  }, [stop.id, onSolvedChange]);

  if (codeTask.kind === 'scramble') {
    const built = selectedIndices.map((idx) => codeTask.scrambled[idx]).join('');
    const isSolved = norm(built, isEnglish) === norm(codeTask.answer, isEnglish);

    const handleClick = (idx: number) => {
      if (selectedIndices.includes(idx)) {
        const next = selectedIndices.filter((i) => i !== idx);
        setSelectedIndices(next);
        onSolvedChange(false);
        return;
      }
      const next = [...selectedIndices, idx];
      setSelectedIndices(next);
      const nextWord = next.map((i) => codeTask.scrambled[i]).join('');
      onSolvedChange(norm(nextWord, isEnglish) === norm(codeTask.answer, isEnglish));
    };

    return (
      <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              B) {codeTask.instruction}
            </h3>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {codeTask.hint}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedIndices([]);
                onSolvedChange(false);
              }}
              className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Temizle
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {codeTask.scrambled.map((letter, idx) => {
            const used = selectedIndices.includes(idx);
            return (
              <button
                key={`${letter}-${idx}`}
                type="button"
                onClick={() => handleClick(idx)}
                className={`w-10 h-10 rounded-xl text-sm font-extrabold transition ${
                  used
                    ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
                    : `${stop.badgeBgClass} text-white hover:opacity-90`
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5 min-h-[42px]">
          {Array.from({ length: codeTask.answer.length }, (_, i) => {
            const ch = selectedIndices[i] !== undefined ? codeTask.scrambled[selectedIndices[i]] : '';
            return (
              <span
                key={i}
                className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-sm font-extrabold ${
                  isSolved
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                    : `${stop.borderClass} bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white`
                }`}
              >
                {ch}
              </span>
            );
          })}
        </div>
        {isSolved && (
          <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            Şifre çözüldü: {codeTask.answer}
          </div>
        )}
      </div>
    );
  }

  if (codeTask.kind === 'letter-hunt') {
    const built = codeTask.questions.map((q) => letterChoices[q.id] ?? '').join('');
    const isSolved = norm(built) === norm(codeTask.answer);

    return (
      <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          B) {codeTask.instruction}
        </h3>
        <div className="space-y-2">
          {codeTask.questions.map((q) => (
            <div
              key={q.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5"
            >
              <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                <strong className="mr-1.5">{q.id})</strong>
                {q.prompt}
              </span>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {q.options.map((opt) => {
                  const chosen = letterChoices[q.id] === opt.letter;
                  return (
                    <button
                      key={`${q.id}-${opt.letter}-${opt.label}`}
                      type="button"
                      onClick={() => {
                        const next = { ...letterChoices, [q.id]: opt.letter };
                        setLetterChoices(next);
                        const word = codeTask.questions.map((item) => next[item.id] ?? '').join('');
                        onSolvedChange(norm(word) === norm(codeTask.answer));
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold transition ${
                        chosen
                          ? `${stop.badgeBgClass} text-white border-transparent`
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="px-1.5 py-0.5 rounded bg-black/10 text-[10px] font-extrabold">
                        {opt.letter}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {codeTask.questions.map((q) => (
            <span
              key={q.id}
              className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-sm font-extrabold ${
                isSolved
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                  : `${stop.borderClass} bg-white dark:bg-slate-800 text-slate-900 dark:text-white`
              }`}
            >
              {letterChoices[q.id] ?? ''}
            </span>
          ))}
          {isSolved && (
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 ml-2">
              Harika! Şifre: {codeTask.answer}
            </span>
          )}
        </div>
      </div>
    );
  }

  // math-code
  const built = codeTask.questions.map((q) => letterChoices[q.id] ?? '').join('');
  const isSolved = norm(built) === norm(codeTask.answer);

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 p-5">
      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
        B) {codeTask.instruction}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {codeTask.keyItems.map((k) => (
          <span
            key={`${k.value}-${k.letter}`}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums"
          >
            {k.value} = {k.letter}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {codeTask.questions.map((q) => (
          <div
            key={q.id}
            className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2"
          >
            <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100">
              <strong>{q.id})</strong> {q.prompt}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <input
                type="text"
                value={mathValues[q.id] ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  setMathValues((prev) => ({ ...prev, [q.id]: val }));
                  const found = codeTask.keyItems.find(
                    (k) => normMath(k.value) === normMath(val)
                  );
                  if (found) {
                    const nextLetters = { ...letterChoices, [q.id]: found.letter };
                    setLetterChoices(nextLetters);
                    const word = codeTask.questions.map((item) => nextLetters[item.id] ?? '').join('');
                    onSolvedChange(norm(word) === norm(codeTask.answer));
                  }
                }}
                placeholder="="
                className="w-16 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-bold tabular-nums text-center"
              />
              <select
                value={letterChoices[q.id] ?? ''}
                onChange={(e) => {
                  const next = { ...letterChoices, [q.id]: e.target.value };
                  setLetterChoices(next);
                  const word = codeTask.questions.map((item) => next[item.id] ?? '').join('');
                  onSolvedChange(norm(word) === norm(codeTask.answer));
                }}
                aria-label={`Soru ${q.id} harf`}
                className="w-12 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-1 py-1 text-xs font-extrabold text-center"
              >
                <option value="">?</option>
                {codeTask.keyItems.map((k) => (
                  <option key={k.letter} value={k.letter}>
                    {k.letter}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {codeTask.questions.map((q) => (
          <span
            key={q.id}
            className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center text-sm font-extrabold ${
              isSolved
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                : `${stop.borderClass} bg-white dark:bg-slate-800 text-slate-900 dark:text-white`
            }`}
          >
            {letterChoices[q.id] ?? ''}
          </span>
        ))}
        {isSolved && (
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 ml-2">
            Şifre çözüldü: {codeTask.answer}
          </span>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   FLASH KARTLAR
   ============================================================================ */

function FlashcardsSection({
  book,
  learnedCards,
  onToggleLearned,
}: {
  book: KesifBook;
  learnedCards: Record<string, boolean>;
  onToggleLearned: (cardKey: string) => void;
}) {
  const [filterStop, setFilterStop] = useState<number>(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<number[] | null>(null);

  const deck = useMemo(() => {
    const items: Array<{
      key: string;
      stopTitle: string;
      badgeBgClass: string;
      textClass: string;
      front: string;
      subtitle?: string;
      backTitle: string;
      backText: string;
      example: string;
    }> = [];
    for (const stop of book.stops) {
      if (filterStop !== 0 && stop.id !== filterStop) continue;
      for (const card of stop.flashcards) {
        items.push({
          key: `${stop.id}-${card.id}`,
          stopTitle: `${String(stop.id).padStart(2, '0')} · ${stop.title}`,
          badgeBgClass: stop.badgeBgClass,
          textClass: stop.textClass,
          front: card.front,
          subtitle: card.subtitle,
          backTitle: card.backTitle,
          backText: card.backText,
          example: card.example,
        });
      }
    }
    return items;
  }, [book.stops, filterStop]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setShuffledOrder(null);
  }, [filterStop, book.id]);

  const activeDeck = useMemo(() => {
    if (!shuffledOrder || shuffledOrder.length !== deck.length) return deck;
    return shuffledOrder.map((i) => deck[i]);
  }, [deck, shuffledOrder]);

  const current = activeDeck[index] ?? activeDeck[0];
  if (!current) return null;

  const isLearned = Boolean(learnedCards[current.key]);

  const shuffleDeck = () => {
    const arr = deck.map((_, i) => i);
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setShuffledOrder(arr);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={filterStop}
            onChange={(e) => setFilterStop(Number(e.target.value))}
            aria-label="Durak filtresi"
            className="rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2 text-sm font-semibold"
          >
            <option value={0}>Tümü ({book.stops.reduce((s, x) => s + x.flashcards.length, 0)} kart)</option>
            {book.stops.map((s) => (
              <option key={s.id} value={s.id}>
                {String(s.id).padStart(2, '0')} · {s.title} ({s.flashcards.length})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={shuffleDeck}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 transition"
          >
            <Shuffle className="w-4 h-4" />
            Karıştır
          </button>
        </div>
        <span className="text-sm font-bold text-slate-600 dark:text-slate-300 tabular-nums">
          Kart {index + 1} / {activeDeck.length}
        </span>
      </div>

      {/* Flip Card */}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className={`w-full min-h-[260px] rounded-3xl shadow-md transition p-8 flex flex-col items-center justify-center text-center gap-3 ${
          flipped
            ? 'bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white'
            : `${current.badgeBgClass} text-white`
        }`}
      >
        <span
          className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
            flipped ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300' : 'bg-white/20 text-white'
          }`}
        >
          {current.stopTitle}
        </span>
        {!flipped ? (
          <>
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {current.front}
            </div>
            {current.subtitle && <div className="text-sm text-white/85">{current.subtitle}</div>}
            <div className="mt-4 text-xs font-semibold text-white/75">
              Çevirmek için karta tıkla
            </div>
          </>
        ) : (
          <>
            <div className={`text-xl font-extrabold ${current.textClass} dark:text-white`}>
              {current.backTitle}
            </div>
            <p className="text-base text-slate-700 dark:text-slate-200 max-w-xl leading-relaxed">
              {current.backText}
            </p>
            <div className="mt-2 rounded-xl bg-slate-100 dark:bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              {current.example}
            </div>
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setIndex((i) => (i - 1 + activeDeck.length) % activeDeck.length);
            setFlipped(false);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold whitespace-nowrap shrink-0 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          Önceki
        </button>

        <button
          type="button"
          onClick={() => onToggleLearned(current.key)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition ${
            isLearned
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : 'border border-emerald-500 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isLearned ? 'Öğrenildi ✓' : 'Öğrendim Olarak İşaretle'}
        </button>

        <button
          type="button"
          onClick={() => {
            setIndex((i) => (i + 1) % activeDeck.length);
            setFlipped(false);
          }}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-bold whitespace-nowrap shrink-0 transition ${book.accentBtnClass}`}
        >
          Sonraki
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
