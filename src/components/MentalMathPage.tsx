import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Gamepad2,
  LayoutGrid,
  Lightbulb,
  Medal,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Table2,
  Target,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import type { PageRoute } from '../types/lgs';
import {
  computeMedal,
  DIAGNOSTIC_TEST,
  FDP_REFERENCE,
  GENERAL_EXAM_1,
  GENERAL_EXAM_2,
  isAnswerCorrect,
  loadMentalProgress,
  MENTAL_CHAPTERS,
  NEW_GEN_QUESTIONS,
  PERFECT_CUBES,
  PERFECT_SQUARES,
  POWERS_TABLE,
  saveMentalProgress,
  type McqQuestion,
  type MedalTier,
  type MentalChapter,
  type MentalMathProgress,
  type MentalTechnique,
  type TechniqueVisualType,
} from '../data/mentalMath';
import MentalMathGames from './MentalMathGames';

interface MentalMathPageProps {
  initialChapterId?: number;
  onNavigate: (route: PageRoute) => void;
}

type ViewMode =
  | 'hub'
  | 'diagnostic'
  | 'new-gen'
  | 'exam-1'
  | 'exam-2'
  | 'cheat-sheet'
  | 'reference'
  | 'chapter';

type ChapterTab = 'techniques' | 'practice' | 'speed' | 'game';

const QUICK_SYMBOLS = ['√', '²', '^', '−', '/', ',', '×'] as const;

function formatElapsed(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getMedalMeta(medal: MedalTier): {
  label: string;
  className: string;
  iconClass: string;
} {
  switch (medal) {
    case 'gold':
      return {
        label: 'Altın Madalya',
        className:
          'text-amber-700 dark:text-amber-300 font-semibold',
        iconClass: 'text-amber-500',
      };
    case 'silver':
      return {
        label: 'Gümüş Madalya',
        className:
          'text-slate-600 dark:text-slate-300 font-semibold',
        iconClass: 'text-slate-400',
      };
    case 'bronze':
      return {
        label: 'Bronz Madalya',
        className:
          'text-orange-700 dark:text-orange-300 font-semibold',
        iconClass: 'text-orange-500',
      };
    default:
      return {
        label: 'Madalya yok',
        className: 'text-slate-500 dark:text-slate-400',
        iconClass: 'text-slate-400',
      };
  }
}

function todayFormatted(): string {
  return new Date().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function SymbolToolbar({
  onInsert,
  compact = false,
}: {
  onInsert: (symbol: string) => void;
  compact?: boolean;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="group"
      aria-label="Hızlı sembol ekle"
    >
      <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
        Sembol:
      </span>
      {QUICK_SYMBOLS.map((sym) => (
        <button
          key={sym}
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            onInsert(sym);
          }}
          className={`inline-flex items-center justify-center rounded-md border border-slate-300 bg-white font-mono font-semibold text-slate-700 transition-colors hover:border-[#0F2D59] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-amber-400 dark:hover:bg-slate-700 ${
            compact ? 'h-8 min-w-[32px] px-2 text-xs' : 'h-9 min-w-[36px] px-2.5 text-sm'
          }`}
          aria-label={`${sym} sembolünü ekle`}
        >
          {sym}
        </button>
      ))}
    </div>
  );
}

function TechniqueVisualDiagram({ visual }: { visual: TechniqueVisualType }) {
  if (visual === 'number-line-jump') {
    return (
      <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 dark:border-sky-900/60 dark:bg-sky-950/20">
        <p className="mb-2 text-xs font-semibold text-sky-900 dark:text-sky-200">
          Sayı doğrusunda sıçrayarak fark bulma: 1000 − 637 = 363
        </p>
        <svg viewBox="0 0 560 110" className="w-full max-w-xl" role="img" aria-label="637'den 700'e +63 ve 700'den 1000'e +300 sıçrama">
          <line x1="36" y1="74" x2="524" y2="74" stroke="currentColor" className="text-slate-400 dark:text-slate-500" strokeWidth="2.5" />
          <path d="M 60 74 Q 115 24 170 74" fill="none" stroke="#0284c7" strokeWidth="3" />
          <path d="M 170 74 Q 335 12 500 74" fill="none" stroke="#0f2d59" className="dark:stroke-amber-400" strokeWidth="3" />
          <text x="115" y="36" textAnchor="middle" className="fill-sky-700 font-mono text-[14px] font-bold dark:fill-sky-300">+63</text>
          <text x="335" y="28" textAnchor="middle" className="fill-[#0F2D59] font-mono text-[14px] font-bold dark:fill-amber-300">+300</text>
          <circle cx="60" cy="74" r="6" fill="#0284c7" />
          <circle cx="170" cy="74" r="6" fill="#0f2d59" className="dark:fill-amber-400" />
          <circle cx="500" cy="74" r="6" fill="#0f2d59" className="dark:fill-amber-400" />
          <text x="60" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold dark:fill-slate-200">637</text>
          <text x="170" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold dark:fill-slate-200">700</text>
          <text x="500" y="96" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold dark:fill-slate-200">1000</text>
        </svg>
      </div>
    );
  }

  if (visual === 'area-split') {
    return (
      <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4 dark:border-orange-900/60 dark:bg-orange-950/20">
        <p className="mb-2 text-xs font-semibold text-orange-900 dark:text-orange-200">
          Alan modeliyle parçalama: 36 × 14 = 36 × (10 + 4)
        </p>
        <svg viewBox="0 0 460 120" className="w-full max-w-md" role="img" aria-label="36 çarpı 10 eşittir 360 ve 36 çarpı 4 eşittir 144 alan modeli">
          <rect x="44" y="20" width="260" height="72" rx="6" fill="#ffedd5" stroke="#c2410c" strokeWidth="2.5" className="dark:fill-orange-950/70 dark:stroke-orange-400" />
          <rect x="304" y="20" width="116" height="72" rx="6" fill="#fed7aa" stroke="#c2410c" strokeWidth="2.5" className="dark:fill-orange-900/60 dark:stroke-orange-400" />
          <text x="26" y="61" textAnchor="middle" className="fill-slate-800 font-mono text-[14px] font-bold dark:fill-slate-200">36</text>
          <text x="174" y="61" textAnchor="middle" className="fill-orange-950 font-mono text-[15px] font-bold dark:fill-orange-100">36 × 10 = 360</text>
          <text x="362" y="61" textAnchor="middle" className="fill-orange-950 font-mono text-[14px] font-bold dark:fill-orange-100">36 × 4 = 144</text>
          <text x="174" y="110" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-semibold dark:fill-slate-300">10</text>
          <text x="362" y="110" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-semibold dark:fill-slate-300">4</text>
        </svg>
      </div>
    );
  }

  if (visual === 'diff-squares-box') {
    return (
      <div className="rounded-xl border border-purple-200 bg-purple-50/60 p-4 dark:border-purple-900/60 dark:bg-purple-950/20">
        <p className="mb-2 text-xs font-semibold text-purple-900 dark:text-purple-200">
          Geometrik anlam: 50² − 2² = 48 × 52
        </p>
        <svg viewBox="0 0 460 118" className="w-full max-w-md" role="img" aria-label="50'nin karesinden 2'nin karesi çıkarılınca 48 çarpı 52 dikdörtgeni kalır">
          <rect x="28" y="14" width="90" height="90" rx="4" fill="#f3e8ff" stroke="#7e22ce" strokeWidth="2.5" className="dark:fill-purple-950/70 dark:stroke-purple-400" />
          <rect x="94" y="80" width="24" height="24" fill="#ffffff" stroke="#7e22ce" strokeWidth="2" className="dark:fill-slate-900 dark:stroke-purple-400" />
          <text x="68" y="58" textAnchor="middle" className="fill-purple-950 font-mono text-[15px] font-bold dark:fill-purple-100">50²</text>
          <text x="132" y="96" className="fill-purple-900 font-mono text-[12px] font-bold dark:fill-purple-300">− 2²</text>
          <text x="195" y="65" textAnchor="middle" className="fill-slate-700 font-mono text-[22px] font-bold dark:fill-slate-200">=</text>
          <rect x="235" y="24" width="185" height="70" rx="4" fill="#f3e8ff" stroke="#7e22ce" strokeWidth="2.5" className="dark:fill-purple-950/70 dark:stroke-purple-400" />
          <text x="327" y="64" textAnchor="middle" className="fill-purple-950 font-mono text-[16px] font-bold dark:fill-purple-100">48 × 52 = 2496</text>
        </svg>
      </div>
    );
  }

  if (visual === 'power-ladder') {
    const steps = Array.from({ length: 10 }, (_, idx) => ({
      e: idx + 1,
      v: 2 ** (idx + 1),
      h: 22 + idx * 8,
    }));
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4 dark:border-teal-900/60 dark:bg-teal-950/20">
        <p className="mb-3 text-xs font-semibold text-teal-900 dark:text-teal-200">
          2’nin kuvvet merdiveni: Her adım bir öncekinin 2 katı
        </p>
        <div className="flex items-end gap-1.5 overflow-x-auto pb-1">
          {steps.map((st) => (
            <div key={st.e} className="flex min-w-[44px] flex-1 flex-col items-center">
              <span className="mb-1 font-mono text-[11px] font-bold text-teal-800 dark:text-teal-300">
                2<sup>{st.e}</sup>
              </span>
              <div
                style={{ height: `${st.h}px` }}
                className={`flex w-full items-end justify-center rounded-t-md pb-1 font-mono text-[11px] font-bold text-white tabular-nums ${
                  st.e >= 9 ? 'bg-[#0F2D59] dark:bg-amber-500 dark:text-slate-950' : 'bg-teal-600 dark:bg-teal-700'
                }`}
              >
                {st.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual === 'sqrt-line') {
    return (
      <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4 dark:border-violet-900/60 dark:bg-violet-950/20">
        <p className="mb-2 text-xs font-semibold text-violet-900 dark:text-violet-200">
          Kök tahmini: √70, √64 = 8 ile √81 = 9 arasında ve 8’e daha yakın
        </p>
        <svg viewBox="0 0 540 100" className="w-full max-w-xl" role="img" aria-label="Kök 70 sayısı kök 64 ile kök 81 arasındadır ve 8'e yakındır">
          <line x1="40" y1="52" x2="500" y2="52" stroke="currentColor" className="text-slate-400 dark:text-slate-500" strokeWidth="3" />
          <line x1="70" y1="52" x2="225" y2="52" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
          <circle cx="70" cy="52" r="7" fill="#0f2d59" className="dark:fill-slate-100" />
          <circle cx="225" cy="52" r="7" fill="#7c3aed" />
          <circle cx="470" cy="52" r="7" fill="#0f2d59" className="dark:fill-slate-100" />
          <text x="70" y="34" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold dark:fill-slate-200">√64</text>
          <text x="225" y="34" textAnchor="middle" className="fill-violet-700 font-mono text-[14px] font-bold dark:fill-violet-300">√70</text>
          <text x="470" y="34" textAnchor="middle" className="fill-slate-700 font-mono text-[13px] font-bold dark:fill-slate-200">√81</text>
          <text x="70" y="78" textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold dark:fill-slate-200">8</text>
          <text x="225" y="78" textAnchor="middle" className="fill-violet-700 font-mono text-[13px] font-bold dark:fill-violet-300">≈ 8,4</text>
          <text x="470" y="78" textAnchor="middle" className="fill-slate-800 font-mono text-[13px] font-bold dark:fill-slate-200">9</text>
          <text x="148" y="95" textAnchor="middle" className="fill-violet-700 font-sans text-[11px] font-semibold dark:fill-violet-300">fark: 6</text>
          <text x="348" y="95" textAnchor="middle" className="fill-slate-500 font-sans text-[11px] font-semibold dark:fill-slate-400">fark: 11</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-900/60 dark:bg-rose-950/20">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-rose-900 dark:text-rose-200">
        <span>%10’luk dilimlerle parçalama: 240 sayısının %35’i</span>
        <span className="font-mono tabular-nums">tamamı = 240</span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 10 }, (_, idx) => {
          const isFull = idx < 3;
          const isHalf = idx === 3;
          return (
            <div
              key={idx}
              className={`relative flex h-9 items-center justify-center overflow-hidden rounded border font-mono text-xs font-bold tabular-nums ${
                isFull
                  ? 'border-rose-700 bg-rose-700 text-white dark:border-rose-500 dark:bg-rose-600'
                  : isHalf
                  ? 'border-rose-500 bg-white text-rose-800 dark:border-rose-500 dark:bg-slate-900 dark:text-rose-200'
                  : 'border-rose-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500'
              }`}
            >
              {isHalf && (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/2 bg-rose-300/70 dark:bg-rose-500/40"
                />
              )}
              <span className="relative z-10">{isFull ? '24' : isHalf ? '12' : ''}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 font-mono text-xs font-semibold text-rose-900 tabular-nums dark:text-rose-200">
        %30 = 72 · %5 = 12 → Toplam: 84
      </p>
    </div>
  );
}

function TechniqueCard({
  chapter,
  tech,
  isLearned,
  solvedTryItIds,
  onToggleLearned,
  onSolveTryIt,
}: {
  chapter: MentalChapter;
  tech: MentalTechnique;
  isLearned: boolean;
  solvedTryItIds: Set<string>;
  onToggleLearned: (code: string) => void;
  onSolveTryIt: (key: string) => void;
}) {
  const [visibleSteps, setVisibleSteps] = useState(1);
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [showAns, setShowAns] = useState<Record<number, boolean>>({});
  const activeInputId = useRef<number | null>(null);

  const allShown = visibleSteps >= tech.steps.length;

  const handleInsertSymbol = (sym: string) => {
    const targetId = activeInputId.current ?? tech.tryIt[0]?.id;
    if (targetId === undefined) return;
    setInputs((prev) => ({ ...prev, [targetId]: `${prev[targetId] ?? ''}${sym}` }));
    setChecked((prev) => ({ ...prev, [targetId]: false }));
  };

  const handleCheck = (itemId: number, expected: string) => {
    const val = inputs[itemId] ?? '';
    setChecked((prev) => ({ ...prev, [itemId]: true }));
    if (isAnswerCorrect(val, expected)) {
      onSolveTryIt(`${tech.code}-${itemId}`);
    }
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono font-bold text-white ${chapter.badgeBg}`}
            >
              {tech.code}
            </span>
            <span className="text-slate-500 dark:text-slate-400">Ne zaman?</span>
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            {tech.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{tech.when}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggleLearned(tech.code)}
          className={`inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            isLearned
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <CheckCircle2
            className={`h-4 w-4 ${isLearned ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
            aria-hidden="true"
          />
          {isLearned ? 'Öğrenildi' : 'Öğrendim olarak işaretle'}
        </button>
      </div>

      {/* Step-by-step interactive walkthrough */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-6 text-center lg:col-span-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            Örnek İşlem
          </span>
          <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums sm:text-3xl dark:text-slate-100">
            {tech.examplePrompt}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-8 dark:border-slate-800 dark:bg-slate-800/40">
          <ol className="space-y-2.5">
            {tech.steps.map((step, idx) => {
              const revealed = idx < visibleSteps;
              return (
                <li
                  key={idx}
                  className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5 transition-opacity ${
                    revealed
                      ? 'border-slate-200 bg-white opacity-100 dark:border-slate-700 dark:bg-slate-900'
                      : 'border-dashed border-slate-200 bg-slate-100/70 opacity-50 dark:border-slate-700 dark:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        revealed
                          ? 'bg-[#0F2D59] text-white dark:bg-amber-500 dark:text-slate-950'
                          : 'bg-slate-300 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums sm:text-base dark:text-slate-100">
                      {revealed ? step.expression : '• • •'}
                    </span>
                  </div>
                  <span className="text-right text-xs font-medium text-slate-500 dark:text-slate-400">
                    {revealed ? step.label : 'Gizli adım'}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {!allShown ? (
              <button
                type="button"
                onClick={() => setVisibleSteps((v) => Math.min(tech.steps.length, v + 1))}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                Adım İleri
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleSteps(1)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Başa Al
              </button>
            )}
            {!allShown && (
              <button
                type="button"
                onClick={() => setVisibleSteps(tech.steps.length)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Tümünü Göster
              </button>
            )}
          </div>
        </div>
      </div>

      {tech.visual && (
        <div className="mt-4">
          <TechniqueVisualDiagram visual={tech.visual} />
        </div>
      )}

      {/* Explanation cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#0F2D59] dark:text-amber-300">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            Neden çalışır?
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {tech.why}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Bir örnek daha
          </p>
          <p className="mt-1.5 font-mono text-xs font-semibold leading-relaxed text-slate-800 tabular-nums dark:text-slate-200">
            {tech.extraExample}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
          <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Dikkat
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
            {tech.caution}
          </p>
        </div>
      </div>

      {/* Sıra sende */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Sıra sende · 4 hızlı işlem
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Zihinden çöz ve sonucu yazıp kontrol et.
            </p>
          </div>
          <SymbolToolbar compact onInsert={handleInsertSymbol} />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tech.tryIt.map((item) => {
            const key = `${tech.code}-${item.id}`;
            const val = inputs[item.id] ?? '';
            const isChecked = !!checked[item.id];
            const isRight = isAnswerCorrect(val, item.answer);
            const previouslySolved = solvedTryItIds.has(key);

            return (
              <div
                key={item.id}
                className={`rounded-lg border p-3 transition-colors ${
                  isChecked && isRight
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : isChecked && !isRight
                    ? 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                    : previouslySolved
                    ? 'border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-slate-900'
                    : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                <div className="mb-2 flex items-start justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {item.prompt}
                  </span>
                  {previouslySolved && !(isChecked && !isRight) && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-label="Daha önce doğru çözüldü"
                    />
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={val}
                    onFocus={() => {
                      activeInputId.current = item.id;
                    }}
                    onChange={(e) => {
                      setInputs((prev) => ({ ...prev, [item.id]: e.target.value }));
                      setChecked((prev) => ({ ...prev, [item.id]: false }));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCheck(item.id, item.answer);
                      }
                    }}
                    placeholder="Sonuç"
                    aria-label={`${item.prompt} cevabı`}
                    className="h-10 w-full min-w-0 rounded-md border border-slate-300 bg-white px-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:outline-none focus:ring-2 focus:ring-[#0F2D59]/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheck(item.id, item.answer)}
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    Bak
                  </button>
                </div>

                {isChecked && (
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs font-medium">
                    {isRight ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Doğru
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Tekrar dene
                      </span>
                    )}
                    {!isRight && (
                      <button
                        type="button"
                        onClick={() =>
                          setShowAns((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className="text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                      >
                        {showAns[item.id] ? 'Gizle' : 'Cevabı gör'}
                      </button>
                    )}
                  </div>
                )}

                {showAns[item.id] && (
                  <p className="mt-1 font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-300">
                    Cevap: {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

function McqQuizRunner({
  quizKey,
  title,
  subtitle,
  questions,
  bestRecord,
  onSaveScore,
  onBack,
}: {
  quizKey: string;
  title: string;
  subtitle: string;
  questions: McqQuestion[];
  bestRecord?: { correct: number; total: number; timeSec: number; date: string };
  onSaveScore: (key: string, correct: number, total: number, timeSec: number) => void;
  onBack: () => void;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setRunning(true);
    setElapsed(0);
  }, [quizKey]);

  useEffect(() => {
    if (!running || submitted) return;
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(id);
  }, [running, submitted]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = useMemo(
    () =>
      questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [answers, questions]
  );

  const handleSubmit = () => {
    setSubmitted(true);
    setRunning(false);
    onSaveScore(quizKey, correctCount, questions.length, elapsed);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setRunning(true);
    setElapsed(0);
  };

  const LETTERS = ['A', 'B', 'C', 'D'] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kolay İşlemler’e dön
          </button>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-700 dark:bg-slate-800">
            <span className="flex items-center gap-1.5 font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
              <Timer className="h-4 w-4 text-amber-500" aria-hidden="true" />
              {formatElapsed(elapsed)}
            </span>
          </div>
          {!submitted && (
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {running ? 'Duraklat' : 'Devam'}
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Sıfırla
          </button>
        </div>
      </div>

      {bestRecord && (
        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
          Kayıtlı en iyi sonucun:{' '}
          <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {bestRecord.correct}/{bestRecord.total} doğru
          </span>{' '}
          ·{' '}
          <span className="font-mono tabular-nums">{formatElapsed(bestRecord.timeSec)}</span> ·{' '}
          {bestRecord.date}
        </p>
      )}

      {submitted && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/40">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-display text-lg font-bold text-emerald-900 dark:text-emerald-200">
                <Trophy className="h-5 w-5 text-amber-500" aria-hidden="true" />
                Sonuç: {correctCount} / {questions.length} doğru
              </p>
              <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                Süre: <span className="font-mono font-bold tabular-nums">{formatElapsed(elapsed)}</span> ·{' '}
                Başarı oranı:{' '}
                <span className="font-mono font-bold tabular-nums">
                  %{Math.round((correctCount / questions.length) * 100)}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Yeniden çöz
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;
          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  <span className="mr-2 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                    {q.id}.
                  </span>
                  {q.prompt}
                </p>
                {submitted && (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Doğru
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        {picked === undefined ? 'Boş' : 'Yanlış'}
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const selected = picked === idx;
                  const isAnswer = idx === q.correctIndex;

                  let style =
                    'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-[#0F2D59] hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-amber-400';

                  if (!submitted && selected) {
                    style =
                      'border-[#0F2D59] bg-[#0F2D59]/10 text-[#0F2D59] font-semibold dark:border-amber-400 dark:bg-amber-500/15 dark:text-amber-200';
                  } else if (submitted && isAnswer) {
                    style =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (submitted && selected && !isAnswer) {
                    style =
                      'border-rose-500 bg-rose-50 text-rose-900 font-semibold dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2 text-left text-sm transition-colors ${style}`}
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 font-mono text-xs font-bold">
                        {LETTERS[idx]}
                      </span>
                      <span className="font-mono tabular-nums">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                  <span className="font-semibold text-[#0F2D59] dark:text-amber-300">
                    Teknik {q.techniqueRef}:
                  </span>{' '}
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white/95 p-4 shadow-md backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95">
          <p className="text-sm font-medium text-slate-700 tabular-nums dark:text-slate-300">
            İşaretlenen: <strong>{answeredCount}</strong> / {questions.length}
          </p>
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Testi Bitir ve Kontrol Et
          </button>
        </div>
      )}
    </div>
  );
}

export default function MentalMathPage({
  initialChapterId,
  onNavigate,
}: MentalMathPageProps) {
  const validInitial =
    initialChapterId && initialChapterId >= 1 && initialChapterId <= MENTAL_CHAPTERS.length
      ? initialChapterId
      : null;

  const [view, setView] = useState<ViewMode>(validInitial ? 'chapter' : 'hub');
  const [chapterId, setChapterId] = useState<number>(validInitial ?? 1);
  const [chapterTab, setChapterTab] = useState<ChapterTab>('techniques');
  const [progress, setProgress] = useState<MentalMathProgress>(() => loadMentalProgress());

  // Practice tab state
  const [practiceFilter, setPracticeFilter] = useState<string>('all');
  const [practiceInputs, setPracticeInputs] = useState<Record<number, string>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<number, boolean>>({});
  const [practiceShowAns, setPracticeShowAns] = useState<Record<number, boolean>>({});
  const activePracticeId = useRef<number | null>(null);

  // Speed test tab state
  const [speedInputs, setSpeedInputs] = useState<Record<number, string>>({});
  const [speedElapsed, setSpeedElapsed] = useState(0);
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedSubmitted, setSpeedSubmitted] = useState(false);
  const activeSpeedId = useRef<number | null>(null);

  // Diagnostic state
  const [diagInputs, setDiagInputs] = useState<Record<number, string>>({});
  const [diagSubmitted, setDiagSubmitted] = useState(false);
  const activeDiagId = useRef<number | null>(null);

  useEffect(() => {
    if (initialChapterId && initialChapterId >= 1 && initialChapterId <= MENTAL_CHAPTERS.length) {
      setChapterId(initialChapterId);
      setView('chapter');
      setChapterTab('techniques');
    } else if (initialChapterId === undefined) {
      setView('hub');
    }
  }, [initialChapterId]);

  useEffect(() => {
    // Reset per-chapter ephemeral practice/speed state when switching chapters
    setPracticeFilter('all');
    setPracticeInputs({});
    setPracticeChecked({});
    setPracticeShowAns({});
    setSpeedInputs({});
    setSpeedElapsed(0);
    setSpeedRunning(false);
    setSpeedSubmitted(false);
    activePracticeId.current = null;
    activeSpeedId.current = null;
  }, [chapterId]);

  useEffect(() => {
    if (!speedRunning || speedSubmitted) return;
    const id = window.setInterval(() => setSpeedElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [speedRunning, speedSubmitted]);

  const updateProgress = (updater: (prev: MentalMathProgress) => MentalMathProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveMentalProgress(next);
      return next;
    });
  };

  const chapter = useMemo(
    () => MENTAL_CHAPTERS.find((c) => c.id === chapterId) ?? MENTAL_CHAPTERS[0],
    [chapterId]
  );

  const solvedTryItSet = useMemo(() => new Set(progress.solvedTryIt), [progress.solvedTryIt]);
  const solvedPracticeSet = useMemo(() => new Set(progress.solvedPractice), [progress.solvedPractice]);
  const learnedTechSet = useMemo(
    () => new Set(progress.completedTechniques),
    [progress.completedTechniques]
  );
  const completedGameSet = useMemo(
    () => new Set(progress.completedGames),
    [progress.completedGames]
  );

  const earnedMedalCount = useMemo(
    () =>
      Object.values(progress.speedTests).filter(
        (rec) => rec.medal && rec.medal !== 'none'
      ).length,
    [progress.speedTests]
  );

  const openChapter = (id: number, tab: ChapterTab = 'techniques') => {
    setChapterId(id);
    setChapterTab(tab);
    setView('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLearned = (code: string) => {
    updateProgress((prev) => {
      const exists = prev.completedTechniques.includes(code);
      return {
        ...prev,
        completedTechniques: exists
          ? prev.completedTechniques.filter((c) => c !== code)
          : [...prev.completedTechniques, code],
      };
    });
  };

  const handleSolveTryIt = (key: string) => {
    updateProgress((prev) =>
      prev.solvedTryIt.includes(key)
        ? prev
        : { ...prev, solvedTryIt: [...prev.solvedTryIt, key] }
    );
  };

  const handlePracticeCheck = (itemId: number, expected: string) => {
    const val = practiceInputs[itemId] ?? '';
    setPracticeChecked((prev) => ({ ...prev, [itemId]: true }));
    if (isAnswerCorrect(val, expected)) {
      const key = `${chapter.id}-${itemId}`;
      updateProgress((prev) =>
        prev.solvedPractice.includes(key)
          ? prev
          : { ...prev, solvedPractice: [...prev.solvedPractice, key] }
      );
    }
  };

  const handleFinishSpeedTest = () => {
    setSpeedRunning(false);
    setSpeedSubmitted(true);
    const correct = chapter.speedTest.questions.reduce(
      (acc, q) => acc + (isAnswerCorrect(speedInputs[q.id] ?? '', q.answer) ? 1 : 0),
      0
    );
    const medal = computeMedal(correct, speedElapsed, chapter.speedTest);

    updateProgress((prev) => {
      const existing = prev.speedTests[chapter.id];
      const rank: Record<MedalTier, number> = { none: 0, bronze: 1, silver: 2, gold: 3 };
      const shouldReplaceBest =
        !existing ||
        correct > existing.bestCorrect ||
        (correct === existing.bestCorrect && speedElapsed < existing.bestTimeSec);

      const bestMedal =
        existing && rank[existing.medal] > rank[medal] ? existing.medal : medal;

      return {
        ...prev,
        speedTests: {
          ...prev.speedTests,
          [chapter.id]: {
            bestCorrect: shouldReplaceBest ? correct : existing.bestCorrect,
            bestTimeSec: shouldReplaceBest ? speedElapsed : existing.bestTimeSec,
            medal: bestMedal,
            attempts: (existing?.attempts ?? 0) + 1,
            lastDate: todayFormatted(),
          },
        },
      };
    });
  };

  const handleCompleteGame = (cid: number) => {
    updateProgress((prev) =>
      prev.completedGames.includes(cid)
        ? prev
        : { ...prev, completedGames: [...prev.completedGames, cid] }
    );
  };

  const handleSaveQuizScore = (key: string, correct: number, total: number, timeSec: number) => {
    updateProgress((prev) => {
      const existing = prev.quizScores[key];
      const better =
        !existing ||
        correct > existing.correct ||
        (correct === existing.correct && timeSec < existing.timeSec);
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [key]: better ? { correct, total, timeSec, date: todayFormatted() } : existing,
        },
      };
    });
  };

  const handleDiagnosticSubmit = () => {
    setDiagSubmitted(true);
    let correct = 0;
    const wrongChapterSet = new Set<number>();
    DIAGNOSTIC_TEST.forEach((q) => {
      if (isAnswerCorrect(diagInputs[q.id] ?? '', q.answer)) {
        correct += 1;
      } else {
        wrongChapterSet.add(q.chapterId);
      }
    });
    const wrongChapters = Array.from(wrongChapterSet).sort((a, b) => a - b);
    updateProgress((prev) => ({
      ...prev,
      diagnosticBest: {
        correct,
        total: DIAGNOSTIC_TEST.length,
        wrongChapters,
        date: todayFormatted(),
      },
    }));
  };

  const filteredPractice = useMemo(() => {
    if (practiceFilter === 'all') return chapter.practice;
    return chapter.practice.filter((p) => p.techCode === practiceFilter);
  }, [chapter.practice, practiceFilter]);

  const speedResults = useMemo(() => {
    if (!speedSubmitted) return null;
    const correct = chapter.speedTest.questions.reduce(
      (acc, q) => acc + (isAnswerCorrect(speedInputs[q.id] ?? '', q.answer) ? 1 : 0),
      0
    );
    const medal = computeMedal(correct, speedElapsed, chapter.speedTest);
    return { correct, total: chapter.speedTest.questions.length, medal };
  }, [speedSubmitted, chapter.speedTest, speedInputs, speedElapsed]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* ======================= OVERVIEW HUB ======================= */}
      {view === 'hub' && (
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  7. ve 8. Sınıf · Mental Aritmetik
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
                  Kolay İşlemler
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                  LGS’de hesap makinesi yok, süre ise sınırlı. 10 bölüm ve 40 zihinden işlem
                  tekniğini adım adım öğren, süreli hız testleriyle madalya topla ve 10
                  interaktif oyunla pekiştir.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openChapter(1, 'techniques')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    Bölüm 1’den Başla
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ name: 'booklets', bookletId: 'mental-aritmetik-7-8' })
                    }
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Kitapçığı Aç (PDF)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:w-[340px]">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-700 dark:bg-slate-800/70">
                  <p className="font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {progress.completedTechniques.length}/40
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    Teknik
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-700 dark:bg-slate-800/70">
                  <p className="font-mono text-2xl font-bold text-amber-600 tabular-nums dark:text-amber-400">
                    {earnedMedalCount}/10
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    Madalya
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center dark:border-slate-700 dark:bg-slate-800/70">
                  <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                    {progress.completedGames.length}/10
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    Oyun
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Quick-access strip */}
          <section>
            <h2 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Hızlı Başlangıç ve Değerlendirme
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  id: 'diagnostic' as const,
                  title: 'Başlangıç Testi',
                  meta: '20 soru · Eksik bölümlerini bul',
                  icon: Compass,
                  badge: progress.diagnosticBest
                    ? `${progress.diagnosticBest.correct}/20`
                    : null,
                },
                {
                  id: 'new-gen' as const,
                  title: 'Yeni Nesil Sorular',
                  meta: '12 soru · LGS tarzı problem',
                  icon: Target,
                  badge: progress.quizScores['new-gen']
                    ? `${progress.quizScores['new-gen'].correct}/12`
                    : null,
                },
                {
                  id: 'exam-1' as const,
                  title: 'Genel Deneme 1',
                  meta: '20 soru · Karma hız testi',
                  icon: Award,
                  badge: progress.quizScores['exam-1']
                    ? `${progress.quizScores['exam-1'].correct}/20`
                    : null,
                },
                {
                  id: 'exam-2' as const,
                  title: 'Genel Deneme 2',
                  meta: '20 soru · Karma hız testi',
                  icon: Trophy,
                  badge: progress.quizScores['exam-2']
                    ? `${progress.quizScores['exam-2'].correct}/20`
                    : null,
                },
                {
                  id: 'cheat-sheet' as const,
                  title: '40 Teknik Tek Sayfada',
                  meta: 'Özet kısayollar · Sınav öncesi tekrar',
                  icon: LayoutGrid,
                  badge: null,
                },
                {
                  id: 'reference' as const,
                  title: 'Hızlı Başvuru Tabloları',
                  meta: 'Kareler · Küpler · Kuvvetler · Yüzde',
                  icon: Table2,
                  badge: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setView(item.id);
                      if (item.id === 'diagnostic') setDiagSubmitted(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex min-h-[76px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#0F2D59] hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400 dark:hover:bg-slate-800/80"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2D59]/10 text-[#0F2D59] dark:bg-amber-500/15 dark:text-amber-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {item.meta}
                        </p>
                      </div>
                    </div>
                    {item.badge ? (
                      <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                        {item.badge}
                      </span>
                    ) : (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 10 Chapters Grid */}
          <section>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                  10 Bölümlük İnteraktif Atölye
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her bölümde 4 teknik, 36 alıştırma, 40 soruluk süreli hız testi ve 1 oyun var.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {MENTAL_CHAPTERS.map((ch) => {
                const learnedCount = ch.techniques.filter((t) =>
                  learnedTechSet.has(t.code)
                ).length;
                const speedRec = progress.speedTests[ch.id];
                const medalMeta = getMedalMeta(speedRec?.medal ?? 'none');
                const gameDone = completedGameSet.has(ch.id);

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => openChapter(ch.id, 'techniques')}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-mono text-xs font-bold text-white ${ch.badgeBg}`}
                        >
                          Bölüm {ch.id}
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
                          {learnedCount}/4 teknik
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-[#0F2D59] dark:text-slate-100 dark:group-hover:text-amber-300">
                        {ch.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {ch.motto}
                      </p>

                      {/* Simple horizontal progress bar */}
                      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full transition-all ${ch.badgeBg}`}
                          style={{ width: `${(learnedCount / 4) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                      <span className={`inline-flex items-center gap-1 ${medalMeta.className}`}>
                        <Medal className={`h-3.5 w-3.5 ${medalMeta.iconClass}`} aria-hidden="true" />
                        {speedRec
                          ? `${speedRec.bestCorrect}/40 · ${formatElapsed(speedRec.bestTimeSec)} · ${medalMeta.label}`
                          : 'Hız testi çözülmedi'}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          gameDone
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {gameDone ? 'Oyun tamam' : ch.gameTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ======================= DIAGNOSTIC TEST ======================= */}
      {view === 'diagnostic' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setView('hub')}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kolay İşlemler’e dön
            </button>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Başlamadan Önce: Neredesin?
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  20 işlemi kâğıtta hesap yapmadan çöz. Her bölümden sırayla 2 soru var.
                </p>
              </div>
              <SymbolToolbar
                compact
                onInsert={(sym) => {
                  const id = activeDiagId.current ?? DIAGNOSTIC_TEST[0].id;
                  setDiagInputs((prev) => ({ ...prev, [id]: `${prev[id] ?? ''}${sym}` }));
                }}
              />
            </div>
          </div>

          {diagSubmitted && progress.diagnosticBest && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/40">
              <p className="font-display text-lg font-bold text-amber-950 dark:text-amber-200">
                Başlangıç Sonucun: {progress.diagnosticBest.correct} /{' '}
                {progress.diagnosticBest.total} doğru
              </p>
              {progress.diagnosticBest.wrongChapters.length > 0 ? (
                <div className="mt-3">
                  <p className="text-sm text-amber-900 dark:text-amber-300">
                    Öncelik vermeni önerdiğimiz bölümler:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {progress.diagnosticBest.wrongChapters.map((cid) => {
                      const ch = MENTAL_CHAPTERS.find((c) => c.id === cid);
                      if (!ch) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => openChapter(cid, 'techniques')}
                          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-white ${ch.badgeBg}`}
                        >
                          Bölüm {cid}: {ch.shortTitle}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-sm font-medium text-emerald-800 dark:text-emerald-300">
                  Mükemmel! Tüm soruları doğru yaptın; doğrudan hız testlerine ve yeni nesil
                  sorulara geçebilirsin.
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DIAGNOSTIC_TEST.map((q) => {
              const val = diagInputs[q.id] ?? '';
              const isRight = isAnswerCorrect(val, q.answer);
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    diagSubmitted
                      ? isRight
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                        : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                      Soru {q.id}
                    </span>
                    <span>Bölüm {q.chapterId}</span>
                  </div>
                  <p className="mt-1.5 font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {q.prompt}
                  </p>
                  <input
                    type="text"
                    value={val}
                    disabled={diagSubmitted}
                    onFocus={() => {
                      activeDiagId.current = q.id;
                    }}
                    onChange={(e) =>
                      setDiagInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Cevabın"
                    aria-label={`Başlangıç testi soru ${q.id}`}
                    className="mt-2.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:outline-none focus:ring-2 focus:ring-[#0F2D59]/20 disabled:opacity-80 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  />
                  {diagSubmitted && (
                    <p
                      className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${
                        isRight
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isRight ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Doğru
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Doğru cevap: <span className="font-mono">{q.answer}</span>
                        </>
                      )}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!diagSubmitted ? (
              <button
                type="button"
                onClick={handleDiagnosticSubmit}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Değerlendir ve Önerileri Gör
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDiagInputs({});
                  setDiagSubmitted(false);
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Yeniden çöz
              </button>
            )}
          </div>
        </div>
      )}

      {/* ======================= MCQ QUIZZES ======================= */}
      {view === 'new-gen' && (
        <McqQuizRunner
          quizKey="new-gen"
          title="Yeni Nesil Sorular"
          subtitle="Soruyu oku, önce hangi tekniği kullanacağına karar ver. 12 LGS tarzı soru."
          questions={NEW_GEN_QUESTIONS}
          bestRecord={progress.quizScores['new-gen']}
          onSaveScore={handleSaveQuizScore}
          onBack={() => setView('hub')}
        />
      )}

      {view === 'exam-1' && (
        <McqQuizRunner
          quizKey="exam-1"
          title="Genel Deneme 1"
          subtitle="10 bölümden seçilmiş 20 soruluk karma zihinden işlem denemesi."
          questions={GENERAL_EXAM_1}
          bestRecord={progress.quizScores['exam-1']}
          onSaveScore={handleSaveQuizScore}
          onBack={() => setView('hub')}
        />
      )}

      {view === 'exam-2' && (
        <McqQuizRunner
          quizKey="exam-2"
          title="Genel Deneme 2"
          subtitle="10 bölümden seçilmiş 20 soruluk ikinci karma zihinden işlem denemesi."
          questions={GENERAL_EXAM_2}
          bestRecord={progress.quizScores['exam-2']}
          onSaveScore={handleSaveQuizScore}
          onBack={() => setView('hub')}
        />
      )}

      {/* ======================= CHEAT SHEET ======================= */}
      {view === 'cheat-sheet' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setView('hub')}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kolay İşlemler’e dön
            </button>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              40 Teknik Tek Sayfada
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Sınav öncesi hızlı tekrar için tüm bölümlerin kısayol özeti. İstediğin bölüme
              tıklayıp çalışabilirsin.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MENTAL_CHAPTERS.map((ch) => (
              <div
                key={ch.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {ch.id}. {ch.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => openChapter(ch.id, 'techniques')}
                    className="text-xs font-semibold text-[#0F2D59] hover:underline dark:text-amber-400"
                  >
                    Bölüme git
                  </button>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {ch.techniques.map((t) => (
                    <li key={t.code} className="text-sm">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        <span className="mr-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {t.code}
                        </span>
                        {t.title}
                      </p>
                      <p className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
                        {t.summaryShortcut}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ======================= REFERENCE TABLES ======================= */}
      {view === 'reference' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setView('hub')}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kolay İşlemler’e dön
            </button>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              Hızlı Başvuru Tabloları
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bunları görür görmez tanımak, 40 tekniğin hepsini hızlandırır.
            </p>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Tam Kareler (1² – 25²)
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {PERFECT_SQUARES.map((item) => (
                <div
                  key={item.base}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {item.base}² = <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Tam Küpler (1³ – 10³)
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {PERFECT_CUBES.map((item) => (
                <div
                  key={item.base}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {item.base}³ = <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              2, 3 ve 5’in Kuvvetleri
            </h3>
            <div className="space-y-4">
              {POWERS_TABLE.map((group) => (
                <div key={group.base}>
                  <p className="mb-2 text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                    {group.base}’in Kuvvetleri
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {group.items.map((it) => (
                      <div
                        key={it.e}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        {group.base}
                        <sup>{it.e}</sup> = <strong>{it.v}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Kesir · Ondalık · Yüzde Eşleşmeleri
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FDP_REFERENCE.map((row) => (
                <div
                  key={row.frac}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <span>{row.frac}</span>
                  <span className="text-slate-400">=</span>
                  <span>{row.dec}</span>
                  <span className="text-slate-400">=</span>
                  <span className="text-[#0F2D59] dark:text-amber-400">{row.pct}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ======================= CHAPTER WORKSPACE ======================= */}
      {view === 'chapter' && (
        <div className="space-y-6">
          {/* Chapter Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setView('hub')}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Tüm Bölümler
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={chapter.id === 1}
                  onClick={() => openChapter(chapter.id - 1, chapterTab)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Önceki
                </button>
                <button
                  type="button"
                  disabled={chapter.id === MENTAL_CHAPTERS.length}
                  onClick={() => openChapter(chapter.id + 1, chapterTab)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Sonraki
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-xs font-bold text-white ${chapter.badgeBg}`}
                >
                  Bölüm {chapter.id} / 10
                </span>
                <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-slate-100">
                  {chapter.title}
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {chapter.motto}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Öğrenilen:{' '}
                  <strong className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                    {chapter.techniques.filter((t) => learnedTechSet.has(t.code)).length}/4
                  </strong>
                </span>
                <span>
                  Alıştırma:{' '}
                  <strong className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                    {chapter.practice.filter((p) => solvedPracticeSet.has(`${chapter.id}-${p.id}`)).length}/
                    {chapter.practice.length}
                  </strong>
                </span>
              </div>
            </div>

            {/* 4 Workspace Tabs */}
            <div
              className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800"
              role="tablist"
              aria-label="Bölüm sekmeleri"
            >
              {(
                [
                  { id: 'techniques', label: 'Teknikler (4)', icon: Lightbulb },
                  { id: 'practice', label: `Alıştırma (${chapter.practice.length})`, icon: Target },
                  { id: 'speed', label: `Hız Testi (${chapter.speedTest.questions.length})`, icon: Clock },
                  { id: 'game', label: `Oyun: ${chapter.gameTitle}`, icon: Gamepad2 },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = chapterTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChapterTab(tab.id)}
                    className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: TEKNİKLER */}
          {chapterTab === 'techniques' && (
            <div className="space-y-6">
              {chapter.techniques.map((tech) => (
                <TechniqueCard
                  key={tech.code}
                  chapter={chapter}
                  tech={tech}
                  isLearned={learnedTechSet.has(tech.code)}
                  solvedTryItIds={solvedTryItSet}
                  onToggleLearned={handleToggleLearned}
                  onSolveTryIt={handleSolveTryIt}
                />
              ))}
            </div>
          )}

          {/* TAB 2: ALIŞTIRMA */}
          {chapterTab === 'practice' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPracticeFilter('all')}
                    className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      practiceFilter === 'all'
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    Tümü ({chapter.practice.length})
                  </button>
                  {chapter.techniques.map((t) => (
                    <button
                      key={t.code}
                      type="button"
                      onClick={() => setPracticeFilter(t.code)}
                      className={`min-h-[36px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                        practiceFilter === t.code
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {t.code}
                    </button>
                  ))}
                </div>

                <SymbolToolbar
                  compact
                  onInsert={(sym) => {
                    const id = activePracticeId.current ?? filteredPractice[0]?.id;
                    if (id === undefined) return;
                    setPracticeInputs((prev) => ({
                      ...prev,
                      [id]: `${prev[id] ?? ''}${sym}`,
                    }));
                    setPracticeChecked((prev) => ({ ...prev, [id]: false }));
                  }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPractice.map((item) => {
                  const key = `${chapter.id}-${item.id}`;
                  const val = practiceInputs[item.id] ?? '';
                  const isChecked = !!practiceChecked[item.id];
                  const isRight = isAnswerCorrect(val, item.answer);
                  const solved = solvedPracticeSet.has(key);

                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        isChecked && isRight
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                          : isChecked && !isRight
                          ? 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                          : solved
                          ? 'border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-slate-900'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-bold text-slate-500 dark:text-slate-400">
                          {item.id} {item.techCode ? `· Teknik ${item.techCode}` : ''}
                        </span>
                        {solved && (
                          <CheckCircle2
                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                            aria-label="Doğru çözüldü"
                          />
                        )}
                      </div>
                      <p className="mt-1.5 font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                        {item.prompt}
                      </p>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={val}
                          onFocus={() => {
                            activePracticeId.current = item.id;
                          }}
                          onChange={(e) => {
                            setPracticeInputs((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }));
                            setPracticeChecked((prev) => ({ ...prev, [item.id]: false }));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handlePracticeCheck(item.id, item.answer);
                            }
                          }}
                          placeholder="Sonuç"
                          aria-label={`Alıştırma ${item.id} cevabı`}
                          className="h-10 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-2.5 font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:outline-none focus:ring-2 focus:ring-[#0F2D59]/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() => handlePracticeCheck(item.id, item.answer)}
                          className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                        >
                          Kontrol
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                        <span>
                          {isChecked && isRight && (
                            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Doğru
                            </span>
                          )}
                          {isChecked && !isRight && (
                            <span className="inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-300">
                              <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              Tekrar dene
                            </span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPracticeShowAns((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          className="text-slate-500 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          {practiceShowAns[item.id] ? 'Gizle' : 'Cevabı göster'}
                        </button>
                      </div>

                      {practiceShowAns[item.id] && (
                        <p className="mt-1 font-mono text-xs font-bold text-[#0F2D59] dark:text-amber-300">
                          Cevap: {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: HIZ TESTİ */}
          {chapterTab === 'speed' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                      Hız Testi {chapter.id} · 40 Soru
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Madalya için en az{' '}
                      <strong className="font-mono">{chapter.speedTest.minCorrectForMedal}</strong>{' '}
                      doğru gerekir · Altın ≤ {chapter.speedTest.goldMinutes} dk · Gümüş ≤{' '}
                      {chapter.speedTest.silverMinutes} dk · Bronz ≤{' '}
                      {chapter.speedTest.bronzeMinutes} dk
                    </p>
                    {progress.speedTests[chapter.id] && (
                      <p className="mt-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                        En iyi kaydın:{' '}
                        <strong className="font-mono tabular-nums">
                          {progress.speedTests[chapter.id].bestCorrect}/40
                        </strong>{' '}
                        ·{' '}
                        <span className="font-mono tabular-nums">
                          {formatElapsed(progress.speedTests[chapter.id].bestTimeSec)}
                        </span>{' '}
                        · {getMedalMeta(progress.speedTests[chapter.id].medal).label}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-700 dark:bg-slate-800">
                      <span className="flex items-center gap-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                        <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
                        {formatElapsed(speedElapsed)}
                      </span>
                    </div>

                    {!speedSubmitted && (
                      <button
                        type="button"
                        onClick={() => setSpeedRunning((r) => !r)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 py-2 text-xs font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                      >
                        {speedRunning ? (
                          <>
                            <Pause className="h-4 w-4" aria-hidden="true" />
                            Durdur
                          </>
                        ) : (
                          <>
                            <Play className="h-4 w-4" aria-hidden="true" />
                            {speedElapsed > 0 ? 'Devam Et' : 'Başlat'}
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSpeedInputs({});
                        setSpeedElapsed(0);
                        setSpeedRunning(false);
                        setSpeedSubmitted(false);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Sıfırla
                    </button>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <SymbolToolbar
                    compact
                    onInsert={(sym) => {
                      const id = activeSpeedId.current ?? chapter.speedTest.questions[0]?.id;
                      if (id === undefined) return;
                      setSpeedInputs((prev) => ({
                        ...prev,
                        [id]: `${prev[id] ?? ''}${sym}`,
                      }));
                    }}
                  />
                </div>
              </div>

              {speedSubmitted && speedResults && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        <Medal
                          className={`h-6 w-6 ${getMedalMeta(speedResults.medal).iconClass}`}
                          aria-hidden="true"
                        />
                        {speedResults.correct} / {speedResults.total} doğru ·{' '}
                        {getMedalMeta(speedResults.medal).label}
                      </p>
                      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                        Tamamlama süren:{' '}
                        <strong className="font-mono tabular-nums">
                          {formatElapsed(speedElapsed)}
                        </strong>
                        {speedResults.medal === 'none' &&
                          ` · Madalya için en az ${chapter.speedTest.minCorrectForMedal} doğru ve ≤ ${chapter.speedTest.bronzeMinutes} dk gerekli.`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {chapter.speedTest.questions.map((q) => {
                  const val = speedInputs[q.id] ?? '';
                  const isRight = isAnswerCorrect(val, q.answer);
                  return (
                    <div
                      key={q.id}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
                        speedSubmitted
                          ? isRight
                            ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                            : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <span className="w-6 shrink-0 font-mono text-xs font-bold text-slate-400 tabular-nums">
                        {q.id}.
                      </span>
                      <span className="flex-1 font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                        {q.prompt}
                      </span>
                      <div className="flex w-32 shrink-0 flex-col items-end">
                        <input
                          type="text"
                          value={val}
                          disabled={speedSubmitted}
                          onFocus={() => {
                            activeSpeedId.current = q.id;
                            if (!speedRunning && !speedSubmitted && speedElapsed === 0) {
                              setSpeedRunning(true);
                            }
                          }}
                          onChange={(e) =>
                            setSpeedInputs((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder="?"
                          aria-label={`Hız testi soru ${q.id}`}
                          className="h-9 w-full rounded-md border border-slate-300 bg-white px-2 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:outline-none focus:ring-2 focus:ring-[#0F2D59]/20 disabled:opacity-80 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                        />
                        {speedSubmitted && !isRight && (
                          <span className="mt-0.5 font-mono text-[11px] font-bold text-rose-700 dark:text-rose-300">
                            Doğru: {q.answer}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!speedSubmitted && (
                <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white/95 p-4 shadow-md backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/95">
                  <span className="font-mono text-sm font-bold text-slate-800 tabular-nums dark:text-slate-200">
                    Süre: {formatElapsed(speedElapsed)} · Yanıtlanan:{' '}
                    {
                      chapter.speedTest.questions.filter(
                        (q) => (speedInputs[q.id] ?? '').trim().length > 0
                      ).length
                    }
                    /40
                  </span>
                  <button
                    type="button"
                    onClick={handleFinishSpeedTest}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0F2D59] px-5 py-2 text-sm font-semibold text-white hover:bg-[#193d73] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Testi Bitir ve Puanla
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: OYUN */}
          {chapterTab === 'game' && (
            <MentalMathGames
              chapter={chapter}
              isCompleted={completedGameSet.has(chapter.id)}
              onComplete={() => handleCompleteGame(chapter.id)}
            />
          )}
        </div>
      )}
    </div>
  );
}
