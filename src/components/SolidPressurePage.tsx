import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SolidPressurePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

interface VariableComparison {
  id: string;
  title: string;
  pairLabel: string;
  independent: string;
  dependent: string;
  controlled: string;
  conclusion: string;
}

const COMPARISONS: VariableComparison[] = [
  {
    id: 'comp-weight',
    title: 'Ağırlığın Basınca Etkisi',
    pairLabel: '1. ve 3. Düzenek',
    independent: 'Cismin ağırlığı (G → 2G)',
    dependent: 'Süngere batma miktarı (Basınç)',
    controlled: 'Temas yüzey alanı (S = 1 birim)',
    conclusion: 'Yüzey alanı sabitken ağırlık artarsa katı basıncı doğru orantılı olarak artar.',
  },
  {
    id: 'comp-area',
    title: 'Yüzey Alanının Basınca Etkisi',
    pairLabel: '1. ve 2. Düzenek',
    independent: 'Temas yüzey alanı (S → 2S)',
    dependent: 'Süngere batma miktarı (Basınç)',
    controlled: 'Toplam ağırlık (2G)',
    conclusion: 'Ağırlık sabitken temas yüzey alanı artarsa katı basıncı ters orantılı olarak azalır.',
  },
];

interface EverydayItem {
  id: string;
  example: string;
  effect: 'Artırır' | 'Azaltır';
  explanation: string;
}

const EVERYDAY_ITEMS: EverydayItem[] = [
  {
    id: 'ev-1',
    example: 'Kar ayakkabısının geniş tabanlı yapılması',
    effect: 'Azaltır',
    explanation: 'Temas yüzey alanı büyüdüğü için karda batma azalır (basınç düşer).',
  },
  {
    id: 'ev-2',
    example: 'Bıçağın ucunun bilenerek inceltilmesi',
    effect: 'Artırır',
    explanation: 'Kesici yüzey alanı küçüldüğü için aynı kuvvetle daha büyük basınç oluşur.',
  },
  {
    id: 'ev-3',
    example: 'Traktör ve iş makinelerinde geniş tekerlek kullanılması',
    effect: 'Azaltır',
    explanation: 'Geniş tekerlekler yumuşak toprağa uygulanan basıncı azaltarak saplanmayı önler.',
  },
  {
    id: 'ev-4',
    example: 'Raptiyenin duvara batan ucunun sivri yapılması',
    effect: 'Artırır',
    explanation: 'Uç alan küçüldükçe basınç artar ve raptiye yüzeye kolayca saplanır.',
  },
  {
    id: 'ev-5',
    example: 'Deve ve fillerin ayak tabanlarının geniş olması',
    effect: 'Azaltır',
    explanation: 'Ağırlık geniş alana yayılır, kumlu zeminde batma engellenir.',
  },
  {
    id: 'ev-6',
    example: 'Futbol kramponlarının altına çivi (diş) takılması',
    effect: 'Artırır',
    explanation: 'Temas alanı küçülerek çim zemine uygulanan basınç artar ve kayma önlenir.',
  },
];

interface PressureQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PRESSURE_QUIZ: PressureQuizQ[] = [
  {
    id: 'kb-1',
    stem: 'Ağırlığı 80 N olan bir sandık 0,4 m² taban yüzeyi üzerinde durmaktadır. Sandığın zemine uyguladığı basınç kaç Pascal’dır?',
    options: ['32 Pa', '120 Pa', '200 Pa', '320 Pa'],
    correctIndex: 2,
    explanation: 'P = G / S = 80 ÷ 0,4 = 200 Pa.',
  },
  {
    id: 'kb-2',
    stem: 'Ağırlığı sabit tutulan bir katı cismin zeminle temas eden yüzey alanı yarıya indirilirse zemine uyguladığı basınç nasıl değişir?',
    options: ['Değişmez', 'Yarıya iner', '2 katına çıkar', '4 katına çıkar'],
    correctIndex: 2,
    explanation:
      'Katı basıncı temas yüzey alanı ile ters orantılıdır. Alan yarıya inerse basınç 2 katına çıkar.',
  },
  {
    id: 'kb-3',
    stem: 'Düzgün ve türdeş bir dikdörtgen prizma dikey olarak tam ortadan iki eşit parçaya kesilirse parçalardan birinin zemine yaptığı basınç ilk duruma göre nasıl değişir?',
    options: ['Yarıya iner', 'Değişmez', '2 katına çıkar', 'Dörtte birine iner'],
    correctIndex: 1,
    explanation:
      'Dikey kesmede hem ağırlık hem de temas yüzeyi aynı oranda yarıya iner: (G/2) ÷ (S/2) = G/S, basınç değişmez.',
  },
  {
    id: 'kb-4',
    stem: 'Katılar ve katı basıncı ile ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Katılar basıncı her yöne aynen iletir.',
      'Katılar üzerlerine uygulanan kuvveti doğrultusunu değiştirmeden aynen iletir.',
      'Katı basıncı yalnızca ağırlığa bağlıdır.',
      'Yüzey alanı büyüdükçe katı basıncı artar.',
    ],
    correctIndex: 1,
    explanation:
      'Katılar kendilerine uygulanan kuvveti aynen iletir; basıncı değil (çünkü iki uçtaki yüzey alanları farklı olabilir).',
  },
  {
    id: 'kb-5',
    stem: 'Baş kısmının alanı 10 cm², sivri ucunun alanı 1 cm² olan bir çiviye başından 20 N kuvvet uygulanıyor. Çivinin sivri ucundaki kuvvet ve basınç için ne söylenebilir?',
    options: [
      'Kuvvet 200 N olur, basınç değişmez.',
      'Kuvvet 20 N kalır, uçtaki basınç 10 kat artar.',
      'Kuvvet 2 N olur, basınç 10 kat azalır.',
      'Kuvvet 20 N kalır, basınç değişmez.',
    ],
    correctIndex: 1,
    explanation:
      'Katı kuvveti aynen ilettiği için uçta da 20 N vardır. Alan 10 kat küçüldüğü için uçtaki basınç 10 kat büyür.',
  },
  {
    id: 'kb-6',
    stem: 'Ağırlığı 120 N olan bir blok 2 m² yüzeyi yerine 0,5 m² yüzeyi üzerine konuluyor. Zemindeki basınç kaç Pascal artar?',
    options: ['60 Pa', '120 Pa', '180 Pa', '240 Pa'],
    correctIndex: 2,
    explanation:
      'İlk basınç P₁ = 120 ÷ 2 = 60 Pa. Son basınç P₂ = 120 ÷ 0,5 = 240 Pa. Artış = 240 − 60 = 180 Pa.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SolidPressurePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SolidPressurePageProps) {
  const [weightN, setWeightN] = useState(60);
  const [areaM2, setAreaM2] = useState(2);

  const [compIdx, setCompIdx] = useState(0);
  const [everydayAnswers, setEverydayAnswers] = useState<Record<string, 'Artırır' | 'Azaltır'>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-3');
  const activeComp = COMPARISONS[compIdx];

  const sim = useMemo(() => {
    const pressure = weightN / areaM2;
    // Max possible = 120 / 0.5 = 240 Pa -> cap sink visual nicely
    const ratio = Math.min(1, pressure / 120);
    const sinkPx = 6 + ratio * 38;
    const blockW = 54 + areaM2 * 34;
    const blockH = 44 + (weightN / 120) * 44;
    return { pressure, ratio, sinkPx, blockW, blockH };
  }, [weightN, areaM2]);

  const everydayAnswered = Object.keys(everydayAnswers).length;
  const everydayCorrect = EVERYDAY_ITEMS.filter(
    (item) => everydayAnswers[item.id] === item.effect
  ).length;

  const quizAnswered = PRESSURE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = PRESSURE_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Konu yolu"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Katı Basıncı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 3. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Katı Basıncı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Ağırlık (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">G</span>) ve
            temas yüzey alanı (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">S</span>)
            değerlerini değiştirerek cismin süngerde ne kadar battığını canlı gözlemle,
            deney değişkenlerini karşılaştır ve günlük yaşam örneklerini sınıflandır.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 lg:self-auto ${
            isCompleted
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </header>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Formül</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            P = G / S
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Basınç Birimi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Pascal (Pa = N/m²)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Sponge Sink Simulator */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Canlı Katı Basıncı ve Sünger Deneyi
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Katı cismin ağırlığını artırıp azaltarak ve temas yüzey alanını değiştirerek
            zemindeki batma derinliğini (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">basıncı</span>)
            anında test et.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Sponge Simulation */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 360 225"
                className="h-56 w-full max-w-[360px]"
                role="img"
                aria-label="Sünger üzerinde ağırlık ve yüzey alanı basınç deneyi"
              >
                {/* Reference sponge top line */}
                <line
                  x1="28"
                  y1="142"
                  x2="332"
                  y2="142"
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <text
                  x="32"
                  y="136"
                  fontSize="10"
                  fill="#64748B"
                  fontFamily="DM Sans, sans-serif"
                >
                  İlk yüzey
                </text>

                {/* Deformed sponge body */}
                <path
                  d={`M 28,142 L ${180 - sim.blockW / 2 - 14},142 Q ${180 - sim.blockW / 2},142 ${180 - sim.blockW / 2},${142 + sim.sinkPx} L ${180 + sim.blockW / 2},${142 + sim.sinkPx} Q ${180 + sim.blockW / 2},142 ${180 + sim.blockW / 2 + 14},142 L 332,142 L 332,202 L 28,202 Z`}
                  fill="#FDE68A"
                  stroke="#B45309"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                {/* Rigid ground below sponge */}
                <rect x="20" y="202" width="320" height="8" rx="2" fill="#475569" />

                {/* Solid block resting inside indentation */}
                <rect
                  x={180 - sim.blockW / 2}
                  y={142 + sim.sinkPx - sim.blockH}
                  width={sim.blockW}
                  height={sim.blockH}
                  rx="4"
                  fill="#047857"
                  stroke="#064E3B"
                  strokeWidth="2"
                />

                {/* Block label */}
                <text
                  x="180"
                  y={142 + sim.sinkPx - sim.blockH / 2 + 4}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#FFFFFF"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  G = {weightN} N
                </text>

                {/* Contact surface indicator arrow */}
                <line
                  x1={180 - sim.blockW / 2}
                  y1={142 + sim.sinkPx + 14}
                  x2={180 + sim.blockW / 2}
                  y2={142 + sim.sinkPx + 14}
                  stroke="#0F172A"
                  strokeWidth="1.5"
                />
                <text
                  x="180"
                  y={142 + sim.sinkPx + 27}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  S = {formatTr(areaM2, 1)} m²
                </text>

                {/* Sink depth label */}
                <text
                  x="326"
                  y="194"
                  textAnchor="end"
                  fontSize="10"
                  fill="#78350F"
                  fontFamily="DM Sans, sans-serif"
                >
                  Esnek sünger
                </text>
              </svg>

              <div className="mt-3 w-full max-w-[320px]">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>Basınç Göstergesi</span>
                  <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {formatTr(sim.pressure, 1)} Pa
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-200"
                    style={{ width: `${Math.min(100, (sim.pressure / 240) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right Controls & Live Formula */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="sp-weight">Cismin Ağırlığı (G)</label>
                  <span className="font-mono text-base font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {weightN} N
                  </span>
                </div>
                <input
                  id="sp-weight"
                  type="range"
                  min={20}
                  max={120}
                  step={10}
                  value={weightN}
                  onChange={(e) => setWeightN(Number(e.target.value))}
                  className="mt-2.5 w-full accent-emerald-700"
                />

                <div className="mt-5">
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Temas Yüzey Alanı (S)
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[0.5, 1, 2, 4].map((val) => {
                      const active = areaM2 === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setAreaM2(val)}
                          className={`h-9 rounded-md border font-mono text-xs font-semibold transition-colors ${
                            active
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {formatTr(val, 1)} m²
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Anlık Hesaplama
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  P = {weightN} N ÷ {formatTr(areaM2, 1)} m² ={' '}
                  <span className="text-emerald-800 dark:text-emerald-300">{formatTr(sim.pressure, 1)} Pa</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {sim.pressure >= 100
                    ? 'Yüksek basınç: Süngerde derin bir batma oluştu (dar alan veya ağır cisim).'
                    : sim.pressure >= 40
                      ? 'Orta düzey basınç: Ağırlığı azaltır veya yüzeyi genişletirsen batma azalır.'
                      : 'Düşük basınç: Kuvvet geniş alana yayıldığı için batma oldukça azdır.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Brick Arrangements & Experiment Variables */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Özdeş Tuğla Deneyi ve Değişken Analizi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              LGS deney sorularında karşılaştırılan iki düzeneği inceleyerek bağımsız,
              bağımlı ve kontrol edilen değişkenleri ayırt et.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Deney karşılaştırması"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {COMPARISONS.map((c, idx) => {
              const active = idx === compIdx;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCompIdx(idx)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {c.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            {/* Setup 1: 2 stacked vertically -> 2G / 1S = 2P */}
            <div
              className={`flex flex-col items-center justify-end rounded-lg border p-3 transition-colors ${
                'border-emerald-300 bg-emerald-50/40 dark:border-emerald-700/70'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-800 bg-emerald-700 font-mono text-xs font-bold text-white">
                  G
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-800 bg-emerald-700 font-mono text-xs font-bold text-white">
                  G
                </div>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-amber-300" />
              <p className="mt-2 text-xs font-bold text-slate-900 dark:text-slate-100">1. Düzenek</p>
              <p className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                2G / S = 2P
              </p>
            </div>

            {/* Setup 2: 2 side by side -> 2G / 2S = 1P */}
            <div
              className={`flex flex-col items-center justify-end rounded-lg border p-3 transition-colors ${
                compIdx === 1
                  ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-700/70'
                  : 'border-slate-200 bg-slate-50/60 opacity-60 dark:border-slate-800 dark:bg-slate-800/50'
              }`}
            >
              <div className="flex items-end">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-800 bg-emerald-700 font-mono text-xs font-bold text-white">
                  G
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-800 bg-emerald-700 font-mono text-xs font-bold text-white">
                  G
                </div>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-amber-300" />
              <p className="mt-2 text-xs font-bold text-slate-900 dark:text-slate-100">2. Düzenek</p>
              <p className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                2G / 2S = 1P
              </p>
            </div>

            {/* Setup 3: 1 brick -> G / S = 1P */}
            <div
              className={`flex flex-col items-center justify-end rounded-lg border p-3 transition-colors ${
                compIdx === 0
                  ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-700/70'
                  : 'border-slate-200 bg-slate-50/60 opacity-60 dark:border-slate-800 dark:bg-slate-800/50'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-800 bg-emerald-700 font-mono text-xs font-bold text-white">
                G
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-amber-300" />
              <p className="mt-2 text-xs font-bold text-slate-900 dark:text-slate-100">3. Düzenek</p>
              <p className="font-mono text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                G / S = 1P
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Karşılaştırılan: {activeComp.pairLabel}
            </p>
            <dl className="mt-3 space-y-2.5 text-sm">
              <div className="border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Bağımsız Değişken (Farklı olan)</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeComp.independent}</dd>
              </div>
              <div className="border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Bağımlı Değişken (Gözlemlenen)</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeComp.dependent}</dd>
              </div>
              <div className="border-b border-slate-100 pb-2 dark:border-slate-800">
                <dt className="text-xs text-slate-500 dark:text-slate-400">Kontrol Değişkeni (Sabit tutulan)</dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeComp.controlled}</dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-100">Sonuç: </strong>
              {activeComp.conclusion}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Everyday Pressure Classification */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Günlük Yaşam Örnekleri: Artırır mı, Azaltır mı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her uygulamanın katı basıncına etkisini seçerek anında doğrula.
            </p>
          </div>
          {everydayAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {everydayCorrect}/{EVERYDAY_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {EVERYDAY_ITEMS.map((item) => {
            const chosen = everydayAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.effect;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.example}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(['Artırır', 'Azaltır'] as const).map((choice) => {
                    const selected = chosen === choice;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (choice === item.effect) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setEverydayAnswers((prev) => ({
                            ...prev,
                            [item.id]: choice,
                          }))
                        }
                        className={`h-9 rounded-md border text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        Basıncı {choice}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : `Yanlış (${item.effect}): `}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 3 Key Rules */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS’de Hayat Kurtaran 3 Katı Basıncı Kuralı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Kural 01
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Dikey Kesmede Basınç Değişmez
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Düzgün türdeş prizma dikey olarak dilimlendiğinde ağırlık ve taban alanı
              aynı oranda azalacağından her parçanın zemine basıncı başlangıçtakiyle
              aynıdır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Kural 02
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Kuvveti İletir, Basıncı Değil
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Çivi veya raptiye uygulanan kuvveti aynen uca aktarır; ancak uçtaki alan
              küçük olduğu için duvara uygulanan basınç çok daha büyük olur.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
              Kural 03
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Yatay Kesmede Basınç Azalır
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bir blok yatay kesilip üst kısmı alınırsa temas yüzey alanı aynı kalırken
              ağırlık azalacağı için zemine yapılan katı basıncı düşer.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Katı Basıncı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{PRESSURE_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {PRESSURE_QUIZ.map((question, qIdx) => {
            const chosen = quizAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {qIdx + 1}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {question.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {question.options.map((option, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === question.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass =
                          'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({
                            ...prev,
                            [question.id]: optIdx,
                          }))
                        }
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{option}</span>
                        </span>

                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <span
                      className={`font-semibold ${
                        isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect
                        ? 'Doğru yanıt. '
                        : `Yanlış yanıt (Doğru: ${OPTION_LETTERS[question.correctIndex]}). `}
                    </span>
                    {question.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'dna' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: DNA ve Genetik Kod
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'liquid-pressure' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Sıvı Basıncı
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
