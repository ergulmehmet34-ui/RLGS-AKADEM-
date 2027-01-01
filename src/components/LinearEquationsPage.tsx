import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface LinearEquationsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatTr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const cleaned = Math.abs(n) < 1e-9 ? 0 : n;
  return cleaned
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',')
    .replace('-', '−');
}

function formatEquation(m: number, n: number): string {
  const parts: string[] = [];
  if (m === 0) {
    return `y = ${formatTr(n, 0)}`;
  }
  if (m === 1) parts.push('x');
  else if (m === -1) parts.push('−x');
  else parts.push(`${formatTr(m, 1)}x`);

  if (n > 0) parts.push(`+ ${formatTr(n, 0)}`);
  else if (n < 0) parts.push(`− ${formatTr(Math.abs(n), 0)}`);

  return `y = ${parts.join(' ')}`;
}

interface EquationWalkthrough {
  id: string;
  label: string;
  steps: { note: string; expr: string }[];
  answer: string;
}

const EQUATION_WALKTHROUGHS: EquationWalkthrough[] = [
  {
    id: 'ew-1',
    label: '3x − 7 = 14',
    steps: [
      { note: 'Sabit sayıyı karşı tarafa işaret değiştirerek al.', expr: '3x = 14 + 7' },
      { note: 'Sağ taraftaki toplama işlemini yap.', expr: '3x = 21' },
      { note: 'Her iki tarafı x’in katsayısı olan 3’e böl.', expr: 'x = 21 ÷ 3 = 7' },
    ],
    answer: 'x = 7',
  },
  {
    id: 'ew-2',
    label: '2(x + 4) = 3x − 2',
    steps: [
      { note: 'Parantez içindeki terimlere 2’yi dağıt.', expr: '2x + 8 = 3x − 2' },
      { note: 'Bilinmeyenleri sağa, sayıları sola topla.', expr: '8 + 2 = 3x − 2x' },
      { note: 'Benzer terimleri düzenleyerek x’i bul.', expr: '10 = x' },
    ],
    answer: 'x = 10',
  },
  {
    id: 'ew-3',
    label: 'x/2 + x/3 = 10',
    steps: [
      { note: 'Paydaları EKOK(2, 3) = 6’da eşitle.', expr: '3x/6 + 2x/6 = 10' },
      { note: 'Aynı payda altında payları topla.', expr: '5x / 6 = 10' },
      { note: 'İçler-dışlar çarpımı yap ve 5’e böl.', expr: '5x = 60  ⇒  x = 12' },
    ],
    answer: 'x = 12',
  },
  {
    id: 'ew-4',
    label: '(2x − 1) / 3 = 5',
    steps: [
      { note: 'Her iki tarafı 3 ile çarparak paydadan kurtul.', expr: '2x − 1 = 15' },
      { note: '−1 sayısını sağ tarafa +1 olarak gönder.', expr: '2x = 16' },
      { note: 'Her iki tarafı 2’ye böl.', expr: 'x = 8' },
    ],
    answer: 'x = 8',
  },
];

interface QuickDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const QUICK_DRILLS: QuickDrill[] = [
  {
    id: 'qd-1',
    prompt: 'y = 4x − 5 doğrusunun eğimi',
    options: ['−5', '4', '5'],
    correctIndex: 1,
    explanation: 'y yalnızken x’in katsayısı doğrudan eğimdir: m = 4.',
  },
  {
    id: 'qd-2',
    prompt: '2x + y = 7 doğrusunun eğimi',
    options: ['−2', '2', '7'],
    correctIndex: 0,
    explanation: 'y = −2x + 7 şeklinde yazıldığında eğim m = −2 bulunur.',
  },
  {
    id: 'qd-3',
    prompt: 'y = 3 doğrusunun eğimi',
    options: ['0', '3', 'Tanımsız'],
    correctIndex: 0,
    explanation: 'x eksenine paralel (yatay) doğruların dikey değişimi 0 olduğundan eğimi 0’dır.',
  },
  {
    id: 'qd-4',
    prompt: 'x = −4 doğrusunun eğimi',
    options: ['0', '−4', 'Tanımsız'],
    correctIndex: 2,
    explanation: 'y eksenine paralel (dikey) doğruların yatay değişimi 0 olduğundan eğim tanımsızdır.',
  },
  {
    id: 'qd-5',
    prompt: '3x − 6y = 12 doğrusunun eğimi',
    options: ['−2', '1/2', '2'],
    correctIndex: 1,
    explanation: '6y = 3x − 12 ⇒ y = (3/6)x − 2 = (1/2)x − 2 olduğundan m = 1/2.',
  },
  {
    id: 'qd-6',
    prompt: 'A(−2, 5) noktası hangi bölgededir?',
    options: ['I. Bölge', 'II. Bölge', 'IV. Bölge'],
    correctIndex: 1,
    explanation: 'x negatif (−), y pozitif (+) olduğu için II. Bölge’de yer alır.',
  },
];

interface LinearQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const LINEAR_QUIZ: LinearQuizQ[] = [
  {
    id: 'dd-1',
    stem: '2(x − 3) + 4 = 16 denklemini sağlayan x değeri kaçtır?',
    options: ['6', '7', '9', '11'],
    correctIndex: 2,
    explanation: '2x − 6 + 4 = 16 ⇒ 2x − 2 = 16 ⇒ 2x = 18 ⇒ x = 9.',
  },
  {
    id: 'dd-2',
    stem: '3x − 2y + 8 = 0 doğrusunun eğimi kaçtır?',
    options: ['−3/2', '−2/3', '2/3', '3/2'],
    correctIndex: 3,
    explanation: 'y yalnız bırakılır: 2y = 3x + 8 ⇒ y = (3/2)x + 4. x’in katsayısı 3/2’dir.',
  },
  {
    id: 'dd-3',
    stem: '2x + 3y = 12 doğrusunun eksenlerle oluşturduğu dik üçgenin alanı kaç birimkaredir?',
    options: ['6', '12', '18', '24'],
    correctIndex: 1,
    explanation:
      'x = 0 için y = 4, y = 0 için x = 6’dır. Alan = (6 × 4) ÷ 2 = 12 birimkare.',
  },
  {
    id: 'dd-4',
    stem: '2,4 m yüksekliğe çıkan bir engelli rampasının yatay uzunluğu 6 m’dir. Rampanın eğimi yüzde kaçtır?',
    options: ['%25', '%35', '%40', '%60'],
    correctIndex: 2,
    explanation: 'Eğim = 2,4 ÷ 6 = 0,4 = 40/100 = %40.',
  },
  {
    id: 'dd-5',
    stem: 'x/3 + x/2 = 15 denkleminin kökü aşağıdakilerden hangisidir?',
    options: ['12', '15', '18', '24'],
    correctIndex: 2,
    explanation: 'Payda 6’da eşitlenir: (2x + 3x)/6 = 15 ⇒ 5x = 90 ⇒ x = 18.',
  },
  {
    id: 'dd-6',
    stem: 'İçinde 40 L su bulunan depoya dakikada 5 L su ekleniyor. t dakika sonraki su miktarı S olduğuna göre denklem ve 8. dakikadaki su miktarı hangisidir?',
    options: [
      'S = 40t + 5 ; 325 L',
      'S = 40 + 5t ; 80 L',
      'S = 5t − 40 ; 0 L',
      'S = 45t ; 360 L',
    ],
    correctIndex: 1,
    explanation: 'Başlangıç 40 L ve değişim oranı +5 L/dk: S = 40 + 5t. t = 8 için S = 40 + 40 = 80 L.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function LinearEquationsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: LinearEquationsPageProps) {
  // Interactive line plotter state
  const [slopeM, setSlopeM] = useState(1);
  const [interceptN, setInterceptN] = useState(1);

  // Walkthrough state
  const [eqIdx, setEqIdx] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(1);

  // Ramp simulator state
  const [rise, setRise] = useState(3);
  const [run, setRun] = useState(6);

  // Drill & Quiz
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-6');
  const activeEq = EQUATION_WALKTHROUGHS[eqIdx];

  // Coordinate plane mapping: logical range [-5, 5] -> SVG [24, 296]
  const coord = useMemo(() => {
    const pad = 28;
    const size = 240;
    const min = -5;
    const max = 5;
    const toPxX = (x: number) => pad + ((x - min) / (max - min)) * size;
    const toPxY = (y: number) => pad + ((max - y) / (max - min)) * size;

    // Sample segment endpoints across [-5, 5] and clip to viewport
    const linePts: { x: number; y: number }[] = [];
    for (let x = min; x <= max; x += 0.1) {
      const y = slopeM * x + interceptN;
      if (y >= min && y <= max) {
        linePts.push({ x: toPxX(x), y: toPxY(y) });
      }
    }

    const xInt = slopeM !== 0 ? -interceptN / slopeM : null;
    const table = [-2, -1, 0, 1, 2].map((x) => ({ x, y: slopeM * x + interceptN }));

    return { pad, size, min, max, toPxX, toPxY, linePts, xInt, table };
  }, [slopeM, interceptN]);

  const rampInfo = useMemo(() => {
    const g = gcd(rise, run);
    const sRise = rise / g;
    const sRun = run / g;
    const decimal = rise / run;
    const percent = decimal * 100;
    const triW = 240;
    const triH = Math.min(130, Math.max(24, (rise / run) * triW * 0.72));
    return { sRise, sRun, decimal, percent, triW, triH };
  }, [rise, run]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = QUICK_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = LINEAR_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = LINEAR_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const handleSelectEq = (idx: number) => {
    setEqIdx(idx);
    setVisibleSteps(1);
  };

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
        <span className="text-slate-900 dark:text-slate-100">Doğrusal Denklemler ve Eğim</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 6. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Doğrusal Denklemler ve Eğim
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Koordinat düzleminde <span className="font-mono font-medium text-slate-800 dark:text-slate-200">y = mx + n</span>{' '}
            doğrusunu canlı çiz, eğim ve y-keseninin grafiğe etkisini gözlemle, rasyonel
            denklemleri adım adım çöz ve rampa eğimi hesapla.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-6')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Doğru Denklemi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            y = mx + n
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            55 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Live Coordinate Plane */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Canlı Koordinat Sistemi ve Doğru Çizici
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Eğim (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">m</span>) ve
            sabit terim (<span className="font-mono font-medium text-slate-800 dark:text-slate-200">n</span>)
            kaydırıcılarını hareket ettirerek doğrunun yönünü ve eksenleri kestiği
            noktaları incele.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Coordinate Plane */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 296 296"
                className="h-72 w-72 max-w-full"
                role="img"
                aria-label={`${formatEquation(slopeM, interceptN)} doğrusunun koordinat düzlemi grafiği`}
              >
                {/* Gridlines */}
                {Array.from({ length: 11 }, (_, i) => i - 5).map((v) => {
                  const px = coord.toPxX(v);
                  const py = coord.toPxY(v);
                  const isAxis = v === 0;
                  return (
                    <g key={v}>
                      <line
                        x1={px}
                        y1={coord.pad}
                        x2={px}
                        y2={coord.pad + coord.size}
                        stroke={isAxis ? '#334155' : '#E2E8F0'}
                        strokeWidth={isAxis ? '1.8' : '1'}
                      />
                      <line
                        x1={coord.pad}
                        y1={py}
                        x2={coord.pad + coord.size}
                        y2={py}
                        stroke={isAxis ? '#334155' : '#E2E8F0'}
                        strokeWidth={isAxis ? '1.8' : '1'}
                      />
                      {v !== 0 && v % 2 === 0 && (
                        <>
                          <text
                            x={px}
                            y={coord.toPxY(0) + 14}
                            textAnchor="middle"
                            fontSize="9"
                            fill="#64748B"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {v}
                          </text>
                          <text
                            x={coord.toPxX(0) - 9}
                            y={py + 3}
                            textAnchor="end"
                            fontSize="9"
                            fill="#64748B"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {v}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Axis labels */}
                <text
                  x={coord.pad + coord.size + 8}
                  y={coord.toPxY(0) + 4}
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  x
                </text>
                <text
                  x={coord.toPxX(0)}
                  y={coord.pad - 10}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  y
                </text>

                {/* Plotted line */}
                {coord.linePts.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#0F2D59"
                    strokeWidth="3"
                    strokeLinecap="round"
                    points={coord.linePts
                      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                      .join(' ')}
                  />
                )}

                {/* y-intercept dot */}
                {interceptN >= -5 && interceptN <= 5 && (
                  <circle
                    cx={coord.toPxX(0)}
                    cy={coord.toPxY(interceptN)}
                    r="5"
                    fill="#B45309"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                )}

                {/* x-intercept dot */}
                {coord.xInt !== null && coord.xInt >= -5 && coord.xInt <= 5 && (
                  <circle
                    cx={coord.toPxX(coord.xInt)}
                    cy={coord.toPxY(0)}
                    r="5"
                    fill="#047857"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                )}
              </svg>
              <div className="mt-2 flex flex-wrap justify-center gap-4 text-[11px] font-medium text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-700" />
                  y-keseni: (0, {formatTr(interceptN, 0)})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-700" />
                  x-keseni:{' '}
                  {coord.xInt === null ? 'Yok' : `(${formatTr(coord.xInt, 2)}, 0)`}
                </span>
              </div>
            </div>

            {/* Sliders & Value Table */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Doğru Denklemi</p>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-2xl font-bold text-[#0F2D59] dark:text-amber-400">
                    {formatEquation(slopeM, interceptN)}
                  </p>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {slopeM > 0
                      ? 'Pozitif eğim · Sağa yatık'
                      : slopeM < 0
                        ? 'Negatif eğim · Sola yatık'
                        : 'Sıfır eğim · Yatay doğru'}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="le-m">Eğim (m)</label>
                    <span className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {formatTr(slopeM, 1)}
                    </span>
                  </div>
                  <input
                    id="le-m"
                    type="range"
                    min={-3}
                    max={3}
                    step={0.5}
                    value={slopeM}
                    onChange={(e) => setSlopeM(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59]"
                  />
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="le-n">Sabit Terim / y-keseni (n)</label>
                    <span className="font-mono text-sm font-bold text-amber-800 tabular-nums dark:text-amber-300">
                      {formatTr(interceptN, 0)}
                    </span>
                  </div>
                  <input
                    id="le-n"
                    type="range"
                    min={-4}
                    max={4}
                    step={1}
                    value={interceptN}
                    onChange={(e) => setInterceptN(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-700"
                  />
                </div>
              </div>

              <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-center font-mono text-xs tabular-nums">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                    <tr>
                      <th className="px-3 py-2 text-left font-sans font-semibold">
                        Değer
                      </th>
                      {coord.table.map((col) => (
                        <th key={col.x} className="px-3 py-2 font-semibold">
                          x = {formatTr(col.x, 0)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                    <tr>
                      <td className="px-3 py-2.5 text-left font-sans font-medium text-slate-600 dark:text-slate-400">
                        y değeri
                      </td>
                      {coord.table.map((col) => (
                        <td key={col.x} className="px-3 py-2.5 font-bold text-[#0F2D59] dark:text-amber-400">
                          {formatTr(col.y, 1)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Step-by-Step Equation Solver & Ramp Simulator */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Equation Walkthrough */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. Adım Adım Denklem Çözücü
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bir denklem seçerek çözüm adımlarını sırayla aç.
          </p>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-4 dark:border-slate-800">
              {EQUATION_WALKTHROUGHS.map((eq, idx) => (
                <button
                  key={eq.id}
                  type="button"
                  onClick={() => handleSelectEq(idx)}
                  className={`h-8 rounded-md border px-2.5 font-mono text-xs font-semibold transition-colors ${
                    idx === eqIdx
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {eq.label}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              {activeEq.steps.slice(0, visibleSteps).map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Adım {idx + 1}: {step.note}
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {step.expr}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              {visibleSteps < activeEq.steps.length ? (
                <button
                  type="button"
                  onClick={() => setVisibleSteps((s) => s + 1)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73]"
                >
                  Sonraki Adımı Göster ({visibleSteps}/{activeEq.steps.length})
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Çözüm: {activeEq.answer}
                </span>
              )}
              {visibleSteps < activeEq.steps.length && (
                <button
                  type="button"
                  onClick={() => setVisibleSteps(activeEq.steps.length)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  Tümünü Göster
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Ramp Slope Simulator */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            3. Rampa ve Eğim Hesaplayıcı
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Eğim = Dikey Uzunluk ÷ Yatay Uzunluk oranını canlı incele.
          </p>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 320 165"
                className="h-40 w-full max-w-[320px]"
                role="img"
                aria-label="Rampa eğim üçgeni"
              >
                <polygon
                  points={`36,142 ${36 + rampInfo.triW},142 ${36 + rampInfo.triW},${142 - rampInfo.triH}`}
                  fill="#0F2D59"
                  fillOpacity="0.12"
                  stroke="#0F2D59"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* Right angle symbol */}
                <path
                  d={`M ${36 + rampInfo.triW - 12},142 L ${36 + rampInfo.triW - 12},130 L ${36 + rampInfo.triW},130`}
                  fill="none"
                  stroke="#0F2D59"
                  strokeWidth="1.5"
                />
                <text
                  x={36 + rampInfo.triW / 2}
                  y="158"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Yatay = {run} m
                </text>
                <text
                  x={36 + rampInfo.triW + 8}
                  y={142 - rampInfo.triH / 2 + 4}
                  fontSize="11"
                  fontWeight="700"
                  fill="#B45309"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {rise} m
                </text>
              </svg>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <label htmlFor="ramp-rise">Dikey</label>
                  <span className="font-mono font-bold text-amber-800 dark:text-amber-300">{rise} m</span>
                </div>
                <input
                  id="ramp-rise"
                  type="range"
                  min={1}
                  max={10}
                  value={rise}
                  onChange={(e) => setRise(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-700"
                />
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <label htmlFor="ramp-run">Yatay</label>
                  <span className="font-mono font-bold text-[#0F2D59] dark:text-amber-400">{run} m</span>
                </div>
                <input
                  id="ramp-run"
                  type="range"
                  min={2}
                  max={12}
                  value={run}
                  onChange={(e) => setRun(Number(e.target.value))}
                  className="mt-1.5 w-full accent-[#0F2D59]"
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400">Kesir</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {rampInfo.sRise}/{rampInfo.sRun}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400">Ondalık</p>
                <p className="mt-0.5 text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                  {formatTr(rampInfo.decimal, 2)}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-sans text-[11px] text-slate-500 dark:text-slate-400">Yüzde</p>
                <p className="mt-0.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                  %{formatTr(rampInfo.percent, 1)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Quick Slope & Coordinate Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Hızlı Eğim ve Koordinat Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen doğru veya nokta için doğru yanıtı seçerek anında doğrula.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{QUICK_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {QUICK_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700';
                    if (answered) {
                      if (correctOpt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: optIdx,
                          }))
                        }
                        className={`h-9 rounded-md border px-2 font-mono text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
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
                      <strong>{isCorrect ? 'Doğru: ' : 'Çözüm: '}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Doğrusal Denklemler ve Eğim Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{LINEAR_QUIZ.length} yanıtlandı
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
          {LINEAR_QUIZ.map((question, qIdx) => {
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
                          <span className="font-mono">{option}</span>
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

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'identities' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Özdeşlikler
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'exams', mode: 'matematik' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Matematik Branş Denemesine Geç
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
