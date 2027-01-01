import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SquareRootsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function simplifyRadical(n: number): { coef: number; radicand: number } {
  const value = Math.max(0, Math.floor(Math.abs(n)));
  if (value === 0) return { coef: 0, radicand: 1 };
  let coef = 1;
  let radicand = value;
  for (let d = 2; d * d <= radicand; d += 1) {
    while (radicand % (d * d) === 0) {
      radicand /= d * d;
      coef *= d;
    }
  }
  return { coef, radicand };
}

function formatRadical(coef: number, radicand: number): string {
  if (coef === 0) return '0';
  if (radicand === 1) return coef.toLocaleString('tr-TR');
  const absCoef = Math.abs(coef);
  const sign = coef < 0 ? '−' : '';
  const coefText = absCoef === 1 ? '' : absCoef.toLocaleString('tr-TR');
  return `${sign}${coefText}√${radicand.toLocaleString('tr-TR')}`;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatDecimalTr(val: number, digits = 2): string {
  if (!Number.isFinite(val)) return '—';
  return val
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

const ROOT_PRESETS = [12, 48, 50, 72, 98, 108, 128, 144, 200];

const PERFECT_SQUARES = Array.from({ length: 20 }, (_, i) => {
  const base = i + 1;
  return { base, square: base * base };
});

type OpType = 'add' | 'sub' | 'mul' | 'div';

const OP_PRESETS: {
  label: string;
  op: OpType;
  k1: number;
  m1: number;
  k2: number;
  m2: number;
}[] = [
  { label: '√72 + √18', op: 'add', k1: 1, m1: 72, k2: 1, m2: 18 },
  { label: '√50 − √8', op: 'sub', k1: 1, m1: 50, k2: 1, m2: 8 },
  { label: '2√6 × 3√3', op: 'mul', k1: 2, m1: 6, k2: 3, m2: 3 },
  { label: '√48 ÷ √3', op: 'div', k1: 1, m1: 48, k2: 1, m2: 3 },
  { label: '√12 + √27', op: 'add', k1: 1, m1: 12, k2: 1, m2: 27 },
  { label: '√9 + √16', op: 'add', k1: 1, m1: 9, k2: 1, m2: 16 },
];

interface NumberClassItem {
  id: string;
  expression: string;
  isRational: boolean;
  explanation: string;
}

const CLASSIFIER_ITEMS: NumberClassItem[] = [
  {
    id: 'nc-1',
    expression: '√49',
    isRational: true,
    explanation: '49 tam kare sayıdır; √49 = 7 = 7/1 olarak yazılabildiği için rasyoneldir.',
  },
  {
    id: 'nc-2',
    expression: '√12',
    isRational: false,
    explanation: '√12 = 2√3 biçimindedir; kök içindeki 3 dışarı tam çıkamadığı için irrasyoneldir.',
  },
  {
    id: 'nc-3',
    expression: '0,7̅ (0,777...)',
    isRational: true,
    explanation: 'Devirli ondalık sayılar a/b biçiminde (7/9) yazılabildiğinden rasyoneldir.',
  },
  {
    id: 'nc-4',
    expression: 'π (Pi sayısı)',
    isRational: false,
    explanation: 'Pi sayısının ondalık açılımı devretmeden sonsuza gider; irrasyoneldir.',
  },
  {
    id: 'nc-5',
    expression: '√1,44',
    isRational: true,
    explanation: '√1,44 = √(144/100) = 12/10 = 1,2 olduğundan rasyoneldir.',
  },
  {
    id: 'nc-6',
    expression: '√27 ÷ √3',
    isRational: true,
    explanation: '√27 ÷ √3 = √(27/3) = √9 = 3 elde edilir; sonuç bir tam sayı ve rasyoneldir.',
  },
];

interface SqrtQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const SQRT_QUIZ: SqrtQuestion[] = [
  {
    id: 'kq-1',
    stem: '√72 + √50 − √18 işleminin en sade sonucu aşağıdakilerden hangisidir?',
    options: ['6√2', '8√2', '10√2', '√104'],
    correctIndex: 1,
    explanation:
      '√72 = 6√2, √50 = 5√2 ve √18 = 3√2. Katsayılar: 6 + 5 − 3 = 8 → sonuç 8√2.',
  },
  {
    id: 'kq-2',
    stem: '√110 sayısı hangi iki ardışık doğal sayı arasındadır ve hangisine daha yakındır?',
    options: [
      '10 ile 11 arasında, 10’a daha yakın',
      '10 ile 11 arasında, 11’e daha yakın',
      '11 ile 12 arasında, 11’e daha yakın',
      '9 ile 10 arasında, 10’a daha yakın',
    ],
    correctIndex: 0,
    explanation:
      '10² = 100 ve 11² = 121 olduğundan 10 < √110 < 11. Uzaklıklar: 110 − 100 = 10 ve 121 − 110 = 11. Dolayısıyla 10’a daha yakındır.',
  },
  {
    id: 'kq-3',
    stem: '3√5 sayısının katsayısı kök içine alındığında aşağıdakilerden hangisi elde edilir?',
    options: ['√15', '√25', '√45', '√75'],
    correctIndex: 2,
    explanation:
      'Katsayı kök içine karesi alınarak girer: 3√5 = √(3² × 5) = √(9 × 5) = √45.',
  },
  {
    id: 'kq-4',
    stem: '√0,49 + √1,69 − √0,04 işleminin sonucu kaçtır?',
    options: ['1,4', '1,6', '1,8', '2,0'],
    correctIndex: 2,
    explanation:
      '√0,49 = 0,7; √1,69 = 1,3; √0,04 = 0,2. İşlem: 0,7 + 1,3 − 0,2 = 1,8.',
  },
  {
    id: 'kq-5',
    stem: '2√6 × 3√12 işleminin en sade sonucu aşağıdakilerden hangisidir?',
    options: ['18√2', '24√2', '36√2', '6√18'],
    correctIndex: 2,
    explanation:
      'Katsayılar ve kök içleri çarpılır: (2 × 3)√(6 × 12) = 6√72 = 6 × 6√2 = 36√2.',
  },
  {
    id: 'kq-6',
    stem: '√48 sayısını çarptığında bir doğal sayı elde edilen en küçük pozitif irrasyonel sayı hangisidir?',
    options: ['√2', '√3', '√6', '√12'],
    correctIndex: 1,
    explanation:
      '√48 = √(16 × 3) = 4√3. Kök içindeki ifade √3 olduğundan en küçük çarpan √3’tür: 4√3 × √3 = 12.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SquareRootsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SquareRootsPageProps) {
  const [nValue, setNValue] = useState(72);

  // Operations lab state
  const [op, setOp] = useState<OpType>('add');
  const [k1, setK1] = useState(1);
  const [m1, setM1] = useState(72);
  const [k2, setK2] = useState(1);
  const [m2, setM2] = useState(18);

  // Classifier state
  const [classAnswers, setClassAnswers] = useState<Record<string, boolean>>({});

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-3');

  const analysis = useMemo(() => {
    const safeN = Math.max(1, Math.min(400, Math.floor(nValue) || 1));
    const exactSqrt = Math.sqrt(safeN);
    const low = Math.floor(exactSqrt);
    const high = Math.ceil(exactSqrt);
    const isPerfectSquare = low * low === safeN;
    const { coef, radicand } = simplifyRadical(safeN);
    const distLow = safeN - low * low;
    const distHigh = high * high - safeN;
    const closerText = isPerfectSquare
      ? `${low} tam sayısına eşit`
      : distLow < distHigh
        ? `${low} sayısına daha yakın`
        : distHigh < distLow
          ? `${high} sayısına daha yakın`
          : `${low} ve ${high} sayılarına eşit uzaklıkta`;

    const fractionOnInterval = isPerfectSquare ? 0 : (exactSqrt - low) / (high - low);
    const squareFactor = coef * coef;

    return {
      safeN,
      exactSqrt,
      low,
      high,
      isPerfectSquare,
      coef,
      radicand,
      squareFactor,
      distLow,
      distHigh,
      closerText,
      fractionOnInterval,
      simplifiedText: formatRadical(coef, radicand),
      naturalMultiplier: isPerfectSquare ? '1 (zaten doğal sayı)' : `√${radicand}`,
      naturalResult: isPerfectSquare ? low : coef * radicand,
    };
  }, [nValue]);

  const opResult = useMemo(() => {
    const s1 = simplifyRadical(m1);
    const s2 = simplifyRadical(m2);
    const c1 = k1 * s1.coef;
    const r1 = s1.radicand;
    const c2 = k2 * s2.coef;
    const r2 = s2.radicand;

    const term1Raw = formatRadical(k1, m1);
    const term2Raw = formatRadical(k2, m2);
    const term1Simp = formatRadical(c1, r1);
    const term2Simp = formatRadical(c2, r2);

    const val1 = k1 * Math.sqrt(m1);
    const val2 = k2 * Math.sqrt(m2);

    const opSymbol =
      op === 'add' ? '+' : op === 'sub' ? '−' : op === 'mul' ? '×' : '÷';

    if (op === 'add' || op === 'sub') {
      if (r1 === r2) {
        const resCoef = op === 'add' ? c1 + c2 : c1 - c2;
        const resultText = formatRadical(resCoef, r1);
        const numeric = op === 'add' ? val1 + val2 : val1 - val2;
        return {
          opSymbol,
          term1Raw,
          term2Raw,
          term1Simp,
          term2Simp,
          combined: true,
          resultText,
          decimalText: formatDecimalTr(numeric, 3),
          stepText: `Kök içleri eşit (√${r1}): (${c1} ${opSymbol} ${c2})√${r1} = ${resultText}`,
          note: 'Kök içi aynı olduğunda katsayılar doğrudan toplanır veya çıkarılır.',
        };
      }
      if (r1 === 1 && r2 === 1) {
        const res = op === 'add' ? c1 + c2 : c1 - c2;
        return {
          opSymbol,
          term1Raw,
          term2Raw,
          term1Simp,
          term2Simp,
          combined: true,
          resultText: res.toLocaleString('tr-TR'),
          decimalText: formatDecimalTr(res, 2),
          stepText: `İki ifade de tam sayıya çıkar: ${c1} ${opSymbol} ${c2} = ${res}`,
          note: 'Tam kare sayılar kök dışına çıkınca normal tam sayı işlemi yapılır.',
        };
      }
      const numeric = op === 'add' ? val1 + val2 : val1 - val2;
      return {
        opSymbol,
        term1Raw,
        term2Raw,
        term1Simp,
        term2Simp,
        combined: false,
        resultText: `${term1Simp} ${opSymbol} ${term2Simp}`,
        decimalText: formatDecimalTr(numeric, 3),
        stepText: `Kök içleri farklı (${r1 === 1 ? 'tam sayı' : `√${r1}`} ve ${r2 === 1 ? 'tam sayı' : `√${r2}`}) → tek terimde toplanamaz.`,
        note: 'Uyarı: Kök içleri birbirinden farklıysa toplama veya çıkarma yapılmaz; en sade biçiminde bırakılır.',
      };
    }

    if (op === 'mul') {
      const prodRad = simplifyRadical(r1 * r2);
      const resCoef = c1 * c2 * prodRad.coef;
      const resultText = formatRadical(resCoef, prodRad.radicand);
      const numeric = val1 * val2;
      return {
        opSymbol,
        term1Raw,
        term2Raw,
        term1Simp,
        term2Simp,
        combined: true,
        resultText,
        decimalText: formatDecimalTr(numeric, 3),
        stepText: `(${c1} × ${c2})√(${r1} × ${r2}) = ${c1 * c2}√${r1 * r2} = ${resultText}`,
        note: 'Çarpmada katsayılar kendi arasında, kök içleri kendi arasında çarpılır ve sonuç sadeleştirilir.',
      };
    }

    // div
    if (c2 === 0 || m2 === 0) {
      return {
        opSymbol,
        term1Raw,
        term2Raw,
        term1Simp,
        term2Simp,
        combined: false,
        resultText: 'Tanımsız (0’a bölünemez)',
        decimalText: '—',
        stepText: 'Sıfıra bölme işlemi tanımsızdır.',
        note: 'Bölen ifade sıfırdan farklı olmalıdır.',
      };
    }

    // Rationalize: (c1 * sqrt(r1)) / (c2 * sqrt(r2)) = (c1 * sqrt(r1*r2)) / (c2 * r2)
    const numRad = simplifyRadical(r1 * r2);
    let numCoef = c1 * numRad.coef;
    let den = c2 * r2;
    const g = gcd(numCoef, den);
    numCoef /= g;
    den /= g;
    const radOut = numRad.radicand;
    const resultText =
      den === 1
        ? formatRadical(numCoef, radOut)
        : `${formatRadical(numCoef, radOut)} / ${den}`;
    const numeric = val1 / val2;
    return {
      opSymbol,
      term1Raw,
      term2Raw,
      term1Simp,
      term2Simp,
      combined: true,
      resultText,
      decimalText: formatDecimalTr(numeric, 3),
      stepText:
        r1 % r2 === 0
          ? `(${c1}/${c2})√(${r1}÷${r2}) = ${resultText}`
          : `Payda √${r2} ile genişletilip sadeleştirilir: ${resultText}`,
      note: 'Bölmede katsayılar katsayılara, kök içleri kök içlerine bölünür; paydada kök kalırsa eşlenikle sadeleştirilir.',
    };
  }, [op, k1, m1, k2, m2]);

  const quizAnsweredCount = SQRT_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrectCount = SQRT_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const classAnsweredCount = CLASSIFIER_ITEMS.filter(
    (i) => classAnswers[i.id] !== undefined
  ).length;
  const classCorrectCount = CLASSIFIER_ITEMS.filter(
    (i) => classAnswers[i.id] === i.isRational
  ).length;

  // SVG number line geometry
  const markerX = analysis.isPerfectSquare
    ? 60 + 240
    : 60 + analysis.fractionOnInterval * 480;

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
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'matematik' })
          }
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Matematik
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Kareköklü İfadeler</span>
      </nav>

      {/* Page Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 3. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Kareköklü İfadeler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Tam kare sayılar, kareköklü bir sayının hangi iki doğal sayı arasında
            olduğunu bulma, <span className="font-mono font-medium text-slate-800 dark:text-slate-200">a√b</span>{' '}
            gösterimi, dört işlem kuralları ve rasyonel–irrasyonel ayrımını etkileşimli
            modellerle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-3')}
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

      {/* Compact Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Dönüşüm</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            √(a²·b) = a√b
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            65 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Radical Explorer & Number Line */}
      <section className="mt-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Kök Çözümleyici ve Sayı Doğrusu Modeli
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Bir <span className="font-mono font-medium text-slate-800 dark:text-slate-200">n</span> değeri
            seçerek sayının tam kare olup olmadığını, en sade{' '}
            <span className="font-mono font-medium text-slate-800 dark:text-slate-200">a√b</span> yazılımını
            ve sayı doğrusundaki konumunu canlı olarak incele.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          {/* Controls */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1 max-w-md">
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                <label htmlFor="radical-slider">Kök içi sayı (n)</label>
                <span className="font-mono text-sm font-semibold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  √{analysis.safeN}
                </span>
              </div>
              <input
                id="radical-slider"
                type="range"
                min={1}
                max={250}
                value={Math.min(250, analysis.safeN)}
                onChange={(e) => setNValue(Number(e.target.value))}
                className="mt-2 w-full accent-[#0F2D59]"
              />
              <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400 tabular-nums">
                <span>1</span>
                <span>100</span>
                <span>250</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı örnekler</span>
              <div className="flex flex-wrap gap-1.5">
                {ROOT_PRESETS.map((preset) => {
                  const active = analysis.safeN === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNValue(preset)}
                      className={`h-8 rounded-md border px-2.5 font-mono text-xs font-medium transition-colors tabular-nums ${
                        active
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      √{preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Readout Grid + Area Square */}
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  En Sade a√b Gösterimi
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  {analysis.simplifiedText}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                  {analysis.isPerfectSquare
                    ? `√${analysis.safeN} = √(${analysis.low}²) = ${analysis.low}`
                    : analysis.coef > 1
                      ? `√${analysis.safeN} = √(${analysis.squareFactor} × ${analysis.radicand}) = ${analysis.coef}√${analysis.radicand}`
                      : `${analysis.safeN} içinde 1’den büyük tam kare çarpan yok`}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Yaklaşık Değer ve Sayı Türü
                </p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {analysis.isPerfectSquare
                    ? analysis.low
                    : `≈ ${formatDecimalTr(analysis.exactSqrt, 2)}`}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {analysis.isPerfectSquare
                    ? 'Tam kare · Rasyonel sayı'
                    : 'Tam kare değil · İrrasyonel sayı'}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Hangi İki Doğal Sayı Arasında?
                </p>
                <p className="mt-1.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {analysis.isPerfectSquare
                    ? `Tam olarak ${analysis.low}`
                    : `${analysis.low} < √${analysis.safeN} < ${analysis.high}`}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{analysis.closerText}</p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Doğal Sayı Yapan En Küçük Çarpan
                </p>
                <p className="mt-1.5 font-mono text-lg font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {analysis.naturalMultiplier}
                </p>
                <p className="mt-1.5 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                  {analysis.isPerfectSquare
                    ? `√${analysis.safeN} × 1 = ${analysis.naturalResult}`
                    : `${analysis.simplifiedText} × √${analysis.radicand} = ${analysis.naturalResult}`}
                </p>
              </div>
            </div>

            {/* Geometric Square Visualization */}
            <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Geometrik Kare Modeli
              </p>
              <div className="relative mt-4 flex h-32 w-32 items-center justify-center rounded-md border-2 border-[#0F2D59] bg-white shadow-xs dark:bg-slate-900">
                <div className="text-center">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Alan</p>
                  <p className="font-mono text-base font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {analysis.safeN} br²
                  </p>
                </div>
                <span className="absolute -bottom-6 font-mono text-xs font-semibold text-[#0F2D59] tabular-nums dark:text-amber-400">
                  Kenar = √{analysis.safeN}
                </span>
              </div>
              <p className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
                Alanı {analysis.safeN} br² olan karenin bir kenar uzunluğu{' '}
                {analysis.simplifiedText} br’dir.
              </p>
            </div>
          </div>

          {/* Interactive SVG Number Line */}
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Sayı Doğrusundaki Yaklaşık Konumu
              </span>
              {!analysis.isPerfectSquare && (
                <span className="font-mono tabular-nums">
                  Alt kareye fark: {analysis.distLow} · Üst kareye fark:{' '}
                  {analysis.distHigh}
                </span>
              )}
            </div>

            <div className="mt-3 overflow-x-auto">
              <svg
                viewBox="0 0 600 120"
                className="h-28 w-full min-w-[360px]"
                role="img"
                aria-label={`Karekök ${analysis.safeN} sayısının sayı doğrusundaki konumu`}
              >
                {/* Base axis */}
                <line
                  x1="30"
                  y1="62"
                  x2="570"
                  y2="62"
                  stroke="#CBD5E1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {!analysis.isPerfectSquare ? (
                  <>
                    {/* Highlighted distance segments */}
                    <line
                      x1="60"
                      y1="62"
                      x2={markerX}
                      y2="62"
                      stroke="#0F2D59"
                      strokeWidth="3.5"
                    />
                    <line
                      x1={markerX}
                      y1="62"
                      x2="540"
                      y2="62"
                      stroke="#94A3B8"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                    />

                    {/* Midpoint tick */}
                    <line
                      x1="300"
                      y1="54"
                      x2="300"
                      y2="70"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                    <text
                      x="300"
                      y="86"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {analysis.low},5
                    </text>

                    {/* Low integer tick */}
                    <line
                      x1="60"
                      y1="48"
                      x2="60"
                      y2="76"
                      stroke="#0F172A"
                      strokeWidth="2.5"
                    />
                    <text
                      x="60"
                      y="96"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {analysis.low}
                    </text>
                    <text
                      x="60"
                      y="112"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      √{analysis.low * analysis.low}
                    </text>

                    {/* High integer tick */}
                    <line
                      x1="540"
                      y1="48"
                      x2="540"
                      y2="76"
                      stroke="#0F172A"
                      strokeWidth="2.5"
                    />
                    <text
                      x="540"
                      y="96"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#0F172A"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {analysis.high}
                    </text>
                    <text
                      x="540"
                      y="112"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      √{analysis.high * analysis.high}
                    </text>

                    {/* Marker */}
                    <line
                      x1={markerX}
                      y1="30"
                      x2={markerX}
                      y2="62"
                      stroke="#0F2D59"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={markerX}
                      cy="62"
                      r="7"
                      fill="#0F2D59"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <rect
                      x={Math.max(40, Math.min(460, markerX - 48))}
                      y="8"
                      width="96"
                      height="24"
                      rx="6"
                      fill="#0F2D59"
                    />
                    <text
                      x={Math.max(88, Math.min(508, markerX))}
                      y="24"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      √{analysis.safeN} ≈ {formatDecimalTr(analysis.exactSqrt, 2)}
                    </text>
                  </>
                ) : (
                  <>
                    <line
                      x1="300"
                      y1="44"
                      x2="300"
                      y2="78"
                      stroke="#047857"
                      strokeWidth="3"
                    />
                    <circle
                      cx="300"
                      cy="62"
                      r="8"
                      fill="#047857"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="240"
                      y="10"
                      width="120"
                      height="26"
                      rx="6"
                      fill="#047857"
                    />
                    <text
                      x="300"
                      y="27"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill="#FFFFFF"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      √{analysis.safeN} = {analysis.low}
                    </text>
                    <text
                      x="300"
                      y="98"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#047857"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Tam kare doğal sayı
                    </text>
                  </>
                )}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Operations Playground */}
      <section className="mt-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. Kareköklü İfadelerle Dört İşlem Laboratuvarı
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Katsayı ve kök içi değerleri değiştirerek toplama, çıkarma, çarpma ve bölme
            işlemlerinin adım adım çözümünü test et.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Örnek yükle:</span>
            {OP_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setOp(p.op);
                  setK1(p.k1);
                  setM1(p.m1);
                  setK2(p.k2);
                  setM2(p.m2);
                }}
                className="h-8 rounded-md border border-slate-200 bg-slate-50 px-3 font-mono text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Controls */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-7">
              {/* Term 1 */}
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:col-span-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">1. Terim</p>
                <div className="mt-3 flex items-center gap-2">
                  <label className="sr-only" htmlFor="op-k1">
                    1. terim katsayısı
                  </label>
                  <input
                    id="op-k1"
                    type="number"
                    min={-12}
                    max={12}
                    value={k1}
                    onChange={(e) => setK1(Number(e.target.value) || 1)}
                    className="h-10 w-16 rounded-md border border-slate-300 bg-white px-2 text-center font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <span className="font-mono text-lg font-bold text-slate-500 dark:text-slate-400">√</span>
                  <label className="sr-only" htmlFor="op-m1">
                    1. terim kök içi
                  </label>
                  <input
                    id="op-m1"
                    type="number"
                    min={1}
                    max={200}
                    value={m1}
                    onChange={(e) =>
                      setM1(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
                    }
                    className="h-10 flex-1 min-w-0 rounded-md border border-slate-300 bg-white px-2 text-center font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  Sade hali: <span className="font-semibold text-slate-800 dark:text-slate-200">{opResult.term1Simp}</span>
                </p>
              </div>

              {/* Operator Selector */}
              <div className="flex flex-row items-center justify-center gap-1.5 sm:col-span-2 sm:flex-col">
                {(
                  [
                    { id: 'add', sym: '+', label: 'Toplama' },
                    { id: 'sub', sym: '−', label: 'Çıkarma' },
                    { id: 'mul', sym: '×', label: 'Çarpma' },
                    { id: 'div', sym: '÷', label: 'Bölme' },
                  ] as const
                ).map((item) => {
                  const active = op === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={item.label}
                      onClick={() => setOp(item.id)}
                      className={`flex h-9 w-9 items-center justify-center rounded-md border font-mono text-base font-bold transition-colors ${
                        active
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.sym}
                    </button>
                  );
                })}
              </div>

              {/* Term 2 */}
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:col-span-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">2. Terim</p>
                <div className="mt-3 flex items-center gap-2">
                  <label className="sr-only" htmlFor="op-k2">
                    2. terim katsayısı
                  </label>
                  <input
                    id="op-k2"
                    type="number"
                    min={-12}
                    max={12}
                    value={k2}
                    onChange={(e) => setK2(Number(e.target.value) || 1)}
                    className="h-10 w-16 rounded-md border border-slate-300 bg-white px-2 text-center font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <span className="font-mono text-lg font-bold text-slate-500 dark:text-slate-400">√</span>
                  <label className="sr-only" htmlFor="op-m2">
                    2. terim kök içi
                  </label>
                  <input
                    id="op-m2"
                    type="number"
                    min={1}
                    max={200}
                    value={m2}
                    onChange={(e) =>
                      setM2(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
                    }
                    className="h-10 flex-1 min-w-0 rounded-md border border-slate-300 bg-white px-2 text-center font-mono text-sm font-semibold text-slate-900 focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  Sade hali: <span className="font-semibold text-slate-800 dark:text-slate-200">{opResult.term2Simp}</span>
                </p>
              </div>
            </div>

            {/* Result Panel */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">İşlem Sonucu</p>
              <p className="mt-1 font-mono text-sm text-slate-600 dark:text-slate-400">
                {opResult.term1Raw} {opResult.opSymbol} {opResult.term2Raw}
              </p>
              <p
                className={`mt-2 font-mono text-2xl font-bold tabular-nums ${
                  opResult.combined ? 'text-[#0F2D59] dark:text-amber-400' : 'text-amber-800 dark:text-amber-300'
                }`}
              >
                {opResult.resultText}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Yaklaşık değer: {opResult.decimalText}
              </p>
              <div className="mt-4 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                <p className="font-mono font-medium text-slate-900 dark:text-slate-100">
                  {opResult.stepText}
                </p>
                <p className="mt-1.5 text-slate-600 dark:text-slate-400">{opResult.note}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Perfect Squares Table & Rational/Irrational Classifier */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Perfect Squares */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            3. Tam Kare Sayılar Tablosu (1² – 20²)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            LGS sorularında hız kazanmak için ilk 20 tam kare sayıyı tanımak önemlidir.
            Bir kareye tıklayarak yukarıdaki çözümleyicide açabilirsin.
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5">
            {PERFECT_SQUARES.map(({ base, square }) => {
              const active = analysis.safeN === square;
              return (
                <button
                  key={base}
                  type="button"
                  onClick={() => setNValue(square)}
                  className={`rounded-lg border p-2.5 text-center transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-slate-200' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {base}² =
                  </p>
                  <p className="font-mono text-sm font-bold tabular-nums">{square}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rational vs Irrational Classifier */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Rasyonel mi, İrrasyonel mi?
            </h2>
            {classAnsweredCount > 0 && (
              <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                {classCorrectCount}/{CLASSIFIER_ITEMS.length} doğru
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Her ifadenin gerçek sayı kümesindeki türünü seçerek anında kontrol et.
          </p>

          <div className="mt-4 space-y-2.5">
            {CLASSIFIER_ITEMS.map((item) => {
              const chosen = classAnswers[item.id];
              const answered = chosen !== undefined;
              const isCorrect = answered && chosen === item.isRational;

              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                      {item.expression}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setClassAnswers((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                          chosen === true
                            ? item.isRational
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        Rasyonel (ℚ)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setClassAnswers((prev) => ({ ...prev, [item.id]: false }))
                        }
                        className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors ${
                          chosen === false
                            ? !item.isRational
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        İrrasyonel (I)
                      </button>
                    </div>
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
                        <strong>{isCorrect ? 'Doğru: ' : 'Yanlış: '}</strong>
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

      {/* SECTION 4: Critical LGS Tips */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          5. LGS’de Sık Yapılan Hatalar ve Pratik Kurallar
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-red-700 dark:text-red-400">
              Dikkat · Toplama Tuzağı
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              √9 + √16 ≠ √25
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Kök içleri doğrudan toplanmaz veya çıkarılmaz. Doğru işlem: √9 + √16 = 3 + 4
              = 7’dir.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Kural · Sıralama Yöntemi
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Katsayıyı Kök İçine Al
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Farklı kareköklü sayıları sıralarken tüm katsayıları karesiyle kök içine al:
              3√2 = √18 ve 2√5 = √20 olduğundan 3√2 &lt; 2√5.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              İpucu · Ondalık İfadeler
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Önce Kesre Çevir
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Ondalık sayıların karekökünü alırken kesre dönüştür: √0,64 = √(64/100) =
              8/10 = 0,8.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Interactive Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              6. Kareköklü İfadeler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnsweredCount}/{SQRT_QUIZ.length} yanıtlandı
              {quizAnsweredCount > 0 ? ` · ${quizCorrectCount} doğru` : ''}
            </span>
            {quizAnsweredCount > 0 && (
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
          {SQRT_QUIZ.map((question, qIndex) => {
            const chosen = quizAnswers[question.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === question.correctIndex;

            return (
              <article
                key={question.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {qIndex + 1}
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
                        <span className="flex items-center gap-2.5">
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

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'exponents' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Üslü İfadeler
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'square-root-factors' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Doğal Sayı Yapan Çarpanlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'data-analysis' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Sonraki Ünite: Veri Analizi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
