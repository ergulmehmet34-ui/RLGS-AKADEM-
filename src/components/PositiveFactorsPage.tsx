import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  GitBranch,
  Grid2x2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PositiveFactorsPageProps {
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

function getFactorPairs(n: number): { a: number; b: number; perimeter: number }[] {
  const safe = Math.max(1, Math.floor(n));
  const pairs: { a: number; b: number; perimeter: number }[] = [];
  const limit = Math.floor(Math.sqrt(safe));
  for (let i = 1; i <= limit; i += 1) {
    if (safe % i === 0) {
      const other = safe / i;
      pairs.push({ a: i, b: other, perimeter: 2 * (i + other) });
    }
  }
  return pairs;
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

function getDivisionSteps(n: number): { value: number; divisor: number }[] {
  const steps: { value: number; divisor: number }[] = [];
  let current = Math.max(2, Math.floor(n));
  let d = 2;
  while (current > 1) {
    if (current % d === 0) {
      steps.push({ value: current, divisor: d });
      current /= d;
    } else {
      d = d === 2 ? 3 : d + 2;
    }
  }
  return steps;
}

function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

interface TreeNode {
  id: string;
  value: number;
  isPrime: boolean;
  left?: TreeNode;
  right?: TreeNode;
}

function buildFactorTree(n: number, path = 'r'): TreeNode {
  if (isPrimeNumber(n) || n < 2) {
    return { id: path, value: n, isPrime: n >= 2 };
  }
  let splitA = 2;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = limit; i >= 2; i -= 1) {
    if (n % i === 0) {
      splitA = i;
      break;
    }
  }
  const splitB = n / splitA;
  return {
    id: path,
    value: n,
    isPrime: false,
    left: buildFactorTree(splitA, `${path}L`),
    right: buildFactorTree(splitB, `${path}R`),
  };
}

interface PositionedNode {
  id: string;
  value: number;
  isPrime: boolean;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
}

function layoutFactorTree(root: TreeNode): {
  nodes: PositionedNode[];
  width: number;
  height: number;
} {
  let leafCursor = 0;
  let maxDepth = 0;
  const nodes: PositionedNode[] = [];
  const xStep = 56;
  const yStep = 60;
  const padX = 36;
  const padY = 34;

  const coords = new Map<string, { x: number; y: number }>();
  function assignCoords(node: TreeNode, depth: number): number {
    if (depth > maxDepth) maxDepth = depth;
    let x: number;
    if (!node.left && !node.right) {
      x = padX + leafCursor * xStep;
      leafCursor += 1;
    } else {
      const lx = node.left ? assignCoords(node.left, depth + 1) : 0;
      const rx = node.right ? assignCoords(node.right, depth + 1) : lx;
      x = (lx + rx) / 2;
    }
    coords.set(node.id, { x, y: padY + depth * yStep });
    return x;
  }

  assignCoords(root, 0);

  function collect(node: TreeNode, parent?: TreeNode) {
    const pos = coords.get(node.id)!;
    const pPos = parent ? coords.get(parent.id) : undefined;
    nodes.push({
      id: node.id,
      value: node.value,
      isPrime: node.isPrime,
      x: pos.x,
      y: pos.y,
      parentX: pPos?.x,
      parentY: pPos?.y,
    });
    if (node.left) collect(node.left, node);
    if (node.right) collect(node.right, node);
  }
  collect(root);

  const width = Math.max(220, padX * 2 + Math.max(1, leafCursor - 1) * xStep);
  const height = padY * 2 + maxDepth * yStep;
  return { nodes, width, height };
}

const PRESET_NUMBERS = [12, 18, 24, 36, 48, 60, 72, 96];

const ARC_COLORS = [
  '#0F2D59',
  '#1D4ED8',
  '#047857',
  '#B45309',
  '#7C3AED',
  '#BE123C',
  '#0E7490',
  '#4338CA',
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
    id: 'ex-1',
    tag: 'Alan ve Çevre',
    question:
      'Alanı 36 cm² ve kenar uzunlukları santimetre cinsinden tam sayı olan bir dikdörtgenin çevre uzunluğu en az ve en çok kaç cm olabilir?',
    steps: [
      'Dikdörtgenin kenar uzunlukları 36 sayısının pozitif çarpan çiftleridir.',
      'Çarpan çiftleri: (1 × 36), (2 × 18), (3 × 12), (4 × 9) ve (6 × 6).',
      'Çevre = 2 × (kısa kenar + uzun kenar) formülünden değerler: 74, 40, 30, 26 ve 24 cm olur.',
      'Kenarlar birbirine en yakın olduğunda (6 × 6 kare) çevre en küçük, en uzak olduğunda (1 × 36) çevre en büyük çıkar.',
    ],
    answer: 'En az 24 cm, en çok 74 cm',
  },
  {
    id: 'ex-2',
    tag: 'Tek Sayıda Çarpan',
    question:
      'Yalnızca 3 tane pozitif tam sayı çarpanı olan iki basamaklı en küçük ve en büyük doğal sayılar hangileridir?',
    steps: [
      'Pozitif çarpan sayısının tek olması için sayı bir tam kare olmalıdır.',
      '(a + 1) = 3 ⇒ a = 2 olduğundan aradığımız sayılar bir asal sayının karesi (p²) biçimindedir.',
      'Asal karelerini kontrol edelim: 2² = 4, 3² = 9 (tek basamaklı), 5² = 25, 7² = 49, 11² = 121 (üç basamaklı).',
    ],
    answer: 'En küçük 25 (1, 5, 25), en büyük 49 (1, 7, 49)',
  },
  {
    id: 'ex-3',
    tag: 'Kısa Yol Formülü',
    question: '72 sayısının pozitif tam sayı çarpanlarının sayısını listelemeden bulunuz.',
    steps: [
      '72 sayısını asal çarpanlarının üslü çarpımı şeklinde yazalım: 72 = 8 × 9 = 2³ × 3².',
      'Üsleri 1 artırıp birbiriyle çarpalım: (3 + 1) × (2 + 1) = 4 × 3.',
      'Sağlama: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72 olmak üzere gerçekten 12 çarpan vardır.',
    ],
    answer: '12 tane pozitif çarpanı vardır',
  },
  {
    id: 'ex-4',
    tag: 'Gökkuşağı Eşleştirme',
    question:
      'Küçükten büyüğe sıralanmış pozitif çarpanları 1, A, 4, 5, B, C, 25, D, 100 olan sayının verilmeyen çarpanlarının toplamı (A + B + C + D) kaçtır?',
    steps: [
      'En küçük çarpan ile en büyük çarpanın çarpımı sayıyı verir: 1 × 100 = 100.',
      'Dıştan içe eşleştirirsek: (1, 100), (A, D), (4, 25) ve (5, C) çiftleri oluşur; buradan 5 × C = 100 ⇒ C = 20.',
      '100 = 10² tam kare olduğundan ortadaki B tek başına kalır: B × B = 100 ⇒ B = 10.',
      'A × D = 100 ve 1 < A < 4 olduğundan A = 2, D = 50 olur.',
    ],
    answer: 'A + B + C + D = 2 + 10 + 20 + 50 = 82',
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
    id: 'pf-q1',
    stem: '48 doğal sayısının kaç tane pozitif tam sayı çarpanı vardır?',
    options: ['8', '9', '10', '12'],
    correctIndex: 2,
    explanation:
      '48 = 2⁴ × 3¹ olduğundan pozitif çarpan sayısı (4 + 1) × (1 + 1) = 10 tanedir: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.',
  },
  {
    id: 'pf-q2',
    stem: 'Aşağıdaki doğal sayılardan hangisinin pozitif tam sayı çarpanlarının sayısı tektir?',
    options: ['32', '45', '64', '72'],
    correctIndex: 2,
    explanation:
      'Sadece tam kare sayıların pozitif çarpan sayısı tektir. 64 = 8² = 2⁶ olduğundan 6 + 1 = 7 tane (tek sayıda) pozitif çarpanı vardır.',
  },
  {
    id: 'pf-q3',
    stem: 'Alanı 24 cm² ve kenar uzunlukları cm cinsinden tam sayı olan bir dikdörtgenin çevre uzunluğu en az kaç cm olabilir?',
    options: ['18 cm', '20 cm', '22 cm', '28 cm'],
    correctIndex: 1,
    explanation:
      '24’ün çarpan çiftleri (1×24), (2×12), (3×8), (4×6) şeklindedir. Kenarların birbirine en yakın olduğu 4×6 için çevre 2×(4+6) = 20 cm olur.',
  },
  {
    id: 'pf-q4',
    stem: 'Aşağıdakilerden hangisi 90 sayısının pozitif tam sayı çarpanlarından biri değildir?',
    options: ['15', '18', '25', '30'],
    correctIndex: 2,
    explanation:
      '90 sayısı 15 (90÷15=6), 18 (90÷18=5) ve 30 (90÷30=3) ile kalansız bölünür. 90÷25 işleminde 15 kalanı oluştuğu için 25 bir çarpan değildir.',
  },
  {
    id: 'pf-q5',
    stem: 'Küçükten büyüğe sıralanmış pozitif çarpanları 1, 2, a, 6, 9, b, 27, c olan doğal sayı için a + b + c toplamı kaçtır?',
    options: ['69', '72', '75', '78'],
    correctIndex: 2,
    explanation:
      'Ortadaki çarpan çiftinden sayı bulunur: 6 × 9 = 54. 54’ün çarpanları 1, 2, 3, 6, 9, 18, 27, 54 olduğundan a = 3, b = 18, c = 54’tür. Toplam: 3 + 18 + 54 = 75.',
  },
  {
    id: 'pf-q6',
    stem: 'İki basamaklı kaç tane doğal sayının yalnızca 3 tane pozitif tam sayı çarpanı vardır?',
    options: ['1', '2', '3', '4'],
    correctIndex: 1,
    explanation:
      'Tam olarak 3 pozitif çarpanı olan sayılar bir asal sayının karesidir (p²). İki basamaklı asal kareler yalnızca 5² = 25 ve 7² = 49 olduğundan 2 tanedir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function PositiveFactorsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PositiveFactorsPageProps) {
  const [selectedNumber, setSelectedNumber] = useState<number>(36);
  const [highlightedPairIndex, setHighlightedPairIndex] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-1');

  const analysis = useMemo(() => {
    const divisors = getPositiveDivisors(selectedNumber);
    const pairs = getFactorPairs(selectedNumber);
    const primeMap = getPrimeFactorsMap(selectedNumber);
    const divisionSteps = getDivisionSteps(selectedNumber);
    const primeEntries = Array.from(primeMap.entries());
    const factorizationText = primeEntries
      .map(([prime, exp]) => (exp > 1 ? `${prime}${toSuperscript(exp)}` : `${prime}`))
      .join(' × ');
    const countFormulaText = primeEntries
      .map(([, exp]) => `(${exp} + 1)`)
      .join(' × ');
    const sumOfDivisors = divisors.reduce((acc, v) => acc + v, 0);
    const isPerfectSquare = Number.isInteger(Math.sqrt(selectedNumber));
    const isPrime = isPrimeNumber(selectedNumber);
    const minPerimeter = pairs[pairs.length - 1]?.perimeter ?? 0;
    const maxPerimeter = pairs[0]?.perimeter ?? 0;
    const tree = layoutFactorTree(buildFactorTree(selectedNumber));

    return {
      divisors,
      pairs,
      primeEntries,
      divisionSteps,
      factorizationText,
      countFormulaText,
      sumOfDivisors,
      isPerfectSquare,
      isPrime,
      minPerimeter,
      maxPerimeter,
      tree,
    };
  }, [selectedNumber]);

  const handleSelectNumber = (next: number) => {
    const clamped = Math.min(120, Math.max(2, Math.floor(next) || 2));
    setSelectedNumber(clamped);
    setHighlightedPairIndex(null);
  };

  // Compute SVG rainbow arc geometry
  const rainbowGeo = useMemo(() => {
    const count = analysis.divisors.length;
    const spacing = count > 12 ? 44 : count > 9 ? 50 : 58;
    const padX = 36;
    const width = Math.max(320, padX * 2 + Math.max(1, count - 1) * spacing);
    const maxArcHeight = Math.min(175, Math.max(70, (count - 1) * 16 + 24));
    const baselineY = maxArcHeight + 34;
    const height = baselineY + 56;
    const xOf = (idx: number) => padX + idx * spacing;

    const arcs = analysis.pairs.map((pair, pIdx) => {
      const leftIdx = analysis.divisors.indexOf(pair.a);
      const rightIdx = analysis.divisors.indexOf(pair.b);
      const isSelf = leftIdx === rightIdx;
      const x1 = xOf(leftIdx);
      const x2 = xOf(rightIdx);
      const midX = (x1 + x2) / 2;
      const span = Math.max(1, rightIdx - leftIdx);
      const maxSpan = Math.max(1, count - 1);
      const arcH = isSelf
        ? 38
        : 36 + (span / maxSpan) * (maxArcHeight - 36);
      const color = ARC_COLORS[pIdx % ARC_COLORS.length];

      return {
        pair,
        pIdx,
        leftIdx,
        rightIdx,
        isSelf,
        x1,
        x2,
        midX,
        arcH,
        color,
      };
    });

    return { width, height, baselineY, xOf, arcs };
  }, [analysis]);

  const quizCorrectCount = MINI_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;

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
        <span className="text-slate-800 dark:text-slate-200">Pozitif Tam Sayıların Pozitif Çarpanları</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 1. Ünite · Çarpanlar ve Katlar
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Pozitif Tam Sayıların Pozitif Çarpanları
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Bir pozitif tam sayıyı kalansız bölen tüm doğal sayıları gökkuşağı eşleştirme
              diyagramı, dikdörtgen alan modelleri, asal çarpan ağacı ve LGS tarzı
              sorularla adım adım keşfet.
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
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white transition-colors hover:bg-[#193d73]"
              >
                EBOB–EKOK Laboratuvarına Geç
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Exact live visual summary */}
          <div className="grid w-full grid-cols-2 gap-3 sm:max-w-sm lg:w-72 lg:shrink-0">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Seçili Sayı</p>
              <p className="mt-1 text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {selectedNumber}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                {analysis.factorizationText}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Çarpan Sayısı</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {analysis.divisors.length}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {analysis.divisors.length % 2 === 1 ? 'Tek (Tam Kare)' : 'Çift Adet'}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Çarpan Toplamı</p>
              <p className="mt-1 text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {analysis.sumOfDivisors}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Sayı Türü</p>
              <p className="mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                {analysis.isPrime
                  ? 'Asal'
                  : analysis.isPerfectSquare
                    ? 'Tam Kare'
                    : 'Bileşik'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Core Concept Summary Cards */}
      <section className="mt-8" aria-labelledby="concepts-heading">
        <h2
          id="concepts-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Temel Kurallar ve Kazanım Özeti
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Çarpan = Bölen</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bir pozitif tam sayıyı <strong>kalansız bölen</strong> her pozitif tam sayı o
              sayının çarpanıdır. Her sayının en küçük pozitif çarpanı{' '}
              <strong className="tabular-nums">1</strong>, en büyüğü ise{' '}
              <strong>kendisidir</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">2. Çarpan Çiftleri</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Çarpanlar küçükten büyüğe sıralandığında baştan ve sondan aynı sıradaki iki
              sayının çarpımı daima verilen sayıyı verir. Örnek:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">12 → 1×12, 2×6, 3×4</span>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              3. Tam Karelerde Tek Adet
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tam kare olmayan sayıların çarpan sayısı <strong>çifttir</strong>. Tam kare
              sayılarda (16, 25, 36...) ortadaki çarpan kendisiyle eşleştiği için toplam
              çarpan sayısı <strong>tektir</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">4. Kısa Yol Formülü</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Sayı{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">
                p₁ᵃ · p₂ᵇ
              </span>{' '}
              şeklinde asal çarpanlarına ayrıldığında pozitif çarpan sayısı{' '}
              <span className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                (a+1)(b+1)
              </span>{' '}
              olur.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Rainbow Pairing Lab */}
      <section className="mt-10" aria-labelledby="rainbow-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Etkileşimli Laboratuvar
              </p>
              <h2
                id="rainbow-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Gökkuşağı (Çarpan Eşleştirme) Diyagramı
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                2 ile 120 arasında bir sayı seç; dıştan içe çarpan çiftlerini ve yayların
                üzerine tıklayarak her çarpımı incele.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="factor-number-input"
                className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-300"
              >
                Sayı Gir:
              </label>
              <input
                id="factor-number-input"
                type="number"
                min={2}
                max={120}
                value={selectedNumber}
                onChange={(e) => handleSelectNumber(Number(e.target.value))}
                className="h-10 w-24 rounded-lg border border-slate-300 bg-white px-3 text-center text-base font-bold text-[#0F2D59] tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
              />
            </div>
          </div>

          {/* Slider + Presets */}
          <div className="mt-5 flex flex-col gap-4 border-y border-slate-100 py-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800">
            <div className="flex flex-1 items-center gap-3">
              <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">2</span>
              <input
                type="range"
                min={2}
                max={120}
                value={selectedNumber}
                aria-label="İncelenecek sayıyı seç"
                onChange={(e) => handleSelectNumber(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-[#0F2D59]"
              />
              <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">120</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı seçim:</span>
              {PRESET_NUMBERS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleSelectNumber(num)}
                  className={`h-8 rounded-lg border px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                    selectedNumber === num
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Rainbow SVG Diagram */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-100 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox={`0 0 ${rainbowGeo.width} ${rainbowGeo.height}`}
              className="mx-auto h-auto min-w-[320px] max-w-full"
              style={{
                width:
                  analysis.divisors.length > 10
                    ? `${rainbowGeo.width}px`
                    : `${Math.min(rainbowGeo.width, 760)}px`,
              }}
              role="img"
              aria-label={`${selectedNumber} sayısının pozitif çarpanları ve gökkuşağı eşleştirme diyagramı`}
            >
              {/* Arcs */}
              {rainbowGeo.arcs.map((arc) => {
                const isActive =
                  highlightedPairIndex === null || highlightedPairIndex === arc.pIdx;
                const y = rainbowGeo.baselineY - 22;
                const d = arc.isSelf
                  ? `M ${arc.x1 - 10} ${y} C ${arc.x1 - 24} ${y - 46}, ${arc.x1 + 24} ${y - 46}, ${arc.x1 + 10} ${y}`
                  : `M ${arc.x1} ${y} Q ${arc.midX} ${y - arc.arcH * 1.45}, ${arc.x2} ${y}`;

                return (
                  <g
                    key={`arc-${arc.pIdx}`}
                    className="cursor-pointer"
                    onClick={() =>
                      setHighlightedPairIndex((prev) =>
                        prev === arc.pIdx ? null : arc.pIdx
                      )
                    }
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth={highlightedPairIndex === arc.pIdx ? 3.5 : 2.2}
                      strokeOpacity={isActive ? 0.92 : 0.16}
                      strokeDasharray={arc.isSelf ? '5 3' : undefined}
                      strokeLinecap="round"
                    />
                    {highlightedPairIndex === arc.pIdx && (
                      <g>
                        <rect
                          x={arc.midX - 38}
                          y={
                            arc.isSelf
                              ? y - 64
                              : y - arc.arcH * 0.725 - 14
                          }
                          width={76}
                          height={22}
                          rx={6}
                          fill={arc.color}
                        />
                        <text
                          x={arc.midX}
                          y={
                            arc.isSelf
                              ? y - 49
                              : y - arc.arcH * 0.725 + 1
                          }
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="#FFFFFF"
                        >
                          {arc.pair.a} × {arc.pair.b} = {selectedNumber}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Divisor Nodes */}
              {analysis.divisors.map((div, idx) => {
                const cx = rainbowGeo.xOf(idx);
                const cy = rainbowGeo.baselineY;
                const pairIdx = analysis.pairs.findIndex(
                  (p) => p.a === div || p.b === div
                );
                const color = ARC_COLORS[pairIdx % ARC_COLORS.length];
                const isSelected =
                  highlightedPairIndex === null || highlightedPairIndex === pairIdx;
                const isSquareMiddle = div * div === selectedNumber;

                return (
                  <g
                    key={`node-${div}`}
                    className="cursor-pointer"
                    onClick={() =>
                      setHighlightedPairIndex((prev) =>
                        prev === pairIdx ? null : pairIdx
                      )
                    }
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={19}
                      fill={isSelected ? color : '#E2E8F0'}
                      stroke={isSquareMiddle ? '#F59E0B' : '#FFFFFF'}
                      strokeWidth={isSquareMiddle ? 3 : 2}
                    />
                    <text
                      x={cx}
                      y={cy + 5}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill={isSelected ? '#FFFFFF' : '#64748B'}
                    >
                      {div}
                    </text>
                    {isSquareMiddle && (
                      <text
                        x={cx}
                        y={cy + 34}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#B45309"
                      >
                        √{selectedNumber}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Ordered Factor List & Pair Chips */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Küçükten Büyüğe Pozitif Çarpanlar ({analysis.divisors.length} adet)
              </p>
              <p className="mt-2 text-base font-bold leading-relaxed text-slate-900 tabular-nums dark:text-slate-100">
                {analysis.divisors.join(', ')}
              </p>
              {analysis.isPerfectSquare && (
                <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
                  <strong>{selectedNumber}</strong> bir tam kare sayı olduğu için{' '}
                  <strong className="tabular-nums">
                    {Math.sqrt(selectedNumber)} × {Math.sqrt(selectedNumber)}
                  </strong>{' '}
                  çarpanı bir kez yazılır ve toplam çarpan sayısı{' '}
                  <strong>tek ({analysis.divisors.length})</strong> olur.
                </p>
              )}
              {analysis.isPrime && (
                <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <strong>{selectedNumber}</strong> bir <strong>asal sayı</strong> olduğu
                  için yalnızca 1 ve kendisine ({selectedNumber}) bölünür.
                </p>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Çarpan Çiftleri (Bir çifte tıkla → diyagramda vurgula)
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {analysis.pairs.map((pair, pIdx) => {
                  const active = highlightedPairIndex === pIdx;
                  const color = ARC_COLORS[pIdx % ARC_COLORS.length];
                  return (
                    <button
                      key={`${pair.a}-${pair.b}`}
                      type="button"
                      onClick={() =>
                        setHighlightedPairIndex((prev) =>
                          prev === pIdx ? null : pIdx
                        )
                      }
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums transition-colors ${
                        active
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: active ? '#FFFFFF' : color }}
                        aria-hidden="true"
                      />
                      {pair.a} × {pair.b} = {selectedNumber}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rectangular Area Models */}
      <section className="mt-8" aria-labelledby="area-models-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
                Geometrik Yorum (LGS Klasik Soru Tipi)
              </p>
              <h2
                id="area-models-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Alanı {selectedNumber} br² Olan Dikdörtgenler
              </h2>
            </div>
            <p className="text-xs text-slate-600 tabular-nums dark:text-slate-400">
              En küçük çevre: <strong className="text-emerald-700 dark:text-emerald-400">{analysis.minPerimeter} br</strong>{' '}
              · En büyük çevre: <strong className="text-[#0F2D59] dark:text-amber-400">{analysis.maxPerimeter} br</strong>
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {analysis.pairs.map((pair, pIdx) => {
              const color = ARC_COLORS[pIdx % ARC_COLORS.length];
              const isMin = pair.perimeter === analysis.minPerimeter;
              const isMax = pair.perimeter === analysis.maxPerimeter && !isMin;
              // Scale rectangle visually while keeping true aspect ratio readable
              const maxDrawW = 190;
              const maxDrawH = 92;
              const scale = Math.min(maxDrawW / pair.b, maxDrawH / pair.a);
              const rectW = Math.max(24, Math.round(pair.b * scale));
              const rectH = Math.max(18, Math.round(pair.a * scale));
              const showGrid = pair.a <= 12 && pair.b <= 24;

              return (
                <div
                  key={`rect-${pair.a}-${pair.b}`}
                  onClick={() =>
                    setHighlightedPairIndex((prev) => (prev === pIdx ? null : pIdx))
                  }
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-colors ${
                    highlightedPairIndex === pIdx
                      ? 'border-[#0F2D59] bg-blue-50/40'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="tabular-nums text-slate-900 dark:text-slate-100">
                      {pair.a} × {pair.b} = {selectedNumber}
                    </span>
                    {isMin && (
                      <span className="text-emerald-700 dark:text-emerald-400">En küçük çevre</span>
                    )}
                    {isMax && <span className="text-[#0F2D59] dark:text-amber-400">En büyük çevre</span>}
                  </div>

                  <div className="my-4 flex min-h-[110px] items-center justify-center">
                    <div
                      className="relative flex items-center justify-center rounded border-2 text-xs font-bold text-white"
                      style={{
                        width: `${rectW}px`,
                        height: `${rectH}px`,
                        borderColor: color,
                        backgroundColor: color,
                        backgroundImage: showGrid
                          ? `linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)`
                          : undefined,
                        backgroundSize: showGrid
                          ? `${rectW / pair.b}px ${rectH / pair.a}px`
                          : undefined,
                      }}
                    >
                      {rectW >= 46 && rectH >= 24 && (
                        <span className="tabular-nums drop-shadow-sm">
                          {selectedNumber}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-xs text-slate-600 tabular-nums dark:border-slate-700/80 dark:text-slate-400">
                    <span>
                      Kenarlar: <strong>{pair.a}</strong> ve <strong>{pair.b}</strong>
                    </span>
                    <span>
                      Çevre: <strong className="text-slate-900 dark:text-slate-100">{pair.perimeter} br</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Factor Tree + Prime Factorization Shortcut */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Factor Tree SVG */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            Çarpan Ağacı Yöntemi
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {selectedNumber} Sayısının Çarpan Ağacı
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Yeşil daireler bölünemeyen <strong>asal çarpanları</strong> gösterir.
          </p>

          <div className="mt-4 flex min-h-[210px] items-center justify-center overflow-x-auto rounded-xl border border-slate-100 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox={`0 0 ${analysis.tree.width} ${analysis.tree.height}`}
              className="h-auto max-w-full"
              style={{ width: `${Math.min(480, analysis.tree.width)}px` }}
              role="img"
              aria-label={`${selectedNumber} sayısının çarpan ağacı`}
            >
              {analysis.tree.nodes.map((node) =>
                node.parentX !== undefined && node.parentY !== undefined ? (
                  <line
                    key={`edge-${node.id}`}
                    x1={node.parentX}
                    y1={node.parentY}
                    x2={node.x}
                    y2={node.y}
                    stroke="#94A3B8"
                    strokeWidth={2}
                  />
                ) : null
              )}
              {analysis.tree.nodes.map((node) => (
                <g key={`tnode-${node.id}`}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={18}
                    fill={node.isPrime ? '#047857' : '#0F2D59'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#FFFFFF"
                  >
                    {node.value}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Division Algorithm & (a+1)(b+1) Formula */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Asal Çarpan Algoritması ve Kısa Yol
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Pozitif Çarpan Sayısını Formülle Bulma
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Ladder */}
            <div className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Bölen Listesi</p>
              <div className="mt-2 font-mono text-sm">
                {analysis.divisionSteps.map((step, idx) => (
                  <div key={`${step.value}-${idx}`} className="flex items-center">
                    <span className="w-12 pr-2.5 text-right font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {step.value}
                    </span>
                    <span className="border-l-2 border-slate-400 pl-2.5 font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                      {step.divisor}
                    </span>
                  </div>
                ))}
                <div className="flex items-center">
                  <span className="w-12 pr-2.5 text-right font-semibold text-slate-400 tabular-nums">
                    1
                  </span>
                  <span className="border-l-2 border-slate-400 pl-2.5 text-slate-300">
                    —
                  </span>
                </div>
              </div>
            </div>

            {/* Formula readout */}
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Üslü Gösterim</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  {selectedNumber} = {analysis.factorizationText}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Üsleri 1 Artırıp Çarp
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {analysis.countFormulaText}
                </p>
                <p className="mt-1 text-base font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  = {analysis.divisors.length} pozitif çarpan
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Asal çarpanları:{' '}
                <strong className="tabular-nums text-slate-900 dark:text-slate-100">
                  {analysis.primeEntries.map(([p]) => p).join(', ')}
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="examples-heading">
        <h2
          id="examples-heading"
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
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                  Örnek {idx + 1} · {ex.tag}
                </span>
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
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
      <section className="mt-10" aria-labelledby="mini-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="mini-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek pozitif çarpan bilginizi hemen ölçün.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
              Doğru: {quizCorrectCount} / {MINI_QUIZ.length}
            </span>
            {quizAnsweredCount > 0 && (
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
            onClick={() => onNavigate({ name: 'factors' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            EBOB–EKOK Laboratuvarı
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
