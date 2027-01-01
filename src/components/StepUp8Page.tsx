import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coins,
  Download,
  Eye,
  Gamepad2,
  HelpCircle,
  Lock,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Target,
  Trophy,
  Unlock,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';
import UnitAnimationStage from './StepUp8Animations';
import {
  DEFAULT_UNIT_PROGRESS,
  DONT_SAY_IT_CARDS,
  LGS_PRACTICE_EXAM_1,
  LGS_PRACTICE_EXAM_2,
  SPEAK_UP_SQUARES,
  STEP_UP_UNITS,
  StepUpMCQ,
  StepUpProgress,
  StepUpUnit,
  StepUpUnitProgress,
  UNIT_10_KIT_ITEMS,
  UNIT_10_QUAKE_ORDER,
  UNIT_2_CHART_SENTENCES,
  UNIT_2_MUSIC_CHART,
  UNIT_3_MENEMEN_STEPS,
  UNIT_4_PHONE_ORDER,
  UNIT_4_SECRET_CIPHER,
  UNIT_5_SAFETY,
  UNIT_6_WHO_DOES_WHAT,
  UNIT_7_LANDMARKS,
  UNIT_8_HOME_OR_SCHOOL,
  UNIT_8_SAHIN_TABLE,
  UNIT_9_SCIENTISTS,
  UNIT_9_VERBS,
  getUnitStepCount,
  loadStepUpProgress,
  saveStepUpProgress,
} from '../data/stepUp8';

interface StepUp8PageProps {
  initialUnitId?: number;
  onNavigate: (route: PageRoute) => void;
}

type ActiveView = 'hub' | 'unit' | 'speak-up' | 'dont-say-it' | 'exam-1' | 'exam-2';
type UnitTab = 'words' | 'read' | 'activity' | 'test';

const PDF_URL = '/assets/aistudio/RLGS_Step_Up_8_Ingilizce_7c3db083.pdf';

const PAWN_COLORS = ['#C85A32', '#2B629D', '#2F8546', '#6E5299'];
const PAWN_LABELS = ['P1', 'P2', 'P3', 'P4'];

const PHONE_KEYPAD = [
  { key: '1', letters: '' },
  { key: '2', letters: 'ABC' },
  { key: '3', letters: 'DEF' },
  { key: '4', letters: 'GHI' },
  { key: '5', letters: 'JKL' },
  { key: '6', letters: 'MNO' },
  { key: '7', letters: 'PQRS' },
  { key: '8', letters: 'TUV' },
  { key: '9', letters: 'WXYZ' },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function buildSnakeRows<T>(items: T[], cols: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += cols) {
    const slice = items.slice(i, i + cols);
    const rowIndex = Math.floor(i / cols);
    rows.push(rowIndex % 2 === 1 ? slice.reverse() : slice);
  }
  return rows;
}

export default function StepUp8Page({ initialUnitId, onNavigate }: StepUp8PageProps) {
  const [progress, setProgress] = useState<StepUpProgress>(() => loadStepUpProgress());
  const [view, setView] = useState<ActiveView>(initialUnitId ? 'unit' : 'hub');
  const [selectedUnitId, setSelectedUnitId] = useState<number>(
    initialUnitId && initialUnitId >= 1 && initialUnitId <= 10 ? initialUnitId : 1,
  );
  const [activeTab, setActiveTab] = useState<UnitTab>('words');

  const canSpeak =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    if (initialUnitId && initialUnitId >= 1 && initialUnitId <= 10) {
      setSelectedUnitId(initialUnitId);
      setView('unit');
      setActiveTab('words');
    }
  }, [initialUnitId]);

  const updateProgress = (updater: (prev: StepUpProgress) => StepUpProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveStepUpProgress(next);
      return next;
    });
  };

  const updateUnitProgress = (
    unitId: number,
    updater: (prev: StepUpUnitProgress) => StepUpUnitProgress,
  ) => {
    updateProgress((prev) => {
      const current: StepUpUnitProgress = prev.units[unitId] ?? {
        ...DEFAULT_UNIT_PROGRESS,
        canDo: [null, null, null],
      };
      return {
        ...prev,
        units: {
          ...prev.units,
          [unitId]: updater(current),
        },
      };
    });
  };

  const speakWord = (text: string) => {
    if (!canSpeak) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-GB';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech synthesis failures
    }
  };

  const openUnit = (unitId: number, tab: UnitTab = 'words') => {
    setSelectedUnitId(unitId);
    setActiveTab(tab);
    setView('unit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openView = (nextView: ActiveView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentUnit = useMemo(
    () => STEP_UP_UNITS.find((u) => u.id === selectedUnitId) ?? STEP_UP_UNITS[0],
    [selectedUnitId],
  );

  const totalSteps = STEP_UP_UNITS.length * 4;
  const completedSteps = useMemo(
    () =>
      STEP_UP_UNITS.reduce(
        (sum, unit) => sum + getUnitStepCount(progress.units[unit.id]),
        0,
      ),
    [progress.units],
  );
  const overallPercent = Math.round((completedSteps / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Subheader */}
      <div className="border-b border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {view !== 'hub' ? (
              <button
                type="button"
                onClick={() => openView('hub')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Tüm Üniteler
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ name: 'booklets', bookletId: 'step-up-8-ingilizce' })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Kitapçık Görünümü
              </button>
            )}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                8. Sınıf İngilizce · Etkinlik Atölyesi
              </p>
              <h1 className="font-display text-lg font-bold leading-tight text-[#0F2D59] dark:text-white">
                Step Up 8
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PDF_URL}
              download="RLGS_Step_Up_8_Ingilizce.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              PDF İndir
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'booklets', bookletId: 'step-up-8-ingilizce' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Flipbook Aç
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {view === 'hub' && (
          <HubView
            progress={progress}
            completedSteps={completedSteps}
            totalSteps={totalSteps}
            overallPercent={overallPercent}
            onOpenUnit={openUnit}
            onOpenView={openView}
            onNavigate={onNavigate}
            onUpdateGoals={(goals) => updateProgress((prev) => ({ ...prev, goals }))}
          />
        )}

        {view === 'unit' && (
          <UnitWorkspace
            unit={currentUnit}
            unitProgress={
              progress.units[currentUnit.id] ?? {
                ...DEFAULT_UNIT_PROGRESS,
                canDo: [null, null, null],
              }
            }
            activeTab={activeTab}
            canSpeak={canSpeak}
            onTabChange={setActiveTab}
            onSpeak={speakWord}
            onSelectUnit={(id) => openUnit(id, activeTab)}
            onUpdateUnitProgress={(updater) => updateUnitProgress(currentUnit.id, updater)}
          />
        )}

        {view === 'speak-up' && <SpeakUpBoardGame onBack={() => openView('hub')} />}

        {view === 'dont-say-it' && (
          <DontSayItGame canSpeak={canSpeak} onSpeak={speakWord} onBack={() => openView('hub')} />
        )}

        {view === 'exam-1' && (
          <PracticeExamRunner
            title="LGS Practice Exam 1"
            subtitle="Units 1–5 · 10 questions · 15 minutes"
            accent="#2B629D"
            questions={LGS_PRACTICE_EXAM_1}
            savedScore={progress.exam1Score}
            onSaveScore={(score) => updateProgress((prev) => ({ ...prev, exam1Score: score }))}
            onBack={() => openView('hub')}
          />
        )}

        {view === 'exam-2' && (
          <PracticeExamRunner
            title="LGS Practice Exam 2"
            subtitle="Units 6–10 · 10 questions · 15 minutes"
            accent="#9B2C3E"
            questions={LGS_PRACTICE_EXAM_2}
            savedScore={progress.exam2Score}
            onSaveScore={(score) => updateProgress((prev) => ({ ...prev, exam2Score: score }))}
            onBack={() => openView('hub')}
          />
        )}
      </main>
    </div>
  );
}

// ============================================================
// HUB VIEW
// ============================================================

interface HubViewProps {
  progress: StepUpProgress;
  completedSteps: number;
  totalSteps: number;
  overallPercent: number;
  onOpenUnit: (unitId: number, tab?: UnitTab) => void;
  onOpenView: (view: ActiveView) => void;
  onNavigate: (route: PageRoute) => void;
  onUpdateGoals: (goals: StepUpProgress['goals']) => void;
}

function HubView({
  progress,
  completedSteps,
  totalSteps,
  overallPercent,
  onOpenUnit,
  onOpenView,
  onNavigate,
  onUpdateGoals,
}: HubViewProps) {
  return (
    <div className="space-y-8">
      {/* Hero + Animated 10-Step Staircase */}
      <section className="overflow-hidden rounded-2xl bg-[#0F2D59] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Ten Steps to Better English
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Animasyonlu Step Up 8
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              10 ünite, her üniteye özel animasyonlu sahneler, 3D çevrilebilir kelime kartları,
              sesli telaffuz, interaktif bulmaca ve etkinlikler, 2 oyun ve 2 LGS denemesi tek
              sayfada.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenUnit(1, 'words')}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
              >
                1. Üniteye Başla
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white tabular-nums">
                İlerleme: {completedSteps}/{totalSteps} adım (%{overallPercent})
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-slate-200">
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <span className="block text-base font-bold text-white tabular-nums">10</span>
              Animasyonlu Ünite
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <span className="block text-base font-bold text-white tabular-nums">100</span>
              Kelime Kartı
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <span className="block text-base font-bold text-white tabular-nums">2</span>
              Masa / Kart Oyunu
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <span className="block text-base font-bold text-white tabular-nums">2</span>
              LGS Denemesi
            </div>
          </div>
        </div>

        {/* Animated 10-step Staircase */}
        <div className="mt-8 overflow-x-auto pb-2">
          <div className="grid min-w-[680px] grid-cols-10 items-end gap-2">
            {STEP_UP_UNITS.map((unit, idx) => {
              const count = getUnitStepCount(progress.units[unit.id]);
              const heightPx = 76 + idx * 14;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => onOpenUnit(unit.id, 'words')}
                  style={{
                    backgroundColor: unit.accent,
                    height: `${heightPx}px`,
                    animationDelay: `${idx * 65}ms`,
                  }}
                  className="su8-stair group flex flex-col items-center justify-between rounded-t-xl p-2 text-white shadow-sm transition-transform hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  <span className="text-lg font-extrabold leading-none tabular-nums">
                    {unit.id}
                  </span>
                  <div className="text-center">
                    <span className="block text-[10px] font-semibold leading-tight text-white/95 line-clamp-2">
                      {unit.title}
                    </span>
                    <div className="mt-1.5 flex items-center justify-center gap-0.5">
                      {[0, 1, 2, 3].map((dot) => (
                        <span
                          key={dot}
                          className={`h-1.5 w-1.5 rounded-full ${
                            dot < count ? 'bg-amber-300' : 'bg-white/35'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onOpenView('speak-up')}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F2D59]/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/50"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
              <Gamepad2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
              Speak Up! Masa Oyunu
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              2–4 oyuncu, yazı-tura animasyonu ve 35 karelik konuşma parkuru (s. 44).
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Oyunu başlat <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenView('dont-say-it')}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F2D59]/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/50"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
              Don't Say It! Kartlar
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              16 tabu kartı, 60 saniye sayacı ve iki takımlı skor tablosu (s. 45).
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Kartları aç <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenView('exam-1')}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F2D59]/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/50"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              {progress.exam1Score !== null && (
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 tabular-nums dark:bg-emerald-500/20 dark:text-emerald-300">
                  {progress.exam1Score}/10
                </span>
              )}
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
              LGS Deneme 1
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              1–5. üniteler · 10 soru · 15 dakika süreli deneme ve Türkçe açıklamalar.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Denemeyi çöz <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenView('exam-2')}
          className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-[#0F2D59]/40 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/50"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              {progress.exam2Score !== null && (
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800 tabular-nums dark:bg-emerald-500/20 dark:text-emerald-300">
                  {progress.exam2Score}/10
                </span>
              )}
            </div>
            <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
              LGS Deneme 2
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              6–10. üniteler · 10 soru · 15 dakika süreli deneme ve Türkçe açıklamalar.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Denemeyi çöz <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>
      </section>

      {/* PDF / Flipbook Strip */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Yazdırılabilir Orijinal Kitapçık
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            54 sayfalık Step Up 8 PDF dosyasını indirebilir veya Kitapçıklar bölümünde flipbook
            olarak açabilirsin.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PDF_URL}
            download="RLGS_Step_Up_8_Ingilizce.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            PDF İndir
          </a>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'booklets', bookletId: 'step-up-8-ingilizce' })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Flipbook Aç
          </button>
        </div>
      </section>

      {/* My Steps Tracker + My Goals */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F2D59] dark:text-white">
                My Steps
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Her ünitede dört adım var: Words, Read, Do, Test.
              </p>
            </div>
            <span className="text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
              %{overallPercent} ({completedSteps}/{totalSteps})
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>

          <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
            {STEP_UP_UNITS.map((unit) => {
              const up = progress.units[unit.id];
              const steps = [
                { key: 'words' as const, label: 'Words', done: Boolean(up?.words) },
                { key: 'read' as const, label: 'Read', done: Boolean(up?.read) },
                { key: 'activity' as const, label: 'Do', done: Boolean(up?.activity) },
                {
                  key: 'test' as const,
                  label: up?.testScore !== null && up?.testScore !== undefined ? `${up.testScore}/6` : 'Test',
                  done: up?.testScore !== null && up?.testScore !== undefined,
                },
              ];

              return (
                <div
                  key={unit.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <button
                    type="button"
                    onClick={() => onOpenUnit(unit.id, 'words')}
                    className="flex min-w-[190px] items-center gap-3 text-left transition-opacity hover:opacity-80"
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold text-white tabular-nums"
                      style={{ backgroundColor: unit.accent }}
                    >
                      {unit.id}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {unit.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {unit.trTitle} · s. {unit.pdfPage}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {steps.map((step) => (
                      <button
                        key={step.key}
                        type="button"
                        onClick={() => onOpenUnit(unit.id, step.key)}
                        title={`${unit.title} — ${step.label}`}
                        className={`min-w-[46px] rounded-md border px-2 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                          step.done
                            ? 'border-transparent text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                        }`}
                        style={step.done ? { backgroundColor: unit.accent } : undefined}
                      >
                        {step.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* My Goals */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-amber-500" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold text-[#0F2D59] dark:text-white">
              My Goals
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Bu yıl İngilizcede neyi başarmak istiyorsun? Otomatik kaydedilir.
          </p>

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                My name is
              </span>
              <input
                type="text"
                value={progress.goals.name}
                onChange={(e) => onUpdateGoals({ ...progress.goals, name: e.target.value })}
                placeholder="Adın"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                This year, I want to
              </span>
              <input
                type="text"
                value={progress.goals.goal}
                onChange={(e) => onUpdateGoals({ ...progress.goals, goal: e.target.value })}
                placeholder="e.g. score full marks in LGS English"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                I will study English ... minutes a day
              </span>
              <input
                type="text"
                value={progress.goals.minutes}
                onChange={(e) => onUpdateGoals({ ...progress.goals, minutes: e.target.value })}
                placeholder="e.g. 20 minutes, 19:00"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                My favourite way to learn new words is
              </span>
              <input
                type="text"
                value={progress.goals.favWay}
                onChange={(e) => onUpdateGoals({ ...progress.goals, favWay: e.target.value })}
                placeholder="e.g. flashcards and games"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                The English book, film or song I want to understand is
              </span>
              <input
                type="text"
                value={progress.goals.media}
                onChange={(e) => onUpdateGoals({ ...progress.goals, media: e.target.value })}
                placeholder="Kitap, film veya şarkı adı"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
              />
            </label>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// UNIT WORKSPACE
// ============================================================

interface UnitWorkspaceProps {
  unit: StepUpUnit;
  unitProgress: StepUpUnitProgress;
  activeTab: UnitTab;
  canSpeak: boolean;
  onTabChange: (tab: UnitTab) => void;
  onSpeak: (text: string) => void;
  onSelectUnit: (unitId: number) => void;
  onUpdateUnitProgress: (updater: (prev: StepUpUnitProgress) => StepUpUnitProgress) => void;
}

function UnitWorkspace({
  unit,
  unitProgress,
  activeTab,
  canSpeak,
  onTabChange,
  onSpeak,
  onSelectUnit,
  onUpdateUnitProgress,
}: UnitWorkspaceProps) {
  const tabs: { key: UnitTab; label: string; done: boolean }[] = [
    { key: 'words', label: 'Animasyon & Kelime', done: unitProgress.words },
    { key: 'read', label: 'Okuma', done: unitProgress.read },
    { key: 'activity', label: 'Etkinlik', done: unitProgress.activity },
    { key: 'test', label: 'Test (6 Soru)', done: unitProgress.testScore !== null },
  ];

  return (
    <div className="space-y-6">
      {/* Unit Header */}
      <div
        className="rounded-2xl p-5 text-white shadow-sm sm:p-6"
        style={{ backgroundColor: unit.accent }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-2xl font-extrabold tabular-nums">
              {unit.id}
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/85">
                Unit {unit.id} · {unit.trTitle} · PDF s. {unit.pdfPage}
              </p>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{unit.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={unit.id <= 1}
              onClick={() => onSelectUnit(unit.id - 1)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Önceki
            </button>
            <button
              type="button"
              disabled={unit.id >= 10}
              onClick={() => onSelectUnit(unit.id + 1)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sonraki
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Unit Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {tab.done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? 'text-emerald-600' : 'text-amber-300'}`}
                    aria-hidden="true"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'words' && (
        <WordsTab
          key={`words-${unit.id}`}
          unit={unit}
          canSpeak={canSpeak}
          completed={unitProgress.words}
          onSpeak={onSpeak}
          onToggleComplete={() =>
            onUpdateUnitProgress((p) => ({ ...p, words: !p.words }))
          }
        />
      )}

      {activeTab === 'read' && (
        <ReadTab
          key={`read-${unit.id}`}
          unit={unit}
          completed={unitProgress.read}
          onToggleComplete={() =>
            onUpdateUnitProgress((p) => ({ ...p, read: !p.read }))
          }
        />
      )}

      {activeTab === 'activity' && (
        <ActivityTab
          key={`activity-${unit.id}`}
          unit={unit}
          completed={unitProgress.activity}
          onToggleComplete={() =>
            onUpdateUnitProgress((p) => ({ ...p, activity: !p.activity }))
          }
        />
      )}

      {activeTab === 'test' && (
        <UnitTestTab
          key={`test-${unit.id}`}
          unit={unit}
          unitProgress={unitProgress}
          onSaveTestScore={(score) =>
            onUpdateUnitProgress((p) => ({ ...p, testScore: score }))
          }
          onSaveCanDo={(canDo) => onUpdateUnitProgress((p) => ({ ...p, canDo }))}
          onSaveRememberWord={(rememberWord) =>
            onUpdateUnitProgress((p) => ({ ...p, rememberWord }))
          }
        />
      )}
    </div>
  );
}

// ---------- TAB 1: Animation + Words ----------
function WordsTab({
  unit,
  canSpeak,
  completed,
  onSpeak,
  onToggleComplete,
}: {
  unit: StepUpUnit;
  canSpeak: boolean;
  completed: boolean;
  onSpeak: (text: string) => void;
  onToggleComplete: () => void;
}) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [decoderInputs, setDecoderInputs] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const toggleFlip = (idx: number) => {
    setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-6">
      {/* Unit Animation Stage */}
      <UnitAnimationStage unitId={unit.id} accent={unit.accent} />

      {/* 10 Flippable 3D Flashcards */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Key Words (10 Kart)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Türkçesini ve ipucunu görmek için karta tıkla.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const allFlipped = unit.words.every((_, i) => flipped[i]);
              const next: Record<number, boolean> = {};
              unit.words.forEach((_, i) => {
                next[i] = !allFlipped;
              });
              setFlipped(next);
            }}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Tümünü Çevir
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {unit.words.map((word, idx) => {
            const isFlipped = Boolean(flipped[idx]);
            return (
              <div key={word.en} className="su8-card-scene h-32">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => toggleFlip(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlip(idx);
                    }
                  }}
                  className={`su8-card-inner cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
                >
                  {/* Front */}
                  <div
                    className="su8-card-face flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-700 dark:bg-slate-800"
                    style={{ borderTopWidth: '3px', borderTopColor: unit.accent }}
                  >
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {word.en}
                    </span>
                    <span className="mt-1 text-[11px] text-slate-400">çevir →</span>
                    {canSpeak && (
                      <button
                        type="button"
                        aria-label={`${word.en} telaffuzunu dinle`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeak(word.en);
                        }}
                        className="mt-2 inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 shadow-xs hover:bg-slate-100 dark:bg-slate-700 dark:text-slate-100"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Dinle
                      </button>
                    )}
                  </div>

                  {/* Back */}
                  <div
                    className="su8-card-face su8-card-back flex flex-col items-center justify-center rounded-xl p-3 text-center text-white"
                    style={{ backgroundColor: unit.accent }}
                  >
                    <span className="text-base font-bold">{word.tr}</span>
                    <span className="mt-1.5 text-[11px] leading-snug text-white/90 line-clamp-3">
                      {word.clue}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Useful Phrases */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Useful Phrases
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {unit.phrases.map((phrase) => (
            <div
              key={phrase.en}
              className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70"
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{phrase.en}</p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{phrase.tr}</p>
              </div>
              {canSpeak && (
                <button
                  type="button"
                  aria-label={`${phrase.en} cümlesini dinle`}
                  onClick={() => onSpeak(phrase.en)}
                  className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:text-[#0F2D59] dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Clue Decoder */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {unit.wordSearchTitle}
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          İpucunu oku ve doğru İngilizce kelimeyi yaz. İstersen ilk harf ipucu alabilir veya cevabı
          açabilirsin.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {unit.words.map((word, idx) => {
            const val = decoderInputs[idx] ?? '';
            const isCorrect = normalizeText(val) === normalizeText(word.en);
            const isShown = Boolean(revealed[idx]);
            return (
              <div
                key={`clue-${word.en}`}
                className={`rounded-xl border p-3.5 transition-colors ${
                  isCorrect
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                    {word.num ? `${word.num}${word.direction === 'down' ? '↓' : '→'} ` : ''}
                    {word.clue}
                  </p>
                  {isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  )}
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={isShown ? word.en : val}
                    readOnly={isShown}
                    onChange={(e) =>
                      setDecoderInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    placeholder={`${word.en.length} harf`}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDecoderInputs((prev) => ({
                        ...prev,
                        [idx]: prev[idx]?.length ? prev[idx] : word.en.slice(0, 2),
                      }))
                    }
                    title="İpucu al"
                    className="shrink-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
                  >
                    İpucu
                  </button>
                  <button
                    type="button"
                    onClick={() => setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    title="Cevabı göster"
                    className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CompleteStepBar
        label="Kelime ve animasyon adımını tamamladım"
        completed={completed}
        accent={unit.accent}
        onToggle={onToggleComplete}
      />
    </div>
  );
}

// ---------- TAB 2: Reading ----------
function ReadTab({
  unit,
  completed,
  onToggleComplete,
}: {
  unit: StepUpUnit;
  completed: boolean;
  onToggleComplete: () => void;
}) {
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [openShort, setOpenShort] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Reading Story
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#0F2D59] dark:text-white">
          {unit.storyTitle}
        </h3>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
          {unit.storyParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* True / False */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          True or False?
        </h3>
        <div className="mt-4 space-y-3">
          {unit.trueFalse.map((item, idx) => {
            const chosen = tfAnswers[idx];
            const answered = chosen !== undefined;
            const correct = answered && chosen === item.answer;
            return (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {idx + 1}. {item.statement}
                </p>
                <div className="flex items-center gap-2">
                  {[true, false].map((val) => {
                    const isPicked = chosen === val;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200';
                    if (isPicked && val === item.answer) {
                      cls = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (isPicked && val !== item.answer) {
                      cls = 'border-rose-600 bg-rose-600 text-white';
                    }
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        onClick={() => setTfAnswers((prev) => ({ ...prev, [idx]: val }))}
                        className={`min-w-[64px] rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${cls}`}
                      >
                        {val ? 'True' : 'False'}
                      </button>
                    );
                  })}
                  {answered &&
                    (correct ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Short Questions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Answer the Questions
        </h3>
        <div className="mt-4 space-y-3">
          {unit.shortQuestions.map((sq, idx) => {
            const shown = Boolean(openShort[idx]);
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {idx + 1}. {sq.question}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenShort((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    {shown ? 'Gizle' : 'Cevabı Gör'}
                  </button>
                </div>
                {shown && (
                  <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                    {sq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <CompleteStepBar
        label="Okuma adımını tamamladım"
        completed={completed}
        accent={unit.accent}
        onToggle={onToggleComplete}
      />
    </div>
  );
}

// ---------- TAB 3: Activity (Dialogue + Unit Signature Activity) ----------
function ActivityTab({
  unit,
  completed,
  onToggleComplete,
}: {
  unit: StepUpUnit;
  completed: boolean;
  onToggleComplete: () => void;
}) {
  const [selectedBlankIdx, setSelectedBlankIdx] = useState<number | null>(null);
  const [dialogueValues, setDialogueValues] = useState<Record<number, string>>({});
  const [dialogueChecked, setDialogueChecked] = useState(false);

  const blankIndices = unit.dialogue
    .map((turn, idx) => (turn.blank ? idx : -1))
    .filter((i) => i >= 0);

  const handleWordBankClick = (word: string) => {
    const target =
      selectedBlankIdx !== null
        ? selectedBlankIdx
        : blankIndices.find((i) => !dialogueValues[i]) ?? blankIndices[0];
    if (target === undefined) return;
    setDialogueValues((prev) => ({ ...prev, [target]: word }));
    setDialogueChecked(false);
    const nextEmpty = blankIndices.find((i) => i !== target && !dialogueValues[i]);
    setSelectedBlankIdx(nextEmpty ?? null);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Dialogue Fill-in */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Dialogue Completion
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {unit.dialogueTitle}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDialogueChecked(true)}
              className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
            >
              Kontrol Et
            </button>
            <button
              type="button"
              onClick={() => {
                setDialogueValues({});
                setDialogueChecked(false);
                setSelectedBlankIdx(null);
              }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              Sıfırla
            </button>
          </div>
        </div>

        {/* Word bank */}
        <div className="mt-4 flex flex-wrap gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
          <span className="mr-1 self-center text-xs font-semibold text-slate-500 dark:text-slate-400">
            Kelime kutusu:
          </span>
          {unit.wordBank.map((word) => {
            const used = Object.values(dialogueValues).includes(word);
            return (
              <button
                key={word}
                type="button"
                onClick={() => handleWordBankClick(word)}
                className={`rounded-lg border px-3 py-1 text-xs font-bold transition-colors ${
                  used
                    ? 'border-slate-200 bg-slate-200/70 text-slate-500 dark:border-slate-700 dark:bg-slate-700 dark:text-slate-400'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#0F2D59] hover:text-[#0F2D59] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-2.5">
          {unit.dialogue.map((turn, idx) => {
            const isA = turn.speaker === 'A';
            const value = dialogueValues[idx] ?? '';
            const isCorrect =
              turn.blank && normalizeText(value) === normalizeText(turn.blank);
            return (
              <div key={idx} className={`flex ${isA ? 'justify-start' : 'justify-end'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                    isA
                      ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                      : 'bg-amber-50 text-slate-900 dark:bg-amber-500/15 dark:text-amber-100'
                  }`}
                >
                  <span className="mr-1.5 text-[11px] font-bold text-slate-400">
                    {turn.speaker}:
                  </span>
                  <span>{turn.before}</span>
                  {turn.blank && (
                    <button
                      type="button"
                      onClick={() => setSelectedBlankIdx(idx)}
                      className={`mx-1 inline-flex min-w-[78px] items-center justify-center rounded-md border px-2 py-0.5 text-xs font-bold transition-colors ${
                        dialogueChecked
                          ? isCorrect
                            ? 'border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                          : selectedBlankIdx === idx
                            ? 'border-[#0F2D59] bg-white text-[#0F2D59] dark:border-amber-400 dark:bg-slate-900 dark:text-amber-300'
                            : 'border-dashed border-slate-400 bg-white text-slate-700 dark:border-slate-500 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {value || '_______'}
                    </button>
                  )}
                  <span>{turn.after}</span>
                  {dialogueChecked && turn.blank && !isCorrect && (
                    <span className="ml-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      ({turn.blank})
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Unit-Specific Signature Activity */}
      <SignatureActivity unitId={unit.id} accent={unit.accent} />

      <CompleteStepBar
        label="Etkinlik adımını tamamladım"
        completed={completed}
        accent={unit.accent}
        onToggle={onToggleComplete}
      />
    </div>
  );
}

function SignatureActivity({ unitId, accent }: { unitId: number; accent: string }) {
  switch (unitId) {
    case 1:
      return <Unit1InvitationBuilder accent={accent} />;
    case 2:
      return <Unit2MusicChartActivity />;
    case 3:
      return (
        <OrderingActivity
          title="Mixed-up Menemen"
          subtitle="Menemen tarifini doğru sıraya göre 1'den 5'e kadar numarala."
          items={UNIT_3_MENEMEN_STEPS}
          accent={accent}
        />
      );
    case 4:
      return (
        <div className="space-y-6">
          <OrderingActivity
            title="Mixed-up Phone Call"
            subtitle="Telefon konuşmasını 1'den 6'ya kadar doğru sıraya koy."
            items={UNIT_4_PHONE_ORDER}
            accent={accent}
          />
          <Unit4CipherActivity />
        </div>
      );
    case 5:
      return (
        <div className="space-y-6">
          <Unit5SafetyActivity />
          <Unit5PasswordLock />
        </div>
      );
    case 6:
      return <Unit6SportsMatcher />;
    case 7:
      return <Unit7LandmarksMatcher />;
    case 8:
      return (
        <div className="space-y-6">
          <Unit8ScheduleActivity />
          <Unit8HomeSchoolSorter />
        </div>
      );
    case 9:
      return (
        <div className="space-y-6">
          <Unit9ScientistsMatcher />
          <Unit9VerbsActivity />
        </div>
      );
    case 10:
      return (
        <div className="space-y-6">
          <OrderingActivity
            title="Before Help Arrives"
            subtitle="Deprem anında ve sonrasında yapılması gerekenleri 1'den 5'e sırala."
            items={UNIT_10_QUAKE_ORDER}
            accent={accent}
          />
          <Unit10EmergencyKit />
        </div>
      );
    default:
      return null;
  }
}

function Unit1InvitationBuilder({ accent }: { accent: string }) {
  const [friend, setFriend] = useState('Mert');
  const [eventType, setEventType] = useState('birthday');
  const [date, setDate] = useState('Saturday, 18 May');
  const [time, setTime] = useState('5 p.m.');
  const [place, setPlace] = useState('our garden');
  const [activity, setActivity] = useState('eat pizza and play music');
  const [bring, setBring] = useState('your guitar');
  const [from, setFrom] = useState('Ece');

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        Design an Invitation
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Alanları doldurarak kendi parti davetiyeni oluştur.
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { label: 'Dear (Arkadaşın)', value: friend, set: setFriend },
            { label: 'Event (Parti türü)', value: eventType, set: setEventType },
            { label: 'Date (Tarih)', value: date, set: setDate },
            { label: 'Time (Saat)', value: time, set: setTime },
            { label: 'Place (Yer)', value: place, set: setPlace },
            { label: 'Bring (Getirilecek)', value: bring, set: setBring },
            { label: 'We are going to...', value: activity, set: setActivity },
            { label: 'From (Senin adın)', value: from, set: setFrom },
          ].map((field) => (
            <label key={field.label} className="block">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                {field.label}
              </span>
              <input
                type="text"
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>
          ))}
        </div>

        <div
          className="su8-fade-in flex flex-col justify-between rounded-2xl border-2 border-dashed bg-[#FDF3EF] p-6 text-slate-900 dark:bg-slate-800 dark:text-white"
          style={{ borderColor: accent }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: accent }}>
              You are invited!
            </p>
            <p className="mt-3 text-base font-bold">Dear {friend || '___'},</p>
            <p className="mt-2 text-sm leading-relaxed">
              Would you like to come to my <strong>{eventType || '___'}</strong> party?
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <p>
                <strong>Date:</strong> {date || '___'} · <strong>Time:</strong> {time || '___'}
              </p>
              <p>
                <strong>Place:</strong> {place || '___'}
              </p>
              <p>
                We are going to <strong>{activity || '___'}</strong>.
              </p>
              <p>
                Please bring <strong>{bring || '___'}</strong>.
              </p>
            </div>
          </div>
          <p className="mt-4 text-right text-sm font-bold" style={{ color: accent }}>
            From: {from || '___'}
          </p>
        </div>
      </div>
    </section>
  );
}

function Unit2MusicChartActivity() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const maxVal = 14;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            What Music Do They Prefer?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            40 öğrenciye en sevdikleri müzik soruldu. Grafiğe bak ve cümleleri tamamla.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      {/* Bar chart */}
      <div className="mt-5 grid grid-cols-5 items-end gap-3 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/70">
        {UNIT_2_MUSIC_CHART.map((bar) => (
          <div key={bar.label} className="flex flex-col items-center">
            <span className="mb-1 text-xs font-bold text-slate-700 tabular-nums dark:text-slate-200">
              {bar.value}
            </span>
            <div className="flex h-36 w-full max-w-[64px] items-end rounded-t-lg bg-slate-200/70 dark:bg-slate-700/60">
              <div
                className="w-full rounded-t-lg transition-all duration-500"
                style={{
                  height: `${(bar.value / maxVal) * 100}%`,
                  backgroundColor: bar.color,
                }}
              />
            </div>
            <span className="mt-2 text-xs font-semibold capitalize text-slate-700 dark:text-slate-200">
              {bar.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-2.5">
        {UNIT_2_CHART_SENTENCES.map((s, idx) => {
          const val = answers[idx] ?? '';
          const ok = normalizeText(val) === normalizeText(s.answer);
          return (
            <div key={idx} className="flex flex-wrap items-center gap-1.5 text-sm">
              <span className="font-bold text-slate-400 tabular-nums">{idx + 1}.</span>
              <span>{s.before}</span>
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  setAnswers((prev) => ({ ...prev, [idx]: e.target.value }));
                  setChecked(false);
                }}
                placeholder="___"
                className={`w-28 rounded-md border px-2 py-1 text-sm font-semibold outline-none ${
                  checked
                    ? ok
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                    : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
                }`}
              />
              <span>{s.after}</span>
              {checked && !ok && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  ({s.answer})
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function OrderingActivity({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: { text: string; correctOrder: number }[];
  accent: string;
}) {
  const [orders, setOrders] = useState<Record<number, number | ''>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChecked(true)}
            className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
          >
            Kontrol Et
          </button>
          <button
            type="button"
            onClick={() => {
              setOrders({});
              setChecked(false);
            }}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          >
            Sıfırla
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {items.map((item, idx) => {
          const picked = orders[idx] ?? '';
          const ok = picked === item.correctOrder;
          return (
            <div
              key={idx}
              className={`flex items-center gap-3 rounded-xl border p-3 ${
                checked
                  ? ok
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <select
                value={picked}
                aria-label={`${idx + 1}. cümle sırası`}
                onChange={(e) => {
                  const v = e.target.value ? Number(e.target.value) : '';
                  setOrders((prev) => ({ ...prev, [idx]: v }));
                  setChecked(false);
                }}
                className="h-9 w-14 shrink-0 rounded-lg border border-slate-300 bg-white px-2 text-center text-sm font-bold text-slate-900 tabular-nums dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                style={picked !== '' && !checked ? { borderColor: accent } : undefined}
              >
                <option value="">-</option>
                {items.map((_, n) => (
                  <option key={n + 1} value={n + 1}>
                    {n + 1}
                  </option>
                ))}
              </select>
              <p className="flex-1 text-sm text-slate-800 dark:text-slate-100">{item.text}</p>
              {checked && !ok && (
                <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-xs font-bold text-emerald-700 tabular-nums dark:bg-slate-900 dark:text-emerald-400">
                  → {item.correctOrder}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit4CipherActivity() {
  const [guess, setGuess] = useState<string[]>(Array(UNIT_4_SECRET_CIPHER.length).fill(''));
  const [solved, setSolved] = useState(false);

  const checkSolved = (next: string[]) => {
    const allMatch = UNIT_4_SECRET_CIPHER.every(
      (item, i) => (next[i] ?? '').toUpperCase() === item.letter,
    );
    setSolved(allMatch);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Secret Text Message
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Eski tuşlu telefonlarda 2&apos;ye bir kez basınca A, iki kez basınca B çıkardı. Şifreyi
            çöz!
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const answer = UNIT_4_SECRET_CIPHER.map((c) => c.letter);
            setGuess(answer);
            setSolved(true);
          }}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
        >
          Şifreyi Göster
        </button>
      </div>

      <div className="mt-4 grid gap-6 md:grid-cols-[200px_1fr]">
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#0F2D59] p-3 text-center text-white">
          {PHONE_KEYPAD.map((k) => (
            <div key={k.key} className="rounded-lg bg-white/15 px-2 py-2">
              <div className="text-base font-extrabold leading-none tabular-nums">{k.key}</div>
              <div className="mt-1 text-[9px] font-semibold tracking-wider text-amber-300">
                {k.letters || '—'}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 content-start">
          {UNIT_4_SECRET_CIPHER.map((item, idx) => {
            const ok = (guess[idx] ?? '').toUpperCase() === item.letter;
            const addSpaceAfter = idx === 3 || idx === 5 || idx === 10;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center ${addSpaceAfter ? 'mr-4' : ''}`}
              >
                <span className="text-[10px] font-bold text-slate-500 tabular-nums dark:text-slate-400">
                  {item.code}
                </span>
                <input
                  type="text"
                  maxLength={1}
                  aria-label={`${item.code} harfi`}
                  value={guess[idx] ?? ''}
                  onChange={(e) => {
                    const next = [...guess];
                    next[idx] = e.target.value.toUpperCase();
                    setGuess(next);
                    checkSolved(next);
                  }}
                  className={`mt-1 h-9 w-9 rounded-lg border text-center text-sm font-extrabold uppercase outline-none ${
                    guess[idx]
                      ? ok
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                      : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
                  }`}
                />
              </div>
            );
          })}
          {solved && (
            <div className="mt-3 flex w-full items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Harika! Mesaj çözüldü: CALL ME AFTER SCHOOL
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Unit5SafetyActivity() {
  const [picks, setPicks] = useState<Record<number, 'S' | 'R'>>({});

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-sky-600" aria-hidden="true" />
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Safe or Risky?
        </h3>
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Güvenli davranışlar için <strong>S (Safe)</strong>, riskli davranışlar için{' '}
        <strong>R (Risky)</strong> seç.
      </p>

      <div className="mt-4 space-y-2.5">
        {UNIT_5_SAFETY.map((item, idx) => {
          const pick = picks[idx];
          return (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60"
            >
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {idx + 1}. {item.text}
              </p>
              <div className="flex items-center gap-2">
                {(['S', 'R'] as const).map((code) => {
                  const chosen = pick === code;
                  const right = code === item.answer;
                  let cls =
                    'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200';
                  if (chosen && right) cls = 'border-emerald-600 bg-emerald-600 text-white';
                  if (chosen && !right) cls = 'border-rose-600 bg-rose-600 text-white';
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [idx]: code }))}
                      className={`min-w-[74px] rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${cls}`}
                    >
                      {code === 'S' ? 'S · Safe' : 'R · Risky'}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit5PasswordLock() {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [status, setStatus] = useState<'idle' | 'ok' | 'wrong'>('idle');

  const checkCode = () => {
    setStatus(digits.join('') === '4972' ? 'ok' : 'wrong');
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        {status === 'ok' ? (
          <Unlock className="h-5 w-5 text-emerald-600" aria-hidden="true" />
        ) : (
          <Lock className="h-5 w-5 text-amber-500" aria-hidden="true" />
        )}
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Crack the Password
        </h3>
      </div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        4 rakamlı şifre (1–9 arası, tüm rakamlar farklı):
      </p>
      <ul className="mt-3 space-y-1 text-sm text-slate-700 dark:text-slate-200">
        <li>1. The second digit is 9.</li>
        <li>2. The first digit is two times the last digit.</li>
        <li>3. The sum of the four digits is 22.</li>
        <li>4. The third digit is bigger than the first digit.</li>
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            maxLength={1}
            aria-label={`${i + 1}. rakam`}
            value={d}
            onChange={(e) => {
              const v = e.target.value.replace(/[^1-9]/g, '');
              const next = [...digits];
              next[i] = v;
              setDigits(next);
              setStatus('idle');
            }}
            className="h-12 w-12 rounded-xl border-2 border-slate-300 bg-slate-50 text-center text-xl font-extrabold text-[#0F2D59] tabular-nums outline-none focus:border-amber-500 dark:border-slate-600 dark:bg-slate-800 dark:text-amber-300"
          />
        ))}
        <button
          type="button"
          onClick={checkCode}
          className="rounded-lg bg-[#0F2D59] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kilidi Aç
        </button>
        <button
          type="button"
          onClick={() => {
            setDigits(['4', '9', '7', '2']);
            setStatus('ok');
          }}
          className="rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
        >
          Cevabı Gör
        </button>
      </div>

      {status === 'ok' && (
        <p className="mt-3 text-sm font-bold text-emerald-700 dark:text-emerald-400">
          Kilit açıldı! Doğru şifre: 4972 (4 + 9 + 7 + 2 = 22)
        </p>
      )}
      {status === 'wrong' && (
        <p className="mt-3 text-sm font-semibold text-rose-600 dark:text-rose-400">
          Henüz olmadı. İpuçlarını tekrar kontrol et!
        </p>
      )}
    </section>
  );
}

function Unit6SportsMatcher() {
  const sports = ['climbing', 'kayaking', 'rafting', 'caving'];
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Who Does What?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            İpuçlarını oku ve her genci doğru sporla eşleştir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {UNIT_6_WHO_DOES_WHAT.map((row) => {
          const ok = picks[row.person] === row.answer;
          return (
            <div
              key={row.person}
              className={`rounded-xl border p-4 ${
                checked
                  ? ok
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <p className="text-sm font-bold text-slate-900 dark:text-white">{row.person}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{row.clue}</p>
              <select
                value={picks[row.person] ?? ''}
                onChange={(e) => {
                  setPicks((prev) => ({ ...prev, [row.person]: e.target.value }));
                  setChecked(false);
                }}
                className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              >
                <option value="">Spor seç...</option>
                {sports.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {checked && !ok && (
                <p className="mt-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Doğru: {row.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit7LandmarksMatcher() {
  const cities = useMemo(
    () =>
      [...UNIT_7_LANDMARKS]
        .sort((a, b) => a.letter.localeCompare(b.letter))
        .map((l) => ({ letter: l.letter, city: l.city })),
    [],
  );
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Where Is It?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ünlü yapıları şehirleriyle eşleştir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {UNIT_7_LANDMARKS.map((lm) => {
          const ok = picks[lm.id] === lm.letter;
          return (
            <div
              key={lm.id}
              className={`flex flex-col gap-2 rounded-xl border p-3.5 ${
                checked
                  ? ok
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {lm.id}. {lm.name}
              </span>
              <select
                value={picks[lm.id] ?? ''}
                onChange={(e) => {
                  setPicks((prev) => ({ ...prev, [lm.id]: e.target.value }));
                  setChecked(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              >
                <option value="">Şehir seç...</option>
                {cities.map((c) => (
                  <option key={c.letter} value={c.letter}>
                    {c.letter}) {c.city}
                  </option>
                ))}
              </select>
              {checked && !ok && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Doğru: {lm.letter}) {lm.city}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit8ScheduleActivity() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            The Şahin Family&apos;s Week
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tabloyu incele ve 5 cümleyi tamamla.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[500px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#0F2D59] text-white">
              {UNIT_8_SAHIN_TABLE.headers.map((h, i) => (
                <th key={i} className="border border-slate-300/30 px-3 py-2 font-bold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {UNIT_8_SAHIN_TABLE.rows.map((row, ri) => (
              <tr key={ri} className="odd:bg-slate-50 dark:odd:bg-slate-800/50">
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className={`border border-slate-200 px-3 py-2 dark:border-slate-700 ${
                      ci === 0 ? 'font-bold text-slate-900 dark:text-white' : ''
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

      <div className="mt-5 space-y-2.5">
        {UNIT_8_SAHIN_TABLE.sentences.map((s, idx) => {
          const val = answers[idx] ?? '';
          const ok = normalizeText(val) === normalizeText(s.answer);
          return (
            <div key={idx} className="flex flex-wrap items-center gap-1.5 text-sm">
              <span className="font-bold text-slate-400 tabular-nums">{idx + 1}.</span>
              <span>{s.before}</span>
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  setAnswers((prev) => ({ ...prev, [idx]: e.target.value }));
                  setChecked(false);
                }}
                placeholder="___"
                className={`w-40 rounded-md border px-2 py-1 text-sm font-semibold outline-none ${
                  checked
                    ? ok
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                    : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white'
                }`}
              />
              <span>{s.after}</span>
              {checked && !ok && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  ({s.answer})
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit8HomeSchoolSorter() {
  const [picks, setPicks] = useState<Record<number, 'home' | 'school'>>({});

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        Home or School?
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Her kuralı doğru sütuna ayır.
      </p>
      <div className="mt-4 space-y-2.5">
        {UNIT_8_HOME_OR_SCHOOL.map((item, idx) => {
          const pick = picks[idx];
          return (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60"
            >
              <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {item.text}
              </span>
              <div className="flex items-center gap-2">
                {(['home', 'school'] as const).map((target) => {
                  const chosen = pick === target;
                  const right = target === item.target;
                  let cls =
                    'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200';
                  if (chosen && right) cls = 'border-emerald-600 bg-emerald-600 text-white';
                  if (chosen && !right) cls = 'border-rose-600 bg-rose-600 text-white';
                  return (
                    <button
                      key={target}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [idx]: target }))}
                      className={`min-w-[78px] rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${cls}`}
                    >
                      {target === 'home' ? 'At home' : 'At school'}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit9ScientistsMatcher() {
  const deeds = useMemo(
    () =>
      [...UNIT_9_SCIENTISTS]
        .sort((a, b) => a.letter.localeCompare(b.letter))
        .map((s) => ({ letter: s.letter, deed: s.deed })),
    [],
  );
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Who Did It?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bilim insanlarını buluş ve keşifleriyle eşleştir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      <div className="mt-4 space-y-2.5">
        {UNIT_9_SCIENTISTS.map((s) => {
          const ok = picks[s.id] === s.letter;
          return (
            <div
              key={s.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                checked
                  ? ok
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : 'border-rose-300 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {s.id}. {s.name}
              </span>
              <select
                value={picks[s.id] ?? ''}
                onChange={(e) => {
                  setPicks((prev) => ({ ...prev, [s.id]: e.target.value }));
                  setChecked(false);
                }}
                className="min-w-[240px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              >
                <option value="">Keşif / icat seç...</option>
                {deeds.map((d) => (
                  <option key={d.letter} value={d.letter}>
                    {d.letter}) {d.deed}
                  </option>
                ))}
              </select>
              {checked && !ok && (
                <span className="w-full text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  Doğru: {s.letter}) {s.deed}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit9VerbsActivity() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Yesterday or Now?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fiilleri şimdiki zaman (Present Continuous) veya geçmiş zaman (Simple Past) biçiminde
            yaz.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Kontrol Et
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {UNIT_9_VERBS.map((item, idx) => {
          const val = answers[idx] ?? '';
          const ok = normalizeText(val) === normalizeText(item.answer);
          return (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60"
            >
              <span className="text-sm text-slate-800 dark:text-slate-100">
                {idx + 1}. {item.prompt}
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={val}
                  onChange={(e) => {
                    setAnswers((prev) => ({ ...prev, [idx]: e.target.value }));
                    setChecked(false);
                  }}
                  placeholder="fiil biçimi"
                  className={`w-36 rounded-lg border px-2.5 py-1.5 text-sm font-semibold outline-none ${
                    checked
                      ? ok
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                      : 'border-slate-300 bg-white text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white'
                  }`}
                />
                {checked && !ok && (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {item.answer}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Unit10EmergencyKit() {
  const [selected, setSelected] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setChecked(false);
  };

  const perfect =
    UNIT_10_KIT_ITEMS.every((item) => item.needed === selected.includes(item.id));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Pack the Emergency Kit
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Acil durum çantasına girmesi gereken <strong>3 temel eşyayı</strong> seç.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChecked(true)}
          className="rounded-lg bg-[#0F2D59] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          Çantayı Kontrol Et
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {UNIT_10_KIT_ITEMS.map((item) => {
          const picked = selected.includes(item.id);
          let borderClass = 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60';
          if (picked && !checked) {
            borderClass = 'border-[#0F2D59] bg-sky-50 dark:border-amber-400 dark:bg-amber-500/15';
          } else if (checked) {
            if (item.needed && picked) {
              borderClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
            } else if (!item.needed && picked) {
              borderClass = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
            } else if (item.needed && !picked) {
              borderClass = 'border-amber-400 bg-amber-50 dark:bg-amber-950/30';
            }
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition-colors ${borderClass}`}
            >
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{item.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.tr}</p>
              </div>
              {picked && <Check className="h-4 w-4 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {checked && (
        <p
          className={`mt-4 text-sm font-bold ${
            perfect
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-amber-700 dark:text-amber-400'
          }`}
        >
          {perfect
            ? 'Tebrikler! Water, first-aid box ve torch çantada olmalı.'
            : 'Doğru 3 eşya: water (su), first-aid box (ilk yardım çantası) ve torch (el feneri).'}
        </p>
      )}
    </section>
  );
}

// ---------- TAB 4: Unit Test (8 min, 6 MCQs, Can-Do, Word to Remember) ----------
function UnitTestTab({
  unit,
  unitProgress,
  onSaveTestScore,
  onSaveCanDo,
  onSaveRememberWord,
}: {
  unit: StepUpUnit;
  unitProgress: StepUpUnitProgress;
  onSaveTestScore: (score: number) => void;
  onSaveCanDo: (canDo: ('easy' | 'ok' | 'not-yet' | null)[]) => void;
  onSaveRememberWord: (word: string) => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(480);
  const [running, setRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!running || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, submitted]);

  const score = unit.quiz.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.correctIndex ? 1 : 0),
    0,
  );

  const handleSubmit = () => {
    setSubmitted(true);
    setRunning(false);
    onSaveTestScore(score);
  };

  return (
    <div className="space-y-6">
      {/* Timer Bar */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5 text-[#0F2D59] dark:text-amber-400" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Test Yourself · Süre: 8 dakika
            </p>
            <p className="font-mono text-xl font-extrabold text-slate-900 tabular-nums dark:text-white">
              {formatTime(secondsLeft)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {running ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {running ? 'Duraklat' : 'Başlat'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSecondsLeft(480);
              setRunning(false);
              setAnswers({});
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Sıfırla
          </button>
          {unitProgress.testScore !== null && (
            <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800 tabular-nums dark:bg-emerald-500/20 dark:text-emerald-300">
              Son skor: {unitProgress.testScore}/6
            </span>
          )}
        </div>
      </section>

      {/* Questions */}
      <div className="space-y-4">
        {unit.quiz.map((q, idx) => (
          <MCQCard
            key={idx}
            index={idx}
            item={q}
            selectedIndex={answers[idx]}
            submitted={submitted}
            onSelect={(optIdx) => {
              if (submitted) return;
              setAnswers((prev) => ({ ...prev, [idx]: optIdx }));
            }}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        {submitted ? (
          <p className="text-base font-extrabold text-[#0F2D59] tabular-nums dark:text-amber-400">
            Skorun: {score} / {unit.quiz.length}
          </p>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cevaplanan: {Object.keys(answers).length} / {unit.quiz.length}
          </p>
        )}
        <button
          type="button"
          onClick={handleSubmit}
          className="rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
        >
          {submitted ? 'Sonucu Güncelle' : 'Testi Bitir ve Kontrol Et'}
        </button>
      </div>

      {/* My Progress Self-Check */}
      <section className="rounded-2xl border border-slate-200 bg-[#f4f1ea] p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-bold text-[#0F2D59] dark:text-white">
          My Progress
        </h3>
        <div className="mt-4 space-y-3">
          {unit.canDo.map((statement, i) => {
            const current = unitProgress.canDo[i] ?? null;
            return (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 dark:bg-slate-800"
              >
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {statement}
                </p>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { key: 'easy', label: 'Easy' },
                      { key: 'ok', label: 'OK' },
                      { key: 'not-yet', label: 'Not yet' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        const next = [...unitProgress.canDo];
                        while (next.length < 3) next.push(null);
                        next[i] = opt.key;
                        onSaveCanDo(next);
                      }}
                      className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        current === opt.key
                          ? 'border-transparent text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                      style={current === opt.key ? { backgroundColor: unit.accent } : undefined}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <label className="mt-4 block">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            A word I want to remember:
          </span>
          <input
            type="text"
            value={unitProgress.rememberWord}
            onChange={(e) => onSaveRememberWord(e.target.value)}
            placeholder="Unutmak istemediğin bir kelime yaz..."
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </label>
      </section>
    </div>
  );
}

function MCQCard({
  index,
  item,
  selectedIndex,
  submitted,
  onSelect,
}: {
  index: number;
  item: StepUpMCQ;
  selectedIndex: number | undefined;
  submitted: boolean;
  onSelect: (optIdx: number) => void;
}) {
  const maxChart = item.chart ? Math.max(...item.chart.map((c) => c.value), 1) : 1;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F2D59] text-xs font-bold text-white tabular-nums dark:bg-amber-400 dark:text-slate-950">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1 space-y-3">
          {item.context && (
            <div className="whitespace-pre-line rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {item.context}
            </div>
          )}

          {item.table && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    {item.table.headers.map((h, i) => (
                      <th
                        key={i}
                        className="border border-slate-200 px-3 py-2 font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {item.table.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((c, ci) => (
                        <td
                          key={ci}
                          className={`border border-slate-200 px-3 py-2 dark:border-slate-700 ${
                            ci === 0 ? 'font-semibold' : ''
                          }`}
                        >
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {item.chart && (
            <div className="space-y-2 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              {item.chart.map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="w-24 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {bar.label}
                  </span>
                  <div className="h-5 flex-1 overflow-hidden rounded-md bg-slate-200/80 dark:bg-slate-700">
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${(bar.value / maxChart) * 100}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                  <span className="w-10 text-right text-xs font-bold text-slate-700 tabular-nums dark:text-slate-200">
                    %{bar.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {item.question}
          </p>

          <div className="grid gap-2 sm:grid-cols-2">
            {item.options.map((opt, optIdx) => {
              const isPicked = selectedIndex === optIdx;
              const isCorrect = optIdx === item.correctIndex;
              let cls =
                'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0F2D59]/50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100';
              if (!submitted && isPicked) {
                cls =
                  'border-[#0F2D59] bg-sky-50 text-[#0F2D59] dark:border-amber-400 dark:bg-amber-500/15 dark:text-amber-200';
              } else if (submitted) {
                if (isCorrect) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                } else if (isPicked && !isCorrect) {
                  cls =
                    'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                }
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => onSelect(optIdx)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition-colors ${cls}`}
                >
                  <span className="font-bold">{OPTION_LETTERS[optIdx]})</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {submitted && (
            <p className="rounded-xl bg-amber-50 px-4 py-2.5 text-xs font-medium leading-relaxed text-amber-950 dark:bg-amber-500/15 dark:text-amber-100">
              <strong>Çözüm:</strong> {item.explanation}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function CompleteStepBar({
  label,
  completed,
  accent,
  onToggle,
}: {
  label: string;
  completed: boolean;
  accent: string;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
      <button
        type="button"
        onClick={onToggle}
        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
          completed
            ? 'text-white'
            : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
        }`}
        style={completed ? { backgroundColor: accent } : undefined}
      >
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {completed ? 'Tamamlandı' : 'Bu adımı tamamla'}
      </button>
    </div>
  );
}

// ============================================================
// SPEAK UP! BOARD GAME (PDF p. 44)
// ============================================================

function SpeakUpBoardGame({ onBack }: { onBack: () => void }) {
  const [playerCount, setPlayerCount] = useState(2);
  const [positions, setPositions] = useState<number[]>([0, 0, 0, 0]);
  const [missed, setMissed] = useState<boolean[]>([false, false, false, false]);
  const [turn, setTurn] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [lastFlip, setLastFlip] = useState<{ side: 'Heads' | 'Tails'; steps: number } | null>(null);
  const [message, setMessage] = useState<string>('Yazı-tura atarak oyuna başla! Heads (tura) = 1 kare, Tails (yazı) = 2 kare.');
  const [winner, setWinner] = useState<number | null>(null);

  const snakeRows = useMemo(() => buildSnakeRows(SPEAK_UP_SQUARES, 5), []);

  const resetGame = (count = playerCount) => {
    setPlayerCount(count);
    setPositions([0, 0, 0, 0]);
    setMissed([false, false, false, false]);
    setTurn(0);
    setFlipping(false);
    setLastFlip(null);
    setWinner(null);
    setMessage('Yazı-tura atarak oyuna başla! Heads (tura) = 1 kare, Tails (yazı) = 2 kare.');
  };

  const advanceTurn = (fromTurn: number, currentMissed: boolean[]) => {
    let next = (fromTurn + 1) % playerCount;
    const copy = [...currentMissed];
    let guard = 0;
    while (copy[next] && guard < playerCount) {
      copy[next] = false;
      next = (next + 1) % playerCount;
      guard += 1;
    }
    setMissed(copy);
    setTurn(next);
  };

  const tossCoin = () => {
    if (flipping || winner !== null) return;
    setFlipping(true);
    window.setTimeout(() => {
      const isHeads = Math.random() < 0.5;
      const steps = isHeads ? 1 : 2;
      const side = isHeads ? 'Heads' : 'Tails';
      setLastFlip({ side, steps });
      setFlipping(false);

      const nextPositions = [...positions];
      let target = Math.min(34, nextPositions[turn] + steps);
      const square = SPEAK_UP_SQUARES[target];
      const nextMissed = [...missed];
      let extraTurn = false;
      let note = `${PAWN_LABELS[turn]} → ${side} (+${steps}) → Kare ${square.label}: ${square.text}`;

      if (square.special === 'ahead2') {
        target = Math.min(34, target + 2);
        note += ` (+2 → Kare ${target})`;
      } else if (square.special === 'ahead1') {
        target = Math.min(34, target + 1);
        note += ` (+1 → Kare ${target})`;
      } else if (square.special === 'back2') {
        target = Math.max(0, target - 2);
        note += ` (-2 → Kare ${target})`;
      } else if (square.special === 'back4') {
        target = Math.max(0, target - 4);
        note += ` (-4 → Kare ${target})`;
      } else if (square.special === 'miss') {
        nextMissed[turn] = true;
        note += ' (Bir tur bekler)';
      } else if (square.special === 'again') {
        extraTurn = true;
        note += ' (Tekrar atabilir!)';
      } else if (square.special === 'swap') {
        const others = Array.from({ length: playerCount }, (_, i) => i).filter((i) => i !== turn);
        if (others.length > 0) {
          const swapWith = others[Math.floor(Math.random() * others.length)];
          const otherPos = nextPositions[swapWith];
          nextPositions[swapWith] = target;
          target = otherPos;
          note += ` (${PAWN_LABELS[swapWith]} ile yer değiştirdi!)`;
        }
      }

      nextPositions[turn] = target;
      setPositions(nextPositions);
      setMessage(note);

      if (target >= 34) {
        setWinner(turn);
        setMessage(`${PAWN_LABELS[turn]} bitiş karesine ulaştı ve kazandı!`);
        return;
      }

      if (extraTurn) {
        setMissed(nextMissed);
      } else {
        advanceTurn(turn, nextMissed);
      }
    }, 620);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#0F2D59] p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
              Board Game · PDF s. 44
            </p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Speak Up!</h2>
            <p className="mt-1 text-xs text-slate-200 sm:text-sm">
              2–4 oyuncu. Heads (tura) = 1 kare, Tails (yazı) = 2 kare. Görevi İngilizce yap!
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[2, 3, 4].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => resetGame(count)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  playerCount === count
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {count} Oyuncu
              </button>
            ))}
            <button
              type="button"
              onClick={() => resetGame(playerCount)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          {Array.from({ length: playerCount }, (_, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold ${
                turn === idx && winner === null
                  ? 'border-[#0F2D59] bg-sky-50 dark:border-amber-400 dark:bg-amber-500/15'
                  : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: PAWN_COLORS[idx] }}
              />
              <span>{PAWN_LABELS[idx]}</span>
              <span className="text-slate-500 tabular-nums dark:text-slate-400">
                Kare {positions[idx]}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-300 text-xs font-extrabold text-slate-950 shadow-sm ${
              flipping ? 'su8-coin-spinning' : ''
            }`}
          >
            {lastFlip ? (lastFlip.side === 'Heads' ? 'H·1' : 'T·2') : <Coins className="h-5 w-5" aria-hidden="true" />}
          </div>
          <button
            type="button"
            disabled={flipping || winner !== null}
            onClick={tossCoin}
            className="rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#193d73] disabled:opacity-50 dark:bg-amber-400 dark:text-slate-950"
          >
            {winner !== null ? 'Oyun Bitti' : flipping ? 'Atılıyor...' : `${PAWN_LABELS[turn]} · Yazı-Tura At`}
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950 dark:border-amber-700/60 dark:bg-amber-500/15 dark:text-amber-100">
        {message}
      </div>

      {/* Snake Board Grid */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[660px] space-y-2.5">
          {snakeRows.map((row, ri) => (
            <div key={ri} className="grid grid-cols-5 gap-2.5">
              {row.map((sq) => {
                const isEndpoint = sq.special === 'start' || sq.special === 'finish';
                const occupants = Array.from({ length: playerCount }, (_, idx) => idx).filter(
                  (idx) => positions[idx] === sq.id,
                );
                return (
                  <div
                    key={sq.id}
                    className={`flex min-h-[96px] flex-col justify-between rounded-xl border p-2.5 text-xs ${
                      isEndpoint
                        ? 'border-transparent text-white'
                        : 'border-slate-300/70 text-slate-900'
                    }`}
                    style={{ backgroundColor: sq.tone }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`font-extrabold tabular-nums ${
                          isEndpoint ? 'text-amber-300' : 'text-[#0F2D59]'
                        }`}
                      >
                        {sq.label}
                      </span>
                      {sq.special && !isEndpoint && (
                        <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1 text-[11px] font-semibold leading-snug">{sq.text}</p>
                    <div className="mt-1.5 flex min-h-[16px] flex-wrap gap-1">
                      {occupants.map((pIdx) => (
                        <span
                          key={pIdx}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white shadow-xs"
                          style={{ backgroundColor: PAWN_COLORS[pIdx] }}
                        >
                          {pIdx + 1}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2D59] hover:underline dark:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Step Up 8 ana sayfasına dön
      </button>
    </div>
  );
}

// ============================================================
// DON'T SAY IT! TABOO GAME (PDF p. 45)
// ============================================================

function DontSayItGame({
  canSpeak,
  onSpeak,
  onBack,
}: {
  canSpeak: boolean;
  onSpeak: (text: string) => void;
  onBack: () => void;
}) {
  const [deck, setDeck] = useState(() => [...DONT_SAY_IT_CARDS]);
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState({ A: 0, B: 0 });
  const [activeTeam, setActiveTeam] = useState<'A' | 'B'>('A');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const card = deck[index % deck.length];

  const shuffleDeck = () => {
    const next = [...DONT_SAY_IT_CARDS];
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setDeck(next);
    setIndex(0);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#0F2D59] p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
          Taboo Cards · PDF s. 45
        </p>
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Don&apos;t Say It!</h2>
        <p className="mt-1 text-xs text-slate-200 sm:text-sm">
          Üstteki kelimeyi İngilizce anlat ama alttaki 3 yasak kelimeyi söyleme. 1 dakikada en çok
          kart bilen takım kazanır!
        </p>
      </div>

      {/* Team Scores + Timer */}
      <div className="grid gap-4 sm:grid-cols-3">
        {(['A', 'B'] as const).map((team) => (
          <button
            key={team}
            type="button"
            onClick={() => setActiveTeam(team)}
            className={`rounded-2xl border-2 p-4 text-left transition-colors ${
              activeTeam === team
                ? 'border-[#0F2D59] bg-sky-50 dark:border-amber-400 dark:bg-amber-500/15'
                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Takım {team} {activeTeam === team ? '· Aktif' : ''}
            </p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900 tabular-nums dark:text-white">
              {scores[team]}
            </p>
          </button>
        ))}

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Süre</span>
            <span className="font-mono text-2xl font-extrabold text-slate-900 tabular-nums dark:text-white">
              {formatTime(secondsLeft)}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(60);
                setRunning((r) => !r);
              }}
              className="flex-1 rounded-lg bg-[#0F2D59] py-1.5 text-xs font-bold text-white dark:bg-amber-400 dark:text-slate-950"
            >
              {running ? 'Duraklat' : 'Başlat'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(60);
              }}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              60s
            </button>
          </div>
        </div>
      </div>

      {/* Active Card */}
      <div className="mx-auto max-w-md">
        <div
          key={`${card.word}-${index}`}
          className="su8-fade-in overflow-hidden rounded-2xl border-2 border-[#0F2D59] bg-white shadow-md dark:border-amber-400 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between bg-[#0F2D59] px-5 py-4 text-white">
            <span className="text-xs font-semibold text-amber-300">
              Unit {card.unit} · Kart {(index % deck.length) + 1}/{deck.length}
            </span>
            {canSpeak && (
              <button
                type="button"
                onClick={() => onSpeak(card.word)}
                className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-xs font-semibold hover:bg-white/25"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                Dinle
              </button>
            )}
          </div>
          <div className="p-6 text-center">
            <h3 className="font-display text-3xl font-extrabold tracking-wide text-[#0F2D59] dark:text-white">
              {card.word}
            </h3>
            <p className="mt-4 text-xs font-bold uppercase tracking-wide text-rose-600 dark:text-rose-400">
              Yasak Kelimeler
            </p>
            <div className="mt-3 space-y-2">
              {card.forbidden.map((fw) => (
                <div
                  key={fw}
                  className="flex items-center justify-center gap-2 rounded-xl bg-rose-50 px-4 py-2 text-sm font-bold text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  {fw}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setScores((prev) => ({ ...prev, [activeTeam]: prev[activeTeam] + 1 }));
              setIndex((i) => i + 1);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Doğru (+1)
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => i + 1)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white hover:bg-rose-700"
          >
            <XCircle className="h-4 w-4" aria-hidden="true" />
            Yasak / Pas
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={shuffleDeck}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Karıştır
          </button>
          <button
            type="button"
            onClick={() => {
              setScores({ A: 0, B: 0 });
              setIndex(0);
              setSecondsLeft(60);
              setRunning(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Skoru Sıfırla
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2D59] hover:underline dark:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Step Up 8 ana sayfasına dön
      </button>
    </div>
  );
}

// ============================================================
// LGS PRACTICE EXAMS 1 & 2 (PDF pp. 47–50)
// ============================================================

function PracticeExamRunner({
  title,
  subtitle,
  accent,
  questions,
  savedScore,
  onSaveScore,
  onBack,
}: {
  title: string;
  subtitle: string;
  accent: string;
  questions: StepUpMCQ[];
  savedScore: number | null;
  onSaveScore: (score: number) => void;
  onBack: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [running, setRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!running || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, submitted]);

  const score = questions.reduce(
    (sum, q, idx) => sum + (answers[idx] === q.correctIndex ? 1 : 0),
    0,
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl p-6 text-white" style={{ backgroundColor: accent }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/85">
              Step Up 8 · Süreli Deneme
            </p>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-1 text-xs text-white/90 sm:text-sm">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-xl bg-white/15 px-4 py-2 font-mono text-xl font-extrabold tabular-nums">
              {formatTime(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-900"
            >
              {running ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
              {running ? 'Duraklat' : 'Süreyi Başlat'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(900);
                setRunning(false);
                setAnswers({});
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>
        </div>
        {savedScore !== null && (
          <p className="mt-3 text-xs font-semibold text-amber-200 tabular-nums">
            Önceki kayıtlı skorun: {savedScore} / {questions.length}
          </p>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <MCQCard
            key={idx}
            index={idx}
            item={q}
            selectedIndex={answers[idx]}
            submitted={submitted}
            onSelect={(optIdx) => {
              if (submitted) return;
              setAnswers((prev) => ({ ...prev, [idx]: optIdx }));
            }}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        {submitted ? (
          <div className="flex items-center gap-2 text-base font-extrabold text-[#0F2D59] tabular-nums dark:text-amber-400">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            Sonucun: {score} / {questions.length}
          </div>
        ) : (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            İşaretlenen: {Object.keys(answers).length} / {questions.length}
          </span>
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Ana Sayfa
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(true);
              setRunning(false);
              onSaveScore(score);
            }}
            className="rounded-lg bg-[#0F2D59] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#193d73] dark:bg-amber-400 dark:text-slate-950"
          >
            Denemeyi Bitir ve Kontrol Et
          </button>
        </div>
      </div>
    </div>
  );
}
