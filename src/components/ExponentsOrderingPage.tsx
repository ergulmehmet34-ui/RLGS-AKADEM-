import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ExponentsOrderingPageProps {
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

interface TrioItem {
  label: string;
  original: string;
  transformed: string;
  barValue: number; // relative positive scale 0..100
  barCaption: string;
}

interface TrioPreset {
  id: string;
  tabLabel: string;
  methodTag: string;
  title: string;
  ruleNote: string;
  items: TrioItem[];
  steps: string[];
  orderText: string;
}

const TRIO_PRESETS: TrioPreset[] = [
  {
    id: 'ebob-15',
    tabLabel: '2⁴⁵, 3³⁰, 5¹⁵',
    methodTag: 'Üs Eşitleme (EBOB)',
    title: 'Farklı Tabanlarda Üsleri EBOB ile Eşitle',
    ruleNote:
      '45, 30 ve 15 sayılarının EBOB’u 15’tir. Tüm ifadeleri 15. kuvvet olarak yazıp tabanları karşılaştır.',
    items: [
      {
        label: 'a',
        original: '2⁴⁵',
        transformed: '(2³)¹⁵ = 8¹⁵',
        barValue: 88,
        barCaption: '8¹⁵',
      },
      {
        label: 'b',
        original: '3³⁰',
        transformed: '(3²)¹⁵ = 9¹⁵',
        barValue: 100,
        barCaption: '9¹⁵',
      },
      {
        label: 'c',
        original: '5¹⁵',
        transformed: '5¹⁵',
        barValue: 56,
        barCaption: '5¹⁵',
      },
    ],
    steps: [
      'Üslerin ortak bölenini bul: EBOB(45, 30, 15) = 15.',
      'a = 2⁴⁵ = (2³)¹⁵ = 8¹⁵,  b = 3³⁰ = (3²)¹⁵ = 9¹⁵,  c = 5¹⁵.',
      'Üsler 15 olarak eşitlendiğine göre tabanı küçük olan daha küçüktür: 5 < 8 < 9.',
    ],
    orderText: 'c < a < b',
  },
  {
    id: 'base-2',
    tabLabel: '4¹⁵, 8¹¹, 16⁷',
    methodTag: 'Taban Eşitleme',
    title: 'Hepsini 2 Tabanında Buluştur',
    ruleNote:
      '4, 8 ve 16 sayıları 2’nin kuvvetleridir. Üssün üssü kuralıyla tabanı 2 yapıp üsleri sırala.',
    items: [
      {
        label: 'a',
        original: '4¹⁵',
        transformed: '(2²)¹⁵ = 2³⁰',
        barValue: 82,
        barCaption: 'üs: 30',
      },
      {
        label: 'b',
        original: '8¹¹',
        transformed: '(2³)¹¹ = 2³³',
        barValue: 100,
        barCaption: 'üs: 33',
      },
      {
        label: 'c',
        original: '16⁷',
        transformed: '(2⁴)⁷ = 2²⁸',
        barValue: 66,
        barCaption: 'üs: 28',
      },
    ],
    steps: [
      '4 = 2², 8 = 2³, 16 = 2⁴ dönüşümlerini kullan.',
      'a = 2²·¹⁵ = 2³⁰,  b = 2³·¹¹ = 2³³,  c = 2⁴·⁷ = 2²⁸.',
      'Taban 2 > 1 olduğundan üssü küçük olan daha küçüktür: 28 < 30 < 33.',
    ],
    orderText: 'c < a < b',
  },
  {
    id: 'base-3',
    tabLabel: '9¹², 27⁷, 81⁵',
    methodTag: 'Taban Eşitleme',
    title: 'Hepsini 3 Tabanında Buluştur',
    ruleNote:
      '9 = 3², 27 = 3³ ve 81 = 3⁴ yazarak üsleri çarp ve karşılaştır.',
    items: [
      {
        label: 'a',
        original: '9¹²',
        transformed: '(3²)¹² = 3²⁴',
        barValue: 100,
        barCaption: 'üs: 24',
      },
      {
        label: 'b',
        original: '27⁷',
        transformed: '(3³)⁷ = 3²¹',
        barValue: 78,
        barCaption: 'üs: 21',
      },
      {
        label: 'c',
        original: '81⁵',
        transformed: '(3⁴)⁵ = 3²⁰',
        barValue: 68,
        barCaption: 'üs: 20',
      },
    ],
    steps: [
      'a = (3²)¹² = 3²⁴,  b = (3³)⁷ = 3²¹,  c = (3⁴)⁵ = 3²⁰.',
      'Taban 3 > 1 olduğu için 20 < 21 < 24 sıralaması aynen geçerlidir.',
    ],
    orderText: 'c < b < a',
  },
  {
    id: 'ebob-12',
    tabLabel: '2⁶⁰, 3³⁶, 5²⁴',
    methodTag: 'Üs Eşitleme (EBOB)',
    title: 'Büyük Üslerde EBOB Kısa Yolu',
    ruleNote:
      '60, 36 ve 24 sayılarının EBOB’u 12’dir. Her üssü 12’nin katı şeklinde parçala.',
    items: [
      {
        label: 'a',
        original: '2⁶⁰',
        transformed: '(2⁵)¹² = 32¹²',
        barValue: 100,
        barCaption: '32¹²',
      },
      {
        label: 'b',
        original: '3³⁶',
        transformed: '(3³)¹² = 27¹²',
        barValue: 84,
        barCaption: '27¹²',
      },
      {
        label: 'c',
        original: '5²⁴',
        transformed: '(5²)¹² = 25¹²',
        barValue: 75,
        barCaption: '25¹²',
      },
    ],
    steps: [
      'EBOB(60, 36, 24) = 12 bulunur.',
      'a = (2⁵)¹² = 32¹²,  b = (3³)¹² = 27¹²,  c = (5²)¹² = 25¹².',
      'Tabanları karşılaştır: 25 < 27 < 32.',
    ],
    orderText: 'c < b < a',
  },
  {
    id: 'neg-exp',
    tabLabel: '2⁻³, 3⁻², 4⁻¹',
    methodTag: 'Negatif Üs',
    title: 'Birim Kesir Olarak Karşılaştır',
    ruleNote:
      'Negatif üs tabanı ters çevirir. Payı 1 olan pozitif kesirlerde paydası büyük olan daha küçüktür.',
    items: [
      {
        label: 'a',
        original: '2⁻³',
        transformed: '1 / 2³ = 1/8',
        barValue: 50,
        barCaption: '0,125',
      },
      {
        label: 'b',
        original: '3⁻²',
        transformed: '1 / 3² = 1/9',
        barValue: 44,
        barCaption: '0,111...',
      },
      {
        label: 'c',
        original: '4⁻¹',
        transformed: '1 / 4¹ = 1/4',
        barValue: 100,
        barCaption: '0,25',
      },
    ],
    steps: [
      'a = 1/8,  b = 1/9,  c = 1/4 kesirlerine dönüştür.',
      'Paylar eşit (1) olduğuna göre paydaları sırala: 9 > 8 > 4 ⇒ 1/9 < 1/8 < 1/4.',
    ],
    orderText: 'b < a < c',
  },
];

interface SortChallenge {
  id: string;
  label: string;
  items: { key: string; expr: string; note: string }[];
  correctOrder: string[]; // smallest to largest
  explanation: string;
}

const SORT_CHALLENGES: SortChallenge[] = [
  {
    id: 'sc-1',
    label: 'Set 1 (Taban 2)',
    items: [
      { key: 'a', expr: '2⁴⁰', note: '2⁴⁰' },
      { key: 'b', expr: '4¹⁹', note: '2³⁸' },
      { key: 'c', expr: '8¹³', note: '2³⁹' },
    ],
    correctOrder: ['b', 'c', 'a'],
    explanation: '4¹⁹ = 2³⁸, 8¹³ = 2³⁹ ve 2⁴⁰ olduğundan küçükten büyüğe b < c < a.',
  },
  {
    id: 'sc-2',
    label: 'Set 2 (Üs Eşitleme)',
    items: [
      { key: 'a', expr: '2³⁰', note: '8¹⁰' },
      { key: 'b', expr: '3²⁰', note: '9¹⁰' },
      { key: 'c', expr: '7¹⁰', note: '7¹⁰' },
    ],
    correctOrder: ['c', 'a', 'b'],
    explanation: 'Üsler 10’a eşitlenir: 7¹⁰ < 8¹⁰ < 9¹⁰ ⇒ c < a < b.',
  },
  {
    id: 'sc-3',
    label: 'Set 3 (İşaret Tuzağı)',
    items: [
      { key: 'a', expr: '(−2)⁵', note: '−32' },
      { key: 'b', expr: '−2⁴', note: '−16' },
      { key: 'c', expr: '(−2)⁴', note: '+16' },
    ],
    correctOrder: ['a', 'b', 'c'],
    explanation: '(−2)⁵ = −32, −2⁴ = −16 ve (−2)⁴ = +16 olduğundan a < b < c.',
  },
  {
    id: 'sc-4',
    label: 'Set 4 (Negatif Üs)',
    items: [
      { key: 'a', expr: '2⁻⁴', note: '1/16' },
      { key: 'b', expr: '4⁻³', note: '1/64' },
      { key: 'c', expr: '8⁻¹', note: '1/8' },
    ],
    correctOrder: ['b', 'a', 'c'],
    explanation: '4⁻³ = 1/64, 2⁻⁴ = 1/16, 8⁻¹ = 1/8 olduğundan b < a < c.',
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
    id: 'ord-ex-1',
    tag: 'Taban Eşitleme',
    question:
      'a = 4¹⁸, b = 8¹¹ ve c = 16⁸ sayılarını küçükten büyüğe doğru sıralayınız.',
    steps: [
      'Hepsini 2’nin kuvveti olarak yazalım: a = (2²)¹⁸ = 2³⁶.',
      'b = (2³)¹¹ = 2³³ ve c = (2⁴)⁸ = 2³².',
      'Taban 2 > 1 olduğu için üsleri küçükten büyüğe sıralamak yeterlidir: 32 < 33 < 36.',
    ],
    answer: 'c < b < a',
  },
  {
    id: 'ord-ex-2',
    tag: 'Üs Eşitleme (EBOB)',
    question:
      'a = 2⁶⁰, b = 3⁴⁵ ve c = 5³⁰ sayılarını küçükten büyüğe doğru sıralayınız.',
    steps: [
      'Üslerin en büyük ortak bölenini bulalım: EBOB(60, 45, 30) = 15.',
      'a = (2⁴)¹⁵ = 16¹⁵, b = (3³)¹⁵ = 27¹⁵, c = (5²)¹⁵ = 25¹⁵.',
      'Üsler eşit olduğundan tabanları sıralayalım: 16 < 25 < 27.',
    ],
    answer: 'a < c < b',
  },
  {
    id: 'ord-ex-3',
    tag: 'Negatif Taban & Parantez',
    question:
      'a = −3⁴, b = (−3)⁴, c = (−2)⁵ ve d = (−5)² sayılarını küçükten büyüğe sıralayınız.',
    steps: [
      'Parantezsiz eksi işareti üssün dışında kalır: a = −(3⁴) = −81.',
      'Çift üs parantez içindeki eksiyi artı yapar: b = +81 ve d = +25.',
      'Tek üs negatif işareti korur: c = −32.',
    ],
    answer: '−81 < −32 < 25 < 81 ⇒ a < c < d < b',
  },
  {
    id: 'ord-ex-4',
    tag: 'Negatif Üs',
    question:
      'a = 2⁻³, b = 3⁻² ve c = 5⁻¹ sayılarını küçükten büyüğe doğru sıralayınız.',
    steps: [
      'Negatif üsleri pozitif paydalı kesirlere çevirelim: a = 1/8, b = 1/9, c = 1/5.',
      'Payları 1 olan pozitif kesirlerde paydası büyük olan daha küçüktür: 1/9 < 1/8 < 1/5.',
    ],
    answer: 'b < a < c',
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
    id: 'ord-q1',
    stem: 'a = 4¹², b = 8⁹ ve c = 16⁵ sayılarının küçükten büyüğe doğru sıralanışı aşağıdakilerden hangisidir?',
    options: ['a < b < c', 'b < a < c', 'c < a < b', 'c < b < a'],
    correctIndex: 2,
    explanation:
      '2 tabanına çevrilirse a = 2²⁴, b = 2²⁷, c = 2²⁰ olur. Üsler 20 < 24 < 27 olduğundan c < a < b bulunur.',
  },
  {
    id: 'ord-q2',
    stem: 'x = 2³⁰, y = 3²⁰ ve z = 5¹⁰ sayılarının büyükten küçüğe doğru sıralanışı aşağıdakilerden hangisidir?',
    options: ['x > y > z', 'y > x > z', 'y > z > x', 'z > y > x'],
    correctIndex: 1,
    explanation:
      'Üsler 10’a eşitlenir: x = (2³)¹⁰ = 8¹⁰, y = (3²)¹⁰ = 9¹⁰, z = 5¹⁰. Buradan y > x > z elde edilir.',
  },
  {
    id: 'ord-q3',
    stem: 'k = −2⁶, m = (−2)⁶ ve n = (−3)³ sayılarının küçükten büyüğe sıralanışı aşağıdakilerden hangisidir?',
    options: ['k < n < m', 'n < k < m', 'k < m < n', 'm < n < k'],
    correctIndex: 0,
    explanation:
      'k = −64 (parantezsiz), m = +64 (çift üs ve parantez), n = −27 (tek üs). Sıralama: −64 < −27 < 64 ⇒ k < n < m.',
  },
  {
    id: 'ord-q4',
    stem: 'Aşağıdaki üslü ifadelerden hangisinin değeri en büyüktür?',
    options: ['2⁻²', '3⁻²', '5⁻¹', '10⁻¹'],
    correctIndex: 0,
    explanation:
      'Sırasıyla 1/4, 1/9, 1/5 ve 1/10 değerleri elde edilir. Paydası en küçük olan 1/4 = 2⁻² en büyüktür.',
  },
  {
    id: 'ord-q5',
    stem: 'a = 2⁶⁰, b = 3⁴⁸ ve c = 5³⁶ olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?',
    options: ['a < b < c', 'a < c < b', 'b < a < c', 'c < b < a'],
    correctIndex: 0,
    explanation:
      'EBOB(60, 48, 36) = 12’dir. a = (2⁵)¹² = 32¹², b = (3⁴)¹² = 81¹², c = (5³)¹² = 125¹² olduğundan a < b < c.',
  },
  {
    id: 'ord-q6',
    stem: '3ˣ > 81⁴ eşitsizliğini sağlayan en küçük x tam sayısı kaçtır?',
    options: ['15', '16', '17', '18'],
    correctIndex: 2,
    explanation:
      '81⁴ = (3⁴)⁴ = 3¹⁶ olduğundan 3ˣ > 3¹⁶ ⇒ x > 16 bulunur. En küçük tam sayı x = 17’dir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function ExponentsOrderingPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ExponentsOrderingPageProps) {
  const [activePresetIdx, setActivePresetIdx] = useState<number>(0);
  const [showSteps, setShowSteps] = useState<boolean>(true);

  // Pairwise live comparator
  const [baseA, setBaseA] = useState<number>(2);
  const [expA, setExpA] = useState<number>(10);
  const [baseB, setBaseB] = useState<number>(3);
  const [expB, setExpB] = useState<number>(6);

  // Interactive sort challenge
  const [challengeIdx, setChallengeIdx] = useState<number>(0);
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);

  // Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-2');
  const activePreset = TRIO_PRESETS[activePresetIdx];
  const activeChallenge = SORT_CHALLENGES[challengeIdx];

  // Safe comparison using log10 so even large exponents compare accurately
  const pairCompare = useMemo(() => {
    const logA = expA * Math.log10(baseA);
    const logB = expB * Math.log10(baseB);
    const diff = logA - logB;
    const approx = (base: number, exp: number) => {
      const v = Math.pow(base, exp);
      if (Math.abs(v) >= 1e9) return v.toExponential(2).replace('.', ',');
      if (exp < 0) return `1 / ${Math.round(Math.pow(base, -exp))}`;
      return Math.round(v).toLocaleString('tr-TR');
    };
    const symbol = Math.abs(diff) < 1e-10 ? '=' : diff > 0 ? '>' : '<';
    const maxLog = Math.max(logA, logB, 0.01);
    const minLog = Math.min(logA, logB, 0);
    const range = Math.max(0.5, maxLog - minLog);
    const pctA = Math.max(12, Math.round(((logA - minLog) / range) * 100));
    const pctB = Math.max(12, Math.round(((logB - minLog) / range) * 100));

    return {
      valA: approx(baseA, expA),
      valB: approx(baseB, expB),
      symbol,
      pctA,
      pctB,
    };
  }, [baseA, expA, baseB, expB]);

  const isChallengeDone = selectedOrder.length === activeChallenge.items.length;
  const isChallengeCorrect =
    isChallengeDone &&
    selectedOrder.every((k, i) => k === activeChallenge.correctOrder[i]);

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
        <span className="text-slate-800 dark:text-slate-200">Üslü İfadelerde Sıralama</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 2. Ünite · Üslü İfadeler
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Üslü İfadelerde Sıralama
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Çok büyük veya çok küçük üslü ifadeleri değerlerini tek tek hesaplamadan
              taban eşitleme, üs eşitleme (EBOB) ve işaret kurallarıyla hızlıca karşılaştır
              ve sırala.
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

          <div className="grid w-full grid-cols-1 gap-2.5 sm:max-w-xs lg:w-72 lg:shrink-0">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Taban Eşitleme</p>
              <p className="mt-1 font-mono text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                4¹⁰ = (2²)¹⁰ = 2²⁰
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Üs Eşitleme (EBOB)</p>
              <p className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                2⁴⁵ = (2³)¹⁵ = 8¹⁵
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4 Strategy Cards */}
      <section className="mt-8" aria-labelledby="ord-rules-heading">
        <h2
          id="ord-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          4 Temel Sıralama Stratejisi
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Tabanlar Aynıysa</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Taban <strong>1’den büyükse</strong> üssü büyük olan daha büyüktür (
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">2³ &lt; 2⁷</span>). Basit
              kesirlerde (<span className="font-mono text-xs">0 &lt; a &lt; 1</span>) üs
              büyüdükçe sayı küçülür.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">2. Üsler Aynıysa</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Pozitif tabanlı ve aynı üslü ifadelerde tabanı büyük olan daha büyüktür (
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">5¹² &lt; 8¹²</span>).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">3. Taban Eşitleme</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tabanlar ortak bir sayının kuvvetiyse (4–8–16 veya 9–27–81) üssün üssü
              kuralıyla aynı tabana çevrilir.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">4. Üs Eşitleme (EBOB)</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tabanlar eşitlenemiyorsa üslerin <strong>EBOB’u</strong> alınır ve ifadeler
              ortak üsse indirilerek tabanlar kıyaslanır.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Trio Transformation Lab */}
      <section className="mt-10" aria-labelledby="trio-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                Etkileşimli Dönüştürücü
              </p>
              <h2
                id="trio-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                {activePreset.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowSteps((p) => !p)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {showSteps ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Adımları Gizle
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Adımları Göster
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            {TRIO_PRESETS.map((preset, idx) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setActivePresetIdx(idx)}
                className={`h-8 rounded-lg border px-3 font-mono text-xs font-semibold transition-colors ${
                  activePresetIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {preset.tabLabel}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            <strong className="text-[#0F2D59] dark:text-amber-400">{activePreset.methodTag}:</strong>{' '}
            {activePreset.ruleNote}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Visual Bars */}
            <div className="space-y-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
              {activePreset.items.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="font-mono text-slate-900 dark:text-slate-100">
                      {item.label} = {item.original}
                    </span>
                    <span className="font-mono text-emerald-700 dark:text-emerald-400">
                      {showSteps ? item.transformed : '?'}
                    </span>
                  </div>
                  <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-200/70 dark:bg-slate-800">
                    <div
                      className="flex h-full items-center justify-end rounded-lg bg-[#0F2D59] px-3 font-mono text-xs font-bold text-white transition-all duration-500"
                      style={{ width: `${showSteps ? item.barValue : 35}%` }}
                    >
                      {showSteps ? item.barCaption : 'Gizli'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Steps & Answer */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {showSteps ? (
                <ol className="space-y-2 rounded-xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-700 list-decimal list-inside dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  {activePreset.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-400">
                  Önce kendin sıralamayı dene, ardından yukarıdaki{' '}
                  <strong>Adımları Göster</strong> düğmesiyle çözümünü kontrol et.
                </div>
              )}

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/40">
                <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                  Küçükten Büyüğe Sıralama
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-emerald-900 dark:text-emerald-200">
                  {showSteps ? activePreset.orderText : '? < ? < ?'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Pairwise Comparator + Interactive Sort Challenge */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Live Pairwise Comparator */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Anlık Karşılaştırıcı</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            İki Üslü İfadeyi Kıyasla
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Taban (2–9) ve üs (−6 ile 12 arası) seçerek hangisinin büyük olduğunu anında
            gör.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-semibold text-[#0F2D59] dark:text-amber-400">1. İfade</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="text-[11px] text-slate-600 dark:text-slate-400">
                  Taban
                  <input
                    type="number"
                    min={2}
                    max={9}
                    value={baseA}
                    onChange={(e) =>
                      setBaseA(Math.min(9, Math.max(2, Number(e.target.value) || 2)))
                    }
                    className="mt-1 h-9 w-full rounded border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
                <label className="text-[11px] text-slate-600 dark:text-slate-400">
                  Üs
                  <input
                    type="number"
                    min={-6}
                    max={12}
                    value={expA}
                    onChange={(e) =>
                      setExpA(Math.min(12, Math.max(-6, Number(e.target.value) || 0)))
                    }
                    className="mt-1 h-9 w-full rounded border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                ≈ {pairCompare.valA}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">2. İfade</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="text-[11px] text-slate-600 dark:text-slate-400">
                  Taban
                  <input
                    type="number"
                    min={2}
                    max={9}
                    value={baseB}
                    onChange={(e) =>
                      setBaseB(Math.min(9, Math.max(2, Number(e.target.value) || 2)))
                    }
                    className="mt-1 h-9 w-full rounded border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
                <label className="text-[11px] text-slate-600 dark:text-slate-400">
                  Üs
                  <input
                    type="number"
                    min={-6}
                    max={12}
                    value={expB}
                    onChange={(e) =>
                      setExpB(Math.min(12, Math.max(-6, Number(e.target.value) || 0)))
                    }
                    className="mt-1 h-9 w-full rounded border border-slate-300 bg-white px-2 text-center font-mono text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </label>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                ≈ {pairCompare.valB}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-center dark:border-slate-800 dark:bg-slate-950">
            <p className="font-mono text-2xl font-bold text-[#0F2D59] dark:text-amber-400">
              {baseA}
              {toSup(expA)}{' '}
              <span className="mx-2 rounded-lg bg-[#0F2D59] px-2.5 py-0.5 text-white">
                {pairCompare.symbol}
              </span>{' '}
              {baseB}
              {toSup(expB)}
            </p>
            <div className="mt-3 space-y-2 text-left">
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-[#0F2D59] transition-all"
                  style={{ width: `${pairCompare.pctA}%` }}
                />
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${pairCompare.pctB}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Click-to-Order Challenge */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Kendin Sırala Oyunu
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Küçükten Büyüğe Doğru Tıkla
              </h2>
            </div>
            {selectedOrder.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedOrder([])}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Temizle
              </button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {SORT_CHALLENGES.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setChallengeIdx(idx);
                  setSelectedOrder([]);
                }}
                className={`h-8 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                  challengeIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>

          {/* Clickable cards */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {activeChallenge.items.map((item) => {
              const chosenPos = selectedOrder.indexOf(item.key);
              const isPicked = chosenPos !== -1;
              return (
                <button
                  key={item.key}
                  type="button"
                  disabled={isPicked}
                  onClick={() => setSelectedOrder((prev) => [...prev, item.key])}
                  className={`flex flex-col items-center justify-center rounded-xl border p-4 transition-colors ${
                    isPicked
                      ? 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800'
                      : 'border-[#0F2D59]/30 bg-[#F8FAFC] text-slate-900 hover:border-[#0F2D59] hover:bg-blue-50 dark:bg-slate-950 dark:text-slate-100'
                  }`}
                >
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {item.key}
                  </span>
                  <span className="mt-1 font-mono text-lg font-bold">{item.expr}</span>
                  {isPicked && (
                    <span className="mt-1 text-[11px] font-semibold text-[#0F2D59] dark:text-amber-400">
                      {chosenPos + 1}. sıra
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected slots */}
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 font-mono text-sm font-bold text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
            {[0, 1, 2].map((slotIdx) => {
              const key = selectedOrder[slotIdx];
              const found = activeChallenge.items.find((i) => i.key === key);
              return (
                <span key={slotIdx} className="inline-flex items-center gap-2">
                  <span className="min-w-[68px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-center dark:border-slate-700 dark:bg-slate-900">
                    {found ? `${found.key} (${found.expr})` : `${slotIdx + 1}. ?`}
                  </span>
                  {slotIdx < 2 && <span className="text-[#0F2D59] dark:text-amber-400">&lt;</span>}
                </span>
              );
            })}
          </div>

          {isChallengeDone && (
            <p
              className={`mt-3 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed font-medium ${
                isChallengeCorrect
                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
              }`}
            >
              <strong>
                {isChallengeCorrect
                  ? 'Tebrikler, doğru sıralama! '
                  : `Yanlış (Doğrusu: ${activeChallenge.correctOrder.join(' < ')}). `}
              </strong>
              {activeChallenge.explanation}
            </p>
          )}
        </div>
      </section>

      {/* Sign & Fraction Trap Table */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
          LGS’de En Sık Çıkan İşaret ve Kesir Tuzakları
        </h2>
        <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Durum</th>
                <th className="px-4 py-3">Karşılaştırma</th>
                <th className="px-4 py-3">Neden?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm dark:divide-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Parantez Farkı</td>
                <td className="px-4 py-3 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                  −2⁴ &lt; (−2)⁴
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  −2⁴ = −16 iken parantezli (−2)⁴ = +16 olur.
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Tek vs Çift Üs</td>
                <td className="px-4 py-3 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                  (−3)³ &lt; (−3)²
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  −27 &lt; +9 (negatif sayı her zaman pozitiften küçüktür).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Basit Kesir Taban</td>
                <td className="px-4 py-3 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                  (1/2)⁴ &lt; (1/2)²
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  1/16 &lt; 1/4 (0 ile 1 arasında üs büyüdükçe değer küçülür).
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Negatif Üs</td>
                <td className="px-4 py-3 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                  5⁻² &lt; 5⁻¹
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  1/25 &lt; 1/5 (taban 5 &gt; 1 iken üs büyüdükçe değer büyür: −2 &lt; −1).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="ord-examples-heading">
        <h2
          id="ord-examples-heading"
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
      <section className="mt-10" aria-labelledby="ord-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="ord-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek üslü ifadelerde sıralama hızınızı ölçün.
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
            onClick={() => onNavigate({ name: 'decimal-expansion' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Ondalık Çözümleme
          </button>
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
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Üslü İfadeler Laboratuvarı
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'square-roots' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Sonraki Ünite: Kareköklü İfadeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
