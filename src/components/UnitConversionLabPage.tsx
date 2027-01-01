import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpLeft,
  CheckCircle2,
  Droplets,
  Flame,
  HelpCircle,
  LandPlot,
  RotateCcw,
  Scale,
  XCircle,
} from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizPanel, LabTabBar, LabTabDef } from './LabShell';
import {
  PRACTICE_QUESTIONS,
  PracticeCategory,
  PracticeDifficulty,
  PracticeQuestion,
  UNIT_CONVERSION_QUIZ,
  UNIT_FAMILIES,
  UnitFamilyDef,
  UnitFamilyKey,
  computeConversion,
  diagnoseMistake,
  formatCanonicalTr,
  formatPowerOfTen,
  formatScientificTr,
  getUnitFamily,
  parseDecimalInput,
  shiftDecimalByPowerOfTen,
} from '../data/unitConversions';

interface UnitConversionLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type LabTabKey = 'converter' | 'bridges' | 'practice' | 'quiz';

const LAB_TABS: LabTabDef<LabTabKey>[] = [
  { key: 'converter', label: 'Çevirici ve Merdiven' },
  { key: 'bridges', label: 'Sıvı–Hacim ve Arazi Köprüsü' },
  { key: 'practice', label: 'Kendin Çevir' },
  { key: 'quiz', label: 'Hızlı Test' },
];

const STATS_STORAGE_KEY = 'rlgs-unit-conversion-stats-v1';

interface PracticeStats {
  correct: number;
  attempted: number;
  streak: number;
  bestStreak: number;
}

function loadPracticeStats(): PracticeStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { correct: 0, attempted: 0, streak: 0, bestStreak: 0 };
    const parsed = JSON.parse(raw) as Partial<PracticeStats>;
    return {
      correct: typeof parsed.correct === 'number' ? parsed.correct : 0,
      attempted: typeof parsed.attempted === 'number' ? parsed.attempted : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
    };
  } catch {
    return { correct: 0, attempted: 0, streak: 0, bestStreak: 0 };
  }
}

function savePracticeStats(stats: PracticeStats) {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota issues
  }
}

interface StaircaseSvgProps {
  family: UnitFamilyDef;
  fromSymbol: string;
  toSymbol: string;
  pickTarget: 'from' | 'to';
  onPickUnit: (symbol: string) => void;
}

function UnitStaircaseSvg({
  family,
  fromSymbol,
  toSymbol,
  pickTarget,
  onPickUnit,
}: StaircaseSvgProps) {
  const count = family.units.length;
  const fromIdx = family.units.findIndex((u) => u.symbol === fromSymbol);
  const toIdx = family.units.findIndex((u) => u.symbol === toSymbol);
  const minIdx = Math.min(fromIdx, toIdx);
  const maxIdx = Math.max(fromIdx, toIdx);
  const isDown = toIdx > fromIdx;
  const isUp = toIdx < fromIdx;

  // Layout geometry in SVG user units
  const padX = 24;
  const padTop = 36;
  const stepW = 68;
  const stepH = 38;
  const boxW = 62;
  const boxH = 34;
  const totalW = padX * 2 + (count - 1) * stepW + boxW + 76;
  const totalH = padTop + (count - 1) * stepH + boxH + 62;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        className="w-full h-auto min-w-[460px] select-none"
        role="img"
        aria-label={`${family.label} birim merdiveni`}
      >
        <defs>
          <marker
            id="uc-arrow-down"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7" />
          </marker>
          <marker
            id="uc-arrow-up"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706" />
          </marker>
        </defs>

        {/* Direction Legend inside SVG */}
        <g>
          <text
            x={padX}
            y={20}
            className="fill-slate-500 dark:fill-slate-400 text-[11px] font-medium"
          >
            {pickTarget === 'from'
              ? 'Basamağa tıkla → Başlangıç birimini seç'
              : 'Basamağa tıkla → Hedef birimini seç'}
          </text>
          <text
            x={totalW - padX}
            y={20}
            textAnchor="end"
            className="fill-sky-700 dark:fill-sky-400 text-[11px] font-semibold"
          >
            Aşağı: ×{family.stepBase} · Yukarı: ÷{family.stepBase}
          </text>
        </g>

        {/* Connecting step connectors & per-step labels */}
        {family.units.slice(0, -1).map((unit, idx) => {
          const next = family.units[idx + 1];
          const stepExp = unit.exp10 - next.exp10;
          const stepFactor = Math.pow(10, Math.abs(stepExp)).toLocaleString('tr-TR');
          const x1 = padX + idx * stepW + boxW;
          const y1 = padTop + idx * stepH + boxH / 2;
          const x2 = padX + (idx + 1) * stepW + boxW / 2;
          const y2 = padTop + (idx + 1) * stepH;

          const activeJump = idx >= minIdx && idx < maxIdx;
          const isTonSpecial = family.key === 'mass' && unit.symbol === 't';

          const strokeColor = activeJump
            ? isDown
              ? '#0284c7'
              : '#d97706'
            : isTonSpecial
            ? '#e11d48'
            : '#94a3b8';

          return (
            <g key={`conn-${unit.symbol}-${next.symbol}`}>
              {/* Step riser line */}
              <path
                d={
                  isUp && activeJump
                    ? `M ${x2} ${y2 - 2} Q ${x2 + 6} ${y1 - 8} ${x1 + 2} ${y1}`
                    : `M ${x1} ${y1} Q ${x2 + 6} ${y1 - 6} ${x2} ${y2 - 3}`
                }
                fill="none"
                stroke={strokeColor}
                strokeWidth={activeJump ? 2.6 : 1.5}
                strokeDasharray={activeJump ? undefined : '4 3'}
                markerEnd={
                  activeJump
                    ? isDown
                      ? 'url(#uc-arrow-down)'
                      : 'url(#uc-arrow-up)'
                    : undefined
                }
                opacity={activeJump ? 1 : 0.65}
              />

              {/* Per-step multiplier label */}
              <g transform={`translate(${x2 + 12}, ${y1 - 6})`}>
                <rect
                  x={0}
                  y={-11}
                  width={isTonSpecial ? 52 : 42}
                  height={16}
                  rx={4}
                  className={
                    activeJump
                      ? isDown
                        ? 'fill-sky-100 dark:fill-sky-900/60'
                        : 'fill-amber-100 dark:fill-amber-900/60'
                      : isTonSpecial
                      ? 'fill-rose-100 dark:fill-rose-900/60'
                      : 'fill-slate-100 dark:fill-slate-800'
                  }
                />
                <text
                  x={isTonSpecial ? 26 : 21}
                  y={1}
                  textAnchor="middle"
                  className={`font-mono text-[10px] font-bold ${
                    activeJump
                      ? isDown
                        ? 'fill-sky-800 dark:fill-sky-200'
                        : 'fill-amber-800 dark:fill-amber-200'
                      : isTonSpecial
                      ? 'fill-rose-700 dark:fill-rose-300'
                      : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {activeJump && isUp ? `÷${stepFactor}` : `×${stepFactor}`}
                </text>
              </g>
            </g>
          );
        })}

        {/* Rungs */}
        {family.units.map((unit, idx) => {
          const x = padX + idx * stepW;
          const y = padTop + idx * stepH;
          const isSource = idx === fromIdx;
          const isTarget = idx === toIdx;
          const isBetween = idx > minIdx && idx < maxIdx;

          const fillClass = isSource
            ? 'fill-[#0F2D59] dark:fill-sky-600'
            : isTarget
            ? 'fill-emerald-600 dark:fill-emerald-600'
            : isBetween
            ? isDown
              ? 'fill-sky-50 dark:fill-sky-950/60'
              : 'fill-amber-50 dark:fill-amber-950/50'
            : 'fill-white dark:fill-slate-900';

          const strokeClass = isSource
            ? 'stroke-[#0F2D59] dark:stroke-sky-400'
            : isTarget
            ? 'stroke-emerald-700 dark:stroke-emerald-400'
            : isBetween
            ? isDown
              ? 'stroke-sky-400 dark:stroke-sky-700'
              : 'stroke-amber-400 dark:stroke-amber-700'
            : 'stroke-slate-300 dark:stroke-slate-700';

          const textClass =
            isSource || isTarget
              ? 'fill-white'
              : 'fill-slate-900 dark:fill-slate-100';

          return (
            <g
              key={unit.symbol}
              role="button"
              tabIndex={0}
              aria-label={`${unit.name} (${unit.symbol}) seç`}
              onClick={() => onPickUnit(unit.symbol)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPickUnit(unit.symbol);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {/* Staircase base shadow shelf */}
              <line
                x1={x}
                y1={y + boxH + 1}
                x2={x + boxW}
                y2={y + boxH + 1}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth={2}
              />

              <rect
                x={x}
                y={y}
                width={boxW}
                height={boxH}
                rx={8}
                strokeWidth={isSource || isTarget ? 2 : 1.5}
                className={`${fillClass} ${strokeClass} transition-colors`}
              />

              <text
                x={x + boxW / 2}
                y={y + 22}
                textAnchor="middle"
                className={`font-display text-[14px] font-bold ${textClass}`}
              >
                {unit.symbol}
              </text>

              {/* Short Turkish role tag under active source/target */}
              {isSource && (
                <text
                  x={x + boxW / 2}
                  y={y + boxH + 16}
                  textAnchor="middle"
                  className="fill-[#0F2D59] dark:fill-sky-400 text-[10px] font-bold"
                >
                  Başlangıç
                </text>
              )}
              {isTarget && !isSource && (
                <text
                  x={x + boxW / 2}
                  y={y + boxH + 16}
                  textAnchor="middle"
                  className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-bold"
                >
                  Hedef
                </text>
              )}
              {!isSource && !isTarget && (
                <text
                  x={x + boxW / 2}
                  y={y + boxH + 15}
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-500 text-[9px]"
                >
                  {unit.name}
                </text>
              )}

              {/* Subtle bridge caption below name when room exists */}
              {unit.bridgeNote && !isSource && !isTarget && (
                <text
                  x={x + boxW / 2}
                  y={y + boxH + 27}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 font-mono text-[8.5px]"
                >
                  {unit.bridgeNote}
                </text>
              )}
            </g>
          );
        })}

        {/* Summary footer inside SVG */}
        <text
          x={padX}
          y={totalH - 12}
          className="fill-slate-500 dark:fill-slate-400 text-[10.5px]"
        >
          {fromIdx === toIdx
            ? 'Aynı basamaktasın — değer değişmez (×1).'
            : isDown
            ? `Büyükten küçüğe ${Math.abs(toIdx - fromIdx)} basamak indin → virgül sağa kayar, sayı büyür.`
            : `Küçükten büyüğe ${Math.abs(toIdx - fromIdx)} basamak çıktın → virgül sola kayar, sayı küçülür.`}
        </text>
      </svg>
    </div>
  );
}

export default function UnitConversionLabPage({ onNavigate }: UnitConversionLabPageProps) {
  const [activeTab, setActiveTab] = useState<LabTabKey>('converter');

  // Tab 1: Converter & Staircase state
  const [familyKey, setFamilyKey] = useState<UnitFamilyKey>('mass');
  const family = getUnitFamily(familyKey);
  const [valueInput, setValueInput] = useState<string>(family.defaultValue);
  const [fromUnit, setFromUnit] = useState<string>(family.defaultFrom);
  const [toUnit, setToUnit] = useState<string>(family.defaultTo);
  const [pickTarget, setPickTarget] = useState<'from' | 'to'>('to');

  const handleSelectFamily = (nextKey: UnitFamilyKey) => {
    const next = getUnitFamily(nextKey);
    setFamilyKey(nextKey);
    setValueInput(next.defaultValue);
    setFromUnit(next.defaultFrom);
    setToUnit(next.defaultTo);
    setPickTarget('to');
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handlePickStairRung = (symbol: string) => {
    if (pickTarget === 'from') {
      setFromUnit(symbol);
      setPickTarget('to');
    } else {
      setToUnit(symbol);
    }
  };

  const conversion = useMemo(
    () => computeConversion(family, valueInput, fromUnit, toUnit),
    [family, valueInput, fromUnit, toUnit]
  );

  // Tab 2: Liquid-Volume & Area-Land bridges
  const [bridgeVolumeM3, setBridgeVolumeM3] = useState<number>(1);
  const [bridgeLandHa, setBridgeLandHa] = useState<number>(1);

  const volumeCanonicalM3 = String(bridgeVolumeM3);
  const volumeDm3 = shiftDecimalByPowerOfTen(volumeCanonicalM3, 3);
  const volumeCm3 = shiftDecimalByPowerOfTen(volumeCanonicalM3, 6);
  const fillPercent = Math.min(100, Math.max(8, (bridgeVolumeM3 / 5) * 100));

  const landCanonicalHa = String(bridgeLandHa);
  const landDaa = shiftDecimalByPowerOfTen(landCanonicalHa, 1);
  const landAre = shiftDecimalByPowerOfTen(landCanonicalHa, 2);
  const landM2 = shiftDecimalByPowerOfTen(landCanonicalHa, 4);

  // Tab 3: Practice trainer
  const [difficulty, setDifficulty] = useState<PracticeDifficulty>('orta');
  const [practiceCat, setPracticeCat] = useState<PracticeCategory>('mixed');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [checkedState, setCheckedState] = useState<{
    correct: boolean;
    feedback: string;
    parsed: string;
  } | null>(null);
  const [stats, setStats] = useState<PracticeStats>(() => loadPracticeStats());

  useEffect(() => {
    savePracticeStats(stats);
  }, [stats]);

  const filteredQuestions = useMemo(() => {
    const byDiff = PRACTICE_QUESTIONS.filter((q) => q.difficulty === difficulty);
    const byCat =
      practiceCat === 'mixed' ? byDiff : byDiff.filter((q) => q.category === practiceCat);
    if (byCat.length > 0) return byCat;
    // Fallback if a specific difficulty+category combo has fewer items
    return practiceCat === 'mixed'
      ? PRACTICE_QUESTIONS
      : PRACTICE_QUESTIONS.filter((q) => q.category === practiceCat);
  }, [difficulty, practiceCat]);

  const currentQuestion: PracticeQuestion =
    filteredQuestions[questionIdx % filteredQuestions.length];

  const handleResetPracticeQuestion = (nextIdx: number) => {
    setQuestionIdx(nextIdx);
    setUserAnswer('');
    setShowHint(false);
    setCheckedState(null);
  };

  const handleCheckAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkedState !== null) {
      handleResetPracticeQuestion((questionIdx + 1) % filteredQuestions.length);
      return;
    }
    const parsed = parseDecimalInput(userAnswer);
    if (parsed === null) {
      setCheckedState({
        correct: false,
        parsed: '',
        feedback: 'Lütfen geçerli bir sayı yaz (örneğin 1500 veya 0,75).',
      });
      return;
    }

    const isExactMatch = Number(parsed) === Number(currentQuestion.answerCanonical);
    if (isExactMatch) {
      setCheckedState({
        correct: true,
        parsed,
        feedback: `Tebrikler! ${currentQuestion.explanation}`,
      });
      setStats((prev) => {
        const nextStreak = prev.streak + 1;
        return {
          correct: prev.correct + 1,
          attempted: prev.attempted + 1,
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });
    } else {
      const diag = diagnoseMistake(parsed, currentQuestion.answerCanonical, currentQuestion);
      setCheckedState({
        correct: false,
        parsed,
        feedback: diag,
      });
      setStats((prev) => ({
        ...prev,
        attempted: prev.attempted + 1,
        streak: 0,
      }));
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="Ölçme ve Üslü İfadeler (10ⁿ)"
        title="Birim Çevirme Laboratuvarı"
        description="Kilogramdan miligrama kütle, uzunluk, alan (km²–mm² ve arazi ölçüleri) ve hacim–sıvı (m³–cm³, L–mL) dönüşümlerini canlı merdiven üzerinde adım adım gör, sık yapılan hataları keşfet ve pratik yap."
        accentClass="text-sky-700 dark:text-sky-400"
        lessonRoute={{ name: 'subject-detail', slug: 'matematik', unitId: 'mat-2' }}
        lessonLabel="Matematik Dersi"
        icon={Scale}
      />

      <LabTabBar
        tabs={LAB_TABS}
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="Birim çevirme laboratuvarı sekmeleri"
      />

      {/* TAB 1: ÇEVİRİCİ VE MERDİVEN */}
      {activeTab === 'converter' && (
        <div className="space-y-6">
          {/* Category selector */}
          <div
            role="group"
            aria-label="Birim ailesi seçimi"
            className="flex flex-wrap items-center gap-2"
          >
            {UNIT_FAMILIES.map((f) => {
              const active = f.key === familyKey;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleSelectFamily(f.key)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white dark:border-sky-500 dark:bg-sky-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {f.shortLabel}
                  <span
                    className={`ml-1.5 font-mono text-xs ${
                      active ? 'text-sky-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    ×{f.stepBase}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Interactive Staircase Stage */}
            <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {family.label} Merdiveni
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {family.stepRule}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Merdiven tıklama hedefi"
                  className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold dark:bg-slate-800"
                >
                  <button
                    type="button"
                    onClick={() => setPickTarget('from')}
                    className={`rounded-md px-2.5 py-1 cursor-pointer transition-colors ${
                      pickTarget === 'from'
                        ? 'bg-white text-[#0F2D59] shadow-sm dark:bg-slate-900 dark:text-sky-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Başlangıç Seç
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickTarget('to')}
                    className={`rounded-md px-2.5 py-1 cursor-pointer transition-colors ${
                      pickTarget === 'to'
                        ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Hedef Seç
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-2 sm:p-3 dark:border-slate-800 dark:bg-slate-950/50">
                <UnitStaircaseSvg
                  family={family}
                  fromSymbol={fromUnit}
                  toSymbol={toUnit}
                  pickTarget={pickTarget}
                  onPickUnit={handlePickStairRung}
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {family.summary}
              </p>

              {/* Quick Presets */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Hızlı Örnekler
                </div>
                <div className="flex flex-wrap gap-2">
                  {family.presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setValueInput(preset.value);
                        setFromUnit(preset.from);
                        setToUnit(preset.to);
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-800 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-300"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* RIGHT: Controls & Step-by-Step Result */}
            <aside className="lg:col-span-5 space-y-4">
              <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="space-y-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Sayı Gir (virgül veya nokta kullanabilirsin)
                    </span>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={valueInput}
                      onChange={(e) => setValueInput(e.target.value)}
                      placeholder="Örn: 1,5"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-lg font-bold tabular-nums text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </label>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        Başlangıç
                      </span>
                      <select
                        value={fromUnit}
                        onChange={(e) => setFromUnit(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {family.units.map((u) => (
                          <option key={u.symbol} value={u.symbol}>
                            {u.symbol} — {u.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <button
                      type="button"
                      onClick={handleSwap}
                      aria-label="Birimlerin yerini değiştir"
                      title="Birimlerin yerini değiştir"
                      className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                      <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        Hedef
                      </span>
                      <select
                        value={toUnit}
                        onChange={(e) => setToUnit(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        {family.units.map((u) => (
                          <option key={u.symbol} value={u.symbol}>
                            {u.symbol} — {u.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>

                {/* Live Result Display */}
                {conversion ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-2 dark:border-sky-900/60 dark:bg-sky-950/30">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
                        <span className="inline-flex items-center gap-1">
                          {conversion.direction === 'down' ? (
                            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                          ) : conversion.direction === 'up' ? (
                            <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                          )}
                          {conversion.direction === 'down'
                            ? `${conversion.rungJumpCount} basamak aşağı`
                            : conversion.direction === 'up'
                            ? `${conversion.rungJumpCount} basamak yukarı`
                            : 'Aynı birim'}
                        </span>
                        <span className="font-mono tabular-nums">
                          {conversion.factorLabel} ({formatPowerOfTen(conversion.expDiff)})
                        </span>
                      </div>

                      <div className="font-mono text-2xl sm:text-3xl font-extrabold tabular-nums text-slate-900 break-words dark:text-slate-100">
                        {formatCanonicalTr(conversion.outputCanonical)}{' '}
                        <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
                          {toUnit}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                        <span>
                          {formatCanonicalTr(conversion.inputCanonical)} {fromUnit}
                        </span>
                        <span aria-hidden="true">=</span>
                        <span>
                          {formatScientificTr(conversion.outputCanonical)} {toUnit}
                        </span>
                      </div>
                    </div>

                    {/* Step-by-step walkthrough */}
                    {conversion.steps.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Adım Adım Yolculuk
                        </h3>
                        <ol className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                          {conversion.steps.map((step, idx) => (
                            <li
                              key={`${step.fromSymbol}-${step.toSymbol}-${idx}`}
                              className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-mono tabular-nums dark:border-slate-800 dark:bg-slate-800/50"
                            >
                              <span className="text-slate-600 dark:text-slate-400">
                                {idx + 1}. {step.fromSymbol} → {step.toSymbol}{' '}
                                <span
                                  className={`font-bold ${
                                    step.factorLabel.startsWith('×')
                                      ? 'text-sky-700 dark:text-sky-400'
                                      : 'text-amber-700 dark:text-amber-400'
                                  }`}
                                >
                                  ({step.factorLabel})
                                </span>
                              </span>
                              <span className="font-bold text-slate-900 dark:text-slate-100">
                                {formatCanonicalTr(step.runningCanonical)} {step.toSymbol}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Dynamic warning */}
                    {conversion.areaOrVolumeWarning && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                        <AlertTriangle
                          className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{conversion.areaOrVolumeWarning}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800 flex items-center gap-2 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Geçerli bir sayı gir (örneğin 2,5 veya 1200).
                  </div>
                )}
              </section>

              {/* Common misconception card for this family */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <AlertTriangle
                    className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Öğrencilerin Sık Karıştırdığı Nokta</span>
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {family.pitfallTitle}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {family.pitfallText}
                </p>
              </section>
            </aside>
          </div>
        </div>
      )}

      {/* TAB 2: SIVI–HACİM VE ARAZİ KÖPRÜSÜ */}
      {activeTab === 'bridges' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Volume ↔ Liquid Golden Bridge */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-400">
                <Droplets className="h-4 w-4" aria-hidden="true" />
                Altın Köprü
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Hacim ↔ Sıvı Ölçüleri
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                1 desimetreküp (10 cm × 10 cm × 10 cm) kutu tam olarak 1 litre su alır.
              </p>
            </div>

            {/* SVG Cube + Graduated Beaker */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <svg
                viewBox="0 0 420 175"
                className="w-full h-auto"
                role="img"
                aria-label="Hacim küpü ve litre kabı karşılaştırması"
              >
                {/* Left: 3D Cube */}
                <g transform="translate(36, 20)">
                  {/* Back top face */}
                  <polygon
                    points="26,18 112,18 136,38 50,38"
                    className="fill-violet-100 stroke-violet-400 dark:fill-violet-900/40 dark:stroke-violet-500"
                    strokeWidth="1.5"
                  />
                  {/* Liquid inside front face */}
                  <rect
                    x={50}
                    y={38 + (90 * (100 - fillPercent)) / 100}
                    width={86}
                    height={(90 * fillPercent) / 100}
                    className="fill-sky-400/55 dark:fill-sky-500/45 transition-all"
                  />
                  {/* Liquid inside side face */}
                  <polygon
                    points={`26,${18 + (90 * (100 - fillPercent)) / 100} 50,${
                      38 + (90 * (100 - fillPercent)) / 100
                    } 50,128 26,108`}
                    className="fill-sky-500/60 dark:fill-sky-600/50 transition-all"
                  />
                  {/* Cube wireframe edges */}
                  <polygon
                    points="26,18 50,38 50,128 26,108"
                    fill="none"
                    className="stroke-violet-600 dark:stroke-violet-400"
                    strokeWidth="1.8"
                  />
                  <rect
                    x={50}
                    y={38}
                    width={86}
                    height={90}
                    fill="none"
                    className="stroke-violet-700 dark:stroke-violet-400"
                    strokeWidth="1.8"
                  />
                  <text
                    x={93}
                    y={90}
                    textAnchor="middle"
                    className="fill-slate-900 dark:fill-slate-100 font-mono text-[13px] font-bold"
                  >
                    {formatCanonicalTr(volumeCanonicalM3)} m³
                  </text>
                  <text
                    x={80}
                    y={148}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-medium"
                  >
                    Hacim (3 Boyut)
                  </text>
                </g>

                {/* Equal arrow */}
                <g transform="translate(198, 86)">
                  <text
                    x={0}
                    y={0}
                    textAnchor="middle"
                    className="fill-emerald-700 dark:fill-emerald-400 font-display text-[26px] font-extrabold"
                  >
                    =
                  </text>
                </g>

                {/* Right: Beaker */}
                <g transform="translate(245, 22)">
                  <rect
                    x={28}
                    y={24}
                    width={84}
                    height={102}
                    rx={8}
                    className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600"
                    strokeWidth="2"
                  />
                  <rect
                    x={31}
                    y={27 + (96 * (100 - fillPercent)) / 100}
                    width={78}
                    height={(96 * fillPercent) / 100}
                    rx={5}
                    className="fill-teal-400/65 dark:fill-teal-500/50 transition-all"
                  />
                  {/* Graduation ticks */}
                  {[1, 2, 3, 4].map((tick) => {
                    const ty = 123 - tick * 19;
                    return (
                      <line
                        key={tick}
                        x1={32}
                        y1={ty}
                        x2={44}
                        y2={ty}
                        className="stroke-slate-500 dark:stroke-slate-400"
                        strokeWidth="1.2"
                      />
                    );
                  })}
                  <text
                    x={70}
                    y={82}
                    textAnchor="middle"
                    className="fill-slate-900 dark:fill-slate-100 font-mono text-[13px] font-bold"
                  >
                    {formatCanonicalTr(volumeDm3)} L
                  </text>
                  <text
                    x={70}
                    y={146}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[11px] font-medium"
                  >
                    Sıvı Ölçüsü
                  </text>
                </g>
              </svg>
            </div>

            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-400">Hacim Miktarını Kaydır</span>
                <span className="font-mono text-sm font-bold tabular-nums text-violet-700 dark:text-violet-400">
                  {formatCanonicalTr(volumeCanonicalM3)} m³
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={5}
                step={0.1}
                value={bridgeVolumeM3}
                onChange={(e) => setBridgeVolumeM3(Number(e.target.value))}
                className="w-full accent-violet-600 cursor-pointer"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-mono tabular-nums">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                  Metreküp / Kilolitre
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(volumeCanonicalM3)} m³ = {formatCanonicalTr(volumeCanonicalM3)}{' '}
                  kL
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="text-[11px] font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                  Desimetreküp = Litre
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(volumeDm3)} dm³ = {formatCanonicalTr(volumeDm3)} L
                </div>
              </div>
              <div className="col-span-2 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900/50 dark:bg-sky-950/30">
                <div className="text-[11px] font-sans text-sky-700 dark:text-sky-400 font-semibold">
                  Santimetreküp = Mililitre
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(volumeCm3)} cm³ = {formatCanonicalTr(volumeCm3)} mL
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-100">Ezber Kısayolu:</strong>{' '}
              Desimetre (<span className="font-mono">dm³</span>) ve Litre (
              <span className="font-mono">L</span>) ikiz kardeştir. Santimetre (
              <span className="font-mono">cm³</span>) ve Mililitre (
              <span className="font-mono">mL</span>) de ikiz kardeştir!
            </div>
          </section>

          {/* Area ↔ Land Measurement Bridge */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400">
                <LandPlot className="h-4 w-4" aria-hidden="true" />
                Arazi Ölçüleri
              </div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Alan ↔ Hektar, Dönüm, Ar
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                1 hektar (ha) bir karenin 100 m × 100 m alanıdır ve 10 dönüme (dekar) eşittir.
              </p>
            </div>

            {/* Visual 10x10 Grid representing 1 ha = 10 daa = 100 a */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <svg
                  viewBox="0 0 180 180"
                  className="w-40 h-40 shrink-0"
                  role="img"
                  aria-label="1 hektarlık alanın 10 dönüm ve 100 arlık bölünüşü"
                >
                  {/* 10x10 small squares (each = 1 ar = 100 m²) */}
                  {Array.from({ length: 10 }).map((_, r) =>
                    Array.from({ length: 10 }).map((__, c) => {
                      const isFirstRow = r === 0;
                      const isFirstCell = r === 0 && c === 0;
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={10 + c * 16}
                          y={10 + r * 16}
                          width={15}
                          height={15}
                          rx={2}
                          className={
                            isFirstCell
                              ? 'fill-emerald-600 stroke-emerald-700'
                              : isFirstRow
                              ? 'fill-amber-400 stroke-amber-600 dark:fill-amber-500/80'
                              : 'fill-amber-100/80 stroke-amber-300 dark:fill-amber-900/30 dark:stroke-amber-800'
                          }
                          strokeWidth="0.8"
                        />
                      );
                    })
                  )}
                  <rect
                    x={10}
                    y={10}
                    width={160}
                    height={160}
                    fill="none"
                    className="stroke-slate-700 dark:stroke-slate-300"
                    strokeWidth="1.5"
                  />
                </svg>

                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-3 w-3 rounded-sm bg-amber-100 border border-amber-400 shrink-0 dark:bg-amber-900/50" />
                    <span>
                      <strong className="text-slate-900 dark:text-slate-100">Tüm büyük kare</strong>{' '}
                      = <span className="font-mono font-bold">1 ha</span> ={' '}
                      <span className="font-mono">1 hm²</span> ={' '}
                      <span className="font-mono">10.000 m²</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-3 w-3 rounded-sm bg-amber-400 border border-amber-600 shrink-0" />
                    <span>
                      <strong className="text-slate-900 dark:text-slate-100">1 şerit (10 kutu)</strong>{' '}
                      = <span className="font-mono font-bold">1 daa (dönüm)</span> ={' '}
                      <span className="font-mono">1 dam²</span> ={' '}
                      <span className="font-mono">1.000 m²</span>
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="mt-1 h-3 w-3 rounded-sm bg-emerald-600 border border-emerald-700 shrink-0" />
                    <span>
                      <strong className="text-slate-900 dark:text-slate-100">1 küçük kutu</strong> ={' '}
                      <span className="font-mono font-bold">1 a (ar)</span> ={' '}
                      <span className="font-mono">100 m²</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <label className="block space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-400">Hektar Değerini Kaydır</span>
                <span className="font-mono text-sm font-bold tabular-nums text-amber-700 dark:text-amber-400">
                  {formatCanonicalTr(landCanonicalHa)} ha
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={bridgeLandHa}
                onChange={(e) => setBridgeLandHa(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-mono tabular-nums">
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/50 dark:bg-amber-950/30">
                <div className="text-[11px] font-sans text-amber-800 dark:text-amber-300 font-semibold">
                  Hektar (ha = hm²)
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(landCanonicalHa)} ha
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                  Dekar / Dönüm (daa = dam²)
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(landDaa)} daa
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                  Ar (a)
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(landAre)} a
                </div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="text-[11px] font-sans text-emerald-700 dark:text-emerald-400 font-semibold">
                  Metrekare (m²)
                </div>
                <div className="font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {formatCanonicalTr(landM2)} m²
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-100">Sık Sorulan Tuzak:</strong>{' '}
              Arazi ölçüleri (ha → daa → a) kendi arasında{' '}
              <span className="font-mono font-bold">×10</span> değişir; alan ölçüleri (hm² → dam² →
              m²) ise <span className="font-mono font-bold">×100</span> değişir!
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: KENDİN ÇEVİR (PRATİK ANTRENMAN) */}
      {activeTab === 'practice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Zorluk">
                {(
                  [
                    { key: 'kolay', label: 'Kolay' },
                    { key: 'orta', label: 'Orta' },
                    { key: 'zor', label: 'Zor' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => {
                      setDifficulty(d.key);
                      handleResetPracticeQuestion(0);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      difficulty === d.key
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-600'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Konu">
                {(
                  [
                    { key: 'mixed', label: 'Karışık' },
                    { key: 'mass', label: 'Kütle' },
                    { key: 'length', label: 'Uzunluk' },
                    { key: 'area', label: 'Alan' },
                    { key: 'volume-liquid', label: 'Hacim ve Sıvı' },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => {
                      setPracticeCat(c.key);
                      handleResetPracticeQuestion(0);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                      practiceCat === c.key
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-300'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Question Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {currentQuestion.categoryLabel} · Soru {(questionIdx % filteredQuestions.length) + 1} /{' '}
                  {filteredQuestions.length}
                </span>
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 cursor-pointer dark:text-sky-400 dark:hover:text-sky-300"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {showHint ? 'İpucunu Gizle' : 'İpucu Göster'}
                </button>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {currentQuestion.prompt}
              </h3>

              {showHint && (
                <div className="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs sm:text-sm text-sky-900 dark:border-sky-900/50 dark:bg-sky-950/40 dark:text-sky-200">
                  <strong>İpucu:</strong> {currentQuestion.hint}
                </div>
              )}

              <form onSubmit={handleCheckAnswer} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={checkedState !== null}
                    placeholder="Cevabını yaz (örn: 1500 veya 0,75)"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-16 font-mono text-lg font-bold tabular-nums text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 disabled:opacity-75 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-slate-400 dark:text-slate-500">
                    {currentQuestion.toUnit}
                  </span>
                </div>

                <button
                  type="submit"
                  className="h-[52px] rounded-xl bg-[#0F2D59] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#173f78] cursor-pointer whitespace-nowrap dark:bg-sky-600 dark:hover:bg-sky-500"
                >
                  {checkedState === null ? 'Kontrol Et' : 'Sonraki Soru'}
                </button>
              </form>

              {checkedState && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 space-y-1.5 text-sm ${
                    checkedState.correct
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {checkedState.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Doğru Cevap!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                        Tekrar bakalım — Doğru cevap:{' '}
                        <span className="font-mono tabular-nums">
                          {formatCanonicalTr(currentQuestion.answerCanonical)} {currentQuestion.toUnit}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">{checkedState.feedback}</p>
                  {!checkedState.correct && checkedState.parsed !== '' && (
                    <p className="text-xs pt-1 opacity-90">
                      <strong>Çözüm:</strong> {currentQuestion.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Right: Practice Progress Summary */}
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Çalışma İlerlemen
              </h2>
              <button
                type="button"
                onClick={() => setStats({ correct: 0, attempted: 0, streak: 0, bestStreak: 0 })}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer dark:text-slate-400 dark:hover:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Sıfırla
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400">
                  Doğru / Toplam
                </div>
                <div className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-0.5">
                  {stats.correct} / {stats.attempted}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="text-[11px] font-sans text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  Güncel Seri
                </div>
                <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">
                  {stats.streak}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              En iyi serin:{' '}
              <span className="font-mono font-bold text-slate-800 dark:text-slate-200">
                {stats.bestStreak}
              </span>{' '}
              doğru üst üste. Yanlış cevaplarda sistem sıfır sayısını analiz ederek nerede
              şaşırdığını hemen söyler.
            </p>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                Hızlı Hatırlatma Tablosu
              </div>
              <div className="font-mono tabular-nums space-y-1">
                <div>1 t = 1.000 kg = 1.000.000 g</div>
                <div>1 kg = 1.000 g = 1.000.000 mg</div>
                <div>1 m² = 100 dm² = 10.000 cm²</div>
                <div>1 ha = 10 daa = 10.000 m²</div>
                <div>1 m³ = 1.000 dm³ = 1.000 L</div>
                <div>1 dm³ = 1 L · 1 cm³ = 1 mL</div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 4: HIZLI TEST */}
      {activeTab === 'quiz' && (
        <LabQuizPanel items={UNIT_CONVERSION_QUIZ} title="Birim Çevirme Hızlı Testi" />
      )}
    </div>
  );
}
