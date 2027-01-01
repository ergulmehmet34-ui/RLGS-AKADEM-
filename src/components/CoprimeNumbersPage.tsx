import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  GitCompareArrows,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface CoprimeNumbersPageProps {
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

function getPositiveDivisors(n: number): number[] {
  const safe = Math.max(1, Math.floor(n));
  const result: number[] = [];
  const limit = Math.floor(Math.sqrt(safe));
  for (let i = 1; i <= limit; i += 1) {
    if (safe % i === 0) {
      result.push(i);
      if (i !== safe / i) result.push(safe / i);
    }
  }
  return result.sort((a, b) => a - b);
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.floor(a));
  let y = Math.abs(Math.floor(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatPrimeFactorization(n: number): string {
  if (n <= 1) return String(n);
  const map = new Map<number, number>();
  let remaining = Math.floor(n);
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
  return Array.from(map.entries())
    .map(([p, e]) => (e > 1 ? `${p}${toSuperscript(e)}` : `${p}`))
    .join(' × ');
}

function formatListCompact(nums: number[], perLine = 4): string[] {
  const lines: string[] = [];
  for (let i = 0; i < nums.length; i += perLine) {
    lines.push(nums.slice(i, i + perLine).join(', '));
  }
  return lines;
}

const PRESET_PAIRS: { a: number; b: number; label: string }[] = [
  { a: 8, b: 15, label: '8 ve 15 (Bileşik)' },
  { a: 14, b: 15, label: '14 ve 15 (Ardışık)' },
  { a: 1, b: 24, label: '1 ve 24 (1 ile)' },
  { a: 12, b: 18, label: '12 ve 18 (Değil)' },
  { a: 9, b: 25, label: '9 ve 25 (Tam Kare)' },
  { a: 21, b: 35, label: '21 ve 35 (EBOB=7)' },
  { a: 13, b: 17, label: '13 ve 17 (Asal)' },
];

interface ClassifierPair {
  id: string;
  a: number;
  b: number;
  isCoprime: boolean;
  reason: string;
}

const CLASSIFIER_PAIRS: ClassifierPair[] = [
  {
    id: 'cp-1',
    a: 9,
    b: 16,
    isCoprime: true,
    reason: '9 = 3² ve 16 = 2⁴ olduğundan 1’den başka ortak pozitif bölenleri yoktur.',
  },
  {
    id: 'cp-2',
    a: 12,
    b: 21,
    isCoprime: false,
    reason: 'İkisi de 3’e tam bölünür (EBOB(12, 21) = 3).',
  },
  {
    id: 'cp-3',
    a: 1,
    b: 37,
    isCoprime: true,
    reason: '1 sayısı bütün pozitif tam sayılarla aralarında asaldır.',
  },
  {
    id: 'cp-4',
    a: 24,
    b: 25,
    isCoprime: true,
    reason: 'Ardışık doğal sayıların EBOB’u her zaman 1’dir.',
  },
  {
    id: 'cp-5',
    a: 15,
    b: 28,
    isCoprime: true,
    reason: '15 = 3×5 ve 28 = 2²×7; ortak asal çarpanları yoktur.',
  },
  {
    id: 'cp-6',
    a: 14,
    b: 35,
    isCoprime: false,
    reason: 'İkisi de 7’ye tam bölünür (EBOB(14, 35) = 7).',
  },
  {
    id: 'cp-7',
    a: 22,
    b: 39,
    isCoprime: true,
    reason: '22 = 2×11 ve 39 = 3×13; EBOB(22, 39) = 1.',
  },
  {
    id: 'cp-8',
    a: 26,
    b: 39,
    isCoprime: false,
    reason: 'İkisi de 13’ün katıdır (26 = 2×13, 39 = 3×13).',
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
    id: 'co-ex-1',
    tag: 'EBOB = 1 ve EKOK Kuralı',
    question:
      'a ve b aralarında asal iki pozitif tam sayıdır. EKOK(a, b) = 72 ve a + b = 17 olduğuna göre bu sayıların farkı kaçtır?',
    steps: [
      'Aralarında asal sayıların EKOK’u çarpımlarına eşittir: a × b = 72.',
      'Çarpımı 72 olan aralarında asal çiftler: (1, 72) ve (8, 9).',
      'Toplamı 17 olan çift: 8 + 9 = 17 olduğundan sayılar 8 ve 9’dur.',
    ],
    answer: 'Büyük sayı − küçük sayı = 9 − 8 = 1',
  },
  {
    id: 'co-ex-2',
    tag: 'Kesir Sadeleştirme (LGS Klasiği)',
    question:
      '(2x − 1) ve (y + 3) sayıları aralarında asaldır. (2x − 1) / (y + 3) = 12 / 20 olduğuna göre x + y toplamı kaçtır?',
    steps: [
      'İki ifade aralarında asal ise sağdaki kesir en sade hâline getirilmelidir.',
      '12 / 20 kesrini 4 ile sadeleştirelim: 12÷4 = 3 ve 20÷4 = 5 (EBOB(3, 5) = 1).',
      '2x − 1 = 3 ⇒ 2x = 4 ⇒ x = 2 ve y + 3 = 5 ⇒ y = 2.',
    ],
    answer: 'x + y = 2 + 2 = 4',
  },
  {
    id: 'co-ex-3',
    tag: 'Basamak Sorusu',
    question:
      '18 ile iki basamaklı 1A sayısı aralarında asal olduğuna göre A yerine yazılabilecek rakamların toplamı kaçtır?',
    steps: [
      '18 = 2 × 3² olduğundan 1A sayısı 2’ye ve 3’e bölünmemelidir.',
      'Çift sayıları elersek adaylar: 11, 13, 15, 17, 19.',
      '3’ün katı olan 15’i de eleyelim; geriye 11, 13, 17 ve 19 kalır.',
    ],
    answer: 'A ∈ {1, 3, 7, 9} ⇒ Toplam: 1 + 3 + 7 + 9 = 20',
  },
  {
    id: 'co-ex-4',
    tag: 'En Küçük Toplam',
    question:
      'Aralarında asal iki pozitif tam sayının EKOK’u 45 olduğuna göre bu iki sayının toplamı en az kaç olabilir?',
    steps: [
      'Aralarında asal oldukları için çarpımları EKOK’a eşittir: a × b = 45.',
      '45’in çarpan çiftleri: (1, 45), (3, 15) ve (5, 9).',
      '(3, 15) çifti 3’e bölündüğü için aralarında asal değildir; (1, 45) için toplam 46, (5, 9) için toplam 14 olur.',
    ],
    answer: 'En az 5 + 9 = 14',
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
    id: 'co-q1',
    stem: 'Aşağıdaki doğal sayı çiftlerinden hangisi aralarında asaldır?',
    options: ['12 ve 15', '14 ve 21', '16 ve 27', '18 ve 24'],
    correctIndex: 2,
    explanation:
      '16 = 2⁴ ve 27 = 3³ olduğundan 1 dışında ortak pozitif bölenleri yoktur. Diğer çiftlerin ortak bölenleri sırasıyla 3, 7 ve 6’dır.',
  },
  {
    id: 'co-q2',
    stem: 'a ve b aralarında asal iki doğal sayıdır. EBOB(a, b) + EKOK(a, b) = 57 olduğuna göre a × b çarpımı kaçtır?',
    options: ['55', '56', '57', '58'],
    correctIndex: 1,
    explanation:
      'Aralarında asal sayılarda EBOB(a, b) = 1 ve EKOK(a, b) = a × b’dir. 1 + a × b = 57 ⇒ a × b = 56 bulunur.',
  },
  {
    id: 'co-q3',
    stem: '(a + 2) ve (b − 1) sayıları aralarında asaldır. (a + 2) / (b − 1) = 20 / 28 olduğuna göre a + b toplamı kaçtır?',
    options: ['9', '10', '11', '12'],
    correctIndex: 2,
    explanation:
      '20 / 28 kesri 4 ile sadeleştirildiğinde 5 / 7 olur. Buradan a + 2 = 5 ⇒ a = 3 ve b − 1 = 7 ⇒ b = 8 bulunur. Toplamları 3 + 8 = 11’dir.',
  },
  {
    id: 'co-q4',
    stem: '12 ile aralarında asal olan iki basamaklı en küçük asal olmayan (bileşik) doğal sayı kaçtır?',
    options: ['15', '21', '25', '27'],
    correctIndex: 2,
    explanation:
      '12 = 2² × 3 olduğundan 2 ve 3’e bölünmeyen sayılara bakarız. 15, 21 ve 27 sayıları 3’e bölünür. 25 = 5² ise bileşiktir ve EBOB(12, 25) = 1’dir.',
  },
  {
    id: 'co-q5',
    stem: 'Aralarında asal iki doğal sayının çarpımı 36 olduğuna göre bu iki sayının toplamı en az kaç olabilir?',
    options: ['12', '13', '15', '37'],
    correctIndex: 1,
    explanation:
      '36’nın çarpan çiftleri (1, 36), (2, 18), (3, 12), (4, 9) ve (6, 6)’dır. Aralarında asal olanlar (1, 36) ve (4, 9) olup en küçük toplam 4 + 9 = 13’tür.',
  },
  {
    id: 'co-q6',
    stem: 'İki pozitif tam sayının aralarında asal olmasıyla ilgili aşağıdaki ifadelerden hangisi kesinlikle doğrudur?',
    options: [
      'İki sayı da mutlaka asal sayıdır.',
      'İki sayı da mutlaka tek sayıdır.',
      'Ortak pozitif bölenleri yalnızca 1’dir.',
      'Toplamları her zaman asal sayıdır.',
    ],
    correctIndex: 2,
    explanation:
      'Aralarında asal olmanın tek koşulu EBOB’larının (ortak pozitif bölenlerinin) yalnızca 1 olmasıdır. Örnek: 8 ve 15 bileşiktir, 4 ve 5’in toplamı 9 bileşiktir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function CoprimeNumbersPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: CoprimeNumbersPageProps) {
  const [numA, setNumA] = useState<number>(8);
  const [numB, setNumB] = useState<number>(15);
  const [classifierAnswers, setClassifierAnswers] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-1');

  const analysis = useMemo(() => {
    const divA = getPositiveDivisors(numA);
    const divB = getPositiveDivisors(numB);
    const setB = new Set(divB);
    const common = divA.filter((d) => setB.has(d));
    const onlyA = divA.filter((d) => !setB.has(d));
    const setA = new Set(divA);
    const onlyB = divB.filter((d) => !setA.has(d));
    const ebob = gcd(numA, numB);
    const ekok = (numA / ebob) * numB;
    const isCoprime = ebob === 1;
    const factA = formatPrimeFactorization(numA);
    const factB = formatPrimeFactorization(numB);

    return {
      divA,
      divB,
      common,
      onlyA,
      onlyB,
      ebob,
      ekok,
      isCoprime,
      factA,
      factB,
    };
  }, [numA, numB]);

  const handleSetA = (val: number) =>
    setNumA(Math.min(120, Math.max(1, Math.floor(val) || 1)));
  const handleSetB = (val: number) =>
    setNumB(Math.min(120, Math.max(1, Math.floor(val) || 1)));

  const classifierCorrect = CLASSIFIER_PAIRS.filter(
    (p) => classifierAnswers[p.id] === p.isCoprime
  ).length;
  const classifierCount = Object.keys(classifierAnswers).length;

  const quizCorrect = MINI_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizCount = Object.keys(quizAnswers).length;

  const onlyALines = formatListCompact(analysis.onlyA.slice(0, 12), 3);
  const commonLines = formatListCompact(analysis.common.slice(0, 8), 2);
  const onlyBLines = formatListCompact(analysis.onlyB.slice(0, 12), 3);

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
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-1' })
          }
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Çarpanlar ve Katlar
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 dark:text-slate-200">Aralarında Asal Sayılar</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 1. Ünite · Çarpanlar ve Katlar
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Aralarında Asal Sayılar
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              1’den başka ortak pozitif böleni olmayan sayıları Venn diyagramıyla
              karşılaştır, EBOB–EKOK ilişkisini canlı test et, hızlı sınıflandırma oyunu
              ve LGS tarzı örneklerle konuyu pekiştir.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleUnitComplete('mat-1')}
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
                onClick={() => onNavigate({ name: 'factors' })}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                EBOB–EKOK Laboratuvarı
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:max-w-sm lg:w-72 lg:shrink-0">
            <div className="col-span-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Seçili İkili</p>
              <p className="mt-1 text-xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {numA} ve {numB}
              </p>
              <p
                className={`mt-1 text-xs font-bold ${
                  analysis.isCoprime ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                }`}
              >
                {analysis.isCoprime
                  ? '✓ Aralarında Asal'
                  : `✗ Aralarında Asal Değil (Ortak: ${analysis.common.join(', ')})`}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">EBOB</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {analysis.ebob}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">EKOK</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {analysis.ekok}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Core Concept Cards */}
      <section className="mt-8" aria-labelledby="coprime-rules-heading">
        <h2
          id="coprime-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Temel Özellikler ve Dikkat Edilecek Tuzaklar
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Ortak Bölen Yalnızca 1</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              İki pozitif tam sayının <strong className="tabular-nums">1</strong>’den başka
              ortak pozitif böleni yoksa, yani{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                EBOB(a, b) = 1
              </span>{' '}
              ise bu sayılar <strong>aralarında asaldır</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">2. Asal Olma Şartı Yok</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Aralarında asal sayıların kendilerinin asal olması{' '}
              <strong>gerekmez</strong>. Örneğin <strong className="tabular-nums">8</strong>{' '}
              ve <strong className="tabular-nums">15</strong> bileşik sayılardır ama
              aralarında asaldır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              3. 1 ve Ardışık Sayılar
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <strong className="tabular-nums">1</strong> sayısı bütün pozitif tam
              sayılarla aralarında asaldır. Ayrıca <strong>ardışık iki doğal sayı</strong>{' '}
              (14–15, 29–30) her zaman aralarında asaldır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">4. EKOK = Çarpımları</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Aralarında asal iki sayının EBOB’u 1 olduğundan EKOK’u doğrudan{' '}
              <strong>çarpımlarına eşittir</strong>:{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                EKOK(a,b) = a×b
              </span>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Venn Lab */}
      <section className="mt-10" aria-labelledby="venn-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                Etkileşimli Karşılaştırıcı
              </p>
              <h2
                id="venn-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Ortak Bölenler Venn Diyagramı
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                İki pozitif tam sayı gir; kesişimde sadece 1 kalıyorsa bu sayılar
                aralarında asaldır.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <label
                  htmlFor="coprime-a-input"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  A:
                </label>
                <input
                  id="coprime-a-input"
                  type="number"
                  min={1}
                  max={120}
                  value={numA}
                  onChange={(e) => handleSetA(Number(e.target.value))}
                  className="h-10 w-20 rounded-lg border border-slate-300 bg-white px-2.5 text-center text-base font-bold text-[#0F2D59] tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <label
                  htmlFor="coprime-b-input"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  B:
                </label>
                <input
                  id="coprime-b-input"
                  type="number"
                  min={1}
                  max={120}
                  value={numB}
                  onChange={(e) => handleSetB(Number(e.target.value))}
                  className="h-10 w-20 rounded-lg border border-slate-300 bg-white px-2.5 text-center text-base font-bold text-emerald-700 tabular-nums focus:border-emerald-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-400"
                />
              </div>
            </div>
          </div>

          {/* Preset pair chips */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Örnek çiftler:</span>
            {PRESET_PAIRS.map((pair) => {
              const active = numA === pair.a && numB === pair.b;
              return (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => {
                    setNumA(pair.a);
                    setNumB(pair.b);
                  }}
                  className={`h-8 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {pair.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* SVG Venn Diagram */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 460 240"
                className="h-auto w-full max-w-[460px]"
                role="img"
                aria-label={`${numA} ve ${numB} sayılarının pozitif bölenleri Venn diyagramı`}
              >
                {/* Left Circle (A) */}
                <circle
                  cx="170"
                  cy="125"
                  r="95"
                  fill="#0F2D59"
                  fillOpacity="0.10"
                  stroke="#0F2D59"
                  strokeWidth="2.5"
                />
                {/* Right Circle (B) */}
                <circle
                  cx="290"
                  cy="125"
                  r="95"
                  fill="#047857"
                  fillOpacity="0.10"
                  stroke="#047857"
                  strokeWidth="2.5"
                />

                {/* Circle labels */}
                <text
                  x="130"
                  y="24"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#0F2D59"
                >
                  {numA} bölenleri
                </text>
                <text
                  x="330"
                  y="24"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill="#047857"
                >
                  {numB} bölenleri
                </text>

                {/* Intersection badge */}
                <text
                  x="230"
                  y="72"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={analysis.isCoprime ? '#047857' : '#B91C1C'}
                >
                  Ortak
                </text>
                {commonLines.map((line, i) => (
                  <text
                    key={`c-${i}`}
                    x="230"
                    y={110 + i * 20}
                    textAnchor="middle"
                    fontSize={analysis.isCoprime ? '22' : '14'}
                    fontWeight="800"
                    fill={analysis.isCoprime ? '#047857' : '#B91C1C'}
                  >
                    {line}
                  </text>
                ))}
                {analysis.common.length > 8 && (
                  <text
                    x="230"
                    y={110 + commonLines.length * 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#B91C1C"
                  >
                    +{analysis.common.length - 8} adet
                  </text>
                )}

                {/* Only A */}
                {onlyALines.map((line, i) => (
                  <text
                    key={`a-${i}`}
                    x="128"
                    y={104 + i * 19}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#0F2D59"
                  >
                    {line}
                  </text>
                ))}
                {analysis.onlyA.length === 0 && (
                  <text
                    x="128"
                    y="128"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#64748B"
                  >
                    —
                  </text>
                )}
                {analysis.onlyA.length > 12 && (
                  <text
                    x="128"
                    y={104 + onlyALines.length * 19}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#475569"
                  >
                    +{analysis.onlyA.length - 12} adet
                  </text>
                )}

                {/* Only B */}
                {onlyBLines.map((line, i) => (
                  <text
                    key={`b-${i}`}
                    x="332"
                    y={104 + i * 19}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#047857"
                  >
                    {line}
                  </text>
                ))}
                {analysis.onlyB.length === 0 && (
                  <text
                    x="332"
                    y="128"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#64748B"
                  >
                    —
                  </text>
                )}
                {analysis.onlyB.length > 12 && (
                  <text
                    x="332"
                    y={104 + onlyBLines.length * 19}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#475569"
                  >
                    +{analysis.onlyB.length - 12} adet
                  </text>
                )}
              </svg>

              <p
                className={`mt-2 rounded-lg px-3.5 py-2 text-center text-xs font-semibold ${
                  analysis.isCoprime
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                }`}
              >
                {analysis.isCoprime
                  ? `${numA} ve ${numB} sayılarının 1’den başka ortak pozitif böleni olmadığı için ARALARINDA ASALDIR.`
                  : `${numA} ve ${numB} sayıları ${analysis.common
                      .filter((d) => d > 1)
                      .join(', ')} sayılarına ortak bölündüğü için ARALARINDA ASAL DEĞİLDİR.`}
              </p>
            </div>

            {/* Factorization + EBOB*EKOK Proof */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Asal Çarpanlar</p>
                <div className="mt-2.5 space-y-2 font-mono text-sm">
                  <p className="text-[#0F2D59] dark:text-amber-400">
                    <strong>{numA}</strong> = {analysis.factA}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400">
                    <strong>{numB}</strong> = {analysis.factB}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  EBOB × EKOK = A × B Kontrolü
                </p>
                <div className="mt-2 space-y-1.5 text-sm text-slate-800 tabular-nums dark:text-slate-200">
                  <p>
                    EBOB({numA}, {numB}) = <strong>{analysis.ebob}</strong>
                  </p>
                  <p>
                    EKOK({numA}, {numB}) = <strong>{analysis.ekok}</strong>
                  </p>
                  <p className="border-t border-slate-200 pt-2 font-mono text-xs font-bold text-[#0F2D59] dark:border-slate-800 dark:text-amber-400">
                    {analysis.ebob} × {analysis.ekok} = {analysis.ebob * analysis.ekok} ·{' '}
                    {numA} × {numB} = {numA * numB}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {analysis.isCoprime
                    ? `Kural doğrulandı: EBOB = 1 olduğu için EKOK(${numA}, ${numB}) doğrudan ${numA} × ${numB} = ${analysis.ekok} çıktı.`
                    : `EBOB = ${analysis.ebob} > 1 olduğu için EKOK(${numA}, ${numB}), ${numA} × ${numB} çarpımından daha küçüktür (${analysis.ekok}).`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Binary Classifier Game */}
      <section className="mt-10" aria-labelledby="classifier-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Hızlı Alıştırma
              </p>
              <h2
                id="classifier-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Aralarında Asal mı, Değil mi?
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                8 sayı çiftini hızlıca sınıflandır; ortak bölen ipucunu anında gör.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                Doğru: {classifierCorrect} / {CLASSIFIER_PAIRS.length}
              </span>
              {classifierCount > 0 && (
                <button
                  type="button"
                  onClick={() => setClassifierAnswers({})}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLASSIFIER_PAIRS.map((pair) => {
              const chosen = classifierAnswers[pair.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === pair.isCoprime;

              return (
                <div
                  key={pair.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    !isAnswered
                      ? 'border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950'
                      : isCorrect
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-700/70'
                        : 'border-red-300 bg-red-50/70 dark:border-red-700/70'
                  }`}
                >
                  <p className="text-center text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {pair.a} ve {pair.b}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setClassifierAnswers((prev) => ({ ...prev, [pair.id]: true }))
                      }
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${
                        isAnswered && pair.isCoprime
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : isAnswered && chosen === true && !pair.isCoprime
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Evet
                    </button>
                    <button
                      type="button"
                      disabled={isAnswered}
                      onClick={() =>
                        setClassifierAnswers((prev) => ({ ...prev, [pair.id]: false }))
                      }
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors disabled:cursor-default ${
                        isAnswered && !pair.isCoprime
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : isAnswered && chosen === false && pair.isCoprime
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:border-red-600 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Değil
                    </button>
                  </div>

                  {isAnswered && (
                    <p className="mt-2.5 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                      {pair.reason}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="coprime-examples-heading">
        <h2
          id="coprime-examples-heading"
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
                {ex.steps.map((step, sIdx) => (
                  <li key={sIdx}>{step}</li>
                ))}
              </ol>
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Cevap: {ex.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Mini Quiz */}
      <section className="mt-10" aria-labelledby="coprime-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="coprime-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek aralarında asallık bilginizi hemen ölçün.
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
                          <span>{opt}</span>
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
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-1' })
          }
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Çarpanlar ve Katlar Ünitesi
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
