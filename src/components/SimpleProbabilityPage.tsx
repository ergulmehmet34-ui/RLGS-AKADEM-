import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Dices,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SimpleProbabilityPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function formatFraction(num: number, den: number): string {
  if (den === 0) return '0';
  if (num === 0) return '0';
  if (num === den) return '1';
  const g = gcd(num, den);
  return `${num / g}/${den / g}`;
}

function formatTr(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  return n
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d += 1) {
    if (n % d === 0) return false;
  }
  return true;
}

function classifyProbability(num: number, den: number): string {
  if (den <= 0 || num <= 0) return 'İmkânsız';
  if (num >= den) return 'Kesin';
  const ratio = num / den;
  if (Math.abs(ratio - 0.5) < 1e-9) return 'Eşit olasılıklı';
  return ratio < 0.5 ? 'Daha az olasılıklı' : 'Daha fazla olasılıklı';
}

// Standard 3x3 SVG pip coordinates for dice values 1..6 (inside 100x100 viewBox)
const PIP_MAP: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72],
  ],
  3: [
    [28, 28],
    [50, 50],
    [72, 72],
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76],
  ],
};

function DieFace({ value, color = '#0F2D59', label }: { value: number; color?: string; label: string }) {
  const pips = PIP_MAP[value] ?? PIP_MAP[1];
  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg
        viewBox="0 0 100 100"
        className="h-20 w-20 sm:h-24 sm:w-24"
        role="img"
        aria-label={`${label}: ${value}`}
      >
        <rect
          x="4"
          y="4"
          width="92"
          height="92"
          rx="18"
          fill="#FFFFFF"
          stroke={color}
          strokeWidth="3.5"
        />
        {pips.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="9" fill={color} />
        ))}
      </svg>
      <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
        {label}: {value}
      </span>
    </div>
  );
}

interface DiceEventFilter {
  id: string;
  label: string;
  rule: string;
  match: (d1: number, d2: number) => boolean;
}

const DICE_FILTERS: DiceEventFilter[] = [
  { id: 'all', label: 'Tümü (36)', rule: 'Örnek uzayın tamamı', match: () => true },
  { id: 'sum-7', label: 'Toplamı 7', rule: 'd₁ + d₂ = 7', match: (a, b) => a + b === 7 },
  { id: 'sum-8', label: 'Toplamı 8', rule: 'd₁ + d₂ = 8', match: (a, b) => a + b === 8 },
  {
    id: 'sum-gt-9',
    label: 'Toplamı > 9',
    rule: 'd₁ + d₂ ≥ 10',
    match: (a, b) => a + b > 9,
  },
  { id: 'doubles', label: 'Aynı Sayı', rule: 'd₁ = d₂', match: (a, b) => a === b },
  {
    id: 'prod-even',
    label: 'Çarpımı Çift',
    rule: '(d₁ × d₂) çift sayı',
    match: (a, b) => (a * b) % 2 === 0,
  },
  {
    id: 'both-odd',
    label: 'İkisi de Tek',
    rule: 'd₁ ve d₂ tek sayı',
    match: (a, b) => a % 2 === 1 && b % 2 === 1,
  },
  {
    id: 'has-six',
    label: 'En Az Biri 6',
    rule: 'd₁ = 6 veya d₂ = 6',
    match: (a, b) => a === 6 || b === 6,
  },
  {
    id: 'sum-prime',
    label: 'Toplamı Asal',
    rule: 'd₁ + d₂ ∈ {2,3,5,7,11}',
    match: (a, b) => isPrime(a + b),
  },
  {
    id: 'sum-1',
    label: 'Toplamı 1',
    rule: 'İmkânsız olay (0 durum)',
    match: (a, b) => a + b === 1,
  },
];

// Theoretical counts for sum of two fair dice (2..12)
const SUM_THEORY: Record<number, number> = {
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 5,
  9: 4,
  10: 3,
  11: 2,
  12: 1,
};

const MARBLE_COLORS = [
  { id: 'red', label: 'Kırmızı', fill: '#DC2626', stroke: '#991B1B' },
  { id: 'blue', label: 'Mavi', fill: '#2563EB', stroke: '#1E40AF' },
  { id: 'amber', label: 'Sarı', fill: '#D97706', stroke: '#92400E' },
  { id: 'emerald', label: 'Yeşil', fill: '#059669', stroke: '#065F46' },
] as const;

type MarbleColorId = (typeof MARBLE_COLORS)[number]['id'];

const SCALE_CATEGORIES = [
  'İmkânsız',
  'Daha Az',
  'Eşit',
  'Daha Fazla',
  'Kesin',
] as const;

type ScaleCategory = (typeof SCALE_CATEGORIES)[number];

interface ScaleDrillItem {
  id: string;
  scenario: string;
  answer: ScaleCategory;
  proof: string;
}

const SCALE_DRILL: ScaleDrillItem[] = [
  {
    id: 'sd-1',
    scenario: 'Tek bir zar atıldığında üst yüze 7 gelmesi.',
    answer: 'İmkânsız',
    proof: 'Zarda yalnızca {1, 2, 3, 4, 5, 6} vardır. P = 0/6 = 0 (imkânsız).',
  },
  {
    id: 'sd-2',
    scenario: 'Tek bir zar atıldığında üst yüze çift sayı (2, 4, 6) gelmesi.',
    answer: 'Eşit',
    proof: '6 durumdan 3’ü çifttir. P = 3/6 = 1/2 (%50, eşit olasılıklı).',
  },
  {
    id: 'sd-3',
    scenario: 'Çift zar atıldığında toplamın 2 ile 12 arasında (sınırlar dâhil) olması.',
    answer: 'Kesin',
    proof: 'En küçük toplam 1+1 = 2, en büyük toplam 6+6 = 12’dir. P = 36/36 = 1 (kesin).',
  },
  {
    id: 'sd-4',
    scenario: 'Haftanın 7 gününden rastgele seçilen günün “C” harfi ile başlaması.',
    answer: 'Daha Az',
    proof: 'Cuma ve Cumartesi olmak üzere 2 gün vardır. P = 2/7 ≈ %28,6 (< %50).',
  },
  {
    id: 'sd-5',
    scenario: '1’den 10’a kadar (10 dâhil) kartlardan seçilen sayının asal olmaması.',
    answer: 'Daha Fazla',
    proof: 'Asallar: {2, 3, 5, 7} (4 tane). Asal olmayan: 6 tane. P = 6/10 = 3/5 (%60 > %50).',
  },
  {
    id: 'sd-6',
    scenario: 'Yılın 12 ayından rastgele seçilen bir ayın 30 günden az sürmesi.',
    answer: 'Daha Az',
    proof: 'Yalnızca Şubat ayı 30 günden az sürer. P = 1/12 ≈ %8,3 (< %50).',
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
    id: 'ex-1',
    tag: 'Örnek 1 · Çift Zar Toplamı',
    question:
      'Hilesiz iki zar birlikte atılıyor. Üst yüzlere gelen sayıların toplamının en az 10 olma olasılığı kaçtır?',
    steps: [
      'Tüm olası durum sayısı: 6 × 6 = 36',
      'Toplamı 10, 11 veya 12 olan durumlar: (4,6), (5,5), (5,6), (6,4), (6,5), (6,6)',
      'İstenen durum sayısı: 6',
      'Olasılık: P = 6/36 = 1/6',
    ],
    answer: '1/6',
  },
  {
    id: 'ex-2',
    tag: 'Örnek 2 · Tümleyen Olay (Olmama Olasılığı)',
    question:
      'İçinde 40 top bulunan bir torbadan rastgele çekilen topun kırmızı olma olasılığı 3/8’dir. Kırmızı olmama olasılığı kaçtır ve torbada kırmızı olmayan kaç top vardır?',
    steps: [
      'P(Kırmızı değil) = 1 − P(Kırmızı) = 1 − 3/8 = 5/8',
      'Kırmızı olmayan top sayısı = 40 × (5/8) = 25',
      'Kontrol: Kırmızı = 40 × (3/8) = 15. Toplam = 15 + 25 = 40.',
    ],
    answer: '5/8 ve 25 top',
  },
  {
    id: 'ex-3',
    tag: 'Örnek 3 · Bilinmeyen Eleman Sayısı',
    question:
      'Bir sınıfta 12 kız öğrenci ve bir miktar erkek öğrenci vardır. Rastgele seçilen öğrencinin erkek olma olasılığı 2/5 olduğuna göre sınıfta kaç erkek öğrenci vardır?',
    steps: [
      'Kız olma olasılığı = 1 − 2/5 = 3/5',
      'Sınıfın tamamı: 12 ÷ (3/5) = 12 × (5/3) = 20 öğrenci',
      'Erkek öğrenci sayısı: 20 − 12 = 8',
      'Kontrol: P(Erkek) = 8/20 = 2/5.',
    ],
    answer: '8 erkek öğrenci',
  },
  {
    id: 'ex-4',
    tag: 'Örnek 4 · Kelime Kartları (Tekrarlayan Harf)',
    question:
      '“OLASILIK” kelimesinin her harfi özdeş kartlara yazılıp bir torbaya atılıyor. Rastgele çekilen bir kartta sesli harf yazma olasılığı kaçtır?',
    steps: [
      'Harfleri ayrı ayrı say: O, L, A, S, I, L, I, K → toplam 8 kart',
      'Sesli harfler: O, A, I, I → 4 kart (“I” iki kez sayılır!)',
      'Olasılık: P = 4/8 = 1/2',
    ],
    answer: '1/2 (%50)',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 'ol-1',
    stem: 'Hilesiz bir çift zar birlikte atıldığında üst yüzlerdeki sayıların birbirine eşit (aynı) gelme olasılığı kaçtır?',
    options: ['1/12', '1/6', '1/4', '1/3'],
    correctIndex: 1,
    explanation:
      'Aynı gelen durumlar: (1,1), (2,2), (3,3), (4,4), (5,5), (6,6) → 6 durum. P = 6/36 = 1/6.',
  },
  {
    id: 'ol-2',
    stem: 'Hilesiz iki zar birlikte atıldığında üst yüzlerdeki sayıların toplamının 9 olma olasılığı kaçtır?',
    options: ['1/12', '1/9', '1/6', '5/36'],
    correctIndex: 1,
    explanation:
      'Toplamı 9 olanlar: (3,6), (4,5), (5,4), (6,3) → 4 durum. P = 4/36 = 1/9.',
  },
  {
    id: 'ol-3',
    stem: 'Bir kutuda 5 kırmızı, 7 mavi ve 8 sarı bilye vardır. Rastgele çekilen bir bilyenin sarı olmama olasılığı kaçtır?',
    options: ['2/5', '1/2', '3/5', '3/4'],
    correctIndex: 2,
    explanation:
      'Toplam bilye = 5 + 7 + 8 = 20. Sarı olmayan = 5 + 7 = 12. P = 12/20 = 3/5.',
  },
  {
    id: 'ol-4',
    stem: 'Bir olayın olma olasılığı 5/12 olduğuna göre bu olayın olmama olasılığı kaçtır?',
    options: ['5/12', '6/12', '7/12', '1/2'],
    correctIndex: 2,
    explanation: 'P(A′) = 1 − P(A) = 1 − 5/12 = 7/12.',
  },
  {
    id: 'ol-5',
    stem: '1’den 20’ye kadar (20 dâhil) numaralandırılmış özdeş kartlardan rastgele çekilen bir kartın tam kare sayı olma olasılığı kaçtır?',
    options: ['1/10', '3/20', '1/5', '1/4'],
    correctIndex: 2,
    explanation:
      '1–20 arasındaki tam kare sayılar: 1, 4, 9, 16 (4 tane). P = 4/20 = 1/5.',
  },
  {
    id: 'ol-6',
    stem: 'Hilesiz bir çift zar atıldığında üst yüzlere gelen iki sayının çarpımının tek sayı olma olasılığı kaçtır?',
    options: ['1/6', '1/4', '1/3', '1/2'],
    correctIndex: 1,
    explanation:
      'Çarpımın tek olması için her iki zar da tek olmalıdır ({1,3,5} × {1,3,5} = 9 durum). P = 9/36 = 1/4.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function SimpleProbabilityPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SimpleProbabilityPageProps) {
  // Double dice state
  const [die1, setDie1] = useState(3);
  const [die2, setDie2] = useState(4);
  const [activeFilterId, setActiveFilterId] = useState('sum-7');
  const [customSum, setCustomSum] = useState<number | null>(null);
  const [rollHistory, setRollHistory] = useState<number[]>([]);
  const [eventHitCount, setEventHitCount] = useState(0);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>([3, 4]);

  // Marble bag state
  const [marbles, setMarbles] = useState<Record<MarbleColorId, number>>({
    red: 4,
    blue: 3,
    amber: 2,
    emerald: 1,
  });
  const [drawnLog, setDrawnLog] = useState<MarbleColorId[]>([]);

  // Scale drill & quiz state
  const [scaleAnswers, setScaleAnswers] = useState<Record<string, ScaleCategory>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-4');

  const activeFilter = useMemo(() => {
    if (customSum !== null) {
      return {
        id: `custom-${customSum}`,
        label: `Toplamı ${customSum}`,
        rule: `d₁ + d₂ = ${customSum}`,
        match: (a: number, b: number) => a + b === customSum,
      };
    }
    return DICE_FILTERS.find((f) => f.id === activeFilterId) ?? DICE_FILTERS[0];
  }, [activeFilterId, customSum]);

  const diceStats = useMemo(() => {
    const matchedPairs: [number, number][] = [];
    for (let a = 1; a <= 6; a += 1) {
      for (let b = 1; b <= 6; b += 1) {
        if (activeFilter.match(a, b)) matchedPairs.push([a, b]);
      }
    }
    const favorable = matchedPairs.length;
    const total = 36;
    const percent = (favorable / total) * 100;
    const sumCounts: Record<number, number> = {};
    for (let s = 2; s <= 12; s += 1) sumCounts[s] = 0;
    rollHistory.forEach((s) => {
      sumCounts[s] = (sumCounts[s] ?? 0) + 1;
    });
    return {
      favorable,
      total,
      percent,
      complement: total - favorable,
      sumCounts,
      matchedPairs,
    };
  }, [activeFilter, rollHistory]);

  const rollMany = (times: number) => {
    let lastA = die1;
    let lastB = die2;
    const nextSums: number[] = [];
    let hits = 0;
    for (let i = 0; i < times; i += 1) {
      const a = Math.floor(Math.random() * 6) + 1;
      const b = Math.floor(Math.random() * 6) + 1;
      lastA = a;
      lastB = b;
      nextSums.push(a + b);
      if (activeFilter.match(a, b)) hits += 1;
    }
    setDie1(lastA);
    setDie2(lastB);
    setSelectedCell([lastA, lastB]);
    setRollHistory((prev) => [...prev, ...nextSums]);
    setEventHitCount((prev) => prev + hits);
  };

  const resetDiceLab = () => {
    setRollHistory([]);
    setEventHitCount(0);
    setDie1(3);
    setDie2(4);
    setSelectedCell([3, 4]);
  };

  const selectDiceFilter = (filterId: string) => {
    setActiveFilterId(filterId);
    setCustomSum(null);
    setRollHistory([]);
    setEventHitCount(0);
  };

  const selectCustomSum = (s: number) => {
    setCustomSum(s);
    setRollHistory([]);
    setEventHitCount(0);
  };

  // Marble bag derived values
  const marbleList = useMemo(() => {
    const arr: MarbleColorId[] = [];
    MARBLE_COLORS.forEach((c) => {
      for (let i = 0; i < marbles[c.id]; i += 1) arr.push(c.id);
    });
    return arr;
  }, [marbles]);

  const drawMarbles = (count: number) => {
    if (marbleList.length === 0) return;
    const drawn: MarbleColorId[] = [];
    for (let i = 0; i < count; i += 1) {
      drawn.push(marbleList[Math.floor(Math.random() * marbleList.length)]);
    }
    setDrawnLog((prev) => [...drawn.reverse(), ...prev].slice(0, 30));
  };

  const scaleAnswered = Object.keys(scaleAnswers).length;
  const scaleCorrect = SCALE_DRILL.filter((d) => scaleAnswers[d.id] === d.answer).length;

  const quizAnswered = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] !== undefined).length;
  const quizCorrect = QUIZ_ITEMS.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

  const currentMatch = activeFilter.match(die1, die2);
  const expRate = rollHistory.length > 0 ? (eventHitCount / rollHistory.length) * 100 : null;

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
        <button
          type="button"
          onClick={() => onNavigate({ name: 'data-analysis' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Veri Analizi
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Basit Olayların Olma Olasılığı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · Veri Analizi · Olasılık Laboratuvarı
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl dark:text-slate-100">
            Basit Olayların Olma Olasılığı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İstenen ve tüm olası durum sayılarını canlı çift zar etkinliğiyle keşfet,
            36 elemanlı örnek uzayda teorik ve deneysel olasılığı karşılaştır, torbadan
            top çekme ve LGS sorularıyla konuyu pekiştir.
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Formül</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            İstenen / Tüm Durum
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Değer Aralığı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            0 ≤ P(A) ≤ 1
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Çift Zar Örnek Uzayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 × 6 = 36 durum
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* 4 Core Rules */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">01. Formül</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Olasılık Hesabı
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Eş olasılıklı bir deneyde <span className="font-mono">P(A)</span> = istenen
            çıktı sayısı ÷ tüm çıktı sayısıdır.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">02. Sınırlar</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            İmkânsız ve Kesin
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Gerçekleşmesi olanaksız olay <span className="font-mono">0</span>, her
            durumda gerçekleşen olay <span className="font-mono">1</span> olasılığa
            sahiptir.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">03. Tümleyen</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Olma + Olmama = 1
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Bir olayın olma ve olmama olasılıkları toplamı daima 1’dir:{' '}
            <span className="font-mono">P(A′) = 1 − P(A)</span>.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">04. Kıyas</p>
          <h2 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Az / Eşit / Fazla
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Olasılık 1/2’den küçükse daha az, 1/2’ye eşitse eşit, 1/2’den büyükse daha
            fazla olasılıklıdır.
          </p>
        </div>
      </section>

      {/* SECTION 1: Double Dice Interactive Lab */}
      <section className="mt-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Çift Zar Atma Etkinliği (36 Durumlu Örnek Uzay)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Bir olay koşulu seç, iki zarı birlikte at ve 6×6 tablodaki istenen durumları
            canlı izle. Çoklu atış yaparak deneysel oranın teorik olasılığa nasıl
            yaklaştığını gör.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Event Filter Chips */}
          <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Olay seç:</span>
              {DICE_FILTERS.map((f) => {
                const active = customSum === null && activeFilterId === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => selectDiceFilter(f.id)}
                    className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                Özel toplam:
              </span>
              {Array.from({ length: 11 }, (_, i) => i + 2).map((sumVal) => {
                const active = customSum === sumVal;
                return (
                  <button
                    key={sumVal}
                    type="button"
                    onClick={() => selectCustomSum(sumVal)}
                    className={`h-7 min-w-[30px] rounded-md border px-2 font-mono text-xs font-semibold transition-colors tabular-nums ${
                      active
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {sumVal}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Zone Dice Stage + 6x6 Sample Space */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left: Live Dice + Controls + Stats */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-center gap-6 py-2">
                  <DieFace value={die1} color="#0F2D59" label="1. Zar" />
                  <span className="font-display text-2xl font-bold text-slate-300">+</span>
                  <DieFace value={die2} color="#2563EB" label="2. Zar" />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                  <span className="font-mono font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                    Toplam = {die1 + die2} · Çarpım = {die1 * die2}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      currentMatch ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {currentMatch ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Olayı sağladı
                      </>
                    ) : (
                      'Olayı sağlamadı'
                    )}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => rollMany(1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] whitespace-nowrap"
                  >
                    <Dices className="h-4 w-4" aria-hidden="true" />
                    1 Kez At
                  </button>
                  <button
                    type="button"
                    onClick={() => rollMany(10)}
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    10 Atış
                  </button>
                  <button
                    type="button"
                    onClick={() => rollMany(50)}
                    className="h-10 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    50 Atış
                  </button>
                  {rollHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={resetDiceLab}
                      className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Sıfırla
                    </button>
                  )}
                </div>
              </div>

              {/* Exact Theoretical vs Experimental Readout */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                  Seçili Olay: {activeFilter.label} ({activeFilter.rule})
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-slate-500 dark:text-slate-400">Teorik Olasılık</p>
                    <p className="mt-1 font-mono text-xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {diceStats.favorable}/36
                    </p>
                    <p className="mt-0.5 font-mono text-slate-600 tabular-nums dark:text-slate-400">
                      Sade: {formatFraction(diceStats.favorable, 36)} · %
                      {formatTr(diceStats.percent, 1)}
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-slate-500 dark:text-slate-400">Deneysel Oran</p>
                    <p className="mt-1 font-mono text-xl font-bold text-blue-700 tabular-nums dark:text-blue-400">
                      {rollHistory.length > 0
                        ? `${eventHitCount}/${rollHistory.length}`
                        : '—'}
                    </p>
                    <p className="mt-0.5 font-mono text-slate-600 tabular-nums dark:text-slate-400">
                      {expRate !== null ? `%${formatTr(expRate, 1)}` : 'Atış yap'}
                    </p>
                  </div>
                </div>

                <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600 tabular-nums dark:border-slate-800 dark:text-slate-400">
                  <strong>Olmama olasılığı P(A′):</strong>{' '}
                  <span className="font-mono text-slate-900 dark:text-slate-100">
                    {diceStats.complement}/36 = {formatFraction(diceStats.complement, 36)}
                  </span>{' '}
                  · Sınıf: <strong>{classifyProbability(diceStats.favorable, 36)}</strong>
                </p>
              </div>
            </div>

            {/* Right: 6x6 Sample Space Matrix */}
            <div className="lg:col-span-7">
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    6×6 Çift Zar Örnek Uzay Tablosu (1. Zar, 2. Zar)
                  </span>
                  <span className="font-mono text-slate-600 tabular-nums dark:text-slate-400">
                    Vurgulanan: {diceStats.favorable} / 36 hücre
                  </span>
                </div>

                <table className="w-full min-w-[420px] border-separate border-spacing-1 text-center font-mono text-xs tabular-nums">
                  <thead>
                    <tr>
                      <th className="p-1.5 text-[11px] font-sans font-semibold text-slate-500 dark:text-slate-400">
                        d₁ \ d₂
                      </th>
                      {[1, 2, 3, 4, 5, 6].map((b) => (
                        <th
                          key={b}
                          className="rounded-md bg-blue-50 p-1.5 font-bold text-[#2563EB] dark:bg-blue-950/40"
                        >
                          {b}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[1, 2, 3, 4, 5, 6].map((a) => (
                      <tr key={a}>
                        <th className="rounded-md bg-slate-200/70 p-1.5 font-bold text-[#0F2D59] dark:bg-slate-800 dark:text-amber-400">
                          {a}
                        </th>
                        {[1, 2, 3, 4, 5, 6].map((b) => {
                          const matched = activeFilter.match(a, b);
                          const isSelected =
                            selectedCell?.[0] === a && selectedCell?.[1] === b;
                          return (
                            <td key={`${a}-${b}`}>
                              <button
                                type="button"
                                onClick={() => {
                                  setDie1(a);
                                  setDie2(b);
                                  setSelectedCell([a, b]);
                                }}
                                className={`flex h-10 w-full flex-col items-center justify-center rounded-md border text-[11px] font-semibold transition-colors ${
                                  matched
                                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-600'
                                } ${
                                  isSelected ? 'ring-2 ring-amber-500 ring-offset-1' : ''
                                }`}
                              >
                                <span>
                                  {a},{b}
                                </span>
                                <span
                                  className={`text-[9px] font-normal ${
                                    matched ? 'text-blue-200' : 'text-slate-400'
                                  }`}
                                >
                                  Σ{a + b}
                                </span>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Herhangi bir hücreye tıklayarak o atışı zarlarda görüntüleyebilirsin.
                </p>
              </div>
            </div>
          </div>

          {/* Sum Distribution SVG Chart (Theoretical vs Experimental) */}
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Toplam Dağılımı (2–12): Teorik Olasılık vs. Deneysel Atışlar
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-xs bg-slate-300" />
                  Teorik (%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0F2D59]" />
                  Deneysel (%) {rollHistory.length > 0 ? `(${rollHistory.length} atış)` : ''}
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 660 190"
              className="mt-3 h-auto w-full"
              role="img"
              aria-label="Çift zar toplamları teorik ve deneysel dağılım grafiği"
            >
              {[0, 0.1, 0.2, 0.25].map((pct) => {
                const y = 148 - (pct / 0.28) * 120;
                return (
                  <g key={pct}>
                    <line
                      x1="44"
                      y1={y}
                      x2="640"
                      y2={y}
                      stroke={pct === 0 ? '#64748B' : '#E2E8F0'}
                      strokeWidth={pct === 0 ? '1.4' : '1'}
                    />
                    <text
                      x="38"
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      %{Math.round(pct * 100)}
                    </text>
                  </g>
                );
              })}

              {Array.from({ length: 11 }, (_, i) => i + 2).map((sumVal, idx) => {
                const slotX = 52 + idx * 53;
                const theoPct = SUM_THEORY[sumVal] / 36;
                const expPct =
                  rollHistory.length > 0
                    ? (diceStats.sumCounts[sumVal] ?? 0) / rollHistory.length
                    : 0;
                const theoH = Math.min(125, (theoPct / 0.28) * 120);
                const expH = Math.min(125, (expPct / 0.28) * 120);

                return (
                  <g key={sumVal}>
                    <rect
                      x={slotX}
                      y={148 - theoH}
                      width="18"
                      height={theoH}
                      rx="2"
                      fill="#CBD5E1"
                    />
                    {rollHistory.length > 0 && (
                      <rect
                        x={slotX + 20}
                        y={148 - expH}
                        width="18"
                        height={expH}
                        rx="2"
                        fill="#0F2D59"
                      />
                    )}
                    <text
                      x={slotX + (rollHistory.length > 0 ? 19 : 9)}
                      y="168"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#334155"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {sumVal}
                    </text>
                    <text
                      x={slotX + (rollHistory.length > 0 ? 19 : 9)}
                      y="182"
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="#64748B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {SUM_THEORY[sumVal]}/36
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* SECTION 2: Marble Bag Simulator */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          2. Torbadan Top Çekme Laboratuvarı
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Renk sayılarını değiştirerek her rengin çekilme olasılığını, kesin/imkânsız
          sınırını ve çekim sonuçlarını incele.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
          {/* Left: Marble Controls */}
          <div className="space-y-3 lg:col-span-5">
            {MARBLE_COLORS.map((c) => (
              <div
                key={c.id}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ backgroundColor: c.fill }}
                    />
                    {c.label}
                  </span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {marbles[c.id]} top
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={marbles[c.id]}
                  aria-label={`${c.label} top sayısı`}
                  onChange={(e) =>
                    setMarbles((prev) => ({ ...prev, [c.id]: Number(e.target.value) }))
                  }
                  className="mt-2 w-full accent-[#0F2D59]"
                />
              </div>
            ))}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={marbleList.length === 0}
                onClick={() => drawMarbles(1)}
                className="h-9 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white hover:bg-[#193d73] disabled:opacity-40 whitespace-nowrap"
              >
                1 Top Çek
              </button>
              <button
                type="button"
                disabled={marbleList.length === 0}
                onClick={() => drawMarbles(10)}
                className="h-9 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                10 Kez Çek
              </button>
              <button
                type="button"
                onClick={() => {
                  setMarbles({ red: 4, blue: 3, amber: 2, emerald: 1 });
                  setDrawnLog([]);
                }}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Sıfırla
              </button>
            </div>
          </div>

          {/* Right: Visual Bag + Exact Table */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Torba İçeriği ({marbleList.length} top)
                </span>
                {drawnLog.length > 0 && (
                  <span className="font-mono text-slate-600 tabular-nums dark:text-slate-400">
                    Son çekimler gösteriliyor
                  </span>
                )}
              </div>

              {marbleList.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  Torbada hiç top yok. En az bir rengi artır.
                </p>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {marbleList.map((colorId, idx) => {
                    const meta = MARBLE_COLORS.find((m) => m.id === colorId)!;
                    return (
                      <span
                        key={`${colorId}-${idx}`}
                        title={meta.label}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold text-white"
                        style={{
                          backgroundColor: meta.fill,
                          borderColor: meta.stroke,
                        }}
                      >
                        {meta.label[0]}
                      </span>
                    );
                  })}
                </div>
              )}

              {drawnLog.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
                  <span className="mr-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Çekilenler:
                  </span>
                  {drawnLog.map((colorId, idx) => {
                    const meta = MARBLE_COLORS.find((m) => m.id === colorId)!;
                    return (
                      <span
                        key={`${colorId}-draw-${idx}`}
                        className="inline-block h-4 w-4 rounded-full"
                        title={meta.label}
                        style={{ backgroundColor: meta.fill }}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2 pr-3 font-semibold">Renk</th>
                    <th className="py-2 px-2 text-right font-semibold">Adet</th>
                    <th className="py-2 px-2 text-right font-semibold">Kesir</th>
                    <th className="py-2 px-2 text-right font-semibold">Yüzde</th>
                    <th className="py-2 pl-2 text-right font-semibold">Olasılık Sınıfı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums dark:divide-slate-800">
                  {MARBLE_COLORS.map((c) => {
                    const count = marbles[c.id];
                    const total = marbleList.length;
                    const pct = total > 0 ? (count / total) * 100 : 0;
                    return (
                      <tr key={c.id} className="text-slate-800 dark:text-slate-200">
                        <td className="py-2 pr-3 font-sans font-semibold text-slate-900 dark:text-slate-100">
                          {c.label}
                        </td>
                        <td className="py-2 px-2 text-right">{count}</td>
                        <td className="py-2 px-2 text-right font-semibold text-[#0F2D59] dark:text-amber-400">
                          {total > 0 ? `${count}/${total} (${formatFraction(count, total)})` : '—'}
                        </td>
                        <td className="py-2 px-2 text-right">
                          {total > 0 ? `%${formatTr(pct, 1)}` : '—'}
                        </td>
                        <td className="py-2 pl-2 text-right font-sans text-slate-600 dark:text-slate-400">
                          {total > 0 ? classifyProbability(count, total) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Probability Scale & Classifier */}
      <section className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Olasılık Ölçeği ve Sınıflandırma Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen her olayı 0 ile 1 arasındaki uygun olasılık bölgesine yerleştir.
            </p>
          </div>
          {scaleAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {scaleCorrect}/{SCALE_DRILL.length} doğru
            </span>
          )}
        </div>

        {/* Visual Probability Scale SVG */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <svg
            viewBox="0 0 680 78"
            className="h-auto w-full"
            role="img"
            aria-label="0 ile 1 arası olasılık ölçeği"
          >
            <line x1="40" y1="32" x2="640" y2="32" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
            <line x1="40" y1="32" x2="340" y2="32" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
            <line x1="340" y1="32" x2="640" y2="32" stroke="#059669" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
            {[
              { x: 40, val: '0', label: 'İmkânsız', color: '#DC2626' },
              { x: 190, val: '1/4', label: 'Daha Az', color: '#2563EB' },
              { x: 340, val: '1/2', label: 'Eşit', color: '#0F2D59' },
              { x: 490, val: '3/4', label: 'Daha Fazla', color: '#059669' },
              { x: 640, val: '1', label: 'Kesin', color: '#047857' },
            ].map((pt) => (
              <g key={pt.val}>
                <circle cx={pt.x} cy="32" r="8" fill={pt.color} stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x={pt.x}
                  y="16"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={pt.color}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.val}
                </text>
                <text
                  x={pt.x}
                  y="62"
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="#334155"
                  fontFamily="DM Sans, sans-serif"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="mt-4 space-y-2.5">
          {SCALE_DRILL.map((item, idx) => {
            const chosen = scaleAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    <span className="mr-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {idx + 1}.
                    </span>
                    {item.scenario}
                  </p>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {SCALE_CATEGORIES.map((cat) => {
                      const selected = chosen === cat;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                      if (selected) {
                        cls =
                          cat === item.answer
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-red-300 bg-red-50 text-red-800';
                      }
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() =>
                            setScaleAnswers((prev) => ({ ...prev, [item.id]: cat }))
                          }
                          className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${cls}`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed dark:border-slate-800 ${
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
                      {item.proof}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 4 Worked LGS Examples */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. Çözümlü LGS Örnekleri
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {WORKED_EXAMPLES.map((ex) => (
            <article
              key={ex.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">{ex.tag}</p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {ex.question}
              </p>
              <ol className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {ex.steps.map((step, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-mono font-semibold text-slate-400">
                      {i + 1}.
                    </span>
                    <span className="font-mono">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-800 dark:border-slate-800 dark:text-emerald-300">
                Sonuç: <span className="font-mono">{ex.answer}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 5: 6-MCQ Mini Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru cevabı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{QUIZ_ITEMS.length} yanıtlandı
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
          {QUIZ_ITEMS.map((question, qIdx) => {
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
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-400">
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
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'data-analysis' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Veri Analizi Laboratuvarı
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'line-bar-graphs' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Çizgi ve Sütun Grafikleri
          </button>
        </div>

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
  );
}
