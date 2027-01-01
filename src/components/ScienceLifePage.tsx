import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Download,
  Eye,
  EyeOff,
  FlaskConical,
  Heart,
  Info,
  PackageCheck,
  Printer,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';
import {
  ADULT_GUIDE_NOTES,
  MATERIALS_CHECKLIST,
  SAFETY_RULES,
  SCIENCE_BADGES,
  SCIENCE_EXPERIMENTS,
  SCIENCE_LIFE_PDF_URL,
  ScienceBadgeId,
  ScienceLifeProgress,
  SciencePlanMode,
  getBadgeById,
  getBadgeCompletedCount,
  getBadgeEarned,
  getExperimentById,
  loadScienceLifeProgress,
  saveScienceLifeProgress,
} from '../data/scienceLife';
import { BOOKLETS } from '../data/booklets';
import ExperimentStage, { ScienceBadgeEmblem } from './ScienceLifeVisuals';

type ActiveTab = 'path' | 'lab' | 'safety' | 'badges' | 'booklets';

const SCIENCE_LIFE_BOOKLET_IDS = [
  'fen-5-kesif-kitabi',
  'fen-6-kesif-kitabi',
  'fen-7-kesif-kitabi',
  'fen-8-kesif-kitabi',
  'ing-8-kesif-kitabi',
  'mat-8-kesif-kitabi',
  'tr-8-kesif-kitabi',
  'bilim-ve-yasam-30-gun',
  'winter-holiday-fun-6-7',
] as const;

const BOOKLET_TOP_BAR_CLASS: Record<string, string> = {
  'fen-5-kesif-kitabi': 'bg-sky-700',
  'fen-6-kesif-kitabi': 'bg-teal-700',
  'fen-7-kesif-kitabi': 'bg-amber-600',
  'fen-8-kesif-kitabi': 'bg-indigo-800',
  'ing-8-kesif-kitabi': 'bg-rose-900',
  'mat-8-kesif-kitabi': 'bg-purple-900',
  'tr-8-kesif-kitabi': 'bg-emerald-900',
  'bilim-ve-yasam-30-gun': 'bg-teal-600',
  'winter-holiday-fun-6-7': 'bg-blue-700',
};

interface ScienceLifePageProps {
  initialExperimentId?: number;
  onNavigate: (route: PageRoute) => void;
}

export default function ScienceLifePage({
  initialExperimentId,
  onNavigate,
}: ScienceLifePageProps) {
  const [progress, setProgress] = useState<ScienceLifeProgress>(() =>
    loadScienceLifeProgress()
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>(
    initialExperimentId ? 'lab' : 'path'
  );
  const [selectedExperimentId, setSelectedExperimentId] = useState<number>(
    initialExperimentId && initialExperimentId >= 1 && initialExperimentId <= 30
      ? initialExperimentId
      : 1
  );
  const [badgeFilter, setBadgeFilter] = useState<ScienceBadgeId | 'all'>('all');

  useEffect(() => {
    saveScienceLifeProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (
      initialExperimentId &&
      initialExperimentId >= 1 &&
      initialExperimentId <= 30
    ) {
      setSelectedExperimentId(initialExperimentId);
      setActiveTab('lab');
    }
  }, [initialExperimentId]);

  const currentExperiment = useMemo(
    () => getExperimentById(selectedExperimentId),
    [selectedExperimentId]
  );
  const currentBadge = useMemo(
    () => getBadgeById(currentExperiment.badgeId),
    [currentExperiment.badgeId]
  );

  const earnedBadgeCount = useMemo(() => {
    const trackCount = SCIENCE_BADGES.filter((b) =>
      getBadgeEarned(b, progress.completedIds)
    ).length;
    return trackCount + (progress.completedIds.length === 30 ? 1 : 0);
  }, [progress.completedIds]);

  const isCurrentCompleted = progress.completedIds.includes(currentExperiment.id);
  const isCurrentSecretRevealed = progress.revealedSecrets.includes(
    currentExperiment.id
  );
  const isCurrentFavorite = progress.favoriteExperimentId === currentExperiment.id;
  const currentPrediction = progress.predictions[currentExperiment.id] ?? '';
  const currentObservation = progress.observations[currentExperiment.id] ?? '';

  const openExperiment = (id: number) => {
    setSelectedExperimentId(id);
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompleted = (id: number) => {
    setProgress((prev) => {
      const exists = prev.completedIds.includes(id);
      const nextCompleted = exists
        ? prev.completedIds.filter((item) => item !== id)
        : [...prev.completedIds, id].sort((a, b) => a - b);
      return { ...prev, completedIds: nextCompleted };
    });
  };

  const toggleFavorite = (id: number) => {
    setProgress((prev) => ({
      ...prev,
      favoriteExperimentId: prev.favoriteExperimentId === id ? null : id,
    }));
  };

  const updatePrediction = (id: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      predictions: { ...prev.predictions, [id]: value },
    }));
  };

  const updateObservation = (id: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      observations: { ...prev.observations, [id]: value },
    }));
  };

  const toggleSecret = (id: number) => {
    setProgress((prev) => {
      const exists = prev.revealedSecrets.includes(id);
      return {
        ...prev,
        revealedSecrets: exists
          ? prev.revealedSecrets.filter((item) => item !== id)
          : [...prev.revealedSecrets, id],
      };
    });
  };

  const toggleMaterial = (item: string) => {
    setProgress((prev) => {
      const exists = prev.checkedMaterials.includes(item);
      return {
        ...prev,
        checkedMaterials: exists
          ? prev.checkedMaterials.filter((m) => m !== item)
          : [...prev.checkedMaterials, item],
      };
    });
  };

  const clearMaterials = () => {
    setProgress((prev) => ({ ...prev, checkedMaterials: [] }));
  };

  const setPlanMode = (mode: SciencePlanMode) => {
    setProgress((prev) => ({ ...prev, planMode: mode }));
  };

  const favoriteExperiment = progress.favoriteExperimentId
    ? getExperimentById(progress.favoriteExperimentId)
    : null;

  const formattedDate = useMemo(() => {
    if (!progress.planStartDate) return '';
    const d = new Date(`${progress.planStartDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return progress.planStartDate;
    return d.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [progress.planStartDate]);

  const getPlanDayLabel = (expId: number) => {
    if (progress.planMode === '15-day') {
      return `${Math.ceil(expId / 2)}. gün`;
    }
    return `${expId}. gün`;
  };

  const filteredBadges =
    badgeFilter === 'all'
      ? SCIENCE_BADGES
      : SCIENCE_BADGES.filter((b) => b.id === badgeFilter);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 transition-colors duration-150 dark:bg-slate-950">
      {/* Hero Banner */}
      <section className="border-b border-teal-800/30 bg-[#0F766E] text-white dark:border-slate-800 dark:bg-slate-900 print:hidden">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-300 uppercase">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                10–14 Yaş · Bilim ve Yaşam
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                30 Günlük Bilim Meydan Okuması
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-teal-50/90 sm:text-base dark:text-slate-300">
                Her gün 10 dakika, evdeki malzemelerle. Tahmin et, dene, kaydet ve sırrı gör;
                5 rozeti toplayıp 30/30 Büyük Kâşif belgeni al.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'booklets',
                    bookletId: 'bilim-ve-yasam-30-gun',
                  })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300 whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                PDF Kitapçıkta Aç
              </button>
              <a
                href={SCIENCE_LIFE_PDF_URL}
                download="RLGS-Akademi-30-Gunluk-Bilim-Meydan-Okumasi.pdf"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                PDF İndir
              </a>
            </div>
          </div>

          {/* Stats & Plan Mode */}
          <div className="mt-6 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <strong>{progress.completedIds.length}</strong> / 30 deney
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <strong>{earnedBadgeCount}</strong> / 6 rozet
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <strong>{progress.checkedMaterials.length}</strong> / {MATERIALS_CHECKLIST.length} malzeme
              </span>
            </div>

            <div
              className="inline-flex items-center gap-1 rounded-lg bg-teal-950/35 p-1 dark:bg-slate-950"
              role="group"
              aria-label="Çalışma planı seçimi"
            >
              <button
                type="button"
                onClick={() => setPlanMode('15-day')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  progress.planMode === '15-day'
                    ? 'bg-white text-teal-900 dark:bg-amber-400 dark:text-slate-950'
                    : 'text-teal-50 hover:bg-white/10 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                15 günlük tatil planı
              </button>
              <button
                type="button"
                onClick={() => setPlanMode('30-day')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  progress.planMode === '30-day'
                    ? 'bg-white text-teal-900 dark:bg-amber-400 dark:text-slate-950'
                    : 'text-teal-50 hover:bg-white/10 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                30 günlük plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Bilim ve Yaşam bölümleri"
          className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800 print:hidden"
        >
          {(
            [
              { id: 'path', label: 'Bilim Yolu', icon: Sparkles },
              { id: 'lab', label: 'Deney Atölyesi', icon: FlaskConical },
              { id: 'safety', label: 'Güvenlik ve Malzemeler', icon: ShieldCheck },
              { id: 'badges', label: 'Rozetler ve Belge', icon: Award },
              { id: 'booklets', label: 'Kitapçıklar (6)', icon: BookOpen },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0F766E] text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-400 hover:text-teal-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: BİLİM YOLU */}
        {activeTab === 'path' && (
          <div className="space-y-6">
            {/* Fen Keşif Kitabı Banner */}
            <div className="flex flex-col gap-4 rounded-xl border border-blue-200 bg-blue-50/80 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-blue-900/60 dark:bg-blue-950/30">
              <div className="flex items-start gap-3">
                <Compass
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2D59] dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    Fen Keşif Kitapları (5–8. Sınıf) &amp; Kitapçıklar
                  </h2>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    8. sınıf etkileşimli Bilim Yolu ile birlikte 5, 6 ve 7. sınıf Fen Keşif
                    Kitapları, 30 Günlük Bilim Meydan Okuması ve Winter Holiday Fun (6–7)
                    PDF kitapçıklarına tek yerden ulaş.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('booklets')}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-blue-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F2D59] transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-200 dark:hover:bg-blue-950/60"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Kitapçıkları Gör (6)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'science-path' })}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>8. Sınıf Bilim Yolu</span>
                </button>
              </div>
            </div>

            {/* Day 1 Reminder */}
            <div className="flex flex-col gap-4 rounded-xl border border-amber-300/70 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:bg-amber-950/30">
              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    İlk günden başlat!
                  </h2>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                    <strong>21. deney (Fasulye Oteli)</strong> 10 gün,{' '}
                    <strong>26. deney (Ay Günlüğü)</strong> 10 gece sürer. Bu ikisini
                    1. gün başlat, sırası gelince sonucunu kaydet.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openExperiment(21)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-green-300 bg-white px-3 py-1.5 text-xs font-semibold text-green-800 hover:bg-green-50 dark:border-green-800 dark:bg-slate-900 dark:text-green-300 dark:hover:bg-green-950/40"
                >
                  #21 Fasulye Oteli
                </button>
                <button
                  type="button"
                  onClick={() => openExperiment(26)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300 dark:hover:bg-blue-950/40"
                >
                  #26 Ay Günlüğü
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setProgress((prev) => ({
                      ...prev,
                      day1Started: !prev.day1Started,
                    }))
                  }
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    progress.day1Started
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {progress.day1Started ? '1. gün başlatıldı' : 'Başlattım'}
                </button>
              </div>
            </div>

            {/* Badge Filter & Overview Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {SCIENCE_BADGES.map((badge) => {
                const count = getBadgeCompletedCount(badge, progress.completedIds);
                const earned = getBadgeEarned(badge, progress.completedIds);
                const isSelected = badgeFilter === badge.id;
                return (
                  <button
                    key={badge.id}
                    type="button"
                    onClick={() =>
                      setBadgeFilter((prev) => (prev === badge.id ? 'all' : badge.id))
                    }
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                      isSelected
                        ? `${badge.bgSoftClass} ${badge.borderClass} ring-2 ${badge.ringClass}`
                        : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                    }`}
                  >
                    <ScienceBadgeEmblem badgeId={badge.id} earned={earned} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                        {badge.title}
                      </p>
                      <p className={`text-xs font-semibold tabular-nums ${badge.textClass}`}>
                        {count} / 6 tamamlandı
                      </p>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${badge.solidBgClass}`}
                          style={{ width: `${(count / 6) * 100}%` }}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {badgeFilter !== 'all' && (
              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>
                  Filtre: <strong className="text-slate-900 dark:text-slate-100">{getBadgeById(badgeFilter).title}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setBadgeFilter('all')}
                  className="font-semibold text-teal-700 hover:underline dark:text-amber-400"
                >
                  Tüm 30 deneyi göster
                </button>
              </div>
            )}

            {/* Interactive Bilim Yolu Groups */}
            <div className="space-y-6">
              {filteredBadges.map((badge) => {
                const exps = SCIENCE_EXPERIMENTS.filter(
                  (e) => e.badgeId === badge.id
                );
                return (
                  <section
                    key={badge.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                      <div>
                        <h3 className={`font-display text-lg font-bold ${badge.textClass}`}>
                          {badge.title} · Deney {badge.rangeLabel}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {badge.topics}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                        {getBadgeCompletedCount(badge, progress.completedIds)} / 6 tamamlandı
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {exps.map((exp) => {
                        const done = progress.completedIds.includes(exp.id);
                        const hasPrediction = Boolean(
                          progress.predictions[exp.id]?.trim()
                        );
                        const hasObservation = Boolean(
                          progress.observations[exp.id]?.trim()
                        );
                        const isFav = progress.favoriteExperimentId === exp.id;
                        return (
                          <button
                            key={exp.id}
                            type="button"
                            onClick={() => openExperiment(exp.id)}
                            className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all hover:shadow-sm ${
                              done
                                ? `${badge.bgSoftClass} ${badge.borderClass}`
                                : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-600 dark:hover:bg-slate-900'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white tabular-nums ${badge.solidBgClass}`}
                                  >
                                    {exp.id}
                                  </span>
                                  <div>
                                    <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                                      {getPlanDayLabel(exp.id)}
                                    </p>
                                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-teal-800 dark:text-slate-100 dark:group-hover:text-amber-300">
                                      {exp.title}
                                    </h4>
                                  </div>
                                </div>
                                <span
                                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                                    done
                                      ? 'bg-emerald-600 text-white'
                                      : 'border border-slate-300 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-600'
                                  }`}
                                  aria-label={done ? 'Tamamlandı' : 'Tamamlanmadı'}
                                >
                                  <Star
                                    className={`h-3.5 w-3.5 ${done ? 'fill-current' : ''}`}
                                    aria-hidden="true"
                                  />
                                </span>
                              </div>

                              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                                {exp.curriculumTopic}
                              </p>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200/70 pt-2.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                              {exp.adultSupervision && (
                                <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400">
                                  <Users className="h-3 w-3" aria-hidden="true" />
                                  Büyüğünle yap
                                </span>
                              )}
                              {exp.latexWarning && (
                                <span className="inline-flex items-center gap-1 text-amber-800 dark:text-amber-400">
                                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                                  Lateks uyarısı
                                </span>
                              )}
                              {exp.longRunningNote && (
                                <span className="inline-flex items-center gap-1 text-teal-800 dark:text-teal-300">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  {exp.id === 21 ? '10 gün' : '10 gece'}
                                </span>
                              )}
                              {(hasPrediction || hasObservation) && (
                                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  Not var
                                </span>
                              )}
                              {isFav && (
                                <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                                  <Heart className="h-3 w-3 fill-current" aria-hidden="true" />
                                  Favori
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: DENEY ATÖLYESİ */}
        {activeTab === 'lab' && (
          <div className="space-y-5">
            {/* Experiment Navigation Bar */}
            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentExperiment.id <= 1}
                  onClick={() => openExperiment(currentExperiment.id - 1)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Önceki
                </button>
                <button
                  type="button"
                  disabled={currentExperiment.id >= 30}
                  onClick={() => openExperiment(currentExperiment.id + 1)}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  Sonraki
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="exp-select"
                  className="text-xs font-medium text-slate-500 whitespace-nowrap dark:text-slate-400"
                >
                  Deney seç:
                </label>
                <select
                  id="exp-select"
                  value={currentExperiment.id}
                  onChange={(e) => openExperiment(Number(e.target.value))}
                  className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {SCIENCE_EXPERIMENTS.map((exp) => (
                    <option key={exp.id} value={exp.id}>
                      {exp.id}. {exp.title}
                      {progress.completedIds.includes(exp.id) ? ' ✓' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Two-column Lab Workbench */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Column: Header + Animated Stage + Safety Callouts */}
              <div className="space-y-4 lg:col-span-7">
                <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className={`text-xs font-semibold ${currentBadge.textClass}`}>
                        {currentBadge.title} · {getPlanDayLabel(currentExperiment.id)} ·{' '}
                        {currentExperiment.curriculumTopic}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                        {currentExperiment.id}. {currentExperiment.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(currentExperiment.id)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                        isCurrentFavorite
                          ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${isCurrentFavorite ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      {isCurrentFavorite ? 'Favori deney' : 'Favoriye ekle'}
                    </button>
                  </div>

                  {/* Interactive Animated Stage */}
                  <div className="mt-5">
                    <ExperimentStage
                      experimentId={currentExperiment.id}
                      accentHex={currentBadge.accentHex}
                    />
                  </div>

                  {/* Safety & Context Callouts */}
                  {(currentExperiment.adultSupervision ||
                    currentExperiment.latexWarning ||
                    currentExperiment.allergyNote ||
                    currentExperiment.safetyNote ||
                    currentExperiment.longRunningNote ||
                    currentExperiment.variableTip) && (
                    <div className="mt-4 space-y-2.5">
                      {currentExperiment.adultSupervision && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200">
                          <Users className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Büyüğünle yap:</strong> Bu deneyi tek başına yapma;
                            başlamadan önce bir büyüğünün yanında olduğundan emin ol.
                          </span>
                        </div>
                      )}
                      {currentExperiment.latexWarning && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Lateks uyarısı:</strong> Lateks alerjin varsa bu
                            balonlu deneyi yapma; yerine farklı bir deney seç.
                          </span>
                        </div>
                      )}
                      {currentExperiment.allergyNote && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-200">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Alerji notu:</strong> {currentExperiment.allergyNote}
                          </span>
                        </div>
                      )}
                      {currentExperiment.safetyNote && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200">
                          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Güvenlik notu:</strong> {currentExperiment.safetyNote}
                          </span>
                        </div>
                      )}
                      {currentExperiment.longRunningNote && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-teal-200 bg-teal-50 px-3.5 py-2.5 text-xs text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/35 dark:text-teal-200">
                          <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Uzun süreli görev:</strong>{' '}
                            {currentExperiment.longRunningNote}
                          </span>
                        </div>
                      )}
                      {currentExperiment.variableTip && (
                        <div className="flex items-start gap-2.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/35 dark:text-indigo-200">
                          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            <strong>Değişken avı:</strong> Bu deneyde neyi
                            değiştirdiğini (bağımsız), neyi ölçtüğünü (bağımlı) ve neyi
                            aynı tuttuğunu (kontrol edilen) belirlemeye çalış.
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Materials Box */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Malzemeler
                  </h3>
                  <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-300">
                    {currentExperiment.materials.map((mat) => (
                      <li key={mat} className="flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${currentBadge.solidBgClass}`}
                          aria-hidden="true"
                        />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Steps + Tahmin et / Dene / Kaydet / Sırrı Gör */}
              <div className="space-y-4 lg:col-span-5">
                {/* Step 1: Tahmin et */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <label
                    htmlFor="prediction-input"
                    className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950">
                      1
                    </span>
                    Tahmin et
                  </label>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Deneyi yapmadan önce ne olacağını yaz. Yanlış tahmin de değerlidir!
                  </p>
                  <textarea
                    id="prediction-input"
                    rows={3}
                    value={currentPrediction}
                    onChange={(e) =>
                      updatePrediction(currentExperiment.id, e.target.value)
                    }
                    placeholder="Bence bu deneyde..."
                    className="mt-2.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                  />
                </div>

                {/* Step 2: Dene */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950">
                      2
                    </span>
                    Dene
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                    {currentExperiment.steps.map((stepText, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white tabular-nums ${currentBadge.solidBgClass}`}
                        >
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{stepText}</span>
                      </li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    onClick={() => toggleCompleted(currentExperiment.id)}
                    className={`mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      isCurrentCompleted
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
                        : 'bg-[#0F766E] text-white hover:bg-teal-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {isCurrentCompleted
                      ? 'Tamamlandı olarak işaretlendi ✓'
                      : 'Tamamlandı olarak işaretle'}
                  </button>
                </div>

                {/* Step 3: Kaydet */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <label
                    htmlFor="observation-input"
                    className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950">
                      3
                    </span>
                    Kaydet (Gözlemim)
                  </label>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {currentExperiment.observationPrompt}
                  </p>
                  <textarea
                    id="observation-input"
                    rows={3}
                    value={currentObservation}
                    onChange={(e) =>
                      updateObservation(currentExperiment.id, e.target.value)
                    }
                    placeholder={currentExperiment.observationPlaceholder}
                    className="mt-2.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                  />
                </div>

                {/* Sırrı Gör */}
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => toggleSecret(currentExperiment.id)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-900/50"
                  >
                    {isCurrentSecretRevealed ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isCurrentSecretRevealed
                      ? 'Sırrı gizle'
                      : 'Sırrı Gör: Neden Oldu?'}
                  </button>

                  {!isCurrentSecretRevealed && !currentPrediction.trim() && (
                    <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
                      İpucu: Önce tahminini yazıp deneyi yaparsan daha iyi öğrenirsin.
                    </p>
                  )}

                  {isCurrentSecretRevealed && (
                    <div className="mt-3 rounded-lg border border-teal-200 bg-teal-50/70 p-3.5 text-sm leading-relaxed text-slate-800 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-slate-200">
                      <p className="font-bold text-teal-900 dark:text-teal-300">
                        Neden oldu?
                      </p>
                      <p className="mt-1">{currentExperiment.secret}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GÜVENLİK VE MALZEMELER */}
        {activeTab === 'safety' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: 7 Golden Rules + Adult Guide */}
            <div className="space-y-6 lg:col-span-6">
              <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    className="h-5 w-5 text-teal-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    7 Altın Güvenlik Kuralı
                  </h2>
                </div>
                <ol className="mt-4 space-y-2.5">
                  {SAFETY_RULES.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-xs font-bold text-white tabular-nums dark:bg-amber-400 dark:text-slate-950">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{rule}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2.5">
                  <Users
                    className="h-5 w-5 text-teal-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Büyüklere ve Öğretmenlere Not
                  </h2>
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="font-bold text-slate-900 dark:text-slate-100">Amaç</p>
                    <p className="mt-1 leading-relaxed">{ADULT_GUIDE_NOTES.purpose}</p>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      Pazartesi panosu
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {ADULT_GUIDE_NOTES.mondayBoard}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      Değişken avı
                    </p>
                    <p className="mt-1 leading-relaxed">
                      {ADULT_GUIDE_NOTES.variableHunt}
                    </p>
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/35 dark:text-rose-200">
                    <p className="flex items-center gap-1.5 font-bold">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      Lütfen dikkat
                    </p>
                    <p className="mt-1 leading-relaxed">{ADULT_GUIDE_NOTES.warning}</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right: 33-item Materials Checklist */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <PackageCheck
                    className="h-5 w-5 text-teal-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Malzeme Listesi ({progress.checkedMaterials.length} /{' '}
                    {MATERIALS_CHECKLIST.length})
                  </h2>
                </div>
                {progress.checkedMaterials.length > 0 && (
                  <button
                    type="button"
                    onClick={clearMaterials}
                    className="text-xs font-semibold text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400"
                  >
                    Tümünü temizle
                  </button>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Çoğu zaten evindedir. Bulduğunu işaretle; seçimin otomatik kaydedilir.
              </p>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all duration-300 dark:bg-amber-400"
                  style={{
                    width: `${
                      (progress.checkedMaterials.length /
                        MATERIALS_CHECKLIST.length) *
                      100
                    }%`,
                  }}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MATERIALS_CHECKLIST.map((item) => {
                  const checked = progress.checkedMaterials.includes(item);
                  return (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors ${
                        checked
                          ? 'border-teal-300 bg-teal-50 text-teal-950 dark:border-teal-800 dark:bg-teal-950/35 dark:text-teal-100'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300 dark:hover:bg-slate-900'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleMaterial(item)}
                        className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                      />
                      <span className={checked ? 'line-through opacity-80' : ''}>
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: ROZETLER VE BELGE */}
        {activeTab === 'badges' && (
          <div className="space-y-8">
            {/* Badges Gallery */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 print:hidden">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Rozetlerin ({earnedBadgeCount} / 6)
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Aynı renkteki 6 deneyi tamamladığında o rozeti kazanırsın. Tüm 30 deneyi
                bitirdiğinde 30/30 Büyük Kâşif rozeti açılır.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SCIENCE_BADGES.map((badge) => {
                  const count = getBadgeCompletedCount(badge, progress.completedIds);
                  const earned = getBadgeEarned(badge, progress.completedIds);
                  return (
                    <div
                      key={badge.id}
                      className={`flex flex-col items-center rounded-xl border p-5 text-center ${
                        earned
                          ? `${badge.bgSoftClass} ${badge.borderClass}`
                          : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/50'
                      }`}
                    >
                      <ScienceBadgeEmblem
                        badgeId={badge.id}
                        earned={earned}
                        size="lg"
                      />
                      <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {badge.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {badge.topics}
                      </p>
                      <p className={`mt-2 text-xs font-semibold tabular-nums ${badge.textClass}`}>
                        {earned ? 'Kazanıldı!' : `${count} / 6 deney tamamlandı`}
                      </p>
                    </div>
                  );
                })}

                {/* 6th Grand Explorer Badge */}
                <div
                  className={`flex flex-col items-center rounded-xl border p-5 text-center ${
                    progress.completedIds.length === 30
                      ? 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/35'
                      : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/50'
                  }`}
                >
                  <ScienceBadgeEmblem
                    badgeId="grand-explorer"
                    earned={progress.completedIds.length === 30}
                    size="lg"
                  />
                  <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    30/30 Büyük Kâşif
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Tüm 30 deneyi tamamlama rozeti
                  </p>
                  <p className="mt-2 text-xs font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                    {progress.completedIds.length === 30
                      ? 'Tebrikler, kazanıldı!'
                      : `${progress.completedIds.length} / 30 deney tamamlandı`}
                  </p>
                </div>
              </div>
            </section>

            {/* Certificate Builder */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                    Bilim Kâşifi Belgesi
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Bilgilerini doldurup belgeni yazdırabilir ya da PDF olarak
                    kaydedebilirsin.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Belgeyi Yazdır
                </button>
              </div>

              {/* Controls */}
              <div className="mb-6 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-slate-950/60 print:hidden">
                <div>
                  <label
                    htmlFor="cert-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Adın Soyadın
                  </label>
                  <input
                    id="cert-name"
                    type="text"
                    value={progress.studentName}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        studentName: e.target.value,
                      }))
                    }
                    placeholder="Örn: Deniz Kaya"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cert-fav"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    En Sevdiğim Deney
                  </label>
                  <select
                    id="cert-fav"
                    value={progress.favoriteExperimentId ?? ''}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        favoriteExperimentId: e.target.value
                          ? Number(e.target.value)
                          : null,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="">Seçilmedi</option>
                    {SCIENCE_EXPERIMENTS.map((exp) => (
                      <option key={exp.id} value={exp.id}>
                        {exp.id}. {exp.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="cert-date"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Tarih
                  </label>
                  <input
                    id="cert-date"
                    type="date"
                    value={progress.planStartDate}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        planStartDate: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* Printable Certificate */}
              <div className="sl-certificate-print rounded-xl border-4 border-double border-teal-700 bg-amber-50/40 px-6 py-10 text-center sm:px-12 dark:border-teal-500 dark:bg-slate-950">
                <p className="text-xs font-bold tracking-[0.2em] text-teal-800 uppercase dark:text-teal-300">
                  RLGS Akademi · Bilim ve Yaşam
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {SCIENCE_BADGES.map((badge) => (
                    <ScienceBadgeEmblem
                      key={badge.id}
                      badgeId={badge.id}
                      earned={getBadgeEarned(badge, progress.completedIds)}
                      size="sm"
                    />
                  ))}
                </div>

                <h3 className="mt-6 font-display text-3xl font-extrabold text-teal-900 sm:text-4xl dark:text-amber-300">
                  Bilim Kâşifi Belgesi
                </h3>

                <p className="mt-5 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Sayın
                </p>
                <p className="mx-auto mt-1 max-w-md border-b-2 border-dotted border-slate-400 pb-1.5 font-display text-2xl font-bold text-slate-900 dark:border-slate-600 dark:text-slate-100">
                  {progress.studentName.trim() || 'Bilim Kâşifi'}
                </p>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  30 günlük meydan okumada{' '}
                  <strong className="tabular-nums">
                    {progress.completedIds.length} / 30
                  </strong>{' '}
                  deneyi tamamladı. Tahmin etti, denedi, yanıldı, yeniden denedi ve{' '}
                  <strong>nedenini</strong> sormayı hiç bırakmadı.
                </p>

                <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                      En sevdiğim deney
                    </p>
                    <p className="mt-1 border-b border-dotted border-slate-400 pb-1 text-sm font-semibold text-slate-900 dark:border-slate-600 dark:text-slate-100">
                      {favoriteExperiment
                        ? `${favoriteExperiment.id}. ${favoriteExperiment.title}`
                        : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                      Tarih
                    </p>
                    <p className="mt-1 border-b border-dotted border-slate-400 pb-1 text-sm font-semibold text-slate-900 dark:border-slate-600 dark:text-slate-100">
                      {formattedDate || '—'}
                    </p>
                  </div>
                </div>

                <p className="mt-8 font-display text-sm font-bold text-teal-900 dark:text-amber-300">
                  RLGS Akademi
                </p>
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: KİTAPÇIKLAR */}
        {activeTab === 'booklets' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                    Bilim ve Yaşam Kitapçıkları
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    5–8. sınıf Fen Keşif Kitapları, 8. sınıf İngilizce, Matematik ve Türkçe Keşif
                    Kitapları, 30 Günlük Bilim Meydan Okuması ve Winter Holiday Fun (6–7. sınıf
                    İngilizce) etkinlik kitapçıklarını uygulama içinde açabilir ya da PDF olarak
                    indirebilirsin.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'booklets' })}
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tüm Kitapçıklar Arşivi</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SCIENCE_LIFE_BOOKLET_IDS.map((id) => {
                const booklet = BOOKLETS.find((b) => b.id === id);
                if (!booklet) return null;
                const topBarClass = BOOKLET_TOP_BAR_CLASS[booklet.id] ?? 'bg-teal-700';

                return (
                  <article
                    key={booklet.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className={`h-1.5 w-full ${topBarClass}`} />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span
                          className={`${booklet.accentBgLight} ${booklet.accentTextLight} ${booklet.accentTextDark} rounded-md px-2.5 py-1`}
                        >
                          {booklet.gradeLabel} · {booklet.subjectLabel}
                        </span>
                        <span className="tabular-nums text-slate-500 dark:text-slate-400">
                          {booklet.pageCount} sayfa
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900 dark:text-slate-100">
                        {booklet.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {booklet.subtitle}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {booklet.description}
                      </p>
                      <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {booklet.summaryLine}
                      </p>

                      <div className="mt-auto space-y-2 pt-5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ name: 'booklets', bookletId: booklet.id })
                            }
                            className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173f78] dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                          >
                            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>PDF&apos;de Aç</span>
                          </button>
                          <a
                            href={booklet.pdfUrl}
                            download={booklet.downloadName}
                            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>İndir</span>
                          </a>
                        </div>

                        {booklet.id === 'fen-8-kesif-kitabi' && (
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'science-path' })}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-indigo-300 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-900 transition-colors hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
                          >
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Etkileşimli Bilim Yolu</span>
                          </button>
                        )}
                        {booklet.id === 'bilim-ve-yasam-30-gun' && (
                          <button
                            type="button"
                            onClick={() => setActiveTab('lab')}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-teal-300 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100 dark:border-teal-500/40 dark:bg-teal-500/10 dark:text-teal-300 dark:hover:bg-teal-500/20"
                          >
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Deney Atölyesinde Aç</span>
                          </button>
                        )}
                        {booklet.id === 'ing-8-kesif-kitabi' && (
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'kesif-ing-8' })}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-900 transition-colors hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                          >
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Etkileşimli Keşif Sayfası</span>
                          </button>
                        )}
                        {booklet.id === 'mat-8-kesif-kitabi' && (
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'kesif-mat-8' })}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-900 transition-colors hover:bg-purple-100 dark:border-purple-500/40 dark:bg-purple-500/10 dark:text-purple-300 dark:hover:bg-purple-500/20"
                          >
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Etkileşimli Keşif Sayfası</span>
                          </button>
                        )}
                        {booklet.id === 'tr-8-kesif-kitabi' && (
                          <button
                            type="button"
                            onClick={() => onNavigate({ name: 'kesif-tr-8' })}
                            className="inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                          >
                            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Etkileşimli Keşif Sayfası</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
