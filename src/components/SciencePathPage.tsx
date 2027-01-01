import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Eraser,
  Eye,
  EyeOff,
  Layers,
  ListChecks,
  Paintbrush,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Star,
  Trophy,
  Wrench,
  XCircle,
} from 'lucide-react';
import {
  ALL_SCIENCE_PATH_FLASHCARDS,
  COLOR_PALETTE_OPTIONS,
  FEN_KESIF_DOWNLOAD_NAME,
  FEN_KESIF_PDF_URL,
  SCIENCE_PATH_STOPS,
  SciencePathProgress,
  SciencePathStop,
  StopProgressState,
  createEmptyStopState,
  createInitialSciencePathProgress,
  getCompletedStopCount,
  getStopStarCount,
  getTotalStars,
  loadSciencePathProgress,
  normalizeTurkish,
  saveSciencePathProgress,
} from '../data/sciencePath';
import { PageRoute } from '../types/lgs';
import SciencePathDiagram from './SciencePathDiagrams';

interface SciencePathPageProps {
  initialStopId?: number;
  onNavigate: (route: PageRoute) => void;
}

type MainTab = 'map' | 'stop' | 'cards' | 'answers';
type TaskTab = 'explore' | 'color' | 'build' | 'challenge';

function isLabelAnswerCorrect(
  input: string,
  acceptedAnswers: string[]
): boolean {
  const normalized = normalizeTurkish(input);
  if (!normalized) return false;
  return acceptedAnswers.some((acc) => normalizeTurkish(acc) === normalized);
}

function getCipherAttempt(
  stop: SciencePathStop,
  usedIndices: number[]
): string {
  return usedIndices
    .map((idx) => stop.cipher.scrambledLetters[idx] ?? '')
    .join('');
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function SciencePathPage({
  initialStopId,
  onNavigate,
}: SciencePathPageProps) {
  const [progress, setProgress] = useState<SciencePathProgress>(() =>
    loadSciencePathProgress()
  );
  const [activeMainTab, setActiveMainTab] = useState<MainTab>(() =>
    initialStopId && initialStopId >= 1 && initialStopId <= 10 ? 'stop' : 'map'
  );
  const [activeStopId, setActiveStopId] = useState<number>(() =>
    initialStopId && initialStopId >= 1 && initialStopId <= 10
      ? initialStopId
      : 1
  );
  const [activeTaskTab, setActiveTaskTab] = useState<TaskTab>('explore');

  // Coloring state
  const [selectedHex, setSelectedHex] = useState<string>(
    COLOR_PALETTE_OPTIONS[0].hex
  );
  const [colorChecked, setColorChecked] = useState(false);
  const [showColorAnswers, setShowColorAnswers] = useState(false);
  const labelInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  // Build state
  const [buildChecked, setBuildChecked] = useState(false);
  const [showBuildAnswers, setShowBuildAnswers] = useState(false);

  // Flashcards state
  const [cardFilterStopId, setCardFilterStopId] = useState<number | 'all'>(
    'all'
  );
  const [cardOrder, setCardOrder] = useState<string[]>(() =>
    ALL_SCIENCE_PATH_FLASHCARDS.map((c) => c.id)
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Inline reset confirmation
  const [confirmReset, setConfirmReset] = useState(false);

  // Sync deep-link stopId changes
  useEffect(() => {
    if (initialStopId && initialStopId >= 1 && initialStopId <= 10) {
      setActiveStopId(initialStopId);
      setActiveMainTab('stop');
      setColorChecked(false);
      setShowColorAnswers(false);
      setBuildChecked(false);
      setShowBuildAnswers(false);
    }
  }, [initialStopId]);

  // Persist every progress change
  useEffect(() => {
    saveSciencePathProgress(progress);
  }, [progress]);

  const activeStop = useMemo(
    () =>
      SCIENCE_PATH_STOPS.find((s) => s.id === activeStopId) ??
      SCIENCE_PATH_STOPS[0],
    [activeStopId]
  );

  const stopState: StopProgressState = useMemo(
    () => progress.stops[activeStop.id] ?? createEmptyStopState(activeStop),
    [progress.stops, activeStop]
  );

  const totalStars = useMemo(() => getTotalStars(progress), [progress]);
  const completedStops = useMemo(
    () => getCompletedStopCount(progress),
    [progress]
  );
  const masteredCount = progress.masteredCards.length;

  const updateStopState = (
    stopId: number,
    updater: (prev: StopProgressState) => StopProgressState
  ) => {
    const targetStop = SCIENCE_PATH_STOPS.find((s) => s.id === stopId);
    if (!targetStop) return;
    setProgress((prev) => {
      const current = prev.stops[stopId] ?? createEmptyStopState(targetStop);
      return {
        ...prev,
        stops: {
          ...prev.stops,
          [stopId]: updater(current),
        },
      };
    });
  };

  const openStop = (stopId: number, task: TaskTab = 'explore') => {
    setActiveStopId(stopId);
    setActiveTaskTab(task);
    setActiveMainTab('stop');
    setColorChecked(false);
    setShowColorAnswers(false);
    setBuildChecked(false);
    setShowBuildAnswers(false);
    setSelectedHex(
      SCIENCE_PATH_STOPS.find((s) => s.id === stopId)?.colorKey[0]?.hex ??
        COLOR_PALETTE_OPTIONS[0].hex
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Flashcard derived list ---
  const filteredCardPool = useMemo(() => {
    if (cardFilterStopId === 'all') return ALL_SCIENCE_PATH_FLASHCARDS;
    return ALL_SCIENCE_PATH_FLASHCARDS.filter(
      (c) => c.stopId === cardFilterStopId
    );
  }, [cardFilterStopId]);

  useEffect(() => {
    setCardOrder(filteredCardPool.map((c) => c.id));
    setCardIndex(0);
    setCardFlipped(false);
  }, [filteredCardPool]);

  const orderedCards = useMemo(() => {
    const byId = new Map(filteredCardPool.map((c) => [c.id, c]));
    return cardOrder
      .map((id) => byId.get(id))
      .filter((c): c is (typeof ALL_SCIENCE_PATH_FLASHCARDS)[number] =>
        Boolean(c)
      );
  }, [filteredCardPool, cardOrder]);

  const currentCard = orderedCards[cardIndex] ?? orderedCards[0];
  const isCurrentCardMastered = currentCard
    ? progress.masteredCards.includes(currentCard.id)
    : false;

  const toggleCardMastered = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredCards.includes(cardId);
      return {
        ...prev,
        masteredCards: exists
          ? prev.masteredCards.filter((id) => id !== cardId)
          : [...prev.masteredCards, cardId],
      };
    });
  };

  // --- Task 2: Coloring handlers ---
  const handlePaintPart = (partKey: string) => {
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      paintedParts: {
        ...prev.paintedParts,
        [partKey]: selectedHex,
      },
    }));
  };

  const handleAutoPaint = () => {
    const filled: Record<string, string> = {};
    for (const target of activeStop.colorTargets) {
      filled[target.key] = target.targetHex ?? '#a855f7';
    }
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      paintedParts: filled,
    }));
  };

  const handleClearPaint = () => {
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      paintedParts: {},
    }));
  };

  const handleSelectLabel = (id: number) => {
    const el = labelInputRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus();
    }
  };

  const colorCorrectCount = activeStop.colorLabels.filter((lbl) =>
    isLabelAnswerCorrect(stopState.labelInputs[lbl.id] ?? '', lbl.acceptedAnswers)
  ).length;

  const handleCheckColor = () => {
    setColorChecked(true);
    const allCorrect =
      colorCorrectCount === activeStop.colorLabels.length &&
      activeStop.colorLabels.length > 0;
    if (allCorrect) {
      updateStopState(activeStop.id, (prev) => ({ ...prev, colorDone: true }));
    }
  };

  // --- Task 3: Build handlers ---
  const handleMatchSelect = (itemId: string, choice: string) => {
    setBuildChecked(false);
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      matchAnswers: {
        ...prev.matchAnswers,
        [itemId]: choice,
      },
    }));
  };

  const handleMoveOrderItem = (index: number, direction: -1 | 1) => {
    setBuildChecked(false);
    updateStopState(activeStop.id, (prev) => {
      const next = [...prev.orderAnswers];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, orderAnswers: next };
    });
  };

  const handleCheckBuild = () => {
    setBuildChecked(true);
    if (activeStop.buildTask.type === 'match') {
      const allCorrect = activeStop.buildTask.items.every(
        (item) => stopState.matchAnswers[item.id] === item.answer
      );
      if (allCorrect) {
        updateStopState(activeStop.id, (prev) => ({ ...prev, buildDone: true }));
      }
    } else {
      const allCorrect = activeStop.buildTask.correctOrder.every(
        (label, idx) => stopState.orderAnswers[idx] === label
      );
      if (allCorrect) {
        updateStopState(activeStop.id, (prev) => ({ ...prev, buildDone: true }));
      }
    }
  };

  const handleResetBuild = () => {
    setBuildChecked(false);
    setShowBuildAnswers(false);
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      matchAnswers: {},
      orderAnswers:
        activeStop.buildTask.type === 'order'
          ? [...activeStop.buildTask.shuffledInitial]
          : [],
    }));
  };

  // --- Task 4: Challenge handlers ---
  const evaluateChallengeCompletion = (
    stop: SciencePathStop,
    tfAnswers: Record<number, 'D' | 'Y'>,
    cipherUsedIndices: number[]
  ) => {
    const allTfCorrect = stop.trueFalse.every(
      (q) => tfAnswers[q.id] === q.answer
    );
    const attempt = getCipherAttempt(stop, cipherUsedIndices);
    const cipherCorrect =
      normalizeTurkish(attempt) === normalizeTurkish(stop.cipher.answer);
    return allTfCorrect && cipherCorrect;
  };

  const handleAnswerTf = (questionId: number, choice: 'D' | 'Y') => {
    updateStopState(activeStop.id, (prev) => {
      const nextTf = { ...prev.tfAnswers, [questionId]: choice };
      const done = evaluateChallengeCompletion(
        activeStop,
        nextTf,
        prev.cipherUsedIndices
      );
      return {
        ...prev,
        tfAnswers: nextTf,
        challengeDone: prev.challengeDone || done,
      };
    });
  };

  const handlePickCipherTile = (tileIndex: number) => {
    updateStopState(activeStop.id, (prev) => {
      if (prev.cipherUsedIndices.includes(tileIndex)) return prev;
      if (prev.cipherUsedIndices.length >= activeStop.cipher.answer.length)
        return prev;
      const nextIndices = [...prev.cipherUsedIndices, tileIndex];
      const done = evaluateChallengeCompletion(
        activeStop,
        prev.tfAnswers,
        nextIndices
      );
      return {
        ...prev,
        cipherUsedIndices: nextIndices,
        challengeDone: prev.challengeDone || done,
      };
    });
  };

  const handleCipherBackspace = () => {
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      cipherUsedIndices: prev.cipherUsedIndices.slice(0, -1),
    }));
  };

  const handleCipherClear = () => {
    updateStopState(activeStop.id, (prev) => ({
      ...prev,
      cipherUsedIndices: [],
    }));
  };

  const tfCorrectCount = activeStop.trueFalse.filter(
    (q) => stopState.tfAnswers[q.id] === q.answer
  ).length;
  const tfAnsweredCount = activeStop.trueFalse.filter((q) =>
    Boolean(stopState.tfAnswers[q.id])
  ).length;
  const cipherAttempt = getCipherAttempt(
    activeStop,
    stopState.cipherUsedIndices
  );
  const isCipherComplete =
    stopState.cipherUsedIndices.length === activeStop.cipher.answer.length;
  const isCipherCorrect =
    isCipherComplete &&
    normalizeTurkish(cipherAttempt) ===
      normalizeTurkish(activeStop.cipher.answer);

  const handleResetAll = () => {
    setProgress(createInitialSciencePathProgress());
    setColorChecked(false);
    setShowColorAnswers(false);
    setBuildChecked(false);
    setShowBuildAnswers(false);
    setConfirmReset(false);
  };

  const activeStopStars = getStopStarCount(stopState);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 transition-colors dark:bg-slate-950">
      {/* HERO */}
      <section className="bg-[#0F2D59] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>8. Sınıf Fen Bilimleri · Bilim Yolu</span>
              </div>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Fen Keşif Kitabı
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                7 üniteyi kapsayan 10 keşif durağında kavramları keşfet, diyagramları
                boya ve adlandır, sıralama/eşleştirme görevlerini kur, D/Y ve şifre
                meydan okumalarıyla yıldızlarını topla.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ name: 'booklets', bookletId: 'fen-8-kesif-kitabi' })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-[#0F2D59] transition-colors hover:bg-amber-300"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>PDF Kitapçıkta Aç</span>
              </button>
              <a
                href={FEN_KESIF_PDF_URL}
                download={FEN_KESIF_DOWNLOAD_NAME}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>PDF İndir (64 s.)</span>
              </a>
            </div>
          </div>

          {/* Progress strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-[11px] font-medium text-slate-300">Tamamlanan Durak</p>
              <p className="mt-0.5 font-display text-xl font-bold tabular-nums">
                {completedStops} / 10
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-[11px] font-medium text-slate-300">Toplam Yıldız</p>
              <p className="mt-0.5 flex items-center gap-1.5 font-display text-xl font-bold text-amber-300 tabular-nums">
                <Star className="h-5 w-5 fill-amber-300 text-amber-300" aria-hidden="true" />
                {totalStars} / 40
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-[11px] font-medium text-slate-300">Öğrenilen Flash Kart</p>
              <p className="mt-0.5 font-display text-xl font-bold tabular-nums">
                {masteredCount} / {ALL_SCIENCE_PATH_FLASHCARDS.length}
              </p>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-4 py-3">
              <div>
                <p className="text-[11px] font-medium text-slate-300">İlerleme</p>
                <p className="mt-0.5 font-display text-xl font-bold tabular-nums">
                  %{Math.round((totalStars / 40) * 100)}
                </p>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/20 px-2.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  title="İlerlemeyi sıfırla"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Sıfırla</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="rounded-lg bg-rose-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-600"
                  >
                    Evet
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-white/25 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/10"
                  >
                    Vazgeç
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TABS */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <div
          role="tablist"
          aria-label="Bilim Yolu sekmeleri"
          className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
        >
          {[
            { id: 'map' as MainTab, label: 'Keşif Haritası', icon: Compass },
            { id: 'stop' as MainTab, label: `Durak ${activeStop.code}`, icon: Sparkles },
            {
              id: 'cards' as MainTab,
              label: `Flash Kartlar (${ALL_SCIENCE_PATH_FLASHCARDS.length})`,
              icon: Layers,
            },
            { id: 'answers' as MainTab, label: 'Cevap Anahtarı', icon: ListChecks },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeMainTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveMainTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F2D59] text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MAP */}
        {activeMainTab === 'map' && (
          <div className="mt-6 space-y-6">
            {/* How it works row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { num: '1 · Keşfet', desc: 'Ana fikirleri oku', icon: Search },
                { num: '2 · Renklendir', desc: 'Boya ve adlandır', icon: Paintbrush },
                { num: '3 · İnşa Et', desc: 'Eşleştir ve sırala', icon: Wrench },
                { num: '4 · Meydan Oku', desc: 'D/Y ve şifre çöz', icon: Trophy },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <Icon
                      className="h-5 w-5 shrink-0 text-[#0F2D59] dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {step.num}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 10 Stops Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {SCIENCE_PATH_STOPS.map((stop) => {
                const st = progress.stops[stop.id] ?? createEmptyStopState(stop);
                const stars = getStopStarCount(st);
                const tasks = [
                  { label: 'Keşfet', done: st.exploreDone },
                  { label: 'Renklendir', done: st.colorDone },
                  { label: 'İnşa Et', done: st.buildDone },
                  { label: 'Meydan Oku', done: st.challengeDone },
                ];
                return (
                  <article
                    key={stop.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div
                      className="h-2 w-full"
                      style={{ backgroundColor: stop.accentHex }}
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                            <span
                              className="font-bold"
                              style={{ color: stop.accentHex }}
                            >
                              DURAK {stop.code}
                            </span>
                            <span>·</span>
                            <span>{stop.pageRange}</span>
                          </div>
                          <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                            {stop.title}
                          </h2>
                          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                            {stop.subtitle}
                          </p>
                        </div>

                        <div
                          className="flex shrink-0 items-center gap-0.5 pt-1"
                          aria-label={`${stars} / 4 yıldız`}
                        >
                          {[0, 1, 2, 3].map((i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < stars
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-300 dark:text-slate-700'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-4 gap-1.5">
                        {tasks.map((task) => (
                          <div
                            key={task.label}
                            className={`rounded-lg border px-2 py-1 text-center text-[11px] font-medium ${
                              task.done
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400'
                            }`}
                          >
                            {task.label}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full transition-all duration-300"
                            style={{
                              width: `${(stars / 4) * 100}%`,
                              backgroundColor: stop.accentHex,
                            }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => openStop(stop.id, 'explore')}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                        >
                          <span>{stars === 4 ? 'Tekrar Et' : stars > 0 ? 'Devam Et' : 'Başla'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: STOP WORKSHOP */}
        {activeMainTab === 'stop' && (
          <div className="mt-6 space-y-5">
            {/* Stop switcher bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeStop.id === 1}
                  onClick={() => openStop(activeStop.id - 1, activeTaskTab)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  aria-label="Önceki durak"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <select
                  value={activeStop.id}
                  onChange={(e) =>
                    openStop(Number(e.target.value), activeTaskTab)
                  }
                  aria-label="Durak seç"
                  className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {SCIENCE_PATH_STOPS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={activeStop.id === SCIENCE_PATH_STOPS.length}
                  onClick={() => openStop(activeStop.id + 1, activeTaskTab)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  aria-label="Sonraki durak"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1" aria-label={`${activeStopStars} / 4 yıldız`}>
                  {[0, 1, 2, 3].map((i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < activeStopStars
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                  {activeStopStars} / 4 yıldız · {activeStop.pageRange}
                </span>
              </div>
            </div>

            {/* Task sub-tabs */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div
                className="px-6 py-5 text-white"
                style={{ backgroundColor: activeStop.accentHex }}
              >
                <p className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                  DURAK {activeStop.code}
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold">
                  {activeStop.title}
                </h2>
                <p className="mt-0.5 text-sm text-white/90">
                  {activeStop.subtitle}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Durak görevleri"
                className="grid grid-cols-2 border-b border-slate-200 bg-slate-50 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/70"
              >
                {[
                  { id: 'explore' as TaskTab, label: '1 · Keşfet', done: stopState.exploreDone, icon: Search },
                  { id: 'color' as TaskTab, label: '2 · Renklendir', done: stopState.colorDone, icon: Paintbrush },
                  { id: 'build' as TaskTab, label: '3 · İnşa Et', done: stopState.buildDone, icon: Wrench },
                  { id: 'challenge' as TaskTab, label: '4 · Meydan Oku', done: stopState.challengeDone, icon: Trophy },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = activeTaskTab === t.id;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveTaskTab(t.id)}
                      className={`flex min-h-[48px] items-center justify-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? 'border-[#0F2D59] bg-white text-slate-900 dark:border-amber-400 dark:bg-slate-900 dark:text-slate-100'
                          : 'border-transparent text-slate-600 hover:bg-white/60 dark:text-slate-400 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      {t.done ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6">
                {/* 1. EXPLORE */}
                {activeTaskTab === 'explore' && (
                  <div className="space-y-6">
                    <div className="mx-auto max-w-2xl">
                      <SciencePathDiagram
                        stopId={activeStop.id}
                        mode="explore"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeStop.explorePoints.map((pt) => (
                        <div
                          key={pt.num}
                          className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                        >
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                            style={{ backgroundColor: activeStop.accentHex }}
                          >
                            {pt.num}
                          </span>
                          <div>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                              {pt.title}
                            </h3>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {pt.body}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() =>
                          updateStopState(activeStop.id, (prev) => ({
                            ...prev,
                            exploreDone: !prev.exploreDone,
                          }))
                        }
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                          stopState.exploreDone
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-[#0F2D59] text-white hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300'
                        }`}
                      >
                        {stopState.exploreDone ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Keşfet Yıldızı Alındı</span>
                          </>
                        ) : (
                          <>
                            <Star className="h-4 w-4" aria-hidden="true" />
                            <span>Keşfettim, Yıldızımı Al</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTaskTab('color')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span>2 · Renklendir&apos;e Geç</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. COLOR & LABEL */}
                {activeTaskTab === 'color' && (
                  <div className="space-y-6">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Renk paletinden bir renk seç, diyagram üzerindeki bölümlere
                      tıklayarak boya ve numaralı alanların adlarını yaz.
                    </p>

                    {/* Color key & palette */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                        <p className="text-xs font-bold text-slate-700 uppercase dark:text-slate-300">
                          Renk Anahtarı
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {activeStop.colorKey.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => setSelectedHex(item.hex)}
                              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                selectedHex === item.hex
                                  ? 'border-slate-900 bg-white text-slate-900 shadow-sm dark:border-amber-400 dark:bg-slate-900 dark:text-white'
                                  : 'border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                              }`}
                            >
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-slate-300"
                                style={{ backgroundColor: item.hex }}
                                aria-hidden="true"
                              />
                              <span>
                                {item.label}: <strong>{item.colorName}</strong>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-slate-700 uppercase dark:text-slate-300">
                            Fırça Paleti
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={handleAutoPaint}
                              className="text-xs font-semibold text-[#0F2D59] hover:underline dark:text-amber-400"
                            >
                              Örnek Renklendir
                            </button>
                            <button
                              type="button"
                              onClick={handleClearPaint}
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                            >
                              <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                              Temizle
                            </button>
                          </div>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {COLOR_PALETTE_OPTIONS.map((swatch) => {
                            const active = selectedHex === swatch.hex;
                            return (
                              <button
                                key={swatch.hex}
                                type="button"
                                onClick={() => setSelectedHex(swatch.hex)}
                                title={swatch.name}
                                aria-label={swatch.name}
                                className={`h-8 w-8 rounded-full border-2 transition-transform ${
                                  active
                                    ? 'scale-110 border-slate-900 ring-2 ring-amber-400 dark:border-white'
                                    : 'border-slate-300 hover:scale-105'
                                }`}
                                style={{ backgroundColor: swatch.hex }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Interactive SVG Diagram */}
                    <div className="mx-auto max-w-2xl">
                      <SciencePathDiagram
                        stopId={activeStop.id}
                        mode="color"
                        paintedParts={stopState.paintedParts}
                        onPaintPart={handlePaintPart}
                        showLabels
                        onSelectLabel={handleSelectLabel}
                      />
                      <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                        Diyagramdaki beyaz alanlara tıklayıp boyayabilir, numara
                        dairelerine tıklayıp ilgili kutuya atlayabilirsin.
                      </p>
                    </div>

                    {/* Numbered label inputs */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeStop.colorLabels.map((lbl) => {
                        const val = stopState.labelInputs[lbl.id] ?? '';
                        const ok = isLabelAnswerCorrect(val, lbl.acceptedAnswers);
                        return (
                          <div key={lbl.id} className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                                style={{ backgroundColor: activeStop.accentHex }}
                              >
                                {lbl.id}
                              </span>
                              <input
                                ref={(el) => {
                                  labelInputRefs.current[lbl.id] = el;
                                }}
                                type="text"
                                value={val}
                                onChange={(e) => {
                                  setColorChecked(false);
                                  updateStopState(activeStop.id, (prev) => ({
                                    ...prev,
                                    labelInputs: {
                                      ...prev.labelInputs,
                                      [lbl.id]: e.target.value,
                                    },
                                  }));
                                }}
                                placeholder={`${lbl.id} numaralı bölümün adı`}
                                className={`h-10 flex-1 rounded-lg border px-3 text-sm text-slate-900 placeholder:text-slate-400 dark:text-slate-100 ${
                                  colorChecked
                                    ? ok
                                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                                      : 'border-rose-400 bg-rose-50 dark:bg-rose-950/30'
                                    : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-800'
                                }`}
                              />
                              {colorChecked &&
                                (ok ? (
                                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                                ) : (
                                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                                ))}
                            </div>
                            {showColorAnswers && (
                              <p className="pl-9 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                Doğru cevap: {lbl.answer}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCheckColor}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Kontrol Et</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowColorAnswers((v) => !v)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          {showColorAnswers ? (
                            <>
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                              <span>Cevapları Gizle</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              <span>Cevapları Göster</span>
                            </>
                          )}
                        </button>
                        {colorChecked && (
                          <span className="text-sm font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                            {colorCorrectCount} / {activeStop.colorLabels.length} doğru
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTaskTab('build')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span>3 · İnşa Et&apos;e Geç</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. BUILD */}
                {activeTaskTab === 'build' && (
                  <div className="space-y-6">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {activeStop.buildTask.instruction}
                    </p>

                    {activeStop.buildTask.type === 'match' ? (
                      <div className="space-y-3">
                        {activeStop.buildTask.items.map((item, idx) => {
                          const selected = stopState.matchAnswers[item.id];
                          const isCorrect = selected === item.answer;
                          return (
                            <div
                              key={item.id}
                              className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                                buildChecked
                                  ? isCorrect
                                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/25'
                                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/25'
                                  : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                  {idx + 1}
                                </span>
                                <div>
                                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                    {item.prompt}
                                  </p>
                                  {showBuildAnswers && (
                                    <p className="mt-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                      Doğru: {item.answer}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1.5">
                                {activeStop.buildTask.type === 'match' &&
                                  activeStop.buildTask.choices.map((choice) => {
                                    const active = selected === choice;
                                    return (
                                      <button
                                        key={choice}
                                        type="button"
                                        onClick={() =>
                                          handleMatchSelect(item.id, choice)
                                        }
                                        className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                          active
                                            ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950'
                                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                                        }`}
                                      >
                                        {choice}
                                      </button>
                                    );
                                  })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase dark:text-slate-400">
                          <span>↑ {activeStop.buildTask.leftHint}</span>
                          <span>↓ {activeStop.buildTask.rightHint}</span>
                        </div>
                        <div className="space-y-2.5">
                          {stopState.orderAnswers.map((label, idx) => {
                            const expected =
                              activeStop.buildTask.type === 'order'
                                ? activeStop.buildTask.correctOrder[idx]
                                : '';
                            const isCorrect = label === expected;
                            return (
                              <div
                                key={`${label}-${idx}`}
                                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                                  buildChecked
                                    ? isCorrect
                                      ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30'
                                      : 'border-rose-400 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/30'
                                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <span
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white"
                                    style={{
                                      backgroundColor: activeStop.accentHex,
                                    }}
                                  >
                                    {idx + 1}
                                  </span>
                                  <div>
                                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                      {label}
                                    </p>
                                    {showBuildAnswers && (
                                      <p className="text-xs text-emerald-700 dark:text-emerald-400">
                                        {idx + 1}. sıra: {expected}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={idx === 0}
                                    onClick={() => handleMoveOrderItem(idx, -1)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                                    aria-label="Yukarı taşı"
                                  >
                                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={
                                      idx === stopState.orderAnswers.length - 1
                                    }
                                    onClick={() => handleMoveOrderItem(idx, 1)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                                    aria-label="Aşağı taşı"
                                  >
                                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200">
                            {activeStop.buildTask.notePrompt}
                          </label>
                          <textarea
                            rows={2}
                            value={stopState.buildNote}
                            onChange={(e) =>
                              updateStopState(activeStop.id, (prev) => ({
                                ...prev,
                                buildNote: e.target.value,
                              }))
                            }
                            placeholder="Kısa açıklamanı buraya yazabilirsin..."
                            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCheckBuild}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Kontrol Et</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowBuildAnswers((v) => !v)}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          {showBuildAnswers ? (
                            <>
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                              <span>Gizle</span>
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4" aria-hidden="true" />
                              <span>Cevapları Göster</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleResetBuild}
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sıfırla</span>
                        </button>
                        {stopState.buildDone && (
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            İnşa Et yıldızı kazanıldı!
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveTaskTab('challenge')}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span>4 · Meydan Oku&apos;ya Geç</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* 4. CHALLENGE */}
                {activeTaskTab === 'challenge' && (
                  <div className="space-y-8">
                    {/* Part A: True/False */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                          A) Doğru mu, Yanlış mı?
                        </h3>
                        <span className="text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                          {tfCorrectCount} / {activeStop.trueFalse.length} doğru
                        </span>
                      </div>
                      <div className="mt-3 space-y-2.5">
                        {activeStop.trueFalse.map((q) => {
                          const picked = stopState.tfAnswers[q.id];
                          const correct = picked === q.answer;
                          return (
                            <div
                              key={q.id}
                              className={`flex flex-col gap-2.5 rounded-xl border p-3.5 sm:flex-row sm:items-center sm:justify-between ${
                                picked
                                  ? correct
                                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/25'
                                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/25'
                                  : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
                              }`}
                            >
                              <p className="text-sm text-slate-800 dark:text-slate-200">
                                <span className="mr-2 font-bold text-slate-500">
                                  {q.id}.
                                </span>
                                {q.statement}
                              </p>
                              <div className="flex shrink-0 items-center gap-2">
                                {(['D', 'Y'] as const).map((opt) => {
                                  const isPicked = picked === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => handleAnswerTf(q.id, opt)}
                                      className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-colors ${
                                        isPicked
                                          ? opt === q.answer
                                            ? 'border-emerald-600 bg-emerald-600 text-white'
                                            : 'border-rose-600 bg-rose-600 text-white'
                                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Part B: Cipher */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                            B) Şifreyi Çöz
                          </h3>
                          <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                            İpucu: <strong>{activeStop.cipher.hint}</strong>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleCipherBackspace}
                            disabled={stopState.cipherUsedIndices.length === 0}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          >
                            Geri Al
                          </button>
                          <button
                            type="button"
                            onClick={handleCipherClear}
                            disabled={stopState.cipherUsedIndices.length === 0}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          >
                            Temizle
                          </button>
                        </div>
                      </div>

                      {/* Scrambled clickable tiles */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {activeStop.cipher.scrambledLetters.map(
                          (letter, idx) => {
                            const used =
                              stopState.cipherUsedIndices.includes(idx);
                            return (
                              <button
                                key={`${letter}-${idx}`}
                                type="button"
                                disabled={used}
                                onClick={() => handlePickCipherTile(idx)}
                                className={`flex h-11 w-11 items-center justify-center rounded-lg text-base font-extrabold text-white transition-all ${
                                  used
                                    ? 'cursor-default opacity-25'
                                    : 'shadow-sm hover:-translate-y-0.5'
                                }`}
                                style={{
                                  backgroundColor: activeStop.accentHex,
                                }}
                              >
                                {letter}
                              </button>
                            );
                          }
                        )}
                      </div>

                      {/* Answer slots */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {Array.from({
                          length: activeStop.cipher.answer.length,
                        }).map((_, slotIdx) => {
                          const tileIdx = stopState.cipherUsedIndices[slotIdx];
                          const ch =
                            tileIdx !== undefined
                              ? activeStop.cipher.scrambledLetters[tileIdx]
                              : '';
                          return (
                            <div
                              key={slotIdx}
                              className={`flex h-11 w-10 items-center justify-center rounded-lg border-2 text-base font-extrabold ${
                                isCipherComplete
                                  ? isCipherCorrect
                                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                    : 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                                  : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {ch}
                            </div>
                          );
                        })}
                      </div>

                      {isCipherCorrect && (
                        <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Tebrikler! Şifre doğru: {activeStop.cipher.answer}
                        </p>
                      )}
                      {isCipherComplete && !isCipherCorrect && (
                        <p className="mt-3 text-sm font-medium text-rose-600 dark:text-rose-400">
                          Sıralama tam uymadı, harfleri temizleyip yeniden dene.
                        </p>
                      )}
                    </div>

                    {/* Part C: Reflection */}
                    <div>
                      <label className="block font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        C) Bu durakta öğrendiğim en ilginç şey:
                      </label>
                      <textarea
                        rows={3}
                        value={stopState.reflection}
                        onChange={(e) =>
                          updateStopState(activeStop.id, (prev) => ({
                            ...prev,
                            reflection: e.target.value,
                          }))
                        }
                        placeholder="Kendi cümlelerinle kısa bir not bırak..."
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {stopState.challengeDone ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                            Meydan Oku yıldızı kazanıldı!
                          </span>
                        ) : (
                          <span>
                            Yıldız için: D/Y ({tfAnsweredCount}/5 işaretli,{' '}
                            {tfCorrectCount}/5 doğru) ve şifre çözülmeli.
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCardFilterStopId(activeStop.id);
                            setActiveMainTab('cards');
                          }}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Layers className="h-4 w-4" aria-hidden="true" />
                          <span>Bu Durağın Kartları</span>
                        </button>
                        {activeStop.id < SCIENCE_PATH_STOPS.length && (
                          <button
                            type="button"
                            onClick={() =>
                              openStop(activeStop.id + 1, 'explore')
                            }
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                          >
                            <span>Sonraki Durak</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FLASHCARDS */}
        {activeMainTab === 'cards' && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center gap-2">
                <label
                  htmlFor="card-filter-select"
                  className="text-xs font-bold text-slate-600 uppercase dark:text-slate-400"
                >
                  Durak:
                </label>
                <select
                  id="card-filter-select"
                  value={cardFilterStopId}
                  onChange={(e) =>
                    setCardFilterStopId(
                      e.target.value === 'all' ? 'all' : Number(e.target.value)
                    )
                  }
                  className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="all">
                    Tümü ({ALL_SCIENCE_PATH_FLASHCARDS.length} kart)
                  </option>
                  {SCIENCE_PATH_STOPS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code} · {s.title} (8 kart)
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-semibold tabular-nums">
                  {cardIndex + 1} / {orderedCards.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCardOrder((prev) => shuffleArray(prev));
                    setCardIndex(0);
                    setCardFlipped(false);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Karıştır</span>
                </button>
              </div>
            </div>

            {currentCard && (
              <div className="mx-auto max-w-xl">
                {(() => {
                  const cardStop = SCIENCE_PATH_STOPS.find(
                    (s) => s.id === currentCard.stopId
                  );
                  return (
                    <button
                      type="button"
                      onClick={() => setCardFlipped((v) => !v)}
                      className="flex min-h-[250px] w-full flex-col justify-between rounded-2xl border-2 p-7 text-left shadow-sm transition-all hover:shadow-md"
                      style={{
                        borderColor: cardStop?.accentHex ?? '#0F2D59',
                        backgroundColor: cardFlipped
                          ? undefined
                          : cardStop?.accentHex ?? '#0F2D59',
                      }}
                    >
                      <div
                        className={`flex w-full items-center justify-between text-xs font-semibold ${
                          cardFlipped
                            ? 'text-slate-500 dark:text-slate-400'
                            : 'text-white/80'
                        }`}
                      >
                        <span>
                          DURAK {cardStop?.code} · {cardStop?.title}
                        </span>
                        <span>
                          #{currentCard.num} · {cardFlipped ? 'Tanım' : 'Kavram'}
                        </span>
                      </div>

                      <div className="py-8 text-center">
                        <p
                          className={`font-display text-2xl font-extrabold sm:text-3xl ${
                            cardFlipped
                              ? 'text-slate-900 dark:text-slate-100'
                              : 'text-white'
                          }`}
                        >
                          {cardFlipped ? currentCard.back : currentCard.front}
                        </p>
                      </div>

                      <p
                        className={`text-center text-xs font-medium ${
                          cardFlipped
                            ? 'text-slate-500 dark:text-slate-400'
                            : 'text-white/75'
                        }`}
                      >
                        {cardFlipped
                          ? 'Ön yüze dönmek için tıkla'
                          : 'Tanımı görmek için karta tıkla'}
                      </p>
                    </button>
                  );
                })()}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={cardIndex === 0}
                    onClick={() => {
                      setCardIndex((i) => Math.max(0, i - 1));
                      setCardFlipped(false);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Önceki</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleCardMastered(currentCard.id)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      isCurrentCardMastered
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-emerald-400 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isCurrentCardMastered ? 'Biliyorum ✓' : 'Biliyorum Olarak İşaretle'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={cardIndex >= orderedCards.length - 1}
                    onClick={() => {
                      setCardIndex((i) =>
                        Math.min(orderedCards.length - 1, i + 1)
                      );
                      setCardFlipped(false);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173f78] disabled:opacity-40 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                  >
                    <span>Sonraki</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick jump list */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {orderedCards.map((card, i) => {
                const mastered = progress.masteredCards.includes(card.id);
                const selected = i === cardIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setCardIndex(i);
                      setCardFlipped(false);
                    }}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-[#0F2D59] bg-[#0F2D59]/10 text-[#0F2D59] dark:border-amber-400 dark:bg-amber-400/15 dark:text-amber-300'
                        : mastered
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <span className="truncate">{card.front}</span>
                    {mastered && (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: ANSWER KEY */}
        {activeMainTab === 'answers' && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {SCIENCE_PATH_STOPS.map((stop) => {
              const buildSummary =
                stop.buildTask.type === 'match'
                  ? stop.buildTask.items
                      .map((it, idx) => `${idx + 1}-${it.answer}`)
                      .join(', ')
                  : stop.buildTask.correctOrder.join(' › ');
              return (
                <article
                  key={stop.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: stop.accentHex }}
                  />
                  <div className="space-y-2.5 p-5">
                    <h3
                      className="font-display text-base font-bold"
                      style={{ color: stop.accentHex }}
                    >
                      {stop.code} · {stop.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        Renklendir:{' '}
                      </strong>
                      {stop.colorLabels
                        .map((lbl) => `${lbl.id}-${lbl.answer}`)
                        .join(', ')}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        İnşa Et:{' '}
                      </strong>
                      {buildSummary}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        Meydan Oku:{' '}
                      </strong>
                      {stop.trueFalse
                        .map((q) => `${q.id}-${q.answer}`)
                        .join(' ')}{' '}
                      ·{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        Şifre:{' '}
                      </strong>
                      {stop.cipher.answer}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
