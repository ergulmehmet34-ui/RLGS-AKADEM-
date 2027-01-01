import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DataAnalysisPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface DataRow {
  label: string;
  value: number;
  color: string;
}

const PRESETS: { id: string; title: string; unit: string; rows: DataRow[] }[] = [
  {
    id: 'orchard',
    title: 'Meyve Bahçesi',
    unit: 'ağaç',
    rows: [
      { label: 'Elma', value: 36, color: '#0F2D59' },
      { label: 'Armut', value: 24, color: '#2563EB' },
      { label: 'Erik', value: 18, color: '#047857' },
      { label: 'Kiraz', value: 12, color: '#B45309' },
    ],
  },
  {
    id: 'clubs',
    title: 'Okul Kulüpleri',
    unit: 'öğrenci',
    rows: [
      { label: 'Spor', value: 18, color: '#0F2D59' },
      { label: 'Müzik', value: 12, color: '#2563EB' },
      { label: 'Sanat', value: 9, color: '#047857' },
      { label: 'Bilim', value: 6, color: '#B45309' },
    ],
  },
  {
    id: 'books',
    title: 'Kitap Satışı',
    unit: 'adet',
    rows: [
      { label: 'Roman', value: 40, color: '#0F2D59' },
      { label: 'Bilim', value: 30, color: '#2563EB' },
      { label: 'Şiir', value: 30, color: '#047857' },
      { label: 'Tarih', value: 20, color: '#B45309' },
    ],
  },
];

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArcSlice(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  if (endAngle - startAngle >= 359.99) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`;
  }
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

type ChartType = 'pie' | 'bar' | 'line';

const CHART_CHOICE_ITEMS = [
  {
    id: 'cc-1',
    scenario: 'Bir şehrin bir hafta boyunca günlere göre hava sıcaklığı değişimi.',
    answer: 'Çizgi Grafiği',
    explanation: 'Zamana bağlı artış ve azalışları en net çizgi grafiği gösterir.',
  },
  {
    id: 'cc-2',
    scenario: 'Bir sınıftaki öğrencilerin sevdiği derslerin bütün içindeki dağılım oranı.',
    answer: 'Daire Grafiği',
    explanation: 'Parçaların bir bütün içindeki oranını (%) ve açısını (°) göstermek için daire grafiği kullanılır.',
  },
  {
    id: 'cc-3',
    scenario: 'Beş farklı okulun kütüphanesindeki kitap sayılarının karşılaştırılması.',
    answer: 'Sütun Grafiği',
    explanation: 'Farklı kategorilerin sayısal büyüklüklerini karşılaştırmada sütun grafiği en uygundur.',
  },
  {
    id: 'cc-4',
    scenario: 'Bir mağazanın yılın ilk altı ayında sattığı bisiklet sayısının aylık eğilimi.',
    answer: 'Çizgi Grafiği',
    explanation: 'Aylar arasındaki değişim yönünü ve hızını çizgi grafiği açıkça ortaya koyar.',
  },
];

interface DataQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const DATA_QUIZ: DataQuizQ[] = [
  {
    id: 'va-1',
    stem: 'Toplam 120 ağacın bulunduğu bir bahçede 30 kiraz ağacı vardır. Daire grafiğinde kiraz ağaçlarına ait merkez açı kaç derecedir?',
    options: ['60°', '72°', '90°', '120°'],
    correctIndex: 2,
    explanation:
      'Merkez açı = (30 / 120) × 360° = (1/4) × 360° = 90°.',
  },
  {
    id: 'va-2',
    stem: 'Bir daire grafiğinde A ürünü 120°, B ürünü 150° ile gösterilmiştir. Toplam ürün sayısı 180 ise C ürünü kaç tanedir?',
    options: ['30', '45', '54', '60'],
    correctIndex: 1,
    explanation:
      'C’nin açısı = 360° − (120° + 150°) = 90°. Ürün sayısı = (90 / 360) × 180 = 45.',
  },
  {
    id: 'va-3',
    stem: 'Bir çiftliğin 200 dönüm arazisinde %35 oranında buğday ekilidir. Buğday ekili alanın daire grafiğindeki merkez açısı kaç derecedir?',
    options: ['105°', '118°', '126°', '140°'],
    correctIndex: 2,
    explanation:
      '%35 = 35/100 olduğundan merkez açı = 0,35 × 360° = 126°.',
  },
  {
    id: 'va-4',
    stem: 'Bir okuldaki sınıfların daire grafiğinde 72° ile gösterilen 8-A sınıfı 12 öğrenciden oluşuyorsa okulun toplam mevcudu kaçtır?',
    options: ['48', '54', '60', '72'],
    correctIndex: 2,
    explanation:
      '360° ÷ 72° = 5 olduğundan toplam öğrenci sayısı = 12 × 5 = 60.',
  },
  {
    id: 'va-5',
    stem: 'Bir öğrencinin hafta içi 5 günde çözdüğü soru sayıları sırasıyla 40, 50, 60, 40 ve 60 ise günlük ortalama soru sayısı kaçtır?',
    options: ['45', '48', '50', '55'],
    correctIndex: 2,
    explanation:
      'Toplam = 40 + 50 + 60 + 40 + 60 = 250. Ortalama = 250 ÷ 5 = 50.',
  },
  {
    id: 'va-6',
    stem: 'Bir ilde dört mevsimin sıcaklık değişimini aylara göre en açık biçimde gösteren grafik türü hangisidir?',
    options: [
      'Daire grafiği',
      'Sütun grafiği',
      'Çizgi grafiği',
      'Frekans tablosu',
    ],
    correctIndex: 2,
    explanation:
      'Zaman içindeki artış, azalış ve süreklilik gösteren veriler için çizgi grafiği en uygun gösterimdir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function DataAnalysisPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DataAnalysisPageProps) {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [rows, setRows] = useState<DataRow[]>(PRESETS[0].rows);
  const [unitLabel, setUnitLabel] = useState(PRESETS[0].unit);
  const [chartType, setChartType] = useState<ChartType>('pie');

  // Mini proportion calculator
  const [calcMode, setCalcMode] = useState<'toAngle' | 'toPart'>('toAngle');
  const [calcTotal, setCalcTotal] = useState(120);
  const [calcPart, setCalcPart] = useState(30);
  const [calcAngle, setCalcAngle] = useState(90);

  // Chart choice drill
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, string>>({});

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-4');

  const computed = useMemo(() => {
    const total = rows.reduce((sum, r) => sum + r.value, 0);
    const maxVal = Math.max(1, ...rows.map((r) => r.value));
    let runningAngle = 0;
    const items = rows.map((row) => {
      const ratio = total > 0 ? row.value / total : 0;
      const percent = ratio * 100;
      const angle = ratio * 360;
      const startAngle = runningAngle;
      const endAngle = runningAngle + angle;
      runningAngle = endAngle;
      return { ...row, ratio, percent, angle, startAngle, endAngle };
    });
    const degPerUnit = total > 0 ? 360 / total : 0;
    return { total, maxVal, items, degPerUnit };
  }, [rows]);

  const calcResult = useMemo(() => {
    const safeTotal = Math.max(1, calcTotal);
    if (calcMode === 'toAngle') {
      const clampedPart = Math.max(0, Math.min(safeTotal, calcPart));
      const angle = (clampedPart / safeTotal) * 360;
      const percent = (clampedPart / safeTotal) * 100;
      return {
        primaryLabel: 'Merkez Açı',
        primaryValue: `${formatTr(angle, 2)}°`,
        secondaryText: `Yüzde payı: %${formatTr(percent, 1)}`,
        formula: `(${clampedPart} ÷ ${safeTotal}) × 360° = ${formatTr(angle, 2)}°`,
      };
    }
    const clampedAngle = Math.max(0, Math.min(360, calcAngle));
    const part = (clampedAngle / 360) * safeTotal;
    const percent = (clampedAngle / 360) * 100;
    return {
      primaryLabel: 'Parça Miktarı',
      primaryValue: formatTr(part, 2),
      secondaryText: `Yüzde payı: %${formatTr(percent, 1)}`,
      formula: `(${clampedAngle}° ÷ 360°) × ${safeTotal} = ${formatTr(part, 2)}`,
    };
  }, [calcMode, calcTotal, calcPart, calcAngle]);

  const handleLoadPreset = (id: string) => {
    const found = PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(found.id);
    setRows(found.rows.map((r) => ({ ...r })));
    setUnitLabel(found.unit);
  };

  const handleRowChange = (index: number, nextValue: number) => {
    setRows((prev) =>
      prev.map((row, idx) =>
        idx === index ? { ...row, value: Math.max(0, Math.min(100, nextValue)) } : row
      )
    );
  };

  const choiceAnswered = Object.keys(choiceAnswers).length;
  const choiceCorrect = CHART_CHOICE_ITEMS.filter(
    (c) => choiceAnswers[c.id] === c.answer
  ).length;

  const quizAnswered = DATA_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = DATA_QUIZ.filter(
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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Matematik
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Veri Analizi</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 4. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Veri Analizi
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Çizgi, sütun ve daire grafikleri arasında canlı dönüşüm yap, verileri
            değiştirerek merkez açı hesabını anında izle ve LGS grafik yorumlama
            sorularını pratik et.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-4')}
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
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            (Parça / Bütün) × 360°
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            50 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Live Chart Converter Lab */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Canlı Grafik Dönüştürücü
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Değerleri kaydırarak aynı veri setinin daire, sütun ve çizgi grafiklerinde
              nasıl göründüğünü ve merkez açılarının nasıl değiştiğini incele.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Grafik türü"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'pie', label: 'Daire Grafiği' },
                { id: 'bar', label: 'Sütun Grafiği' },
                { id: 'line', label: 'Çizgi Grafiği' },
              ] as const
            ).map((tab) => {
              const active = chartType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChartType(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Örnek veri:</span>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleLoadPreset(p.id)}
                className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                  presetId === p.id
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Interactive SVG Chart Stage */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              {computed.total === 0 ? (
                <p className="py-16 text-sm text-slate-500 dark:text-slate-400">
                  Grafik çizmek için en az bir kategoriye 0’dan büyük değer ver.
                </p>
              ) : chartType === 'pie' ? (
                <svg
                  viewBox="0 0 280 260"
                  className="h-64 w-full max-w-[300px]"
                  role="img"
                  aria-label="Canlı daire grafiği"
                >
                  {computed.items.map((item) =>
                    item.value > 0 ? (
                      <path
                        key={item.label}
                        d={describeArcSlice(140, 130, 102, item.startAngle, item.endAngle)}
                        fill={item.color}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    ) : null
                  )}
                  <circle cx="140" cy="130" r="36" fill="#FFFFFF" />
                  <text
                    x="140"
                    y="126"
                    textAnchor="middle"
                    fontSize="10"
                    fill="#64748B"
                    fontFamily="DM Sans, sans-serif"
                  >
                    Toplam
                  </text>
                  <text
                    x="140"
                    y="143"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#0F172A"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {computed.total}
                  </text>
                </svg>
              ) : chartType === 'bar' ? (
                <svg
                  viewBox="0 0 360 250"
                  className="h-64 w-full"
                  role="img"
                  aria-label="Canlı sütun grafiği"
                >
                  {/* Gridlines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                    const y = 200 - frac * 155;
                    const tickVal = Math.round(computed.maxVal * frac);
                    return (
                      <g key={frac}>
                        <line
                          x1="44"
                          y1={y}
                          x2="340"
                          y2={y}
                          stroke={frac === 0 ? '#64748B' : '#E2E8F0'}
                          strokeWidth={frac === 0 ? '1.5' : '1'}
                        />
                        <text
                          x="36"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="11"
                          fill="#64748B"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {tickVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bars */}
                  {computed.items.map((item, idx) => {
                    const barW = 48;
                    const gap = 22;
                    const x = 60 + idx * (barW + gap);
                    const h = (item.value / computed.maxVal) * 155;
                    const y = 200 - h;
                    return (
                      <g key={item.label}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx="4"
                          fill={item.color}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 7}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fill="#0F172A"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {item.value}
                        </text>
                        <text
                          x={x + barW / 2}
                          y="222"
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="600"
                          fill="#334155"
                          fontFamily="DM Sans, sans-serif"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 360 250"
                  className="h-64 w-full"
                  role="img"
                  aria-label="Canlı çizgi grafiği"
                >
                  {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                    const y = 200 - frac * 155;
                    const tickVal = Math.round(computed.maxVal * frac);
                    return (
                      <g key={frac}>
                        <line
                          x1="44"
                          y1={y}
                          x2="340"
                          y2={y}
                          stroke={frac === 0 ? '#64748B' : '#E2E8F0'}
                          strokeWidth={frac === 0 ? '1.5' : '1'}
                        />
                        <text
                          x="36"
                          y={y + 4}
                          textAnchor="end"
                          fontSize="11"
                          fill="#64748B"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {tickVal}
                        </text>
                      </g>
                    );
                  })}

                  <polyline
                    fill="none"
                    stroke="#0F2D59"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={computed.items
                      .map((item, idx) => {
                        const x = 84 + idx * 72;
                        const y = 200 - (item.value / computed.maxVal) * 155;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {computed.items.map((item, idx) => {
                    const x = 84 + idx * 72;
                    const y = 200 - (item.value / computed.maxVal) * 155;
                    return (
                      <g key={item.label}>
                        <circle
                          cx={x}
                          cy={y}
                          r="6"
                          fill={item.color}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={x}
                          y={y - 12}
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="700"
                          fill="#0F172A"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {item.value}
                        </text>
                        <text
                          x={x}
                          y="222"
                          textAnchor="middle"
                          fontSize="12"
                          fontWeight="600"
                          fill="#334155"
                          fontFamily="DM Sans, sans-serif"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}

              <p className="mt-2 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                Toplam: {computed.total} {unitLabel} · 1 {unitLabel} ≈{' '}
                {formatTr(computed.degPerUnit, 2)}°
              </p>
            </div>

            {/* Right: Sliders + Live Angle Table */}
            <div className="lg:col-span-6">
              <div className="space-y-4">
                {computed.items.map((item, idx) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                        <span
                          className="inline-block h-3 w-3 rounded-sm"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </span>
                      <span className="font-mono text-slate-700 tabular-nums dark:text-slate-300">
                        {item.value} {unitLabel} · %{formatTr(item.percent, 1)} ·{' '}
                        <strong className="text-[#0F2D59] dark:text-amber-400">
                          {formatTr(item.angle, 1)}°
                        </strong>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      value={item.value}
                      aria-label={`${item.label} değeri`}
                      onChange={(e) => handleRowChange(idx, Number(e.target.value))}
                      className="mt-2 w-full accent-[#0F2D59]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Chart Comparison Cards */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Hangi Grafik Türü Ne Zaman Kullanılır?
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Değişim · Eğilim
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Çizgi Grafiği
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bir verinin zaman içindeki artış ve azalışını göstermek için kullanılır
              (günlük sıcaklık, aylık üretim, yıllık nüfus değişimi).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-blue-800 dark:text-blue-300">
              Karşılaştırma
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Sütun Grafiği
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Farklı kategori ve grupların sayısal büyüklüklerini yan yana karşılaştırmak
              için en net gösterim biçimidir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Oran · Bütün–Parça
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Daire Grafiği
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tüm verilerin toplamı 360° kabul edilerek her parçanın bütün içindeki payını
              veya yüzdesini göstermek için tercih edilir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Mini Angle & Part Calculator + Chart Selection Drill */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Mini Calculator */}
        <div className="lg:col-span-5">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            3. Merkez Açı Hesaplayıcı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Daire grafiğinde parçadan açıya veya açıdan parçaya dönüşüm yap.
          </p>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="inline-flex w-full items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setCalcMode('toAngle')}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  calcMode === 'toAngle'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Sayı → Açı (°)
              </button>
              <button
                type="button"
                onClick={() => setCalcMode('toPart')}
                className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  calcMode === 'toPart'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Açı (°) → Sayı
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Bütün (Toplam)
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={calcTotal}
                  onChange={(e) => setCalcTotal(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                />
              </label>

              {calcMode === 'toAngle' ? (
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Parça Değeri
                  <input
                    type="number"
                    min={0}
                    max={calcTotal}
                    value={calcPart}
                    onChange={(e) => setCalcPart(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                  />
                </label>
              ) : (
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Merkez Açı (°)
                  <input
                    type="number"
                    min={0}
                    max={360}
                    value={calcAngle}
                    onChange={(e) =>
                      setCalcAngle(Math.max(0, Math.min(360, Number(e.target.value) || 0)))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
                  />
                </label>
              )}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {calcResult.primaryLabel}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {calcResult.primaryValue}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                {calcResult.formula}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {calcResult.secondaryText}
              </p>
            </div>
          </div>
        </div>

        {/* Chart Choice Drill */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Hangi Grafik Daha Uygun?
            </h2>
            {choiceAnswered > 0 && (
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                {choiceCorrect}/{CHART_CHOICE_ITEMS.length} doğru
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Verilen durum için en uygun grafik türünü seç.
          </p>

          <div className="mt-4 space-y-2.5">
            {CHART_CHOICE_ITEMS.map((item) => {
              const chosen = choiceAnswers[item.id];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === item.answer;

              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.scenario}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {['Çizgi Grafiği', 'Sütun Grafiği', 'Daire Grafiği'].map((opt) => {
                      const selected = chosen === opt;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                      if (selected) {
                        cls =
                          opt === item.answer
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-red-300 bg-red-50 text-red-800';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setChoiceAnswers((prev) => ({
                              ...prev,
                              [item.id]: opt,
                            }))
                          }
                          className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p
                      className={`mt-2 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        <strong>
                          {isCorrect ? 'Doğru: ' : `Yanlış (${item.answer}): `}
                        </strong>
                        {item.explanation}
                      </span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Veri Analizi Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{DATA_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-[#0F2D59] hover:text-[#193d73] dark:text-amber-400"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {DATA_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'square-roots' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Kareköklü İfadeler
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'line-bar-graphs' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Çizgi ve Sütun Grafikleri
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'simple-probability' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Basit Olayların Olma Olasılığı
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'algebraic-expressions' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Sonraki Ünite: Cebirsel İfadeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
