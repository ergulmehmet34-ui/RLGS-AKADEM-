import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  PlusCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ExponentsAddSubPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

function toSup(num: number): string {
  return String(num)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function fmtTerm(coeff: number, base: number, exp: number): string {
  if (coeff === 1) return `${base}${toSup(exp)}`;
  if (coeff === -1) return `−${base}${toSup(exp)}`;
  return `${coeff}·${base}${toSup(exp)}`;
}

// Check if |k| is an exact power of base (e.g. 8 = 2^3, 9 = 3^2)
function exactPowerOf(k: number, base: number): number | null {
  if (base < 2 || k <= 1) return null;
  let val = k;
  let count = 0;
  while (val > 1) {
    if (val % base !== 0) return null;
    val /= base;
    count += 1;
  }
  return count;
}

interface PresetSpec {
  id: string;
  label: string;
  base: number;
  c1: number;
  e1: number;
  op: '+' | '-';
  c2: number;
  e2: number;
}

const PRESETS: PresetSpec[] = [
  { id: 'pr-1', label: '2⁵ + 2⁵', base: 2, c1: 1, e1: 5, op: '+', c2: 1, e2: 5 },
  { id: 'pr-2', label: '5·2⁴ + 3·2⁴', base: 2, c1: 5, e1: 4, op: '+', c2: 3, e2: 4 },
  { id: 'pr-3', label: '2⁶ − 2⁴', base: 2, c1: 1, e1: 6, op: '-', c2: 1, e2: 4 },
  { id: 'pr-4', label: '3⁵ + 3³', base: 3, c1: 1, e1: 5, op: '+', c2: 1, e2: 3 },
  { id: 'pr-5', label: '2·3⁴ + 3⁴', base: 3, c1: 2, e1: 4, op: '+', c2: 1, e2: 4 },
  { id: 'pr-6', label: '4·10⁵ − 10⁴', base: 10, c1: 4, e1: 5, op: '-', c2: 1, e2: 4 },
];

interface TrapItem {
  id: string;
  statement: string;
  isTrue: boolean;
  reason: string;
}

const TRAP_ITEMS: TrapItem[] = [
  {
    id: 'tr-1',
    statement: '2³ + 2³ = 2⁶',
    isTrue: false,
    reason:
      'Yanlış! Üsler yalnızca çarpma işleminde toplanır. Doğrusu: 2³ + 2³ = 2·2³ = 2⁴ = 16.',
  },
  {
    id: 'tr-2',
    statement: '3·2⁴ + 5·2⁴ = 8·2⁴',
    isTrue: true,
    reason:
      'Doğru! Ortak parantezde (3 + 5)·2⁴ = 8·2⁴ bulunur (hatta 8 = 2³ olduğundan 2⁷’ye eşittir).',
  },
  {
    id: 'tr-3',
    statement: '2⁵ + 2⁵ = 2⁶',
    isTrue: true,
    reason:
      'Doğru! İki tane 2⁵’in toplamı 2·2⁵ = 2¹·2⁵ = 2⁶’dır.',
  },
  {
    id: 'tr-4',
    statement: '5⁴ − 5³ = 5¹',
    isTrue: false,
    reason:
      'Yanlış! Çıkarmada üsler çıkarılmaz. Doğrusu: 5³·(5 − 1) = 4·5³ = 500.',
  },
  {
    id: 'tr-5',
    statement: '3·5² − 5² = 2·5²',
    isTrue: true,
    reason:
      'Doğru! Gizli katsayı 1’dir: (3 − 1)·5² = 2·5² = 50.',
  },
  {
    id: 'tr-6',
    statement: '4·3² + 5·3² = 3⁴',
    isTrue: true,
    reason:
      'Doğru! (4 + 5)·3² = 9·3² = 3²·3² = 3⁴ = 81.',
  },
];

interface WorkedExample {
  id: string;
  tag: string;
  question: string;
  steps: string[];
  answer: string;
}

const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'as-ex-1',
    tag: 'Tekrarlı Toplama',
    question: '2⁷ + 2⁷ + 2⁷ + 2⁷ toplamını tek bir üslü ifade olarak yazınız.',
    steps: [
      'Aynı terimden 4 tane toplandığı için çarpma olarak yazalım: 4 · 2⁷.',
      '4 sayısını 2’nin kuvveti olarak yazalım: 4 = 2².',
      'Çarpmada tabanlar aynıysa üsler toplanır: 2² · 2⁷ = 2⁹.',
    ],
    answer: '2⁹',
  },
  {
    id: 'as-ex-2',
    tag: 'Küçük Üsse Parçalama',
    question: '2¹⁰ − 2⁸ işleminin sonucunu ortak çarpan paranteziyle bulunuz.',
    steps: [
      'Küçük üs 8’dir; büyük terimi 2¹⁰ = 2² · 2⁸ şeklinde parçalayalım.',
      'Ortak 2⁸ parantezine alalım: 2⁸ · (2² − 1) = 2⁸ · (4 − 1).',
    ],
    answer: '3 · 2⁸',
  },
  {
    id: 'as-ex-3',
    tag: 'Katsayı + Üs Sadeleştirme',
    question: '5 · 3⁶ + 4 · 3⁶ işlemini tek bir üslü ifade olarak yazınız.',
    steps: [
      'Taban ve üsler aynı olduğundan katsayıları toplayalım: (5 + 4) · 3⁶ = 9 · 3⁶.',
      '9 = 3² olduğundan 3² · 3⁶ = 3⁸ elde edilir.',
    ],
    answer: '3⁸',
  },
  {
    id: 'as-ex-4',
    tag: 'Kesirli İfade (LGS Klasiği)',
    question: '(2⁹ + 2⁸) / (2⁷ + 2⁶) işleminin sonucu kaçtır?',
    steps: [
      'Payı 2⁸ parantezine alalım: 2⁸ · (2 + 1) = 3 · 2⁸.',
      'Paydayı 2⁶ parantezine alalım: 2⁶ · (2 + 1) = 3 · 2⁶.',
      'Ortak 3’ler sadeleşir: 2⁸ / 2⁶ = 2⁸⁻⁶ = 2² = 4.',
    ],
    answer: '4',
  },
];

interface MiniQuizQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const MINI_QUIZ: MiniQuizQuestion[] = [
  {
    id: 'as-q1',
    stem: '3⁵ + 3⁵ + 3⁵ toplamı aşağıdakilerden hangisine eşittir?',
    options: ['3⁶', '3¹⁵', '9⁵', '9¹⁵'],
    correctIndex: 0,
    explanation:
      'Üç tane 3⁵’in toplamı 3 · 3⁵ = 3¹ · 3⁵ = 3⁶ eder.',
  },
  {
    id: 'as-q2',
    stem: '7 · 2⁴ − 3 · 2⁴ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['2⁵', '2⁶', '4⁴', '2⁸'],
    correctIndex: 1,
    explanation:
      '(7 − 3) · 2⁴ = 4 · 2⁴ = 2² · 2⁴ = 2⁶ = 64 bulunur.',
  },
  {
    id: 'as-q3',
    stem: '2⁸ + 2⁷ ifadesi aşağıdakilerden hangisine eşittir?',
    options: ['2¹⁵', '3 · 2⁷', '3 · 2⁸', '4 · 2⁷'],
    correctIndex: 1,
    explanation:
      '2⁸ = 2 · 2⁷ yazılır: 2 · 2⁷ + 1 · 2⁷ = (2 + 1) · 2⁷ = 3 · 2⁷.',
  },
  {
    id: 'as-q4',
    stem: '5⁶ − 5⁵ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['5¹', '4 · 5⁵', '4 · 5⁶', '5 · 5⁴'],
    correctIndex: 1,
    explanation:
      '5⁶ = 5 · 5⁵ olduğundan 5 · 5⁵ − 1 · 5⁵ = (5 − 1) · 5⁵ = 4 · 5⁵.',
  },
  {
    id: 'as-q5',
    stem: '(3⁸ + 3⁷) / (3⁶ + 3⁵) işleminin sonucu kaçtır?',
    options: ['3', '6', '9', '27'],
    correctIndex: 2,
    explanation:
      'Pay = 3⁷·(3 + 1), payda = 3⁵·(3 + 1). Parantezler sadeleşince 3⁷ / 3⁵ = 3² = 9 kalır.',
  },
  {
    id: 'as-q6',
    stem: '2⁶ + 2⁶ + 2⁶ + 2⁶ = 2ˣ eşitliğini sağlayan x kaçtır?',
    options: ['6', '7', '8', '24'],
    correctIndex: 2,
    explanation:
      '4 · 2⁶ = 2² · 2⁶ = 2⁸ olduğundan x = 8 bulunur.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function ExponentsAddSubPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ExponentsAddSubPageProps) {
  const [base, setBase] = useState<number>(2);
  const [c1, setC1] = useState<number>(1);
  const [e1, setE1] = useState<number>(6);
  const [op, setOp] = useState<'+' | '-'>('-');
  const [c2, setC2] = useState<number>(1);
  const [e2, setE2] = useState<number>(4);

  const [trapAnswers, setTrapAnswers] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-2');

  const computed = useMemo(() => {
    const sign = op === '+' ? 1 : -1;
    const minE = Math.min(e1, e2);
    const diff1 = e1 - minE;
    const diff2 = e2 - minE;
    const factor1 = c1 * Math.pow(base, diff1);
    const factor2 = c2 * Math.pow(base, diff2);
    const combinedCoeff = factor1 + sign * factor2;

    const absCoeff = Math.abs(combinedCoeff);
    const extraExp = exactPowerOf(absCoeff, base);
    const simplifiedPowerText =
      extraExp !== null
        ? `${combinedCoeff < 0 ? '−' : ''}${base}${toSup(minE + extraExp)}`
        : null;

    const exactVal = combinedCoeff * Math.pow(base, minE);
    const exactValStr =
      Math.abs(exactVal) <= 1e12 ? exactVal.toLocaleString('tr-TR') : null;

    const steps: string[] = [];
    if (e1 === e2) {
      steps.push(
        `Üsler aynı (${minE}) olduğu için doğrudan ${base}${toSup(minE)} ortak parantezine alınır.`
      );
      steps.push(
        `(${c1} ${op === '+' ? '+' : '−'} ${c2}) · ${base}${toSup(minE)} = ${combinedCoeff} · ${base}${toSup(minE)}`
      );
    } else {
      const part1 =
        diff1 > 0
          ? `${c1 === 1 ? '' : `${c1}·`}${base}${toSup(diff1)}·${base}${toSup(minE)}`
          : fmtTerm(c1, base, minE);
      const part2 =
        diff2 > 0
          ? `${c2 === 1 ? '' : `${c2}·`}${base}${toSup(diff2)}·${base}${toSup(minE)}`
          : fmtTerm(c2, base, minE);
      steps.push(`Küçük üsse (${minE}) eşitleyelim: ${part1} ${op === '+' ? '+' : '−'} ${part2}`);
      steps.push(
        `Ortak ${base}${toSup(minE)} parantezine alalım: (${factor1} ${op === '+' ? '+' : '−'} ${factor2}) · ${base}${toSup(minE)}`
      );
      steps.push(`Parantez içini hesaplayalım: ${combinedCoeff} · ${base}${toSup(minE)}`);
    }

    if (simplifiedPowerText) {
      steps.push(
        `${absCoeff} = ${base}${toSup(extraExp!)} olduğundan tek üslü ifade: ${simplifiedPowerText}`
      );
    }

    return {
      minE,
      combinedCoeff,
      simplifiedPowerText,
      exactValStr,
      steps,
    };
  }, [base, c1, e1, op, c2, e2]);

  const applyPreset = (p: PresetSpec) => {
    setBase(p.base);
    setC1(p.c1);
    setE1(p.e1);
    setOp(p.op);
    setC2(p.c2);
    setE2(p.e2);
  };

  const trapCorrect = TRAP_ITEMS.filter((t) => trapAnswers[t.id] === t.isTrue).length;
  const trapCount = Object.keys(trapAnswers).length;

  const quizCorrect = MINI_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizCount = Object.keys(quizAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Sayfa yolu"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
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
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-2' })
          }
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Üslü İfadeler
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 dark:text-slate-200">Üslü Sayılarda Toplama ve Çıkarma</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 2. Ünite · Üslü İfadeler
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Üslü Sayılarda Toplama ve Çıkarma
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Ortak çarpan parantezi, küçük üsse parçalama ve tekrarlı toplama kısa
              yollarını canlı işlem laboratuvarında dene; en sık yapılan üs toplama
              hatalarını geride bırak.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleUnitComplete('mat-2')}
                className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${
                  isUnitCompleted
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {isUnitCompleted ? 'Ünite Tamamlandı' : 'Üniteyi Tamamla'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'exponents' })}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                Üslü İfadeler Laboratuvarı
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:max-w-xs lg:w-72 lg:shrink-0 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Canlı Sonuç</p>
            <p className="mt-1 font-mono text-base font-bold text-slate-700 dark:text-slate-300">
              {fmtTerm(c1, base, e1)} {op === '+' ? '+' : '−'} {fmtTerm(c2, base, e2)}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] dark:text-amber-400">
              = {computed.combinedCoeff === 0
                ? '0'
                : `${computed.combinedCoeff} · ${base}${toSup(computed.minE)}`}
            </p>
            {computed.simplifiedPowerText && (
              <p className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                = {computed.simplifiedPowerText}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* 4 Core Rules */}
      <section className="mt-8" aria-labelledby="as-rules-heading">
        <h2
          id="as-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Temel Kurallar ve Kritik Uyarı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Aynı Taban & Aynı Üs</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tabanlar ve üsler aynıysa katsayılar toplanır/çıkarılır, üs{' '}
              <strong>aynen kalır</strong>:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">3·2⁵ + 4·2⁵ = 7·2⁵</span>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">2. Tekrarlı Toplama</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Aynı terimden <em>k</em> tane toplanıyorsa çarpma yaz:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">
                2⁵ + 2⁵ = 2·2⁵ = 2⁶
              </span>
              .
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">3. Küçük Üsse Parçala</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Üsler farklıysa büyük üslü terimi küçük üsse göre ayır:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">
                2⁷ + 2⁵ = 2⁵(2² + 1) = 5·2⁵
              </span>
              .
            </p>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/40 p-5 dark:border-red-800/70">
            <p className="text-xs font-semibold text-red-700 dark:text-red-400">4. En Büyük Tuzak!</p>
            <p className="mt-2 text-sm leading-relaxed text-red-900 dark:text-red-200">
              Toplama ve çıkarmada üsler <strong>toplanmaz ve çıkarılmaz</strong>:{' '}
              <span className="font-mono text-xs font-bold">2³ + 2³ ≠ 2⁶</span>,{' '}
              <span className="font-mono text-xs font-bold">5⁴ − 5³ ≠ 5¹</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Common-Factor Lab */}
      <section className="mt-10" aria-labelledby="as-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Etkileşimli Laboratuvar
            </p>
            <h2
              id="as-lab-heading"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              Ortak Parantez ve Küçük Üsse Parçalama Çözücü
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Katsayıları, tabanı ve üsleri değiştir; adım adım sadeleştirme sürecini
              izle.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı örnek:</span>
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-semibold text-slate-800 hover:border-[#0F2D59] hover:bg-blue-50 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-6">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Taban
              <select
                value={base}
                onChange={(e) => setBase(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-2 font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {[2, 3, 5, 7, 10].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              1. Katsayı
              <input
                type="number"
                min={1}
                max={9}
                value={c1}
                onChange={(e) =>
                  setC1(Math.min(9, Math.max(1, Number(e.target.value) || 1)))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              1. Üs
              <input
                type="number"
                min={0}
                max={8}
                value={e1}
                onChange={(e) =>
                  setE1(Math.min(8, Math.max(0, Number(e.target.value) || 0)))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-[#0F2D59] dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
              />
            </label>

            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              İşlem
              <select
                value={op}
                onChange={(e) => setOp(e.target.value as '+' | '-')}
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-2 text-center font-mono text-base font-bold text-[#0F2D59] dark:border-slate-700 dark:bg-slate-950 dark:text-amber-400"
              >
                <option value="+">+</option>
                <option value="-">−</option>
              </select>
            </label>

            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              2. Katsayı
              <input
                type="number"
                min={1}
                max={9}
                value={c2}
                onChange={(e) =>
                  setC2(Math.min(9, Math.max(1, Number(e.target.value) || 1)))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>

            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              2. Üs
              <input
                type="number"
                min={0}
                max={8}
                value={e2}
                onChange={(e) =>
                  setE2(Math.min(8, Math.max(0, Number(e.target.value) || 0)))
                }
                className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-400"
              />
            </label>
          </div>

          {/* Step-by-step display */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Adım Adım Çözüm</p>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 list-decimal list-inside dark:text-slate-300">
                {computed.steps.map((s, idx) => (
                  <li key={idx} className="font-mono text-xs sm:text-sm">
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 lg:col-span-5 dark:border-emerald-800/70">
              <div>
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Nihai Sonuç</p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-950 dark:text-emerald-100">
                  {computed.combinedCoeff === 0
                    ? '0'
                    : `${computed.combinedCoeff} · ${base}${toSup(computed.minE)}`}
                </p>
                {computed.simplifiedPowerText && (
                  <p className="mt-1 font-mono text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                    Tek üslü hâli: {computed.simplifiedPowerText}
                  </p>
                )}
              </div>
              {computed.exactValStr && (
                <p className="border-t border-emerald-200 pt-2.5 text-xs text-emerald-900 tabular-nums dark:border-emerald-800/70 dark:text-emerald-200">
                  Sayısal değeri: <strong>{computed.exactValStr}</strong>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Trap Detector */}
      <section className="mt-10" aria-labelledby="trap-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Tuzak Dedektörü
              </p>
              <h2
                id="trap-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Doğru mu, Yanlış mı?
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                Doğru: {trapCorrect} / {TRAP_ITEMS.length}
              </span>
              {trapCount > 0 && (
                <button
                  type="button"
                  onClick={() => setTrapAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TRAP_ITEMS.map((item) => {
              const chosen = trapAnswers[item.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === item.isTrue;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 ${
                    !isAnswered
                      ? 'border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950'
                      : isCorrect
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70'
                        : 'border-red-300 bg-red-50/70 dark:border-red-700/70'
                  }`}
                >
                  <p className="text-center font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.statement}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setTrapAnswers((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${
                        isAnswered && item.isTrue
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : isAnswered && chosen === true && !item.isTrue
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Doğru
                    </button>
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setTrapAnswers((prev) => ({ ...prev, [item.id]: false }))
                      }
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${
                        isAnswered && !item.isTrue
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : isAnswered && chosen === false && item.isTrue
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-red-600 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Yanlış
                    </button>
                  </div>
                  {isAnswered && (
                    <p className="mt-2.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.reason}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="as-examples-heading">
        <h2
          id="as-examples-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Çözümlü LGS Tarzı Örnekler
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {WORKED_EXAMPLES.map((ex, idx) => (
            <article
              key={ex.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                Örnek {idx + 1} · {ex.tag}
              </span>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {ex.question}
              </p>
              <ol className="mt-3 flex-1 space-y-1.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600 list-decimal list-inside dark:border-slate-800 dark:text-slate-400">
                {ex.steps.map((s, sIdx) => (
                  <li key={sIdx}>{s}</li>
                ))}
              </ol>
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 font-mono text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Cevap: {ex.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Mini Quiz */}
      <section className="mt-10" aria-labelledby="as-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="as-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek üslü sayılarda toplama ve çıkarma bilginizi ölçün.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
              Doğru: {quizCorrect} / {MINI_QUIZ.length}
            </span>
            {quizCount > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {MINI_QUIZ.map((q, qIdx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  <span className="mr-2 text-[#0F2D59] tabular-nums dark:text-amber-400">{qIdx + 1}.</span>
                  {q.stem}
                </p>

                <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === q.correctIndex;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected && !correctOpt) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span className="font-mono">{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-2' })
          }
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Üslü İfadeler Ünitesi
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'powers-of-ten' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            10’un Kuvvetleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exponents' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Üslü İfadeler Laboratuvarı
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
