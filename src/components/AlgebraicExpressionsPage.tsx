import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface AlgebraicExpressionsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type IdentityMode = 'sum-sq' | 'diff-sq' | 'diff-squares';

interface ExpressionBreakdown {
  id: string;
  expr: string;
  terms: string[];
  variables: string;
  coefficients: number[];
  coefSum: number;
  constant: string;
  trapNote: string;
}

const EXPRESSIONS: ExpressionBreakdown[] = [
  {
    id: 'ex-1',
    expr: '3x² − 5x + 7',
    terms: ['3x²', '−5x', '+7'],
    variables: 'x',
    coefficients: [3, -5, 7],
    coefSum: 5,
    constant: '+7',
    trapNote: '“−5x” teriminin katsayısı +5 değil, işaretiyle birlikte −5’tir.',
  },
  {
    id: 'ex-2',
    expr: '−2a²b + 4ab − 9',
    terms: ['−2a²b', '+4ab', '−9'],
    variables: 'a, b',
    coefficients: [-2, 4, -9],
    coefSum: -7,
    constant: '−9',
    trapNote: 'Sabit terim de katsayılar toplamına dahil edilir (−2 + 4 − 9 = −7).',
  },
  {
    id: 'ex-3',
    expr: 'x² − 16',
    terms: ['x²', '−16'],
    variables: 'x',
    coefficients: [1, -16],
    coefSum: -15,
    constant: '−16',
    trapNote: 'Değişkenin önünde sayı yazmıyorsa katsayısı gizli 1’dir.',
  },
  {
    id: 'ex-4',
    expr: '6y − 4x + 12',
    terms: ['6y', '−4x', '+12'],
    variables: 'x, y',
    coefficients: [6, -4, 12],
    coefSum: 14,
    constant: '+12',
    trapNote: 'Farklı değişkenli terimler (6y ve −4x) benzer terim değildir, toplanamaz.',
  },
];

interface FactorDrill {
  id: string;
  prompt: string;
  rule: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const FACTOR_DRILLS: FactorDrill[] = [
  {
    id: 'fd-1',
    prompt: '(x + 4)²',
    rule: 'Tam Kare (Toplam)',
    options: ['x² + 16', 'x² + 8x + 16', 'x² + 4x + 16'],
    correctIndex: 1,
    explanation: 'x² + 2·x·4 + 4² = x² + 8x + 16.',
  },
  {
    id: 'fd-2',
    prompt: '(2x − 3)²',
    rule: 'Tam Kare (Fark)',
    options: ['4x² − 12x + 9', '4x² − 6x + 9', '4x² − 9'],
    correctIndex: 0,
    explanation: '(2x)² − 2·(2x)·3 + 3² = 4x² − 12x + 9.',
  },
  {
    id: 'fd-3',
    prompt: 'x² − 49',
    rule: 'İki Kare Farkı',
    options: ['(x − 7)²', '(x − 7)(x + 7)', '(x − 49)(x + 1)'],
    correctIndex: 1,
    explanation: 'x² − 7² = (x − 7)(x + 7).',
  },
  {
    id: 'fd-4',
    prompt: '4a² − 9b²',
    rule: 'İki Kare Farkı',
    options: ['(2a − 3b)²', '(4a − 9b)(a + b)', '(2a − 3b)(2a + 3b)'],
    correctIndex: 2,
    explanation: '(2a)² − (3b)² = (2a − 3b)(2a + 3b).',
  },
  {
    id: 'fd-5',
    prompt: '6x² + 12x',
    rule: 'Ortak Çarpan Parantezi',
    options: ['6x(x + 2)', '6(x² + 12x)', '2x(3x + 4)'],
    correctIndex: 0,
    explanation: 'Her iki terimin en büyük ortak çarpanı 6x’tir: 6x(x + 2).',
  },
  {
    id: 'fd-6',
    prompt: '9x² + 6x + 1',
    rule: 'Tam Kare Özdeşliği',
    options: ['(9x + 1)²', '(3x − 1)²', '(3x + 1)²'],
    correctIndex: 2,
    explanation: '(3x)² + 2·(3x)·1 + 1² = (3x + 1)².',
  },
];

interface AlgQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ALG_QUIZ: AlgQuizQ[] = [
  {
    id: 'ae-1',
    stem: '3x² − 5x + 7 cebirsel ifadesinin katsayılar toplamı kaçtır?',
    options: ['15', '5', '3', '−2'],
    correctIndex: 1,
    explanation:
      'Katsayılar: 3, −5 ve +7. Toplamları: 3 + (−5) + 7 = 5.',
  },
  {
    id: 'ae-2',
    stem: '(2x − 3)² ifadesinin özdeşi aşağıdakilerden hangisidir?',
    options: [
      '4x² − 9',
      '4x² − 6x + 9',
      '4x² − 12x + 9',
      '2x² − 12x + 9',
    ],
    correctIndex: 2,
    explanation:
      '(2x)² − 2·(2x)·3 + 3² = 4x² − 12x + 9.',
  },
  {
    id: 'ae-3',
    stem: '105² − 95² işleminin sonucu özdeşlik kullanılarak kaç bulunur?',
    options: ['100', '1000', '2000', '2500'],
    correctIndex: 2,
    explanation:
      'İki kare farkı: (105 − 95)(105 + 95) = 10 × 200 = 2000.',
  },
  {
    id: 'ae-4',
    stem: '4x² − 25 ifadesinin çarpanlarına ayrılmış biçimi hangisidir?',
    options: [
      '(2x − 5)(2x + 5)',
      '(4x − 5)(x + 5)',
      '(2x − 5)²',
      '(2x + 5)²',
    ],
    correctIndex: 0,
    explanation:
      '4x² − 25 = (2x)² − 5² = (2x − 5)(2x + 5).',
  },
  {
    id: 'ae-5',
    stem: 'a² + b² = 29 ve a · b = 10 olduğuna göre (a + b)² ifadesinin değeri kaçtır?',
    options: ['39', '45', '49', '59'],
    correctIndex: 2,
    explanation:
      '(a + b)² = a² + 2ab + b² = 29 + 2(10) = 29 + 20 = 49.',
  },
  {
    id: 'ae-6',
    stem: '6x² − 24 cebirsel ifadesinin çarpanlarına ayrılmış en sade biçimi hangisidir?',
    options: [
      '6(x − 4)(x + 4)',
      '6(x − 2)(x + 2)',
      '3(2x − 4)(x + 2)',
      '6(x − 2)²',
    ],
    correctIndex: 1,
    explanation:
      'Önce 6 ortak parantezine al: 6(x² − 4). Sonra iki kare farkı uygula: 6(x − 2)(x + 2).',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function AlgebraicExpressionsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AlgebraicExpressionsPageProps) {
  const [mode, setMode] = useState<IdentityMode>('sum-sq');
  const [aVal, setAVal] = useState(6);
  const [bVal, setBVal] = useState(3);

  const [exprIdx, setExprIdx] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-5');
  const activeExpr = EXPRESSIONS[exprIdx];

  // Ensure a > b in difference models for clean positive geometry
  const safeA = mode === 'sum-sq' ? aVal : Math.max(aVal, bVal + 1);
  const safeB = Math.min(bVal, safeA - 1);

  const geo = useMemo(() => {
    const size = 216;
    if (mode === 'sum-sq') {
      const total = safeA + safeB;
      const aPx = (safeA / total) * size;
      const bPx = size - aPx;
      return {
        aPx,
        bPx,
        size,
        lhs: (safeA + safeB) * (safeA + safeB),
        parts: [
          { label: 'a²', val: safeA * safeA, color: '#0F2D59' },
          { label: 'ab', val: safeA * safeB, color: '#2563EB' },
          { label: 'ab', val: safeA * safeB, color: '#047857' },
          { label: 'b²', val: safeB * safeB, color: '#B45309' },
        ],
        formulaText: `(a + b)² = a² + 2ab + b²`,
        numericText: `(${safeA} + ${safeB})² = ${safeA * safeA} + 2·${safeA}·${safeB} + ${safeB * safeB} = ${(safeA + safeB) ** 2}`,
      };
    }

    if (mode === 'diff-sq') {
      const inner = safeA - safeB;
      const innerPx = (inner / safeA) * size;
      const bPx = size - innerPx;
      return {
        aPx: innerPx,
        bPx,
        size,
        lhs: inner * inner,
        parts: [
          { label: 'a²', val: safeA * safeA, color: '#CBD5E1' },
          { label: '−2ab', val: -2 * safeA * safeB, color: '#EF4444' },
          { label: '+b²', val: safeB * safeB, color: '#B45309' },
        ],
        formulaText: `(a − b)² = a² − 2ab + b²`,
        numericText: `(${safeA} − ${safeB})² = ${safeA * safeA} − 2·${safeA}·${safeB} + ${safeB * safeB} = ${inner * inner}`,
      };
    }

    // diff-squares
    const bPx = (safeB / safeA) * size;
    const remPx = size - bPx;
    return {
      aPx: remPx,
      bPx,
      size,
      lhs: safeA * safeA - safeB * safeB,
      parts: [
        { label: 'a²', val: safeA * safeA, color: '#0F2D59' },
        { label: '−b²', val: -(safeB * safeB), color: '#E2E8F0' },
      ],
      formulaText: `a² − b² = (a − b)(a + b)`,
      numericText: `${safeA}² − ${safeB}² = (${safeA} − ${safeB})(${safeA} + ${safeB}) = ${safeA - safeB} × ${safeA + safeB} = ${safeA * safeA - safeB * safeB}`,
    };
  }, [mode, safeA, safeB]);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = FACTOR_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = ALG_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = ALG_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Cebirsel İfadeler ve Özdeşlikler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 5. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Cebirsel İfadeler ve Özdeşlikler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Terim, katsayı ve sabit terim analizini; tam kare ile iki kare farkı
            özdeşliklerinin geometrik alan modellerini ve çarpanlara ayırma adımlarını
            canlı olarak keşfet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-5')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Özdeşlik</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            a² − b² = (a−b)(a+b)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            60 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Geometric Identity Area Model */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Geometrik Özdeşlik Alan Modeli
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">a</span> ve{' '}
              <span className="font-mono font-medium text-slate-800 dark:text-slate-200">b</span> kenar
              uzunluklarını kaydırarak alan eşitliğini canlı olarak doğrula.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Özdeşlik seçimi"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'sum-sq', label: '(a + b)²' },
                { id: 'diff-sq', label: '(a − b)²' },
                { id: 'diff-squares', label: 'a² − b²' },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* SVG Area Diagram */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 264 264"
                className="h-60 w-60"
                role="img"
                aria-label={`${geo.formulaText} geometrik alan modeli`}
              >
                {mode === 'sum-sq' && (
                  <g transform="translate(28, 28)">
                    {/* a^2 */}
                    <rect
                      x="0"
                      y="0"
                      width={geo.aPx}
                      height={geo.aPx}
                      fill="#0F2D59"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={geo.aPx / 2}
                      y={geo.aPx / 2 + 5}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a² = {safeA * safeA}
                    </text>

                    {/* top-right ab */}
                    <rect
                      x={geo.aPx}
                      y="0"
                      width={geo.bPx}
                      height={geo.aPx}
                      fill="#2563EB"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.aPx / 2 + 5}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      ab={safeA * safeB}
                    </text>

                    {/* bottom-left ab */}
                    <rect
                      x="0"
                      y={geo.aPx}
                      width={geo.aPx}
                      height={geo.bPx}
                      fill="#047857"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={geo.aPx / 2}
                      y={geo.aPx + geo.bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      ab={safeA * safeB}
                    </text>

                    {/* bottom-right b^2 */}
                    <rect
                      x={geo.aPx}
                      y={geo.aPx}
                      width={geo.bPx}
                      height={geo.bPx}
                      fill="#B45309"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.aPx + geo.bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {safeB * safeB}
                    </text>

                    {/* Top dimension labels */}
                    <text
                      x={geo.aPx / 2}
                      y="-10"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a={safeA}
                    </text>
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y="-10"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#B45309"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      b={safeB}
                    </text>
                    {/* Left dimension labels */}
                    <text
                      x="-14"
                      y={geo.aPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {safeA}
                    </text>
                    <text
                      x="-14"
                      y={geo.aPx + geo.bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#B45309"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {safeB}
                    </text>
                  </g>
                )}

                {mode === 'diff-sq' && (
                  <g transform="translate(28, 28)">
                    {/* Full outer a^2 */}
                    <rect
                      x="0"
                      y="0"
                      width={geo.size}
                      height={geo.size}
                      fill="#FEE2E2"
                      stroke="#94A3B8"
                      strokeWidth="2"
                    />
                    {/* Inner (a-b)^2 */}
                    <rect
                      x="0"
                      y="0"
                      width={geo.aPx}
                      height={geo.aPx}
                      fill="#0F2D59"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={geo.aPx / 2}
                      y={geo.aPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      (a−b)²={geo.lhs}
                    </text>
                    {/* Removed overlap b^2 */}
                    <rect
                      x={geo.aPx}
                      y={geo.aPx}
                      width={geo.bPx}
                      height={geo.bPx}
                      fill="#FDE68A"
                      stroke="#B45309"
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                    />
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.aPx + geo.bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#78350F"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      +b²
                    </text>

                    <text
                      x={geo.size / 2}
                      y="-10"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a = {safeA}
                    </text>
                    <text
                      x={geo.aPx / 2}
                      y={geo.size + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0F2D59"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a−b={safeA - safeB}
                    </text>
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.size + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#B45309"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      b={safeB}
                    </text>
                  </g>
                )}

                {mode === 'diff-squares' && (
                  <g transform="translate(28, 28)">
                    {/* Full a^2 */}
                    <rect
                      x="0"
                      y="0"
                      width={geo.size}
                      height={geo.size}
                      fill="#0F2D59"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    {/* Cutout b^2 corner */}
                    <rect
                      x={geo.aPx}
                      y={geo.aPx}
                      width={geo.bPx}
                      height={geo.bPx}
                      fill="#F8FAFC"
                      stroke="#B45309"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                    />
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.aPx + geo.bPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#B45309"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      b²={safeB * safeB}
                    </text>
                    <text
                      x={geo.aPx / 2}
                      y={geo.aPx / 2 + 4}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Alan={geo.lhs}
                    </text>
                    <text
                      x={geo.size / 2}
                      y="-10"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a = {safeA}
                    </text>
                    <text
                      x={geo.aPx / 2}
                      y={geo.size + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0F2D59"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      a−b={safeA - safeB}
                    </text>
                    <text
                      x={geo.aPx + geo.bPx / 2}
                      y={geo.size + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#B45309"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      b={safeB}
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right: Sliders & Formula Verification */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="alg-a">a değeri</label>
                    <span className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {safeA}
                    </span>
                  </div>
                  <input
                    id="alg-a"
                    type="range"
                    min={3}
                    max={9}
                    value={safeA}
                    onChange={(e) => setAVal(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59]"
                  />
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                    <label htmlFor="alg-b">b değeri</label>
                    <span className="font-mono text-sm font-bold text-amber-800 tabular-nums dark:text-amber-300">
                      {safeB}
                    </span>
                  </div>
                  <input
                    id="alg-b"
                    type="range"
                    min={1}
                    max={mode === 'sum-sq' ? 6 : Math.max(1, safeA - 1)}
                    value={safeB}
                    onChange={(e) => setBVal(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-700"
                  />
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Özdeşlik Doğrulaması
                </p>
                <p className="mt-1.5 font-mono text-xl font-bold text-[#0F2D59] sm:text-2xl dark:text-amber-400">
                  {geo.formulaText}
                </p>
                <p className="mt-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 font-mono text-sm font-medium text-slate-900 tabular-nums dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                  {geo.numericText}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {mode === 'sum-sq'
                    ? 'Büyük karenin kenarı (a + b)’dir. İçindeki dört bölge toplandığında a² + ab + ab + b² = a² + 2ab + b² elde edilir.'
                    : mode === 'diff-sq'
                      ? 'a² karesinden kenarlarda kalan iki ab şeridi çıkarılırken köşedeki b² iki kez çıkarıldığı için bir kez geri eklenir (+b²).'
                      : 'a² karesinin köşesinden b² karesi kesildiğinde kalan şeklin alanı daima (a − b)(a + b) çarpımına eşittir.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Expression Breakdown */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Cebirsel İfade Parçalayıcı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir ifade seçerek terim, değişken, katsayılar toplamı ve sabit terimini
              işaretleriyle incele.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXPRESSIONS.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setExprIdx(idx)}
                className={`h-8 rounded-md border px-3 font-mono text-xs font-semibold transition-colors ${
                  idx === exprIdx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {ex.expr}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Terimler ({activeExpr.terms.length})</p>
              <p className="mt-1.5 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                {activeExpr.terms.join(' , ')}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Değişken(ler)</p>
              <p className="mt-1.5 font-mono text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                {activeExpr.variables}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Katsayılar Toplamı</p>
              <p className="mt-1.5 font-mono text-sm font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                {activeExpr.coefSum}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Sabit Terim</p>
              <p className="mt-1.5 font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {activeExpr.constant}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <strong className="text-slate-900 dark:text-slate-100">Dikkat: </strong>
            {activeExpr.trapNote}
          </p>
        </div>
      </section>

      {/* SECTION 3: Quick Factoring Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Özdeşlik ve Çarpanlara Ayırma Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her cebirsel ifadenin özdeşini seçerek anında doğrula.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{FACTOR_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {FACTOR_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {item.rule}
                  </p>
                  <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
                    {item.prompt}
                  </p>
                </div>

                <div className="mt-3 space-y-1.5">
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
                        className={`flex h-9 w-full items-center justify-between rounded-md border px-3 font-mono text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && correctOpt && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                        )}
                        {answered && selected && !correctOpt && (
                          <XCircle className="h-3.5 w-3.5 text-red-700 dark:text-red-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    <strong>{isCorrect ? 'Doğru: ' : 'Çözüm: '}</strong>
                    {item.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Critical LGS Tips */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS’de Sık Yapılan Hatalar ve Pratik Yollar
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-red-700 dark:text-red-400">
              Dikkat · Ortadaki Terim
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              (a + b)² ≠ a² + b²
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tam kare açılımında birinci ve ikinci terimin çarpımının iki katı olan{' '}
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">2ab</span> asla
              unutulmamalıdır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Hızlı Hesap · Zihinden
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              İki Kare Farkını Kullan
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              103² − 97² gibi büyük kareleri tek tek açma: (103−97)(103+97) = 6 × 200 =
              1200.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Strateji · İlk Adım
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Önce Ortak Çarpanı Al
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              3x² − 12 gibi ifadelerde önce ortak çarpan parantezine al (3(x² − 4)),
              ardından iki kare farkını uygula: 3(x−2)(x+2).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Cebirsel İfadeler ve Özdeşlikler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{ALG_QUIZ.length} yanıtlandı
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
          {ALG_QUIZ.map((question, qIdx) => {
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

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'data-analysis' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Veri Analizi
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'identities' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Özdeşlikler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
