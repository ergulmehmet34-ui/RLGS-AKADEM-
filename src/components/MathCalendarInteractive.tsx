import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  EXAM_WEEK_CHECKLIST,
  IMPORTANT_DATES_2027,
  MATH_AREA_META,
  MATH_CALENDAR_WEEKS,
  MathArea,
  MathCalendarWeek,
} from '../data/newYearGifts';

interface MathCalendarState {
  checkedDays: Record<string, boolean>;
  checkedExamItems: Record<string, boolean>;
  selfNote: string;
}

const STORAGE_KEY = 'rlgs_math_calendar_2027_v1';

const DEFAULT_STATE: MathCalendarState = {
  checkedDays: {},
  checkedExamItems: {},
  selfNote: '',
};

const AREA_FILTERS: { id: 'all' | MathArea; label: string }[] = [
  { id: 'all', label: 'Tüm Haftalar (23)' },
  { id: 'sayilar', label: 'Sayılar ve İşlemler' },
  { id: 'veri', label: 'Veri ve Olasılık' },
  { id: 'cebir', label: 'Cebir' },
  { id: 'geometri', label: 'Geometri' },
  { id: 'sinav', label: 'Sınav Haftası' },
];

function loadCalendarState(): MathCalendarState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<MathCalendarState>;
    return {
      checkedDays: parsed.checkedDays ?? {},
      checkedExamItems: parsed.checkedExamItems ?? {},
      selfNote: typeof parsed.selfNote === 'string' ? parsed.selfNote : '',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function formatWeekNum(n: number): string {
  return String(n).padStart(2, '0');
}

interface MathCalendarInteractiveProps {
  onPreviewPdf: () => void;
  pdfPath: string;
  downloadName: string;
}

export default function MathCalendarInteractive({
  onPreviewPdf,
  pdfPath,
  downloadName,
}: MathCalendarInteractiveProps) {
  const [state, setState] = useState<MathCalendarState>(() => loadCalendarState());
  const [selectedWeekNum, setSelectedWeekNum] = useState<number>(1);
  const [areaFilter, setAreaFilter] = useState<'all' | MathArea>('all');
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [showDates, setShowDates] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Depolama kotası veya gizli mod durumunda sessizce devam et
    }
  }, [state]);

  useEffect(() => {
    setShowSolution(false);
  }, [selectedWeekNum]);

  const filteredWeeks = useMemo(() => {
    if (areaFilter === 'all') return MATH_CALENDAR_WEEKS;
    return MATH_CALENDAR_WEEKS.filter((w) => w.area === areaFilter);
  }, [areaFilter]);

  const currentWeek: MathCalendarWeek =
    MATH_CALENDAR_WEEKS.find((w) => w.weekNumber === selectedWeekNum) ??
    MATH_CALENDAR_WEEKS[0];

  const areaStyle = MATH_AREA_META[currentWeek.area];

  const totalDays = MATH_CALENDAR_WEEKS.length * 7;
  const completedDaysCount = useMemo(
    () => Object.values(state.checkedDays).filter(Boolean).length,
    [state.checkedDays]
  );
  const completedWeeksCount = useMemo(
    () =>
      MATH_CALENDAR_WEEKS.filter((w) =>
        w.days.every((_, idx) => Boolean(state.checkedDays[`w${w.weekNumber}-d${idx}`]))
      ).length,
    [state.checkedDays]
  );
  const progressPercent = Math.round((completedDaysCount / totalDays) * 100);

  const currentWeekCheckedCount = currentWeek.days.filter((_, idx) =>
    Boolean(state.checkedDays[`w${currentWeek.weekNumber}-d${idx}`])
  ).length;

  const toggleDay = (weekNum: number, dayIdx: number) => {
    const key = `w${weekNum}-d${dayIdx}`;
    setState((prev) => ({
      ...prev,
      checkedDays: {
        ...prev.checkedDays,
        [key]: !prev.checkedDays[key],
      },
    }));
  };

  const toggleAllDaysInWeek = (week: MathCalendarWeek) => {
    const allChecked = week.days.every((_, idx) =>
      Boolean(state.checkedDays[`w${week.weekNumber}-d${idx}`])
    );
    setState((prev) => {
      const next = { ...prev.checkedDays };
      week.days.forEach((_, idx) => {
        const key = `w${week.weekNumber}-d${idx}`;
        if (allChecked) {
          delete next[key];
        } else {
          next[key] = true;
        }
      });
      return { ...prev, checkedDays: next };
    });
  };

  const toggleExamItem = (id: string) => {
    setState((prev) => ({
      ...prev,
      checkedExamItems: {
        ...prev.checkedExamItems,
        [id]: !prev.checkedExamItems[id],
      },
    }));
  };

  const handleReset = () => {
    setState(DEFAULT_STATE);
    setConfirmReset(false);
  };

  const handleSelectAreaFilter = (id: 'all' | MathArea) => {
    setAreaFilter(id);
    if (id !== 'all') {
      const firstInArea = MATH_CALENDAR_WEEKS.find((w) => w.area === id);
      if (firstInArea) {
        setSelectedWeekNum(firstInArea.weekNumber);
      }
    }
  };

  return (
    <section
      id="interaktif-matematik-takvimi"
      className="scroll-mt-24 rounded-3xl border border-red-200/80 bg-white p-5 shadow-sm sm:p-8 dark:border-red-900/50 dark:bg-slate-900"
    >
      {/* Üst Başlık ve İlerleme Özeti */}
      <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-700 dark:bg-red-950/60 dark:text-red-300">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>İnteraktif · 4 Ocak – 13 Haziran 2027</span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            2027 LGS Matematik Takvimi
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Her hafta bir formül ya da kavram, günlük işaretleme kutuları, çözümlü örnek ve LGS geri
            sayımı. İşaretlediğin günler ve notların tarayıcında otomatik olarak saklanır.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onPreviewPdf}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-300"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>PDF Önizle</span>
          </button>
          <a
            href={pdfPath}
            download={downloadName}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-red-700"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Takvim PDF İndir</span>
          </a>
        </div>
      </div>

      {/* Genel İlerleme Çubuğu */}
      <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/40">
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>
                Genel İlerleme: <strong className="text-red-700 dark:text-red-300">{completedDaysCount}</strong> / {totalDays} gün ({progressPercent}%)
              </span>
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Tamamlanan hafta: {completedWeeksCount} / 23
            </span>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowDates((v) => !v)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-400 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-amber-950/30"
          >
            {showDates ? 'Önemli Tarihleri Gizle' : '2027 Önemli Tarihler'}
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              disabled={completedDaysCount === 0 && !state.selfNote && Object.keys(state.checkedExamItems).length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
              title="Tüm işaretleri sıfırla"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sıfırla</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs dark:border-red-800 dark:bg-red-950/60">
              <span className="font-semibold text-red-700 dark:text-red-300">Emin misin?</span>
              <button
                type="button"
                onClick={handleReset}
                className="rounded bg-red-600 px-2 py-0.5 font-semibold text-white hover:bg-red-700"
              >
                Evet
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded border border-slate-300 bg-white px-2 py-0.5 font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
              >
                Vazgeç
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2027 Önemli Tarihler Paneli */}
      {showDates && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-amber-800/50 dark:bg-amber-950/25">
          {IMPORTANT_DATES_2027.map((item) => (
            <div
              key={item.date + item.label}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs ${
                item.highlight
                  ? 'bg-red-600 font-bold text-white shadow-sm'
                  : 'bg-white/90 text-slate-700 dark:bg-slate-900/70 dark:text-slate-200'
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.highlight ? 'bg-amber-300' : 'bg-amber-500'
                }`}
              />
              <span className={item.highlight ? 'font-bold' : 'font-semibold text-slate-900 dark:text-white'}>
                {item.date}
              </span>
              <span className={item.highlight ? 'text-red-50' : 'text-slate-500 dark:text-slate-400'}>
                · {item.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Öğrenme Alanı Filtreleri */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Öğrenme alanına göre filtrele">
        {AREA_FILTERS.map((f) => {
          const active = areaFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectAreaFilter(f.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-red-700 dark:hover:bg-red-950/30'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* 23 Haftalık Seçim Izgarası */}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filteredWeeks.map((week) => {
          const isSelected = week.weekNumber === currentWeek.weekNumber;
          const doneCount = week.days.filter((_, idx) =>
            Boolean(state.checkedDays[`w${week.weekNumber}-d${idx}`])
          ).length;
          const isComplete = doneCount === 7;
          const meta = MATH_AREA_META[week.area];

          return (
            <button
              key={week.weekNumber}
              type="button"
              onClick={() => setSelectedWeekNum(week.weekNumber)}
              className={`group flex flex-col justify-between rounded-xl border p-2.5 text-left transition-all ${
                isSelected
                  ? 'border-red-600 bg-red-50 shadow-sm ring-1 ring-red-600/30 dark:border-red-400 dark:bg-red-950/50 dark:ring-red-400/30'
                  : isComplete
                    ? 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400 dark:border-emerald-800/60 dark:bg-emerald-950/25'
                    : 'border-slate-200 bg-white hover:border-red-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-red-700'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${meta.dotColor}`} aria-hidden="true" />
                  <span
                    className={`text-xs font-extrabold tabular-nums ${
                      isSelected
                        ? 'text-red-700 dark:text-red-300'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    H{formatWeekNum(week.weekNumber)}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                    isComplete
                      ? 'bg-emerald-600 text-white'
                      : doneCount > 0
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-700/70 dark:text-slate-400'
                  }`}
                >
                  {isComplete && <Check className="h-2.5 w-2.5" aria-hidden="true" />}
                  {doneCount}/7
                </span>
              </div>
              <p className="mt-1.5 line-clamp-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                {week.title}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                {week.shortRange}
              </p>
            </button>
          );
        })}
      </div>

      {/* Seçili Hafta Detay Kartı (PDF Tasarımından Uyarlandı) */}
      <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Sol Panel — Hafta ve Geri Sayım Halkası */}
          <div
            className={`relative flex flex-col justify-between bg-gradient-to-br p-6 text-white lg:col-span-4 lg:p-7 ${areaStyle.sidebarBg}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-[0.18em] text-white/80 uppercase">
                  Hafta
                </span>
                <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                  {currentWeek.shortArea}
                </span>
              </div>
              <div className="mt-1 text-6xl font-black tracking-tight tabular-nums sm:text-7xl">
                {formatWeekNum(currentWeek.weekNumber)}
              </div>
              <p className="mt-2 text-base font-bold text-white">{currentWeek.dateRange}</p>
              <p className="mt-1 text-sm font-semibold text-amber-300">Matematik</p>
              <p className="mt-0.5 text-xs text-white/85">{currentWeek.unitLabel}</p>
            </div>

            {/* Turuncu LGS Geri Sayım Halkası */}
            <div className="mt-8 flex flex-col items-center">
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-[6px] border-white/25 bg-gradient-to-b from-amber-400 to-amber-500 text-center text-slate-950 shadow-lg">
                {currentWeek.weeksLeft > 0 ? (
                  <>
                    <span className="text-[11px] font-bold tracking-wide uppercase">LGS’ye</span>
                    <span className="text-5xl leading-none font-black tabular-nums">
                      {currentWeek.weeksLeft}
                    </span>
                    <span className="mt-0.5 text-xs font-bold">hafta kaldı</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl leading-none font-black">LGS</span>
                    <span className="mt-1 text-xs font-bold">13 Haziran</span>
                    <span className="text-[11px] font-semibold">Pazar</span>
                  </>
                )}
              </div>
              <p className="mt-3 text-xs font-semibold text-white/90">
                {currentWeek.daysLeft > 0
                  ? `13 Haziran 2027’ye ${currentWeek.daysLeft} gün`
                  : 'Başarılar, kâşif!'}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
              <span className="text-xs font-semibold text-amber-300">Keşfet, dene, öğren.</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedWeekNum((n) => Math.max(1, n - 1))}
                  disabled={currentWeek.weekNumber === 1}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Önceki hafta"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWeekNum((n) => Math.min(23, n + 1))}
                  disabled={currentWeek.weekNumber === 23}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white transition-colors hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Sonraki hafta"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Sağ Panel — 7 Günlük İşaretleme, Formüller, Örnek ve Biliyor muydun? */}
          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-8">
            <div>
              {/* 7 Günlük İnteraktif Zincir */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Zinciri kırma — çalıştığın günleri işaretle ({currentWeekCheckedCount}/7)
                </span>
                <button
                  type="button"
                  onClick={() => toggleAllDaysInWeek(currentWeek)}
                  className="text-xs font-semibold text-red-700 underline-offset-2 hover:underline dark:text-red-300"
                >
                  {currentWeekCheckedCount === 7 ? 'Haftayı temizle' : 'Tüm haftayı işaretle'}
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {currentWeek.days.map((day, idx) => {
                  const key = `w${currentWeek.weekNumber}-d${idx}`;
                  const checked = Boolean(state.checkedDays[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleDay(currentWeek.weekNumber, idx)}
                      aria-pressed={checked}
                      className={`relative flex min-h-[76px] flex-col items-start justify-between rounded-xl border p-2 text-left transition-all ${
                        checked
                          ? `${areaStyle.daySelectedBg} shadow-sm`
                          : day.isLgs
                            ? 'border-amber-400 bg-amber-100 text-slate-900 hover:border-amber-500 dark:border-amber-500 dark:bg-amber-900/40 dark:text-amber-100'
                            : day.isHoliday
                              ? 'border-rose-200 bg-rose-50/70 text-rose-900 hover:border-rose-400 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-red-300 hover:bg-red-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span
                          className={`text-[10px] font-bold ${
                            checked ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {day.dayLabel}
                        </span>
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            checked
                              ? 'border-white bg-white text-slate-900'
                              : 'border-slate-400/70 bg-white/80 dark:border-slate-500 dark:bg-slate-900'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl leading-none font-black tabular-nums">
                            {day.dateNum}
                          </span>
                          {day.monthShort && (
                            <span
                              className={`text-[10px] font-semibold ${
                                checked ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {day.monthShort}
                            </span>
                          )}
                        </div>
                        {day.tag && (
                          <p
                            className={`mt-1 text-[9px] leading-tight font-bold ${
                              checked
                                ? 'text-white/90'
                                : day.isLgs
                                  ? 'text-amber-800 dark:text-amber-300'
                                  : day.isMilestone
                                    ? 'text-sky-700 dark:text-sky-300'
                                    : 'text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {day.tag}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Konu Başlığı */}
              <div className="mt-6">
                <p className={`text-[11px] font-bold tracking-wider uppercase ${areaStyle.accentText}`}>
                  {currentWeek.kind} · Matematik
                </p>
                <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {currentWeek.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {currentWeek.subtitle}
                </p>
              </div>

              {/* 1–22. Hafta: Formül/Kavram Kartları + Örnek */}
              {currentWeek.weekNumber < 23 ? (
                <>
                  <div className="mt-5 space-y-2.5">
                    {currentWeek.cards.map((card) => (
                      <div
                        key={card.label}
                        className={`flex flex-col gap-2 rounded-2xl border-l-4 p-3.5 sm:flex-row sm:items-center sm:justify-between ${areaStyle.accentBorder} ${areaStyle.cardTint}`}
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                          <span
                            className={`w-36 shrink-0 text-xs font-extrabold ${areaStyle.accentText}`}
                          >
                            {card.label}
                          </span>
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                            {card.formula}
                          </span>
                        </div>
                        {card.example && (
                          <span className="inline-flex shrink-0 self-start rounded-xl border border-slate-200/80 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 sm:self-center dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                            {card.example}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Örnek & Biliyor muydun? */}
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
                    {currentWeek.example && (
                      <div className="rounded-2xl border-2 border-dashed border-red-300 bg-white p-4 md:col-span-7 dark:border-red-800/70 dark:bg-slate-800/50">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${areaStyle.badgeBg}`}
                          >
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            Örnek
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowSolution((s) => !s)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-red-700"
                          >
                            {showSolution ? (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                Çözümü Gizle
                              </>
                            ) : (
                              <>
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                Çözümü Göster
                              </>
                            )}
                          </button>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed font-medium text-slate-800 dark:text-slate-100">
                          {currentWeek.example.question}
                        </p>

                        {showSolution ? (
                          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800/60 dark:bg-emerald-950/35">
                            <p className="text-[11px] font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                              Çözüm
                            </p>
                            <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                              {currentWeek.example.solution}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-3 text-xs italic text-slate-500 dark:text-slate-400">
                            Önce kendin çözmeyi dene, sonra “Çözümü Göster” butonuna tıkla.
                          </p>
                        )}
                      </div>
                    )}

                    <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 md:col-span-5 dark:border-amber-800/60 dark:bg-amber-950/30">
                      <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                          <HelpCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-extrabold">Biliyor muydun?</span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                        {currentWeek.didYouKnow}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                /* 23. Hafta: LGS Sınav Haftası Kontrol Listesi + Kendime Notum */
                <>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {EXAM_WEEK_CHECKLIST.map((item) => {
                      const done = Boolean(state.checkedExamItems[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleExamItem(item.id)}
                          aria-pressed={done}
                          className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                            done
                              ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/35'
                              : 'border-amber-200 bg-amber-50/80 hover:border-amber-400 dark:border-amber-800/50 dark:bg-amber-950/25'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              done
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : 'border-slate-400 bg-white dark:border-slate-500 dark:bg-slate-900'
                            }`}
                          >
                            {done && <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />}
                          </span>
                          <div>
                            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {item.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-4 md:col-span-5 dark:border-amber-800/60 dark:bg-amber-950/30">
                      <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                          <Lightbulb className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-extrabold">Biliyor muydun?</span>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                        {currentWeek.didYouKnow}
                      </p>
                    </div>

                    <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-4 md:col-span-7 dark:border-slate-700 dark:bg-slate-800/50">
                      <label
                        htmlFor="lgs-self-note"
                        className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"
                      >
                        <NotebookPen className="h-4 w-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                        <span>Kendime notum</span>
                      </label>
                      <textarea
                        id="lgs-self-note"
                        rows={4}
                        value={state.selfNote}
                        onChange={(e) =>
                          setState((prev) => ({ ...prev, selfNote: e.target.value }))
                        }
                        placeholder="13 Haziran 2027 sabahı kendine okumak istediğin cesaret verici bir not yaz..."
                        className="mt-2.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                      />
                      <p className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span>Otomatik olarak bu cihazda kaydedilir.</span>
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Alt Navigasyon */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedWeekNum((n) => Math.max(1, n - 1))}
                disabled={currentWeek.weekNumber === 1}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Önceki Hafta</span>
              </button>

              <span className="text-xs font-bold text-slate-500 tabular-nums dark:text-slate-400">
                Hafta {currentWeek.weekNumber} / 23
              </span>

              <button
                type="button"
                onClick={() => setSelectedWeekNum((n) => Math.min(23, n + 1))}
                disabled={currentWeek.weekNumber === 23}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Sonraki Hafta</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
