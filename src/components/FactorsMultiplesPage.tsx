import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import BookletTopicTestsSection from './BookletTopicTestsSection';
import { MAT1_CK_TESTS } from '../data/bookletMat1Tests';

interface FactorsMultiplesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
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

function toSuperscript(num: number): string {
  return String(num)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function getPrimeFactorsMap(n: number): Map<number, number> {
  const map = new Map<number, number>();
  let remaining = Math.max(1, Math.floor(n));
  let d = 2;
  while (d * d <= remaining) {
    while (remaining % d === 0) {
      map.set(d, (map.get(d) ?? 0) + 1);
      remaining /= d;
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (remaining > 1) {
    map.set(remaining, (map.get(remaining) ?? 0) + 1);
  }
  return map;
}

function formatPrimeFactorization(n: number): string {
  if (n <= 1) return String(n);
  const map = getPrimeFactorsMap(n);
  const parts: string[] = [];
  map.forEach((exp, prime) => {
    parts.push(exp > 1 ? `${prime}${toSuperscript(exp)}` : `${prime}`);
  });
  return parts.join(' × ');
}

function getPositiveDivisors(n: number): number[] {
  const result: number[] = [];
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 1; i <= limit; i += 1) {
    if (n % i === 0) {
      result.push(i);
      if (i !== n / i) result.push(n / i);
    }
  }
  return result.sort((a, b) => a - b);
}

interface LadderStep {
  left: number;
  right: number;
  divisor: number;
  isCommon: boolean;
}

function buildDivisionLadder(aInit: number, bInit: number): {
  steps: LadderStep[];
  ebob: number;
  ekok: number;
} {
  let a = Math.max(1, Math.floor(aInit));
  let b = Math.max(1, Math.floor(bInit));
  const steps: LadderStep[] = [];
  let ebob = 1;
  let ekok = 1;
  let d = 2;

  while (a > 1 || b > 1) {
    if (a % d === 0 || b % d === 0) {
      const aDiv = a % d === 0;
      const bDiv = b % d === 0;
      const isCommon = aDiv && bDiv;
      steps.push({ left: a, right: b, divisor: d, isCommon });
      if (aDiv) a /= d;
      if (bDiv) b /= d;
      if (isCommon) ebob *= d;
      ekok *= d;
    } else {
      d += 1;
    }
  }

  return { steps, ebob, ekok };
}

interface ClassifierScenario {
  id: string;
  text: string;
  answer: 'EBOB' | 'EKOK';
  hint: string;
}

const CLASSIFIER_SCENARIOS: ClassifierScenario[] = [
  {
    id: 'sc-1',
    text: '48 kg pirinç ve 72 kg bulgur hiç artmayacak şekilde eşit büyüklükte en az sayıda poşete doldurulacaktır.',
    answer: 'EBOB',
    hint: 'Büyük çuvalları küçük eşit parçalara ayırıyoruz (bütünden parçaya → EBOB).',
  },
  {
    id: 'sc-2',
    text: 'İki farklı gemi limandan 12 günde ve 18 günde bir kalkmaktadır. Birlikte kalktıktan en az kaç gün sonra tekrar birlikte kalkarlar?',
    answer: 'EKOK',
    hint: 'Periyodik buluşma ve gelecekte tekrar bir araya gelme sorusu (parçadan bütüne → EKOK).',
  },
  {
    id: 'sc-3',
    text: 'Boyutları 20 cm ve 30 cm olan dikdörtgen fayanslar yan yana dizilerek en küçük kare zemin oluşturulacaktır.',
    answer: 'EKOK',
    hint: 'Küçük fayanslardan daha büyük bir kare elde ediliyor (parçadan bütüne → EKOK).',
  },
  {
    id: 'sc-4',
    text: 'Bir bahçenin çevresine köşelere de gelmek şartıyla eşit aralıklarla en az sayıda ağaç dikilecektir.',
    answer: 'EBOB',
    hint: 'Kenar uzunluklarını eşit ve en büyük aralığa bölüyoruz (EBOB).',
  },
  {
    id: 'sc-5',
    text: 'Bir sınıftaki öğrenciler üçerli ve dörderli sıralandığında her seferinde 2 öğrenci artmaktadır.',
    answer: 'EKOK',
    hint: 'Öğrenci sayısı hem 3’ün hem 4’ün katından 2 fazladır (EKOK).',
  },
  {
    id: 'sc-6',
    text: '60 cm ve 84 cm uzunluğundaki iki tahta çubuk hiç artmadan eşit uzunlukta en büyük parçalara kesilecektir.',
    answer: 'EBOB',
    hint: 'İki çubuğu eşit en büyük ortak parçalara bölüyoruz (EBOB).',
  },
];

interface MathQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const FACTORS_QUIZ: MathQuestion[] = [
  {
    id: 'mq-1',
    stem: '48 ve 72 sayılarının en büyük ortak böleni (EBOB) aşağıdakilerden hangisidir?',
    options: ['12', '18', '24', '36'],
    correctIndex: 2,
    explanation:
      '48 = 2⁴ × 3¹ ve 72 = 2³ × 3². Ortak asal çarpanların küçük üsleri alınır: EBOB = 2³ × 3 = 8 × 3 = 24.',
  },
  {
    id: 'mq-2',
    stem: 'EBOB(a, b) = 6 ve EKOK(a, b) = 90’dır. Sayılardan biri 18 olduğuna göre diğer sayı kaçtır?',
    options: ['24', '30', '36', '45'],
    correctIndex: 1,
    explanation:
      'İki sayının çarpımı EBOB × EKOK’a eşittir: 18 × b = 6 × 90 = 540 → b = 540 ÷ 18 = 30.',
  },
  {
    id: 'mq-3',
    stem: 'Boyutları 30 m ve 45 m olan dikdörtgen şeklindeki bir arsanın çevresine, köşelere de gelmek şartıyla eşit aralıklarla en az kaç ağaç dikilir?',
    options: ['8', '10', '12', '15'],
    correctIndex: 1,
    explanation:
      'Aralık en büyük olmalı: EBOB(30, 45) = 15 m. Çevre = 2 × (30 + 45) = 150 m. Ağaç sayısı = 150 ÷ 15 = 10.',
  },
  {
    id: 'mq-4',
    stem: 'İki otobüsten biri 20 dakikada bir, diğeri 35 dakikada bir duraktan kalkmaktadır. Saat 08.00’da birlikte kalktıktan sonra tekrar birlikte en erken saat kaçta kalkarlar?',
    options: ['09.40', '10.00', '10.20', '10.40'],
    correctIndex: 2,
    explanation:
      'EKOK(20, 35) = 140 dakika = 2 saat 20 dakika. 08.00 + 2 saat 20 dakika = 10.20.',
  },
  {
    id: 'mq-5',
    stem: 'Aşağıdaki sayı çiftlerinden hangisi aralarında asaldır?',
    options: ['14 ve 21', '15 ve 25', '18 ve 27', '9 ve 16'],
    correctIndex: 3,
    explanation:
      '9 = 3² ve 16 = 2⁴ olduğundan ortak asal bölenleri yoktur; EBOB(9, 16) = 1’dir. Diğer çiftler sırasıyla 7, 5 ve 9’a bölünür.',
  },
  {
    id: 'mq-6',
    stem: '24 sayısının kaç tane pozitif tam sayı çarpanı (böleni) vardır?',
    options: ['6', '7', '8', '10'],
    correctIndex: 2,
    explanation:
      '24 = 2³ × 3¹ → Pozitif bölen sayısı = (3 + 1) × (1 + 1) = 4 × 2 = 8. Bölenleri: 1, 2, 3, 4, 6, 8, 12, 24.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const PAIR_PRESETS = [
  { a: 24, b: 36, label: '24 ve 36' },
  { a: 18, b: 24, label: '18 ve 24' },
  { a: 12, b: 18, label: '12 ve 18' },
  { a: 15, b: 28, label: '15 ve 28 (Aralarında Asal)' },
];

export default function FactorsMultiplesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: FactorsMultiplesPageProps) {
  const [numA, setNumA] = useState(24);
  const [numB, setNumB] = useState(36);
  const [singleN, setSingleN] = useState(60);
  const [classAnswers, setClassAnswers] = useState<Record<string, 'EBOB' | 'EKOK'>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const safeA = Math.max(2, Math.min(240, numA || 2));
  const safeB = Math.max(2, Math.min(240, numB || 2));
  const safeN = Math.max(2, Math.min(360, singleN || 2));

  const ladder = useMemo(() => buildDivisionLadder(safeA, safeB), [safeA, safeB]);
  const divisorsA = useMemo(() => getPositiveDivisors(safeA), [safeA]);
  const divisorsB = useMemo(() => getPositiveDivisors(safeB), [safeB]);
  const commonDivisors = useMemo(
    () => divisorsA.filter((d) => divisorsB.includes(d)),
    [divisorsA, divisorsB]
  );

  const singleAnalysis = useMemo(() => {
    const map = getPrimeFactorsMap(safeN);
    const divisors = getPositiveDivisors(safeN);
    const pairs: [number, number][] = [];
    for (let i = 0; i < Math.ceil(divisors.length / 2); i += 1) {
      pairs.push([divisors[i], divisors[divisors.length - 1 - i]]);
    }
    const expFormulaParts: string[] = [];
    map.forEach((exp) => expFormulaParts.push(`(${exp}+1)`));
    return {
      exponential: formatPrimeFactorization(safeN),
      divisors,
      pairs,
      expFormula: `${expFormulaParts.join(' × ')} = ${divisors.length}`,
      isPrime: divisors.length === 2,
    };
  }, [safeN]);

  const isUnitDone = progress.completedUnitIds.includes('mat-1');
  const classAnswered = Object.keys(classAnswers).length;
  const classCorrect = CLASSIFIER_SCENARIOS.filter(
    (s) => classAnswers[s.id] === s.answer
  ).length;
  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = FACTORS_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
        <span className="text-slate-900 dark:text-slate-100">Çarpanlar ve Katlar</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-[#0F2D59] dark:text-amber-400">
            8. Sınıf Matematik · 1. Ünite Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Çarpanlar ve Katlar
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Pozitif tam sayı çarpanlarını, asal çarpan algoritmasını, EBOB–EKOK hesabını
            ve aralarında asallık kurallarını canlı hesaplama laboratuvarı ile öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-1')}
          className={`inline-flex h-10 items-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 md:self-auto ${
            isUnitDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isUnitDone ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </div>

      {/* TWO-ZONE EBOB / EKOK ALGORITHM LAB */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                EBOB – EKOK Asal Çarpan Algoritması
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                2 ile 240 arasında iki sayı girerek adım adım bölme çizgisini incele.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PAIR_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setNumA(preset.a);
                    setNumB(preset.b);
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    safeA === preset.a && safeB === preset.b
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ebob-a"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                1. Sayı (A)
              </label>
              <input
                id="ebob-a"
                type="number"
                min={2}
                max={240}
                value={numA}
                onChange={(e) => setNumA(Number.parseInt(e.target.value, 10) || 2)}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 font-mono text-base font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
              />
              <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {safeA} = {formatPrimeFactorization(safeA)}
              </p>
            </div>

            <div>
              <label
                htmlFor="ebob-b"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                2. Sayı (B)
              </label>
              <input
                id="ebob-b"
                type="number"
                min={2}
                max={240}
                value={numB}
                onChange={(e) => setNumB(Number.parseInt(e.target.value, 10) || 2)}
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 font-mono text-base font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
              />
              <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {safeB} = {formatPrimeFactorization(safeB)}
              </p>
            </div>
          </div>

          {/* Division Ladder Algorithm Table */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Algoritma Çizgisi (* ortak bölen)
              </p>
              <div className="mt-3 font-mono text-sm tabular-nums">
                {ladder.steps.map((step, idx) => (
                  <div key={idx} className="grid grid-cols-12 items-center leading-7">
                    <span className="col-span-4 pr-2 text-right font-medium text-slate-800 dark:text-slate-200">
                      {step.left}
                    </span>
                    <span className="col-span-4 border-r-2 border-slate-700 pr-3 text-right font-medium text-slate-800 dark:text-slate-200">
                      {step.right}
                    </span>
                    <span
                      className={`col-span-4 pl-3 font-semibold ${
                        step.isCommon ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {step.divisor}
                      {step.isCommon ? ' *' : ''}
                    </span>
                  </div>
                ))}
                <div className="grid grid-cols-12 items-center leading-7 text-slate-400">
                  <span className="col-span-4 pr-2 text-right">1</span>
                  <span className="col-span-4 border-r-2 border-slate-700 pr-3 text-right">
                    1
                  </span>
                  <span className="col-span-4" />
                </div>
              </div>
            </div>

            {/* Common Divisors */}
            <div className="flex flex-col justify-between gap-4 sm:col-span-6">
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {safeA} Sayısının Çarpanları ({divisorsA.length})
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-700 tabular-nums dark:text-slate-300">
                  {divisorsA.join(', ')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {safeB} Sayısının Çarpanları ({divisorsB.length})
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-700 tabular-nums dark:text-slate-300">
                  {divisorsB.join(', ')}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Ortak Bölenler ({commonDivisors.length})
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {commonDivisors.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Summary Telemetry Deck */}
        <aside className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Hesaplama Sonucu</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  EBOB({safeA}, {safeB})
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-emerald-950 tabular-nums dark:text-emerald-100">
                  {ladder.ebob}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  EKOK({safeA}, {safeB})
                </p>
                <p className="mt-1 font-mono text-3xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {ladder.ekok}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Aralarında Asallık Durumu
              </p>
              <p
                className={`mt-1 text-sm font-bold ${
                  ladder.ebob === 1 ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {ladder.ebob === 1
                  ? 'Evet, aralarında asaldır (EBOB = 1)'
                  : `Hayır, ortak bölenleri var (EBOB = ${ladder.ebob})`}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Altın LGS Özdeşliği Doğrulaması
              </p>
              <dl className="mt-2.5 space-y-1.5 font-mono text-xs text-slate-700 tabular-nums dark:text-slate-300">
                <div className="flex justify-between">
                  <dt>EBOB × EKOK</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {ladder.ebob} × {ladder.ekok} = {ladder.ebob * ladder.ekok}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>A × B</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">
                    {safeA} × {safeB} = {safeA * safeB}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <p className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            İki sayı <strong>aralarında asal</strong> ise EKOK’ları doğrudan iki sayının
            çarpımına eşittir. Unutma: Ardışık iki doğal sayı daima aralarında asaldır.
          </p>
        </aside>
      </section>

      {/* SECTION 2: Single Number Divisor & Prime Factorization Analyzer */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#0F2D59] dark:text-amber-400">Tek Sayı İnceleme Aracı</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Pozitif Çarpan Çiftleri ve Asal Çarpanlar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[24, 36, 60, 72, 97, 120].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setSingleN(val)}
                className={`h-8 rounded-md border px-2.5 font-mono text-xs font-semibold tabular-nums ${
                  safeN === val
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {val}
              </button>
            ))}
            <input
              type="number"
              min={2}
              max={360}
              value={singleN}
              aria-label="İncelenecek sayı"
              onChange={(e) => setSingleN(Number.parseInt(e.target.value, 10) || 2)}
              className="h-8 w-20 rounded-md border border-slate-300 bg-white px-2 text-center font-mono text-xs font-semibold text-slate-900 tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Üslü Asal Gösterim</p>
              <p className="mt-1.5 font-mono text-base font-semibold text-slate-900 dark:text-slate-100">
                {singleAnalysis.exponential}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Bölen Sayısı Kuralı</p>
              <p className="mt-1.5 font-mono text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {singleAnalysis.expFormula}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Asallık Durumu</p>
              <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                {singleAnalysis.isPrime ? 'Asal Sayıdır' : 'Asal Değildir'}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Çarpım Çiftleri (Toplam {singleAnalysis.divisors.length} çarpan)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-xs text-slate-800 tabular-nums dark:text-slate-200">
              {singleAnalysis.pairs.map(([x, y]) => (
                <span
                  key={`${x}-${y}`}
                  className="rounded border border-slate-200 bg-white px-2.5 py-1 font-medium dark:border-slate-800 dark:bg-slate-900"
                >
                  {x} × {y}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EBOB vs EKOK Comparison & Classifier */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Problemde EBOB mu, EKOK mu Kullanılır?
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Özellik</th>
                <th className="px-5 py-3.5">EBOB (Bütünden Parçaya)</th>
                <th className="px-5 py-3.5">EKOK (Parçadan Bütüne)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Soru Tipi</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  Parçalama, bölme, paylaştırma, eşit aralıkla ağaç/direk dikme
                </td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  Nöbet, zil, gemi buluşması, küçük parçalardan kare/küp yapma
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">Anahtar İfadeler</td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  “hiç artmadan, eşit büyüklükte, en az sayıda kap/parça”
                </td>
                <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                  “tekrar birlikte, en az kaç gün sonra, en küçük ortak kat”
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Classifier Exercise */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Hızlı Alıştırma: EBOB mu, EKOK mu?
            </h3>
            <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-400">
              {classAnswered} / {CLASSIFIER_SCENARIOS.length} yanıtlandı
              {classAnswered > 0 ? ` · ${classCorrect} doğru` : ''}
            </p>
          </div>
          {classAnswered > 0 && (
            <button
              type="button"
              onClick={() => setClassAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Sıfırla
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CLASSIFIER_SCENARIOS.map((sc) => {
            const chosen = classAnswers[sc.id];
            const isAnswered = chosen !== undefined;
            const isRight = chosen === sc.answer;

            return (
              <div
                key={sc.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                  {sc.text}
                </p>

                <div className="mt-4 flex gap-2">
                  {(['EBOB', 'EKOK'] as const).map((option) => {
                    const selected = chosen === option;
                    let cls =
                      'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (sc.answer === option) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setClassAnswers((prev) => ({ ...prev, [sc.id]: option }))
                        }
                        className={`h-9 flex-1 rounded-lg border font-mono text-xs font-bold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong className={isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isRight ? 'Doğru: ' : `Yanlış (${sc.answer}): `}
                    </strong>
                    {sc.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: MINI LGS QUIZ */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çarpanlar ve Katlar Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered} / {FACTORS_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </p>
          </div>
          {quizAnswered > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {FACTORS_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Matematik (Çarpanlar ve Katlar)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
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
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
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

      <BookletTopicTestsSection
        storageKey="rlgs-booklet-mat1-ck"
        sectionTitle="Kitapçık Konu Testleri · Çarpanlar ve Katlar"
        sectionSubtitle="Matematik 1. Ünite kitapçığındaki 3 konu testi (24 soru · tüm şekil ve diyagramlarla)"
        tests={MAT1_CK_TESTS}
        accentHex="#0F2D59"
      />

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Matematik Dersi
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'positive-factors' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Pozitif Çarpanlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'prime-factor-algorithm' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Asal Çarpan Algoritması
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'coprime-numbers' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Aralarında Asal
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exponents' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            Sonraki Ünite: Üslü İfadeler
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
