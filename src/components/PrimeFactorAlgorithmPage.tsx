import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PrimeFactorAlgorithmPageProps {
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

interface AlgorithmStep {
  dividend: number;
  divisor: number;
  quotient: number;
  skippedPrimes: number[];
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function buildAlgorithmSteps(initial: number): AlgorithmStep[] {
  const steps: AlgorithmStep[] = [];
  let current = Math.max(2, Math.floor(initial));
  let d = 2;
  let skipped: number[] = [];

  while (current > 1) {
    if (current % d === 0) {
      const quotient = current / d;
      steps.push({
        dividend: current,
        divisor: d,
        quotient,
        skippedPrimes: skipped,
      });
      current = quotient;
      skipped = [];
    } else {
      if (isPrime(d)) skipped.push(d);
      d = d === 2 ? 3 : d + 2;
      while (!isPrime(d)) d += 2;
    }
  }
  return steps;
}

function getPrimeExponents(steps: AlgorithmStep[]): [number, number][] {
  const map = new Map<number, number>();
  steps.forEach((s) => {
    map.set(s.divisor, (map.get(s.divisor) ?? 0) + 1);
  });
  return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
}

function formatExponents(entries: [number, number][]): string {
  return entries
    .map(([prime, exp]) => (exp > 1 ? `${prime}${toSuperscript(exp)}` : `${prime}`))
    .join(' × ');
}

const PRESET_NUMBERS = [12, 24, 36, 48, 60, 72, 90, 120, 180, 252, 360];
const PRACTICE_POOL = [42, 48, 54, 72, 84, 96, 108, 120, 140, 150, 180, 210];
const PRACTICE_DIVISOR_BUTTONS = [2, 3, 5, 7, 11, 13];

interface ReversePuzzle {
  id: string;
  label: string;
  divisors: number[]; // top to bottom
}

const REVERSE_PUZZLES: ReversePuzzle[] = [
  { id: 'rev-1', label: 'Örnek 1 (60)', divisors: [2, 2, 3, 5] },
  { id: 'rev-2', label: 'Örnek 2 (126)', divisors: [2, 3, 3, 7] },
  { id: 'rev-3', label: 'Örnek 3 (120)', divisors: [2, 2, 2, 3, 5] },
  { id: 'rev-4', label: 'Örnek 4 (525)', divisors: [3, 5, 5, 7] },
];

const LETTER_NAMES = ['A', 'B', 'C', 'D', 'E', 'F'];

interface WorkedExample {
  id: string;
  tag: string;
  question: string;
  ladder: { left: string; right: string }[];
  steps: string[];
  answer: string;
}

const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'alg-ex-1',
    tag: 'Standart Algoritma',
    question:
      '120 sayısını asal çarpan algoritma yöntemiyle asal çarpanlarına ayırıp üslü ifadelerin çarpımı şeklinde yazınız.',
    ladder: [
      { left: '120', right: '2' },
      { left: '60', right: '2' },
      { left: '30', right: '2' },
      { left: '15', right: '3' },
      { left: '5', right: '5' },
      { left: '1', right: '' },
    ],
    steps: [
      'En küçük asal sayı olan 2 ile bölerek başlayalım: 120 ÷ 2 = 60, 60 ÷ 2 = 30, 30 ÷ 2 = 15.',
      '15 sayısı 2’ye tam bölünmediği için bir sonraki asal sayı olan 3’e geçelim: 15 ÷ 3 = 5.',
      '5 sayısı 5’e bölünür: 5 ÷ 5 = 1 elde edilir ve işlem biter.',
    ],
    answer: '120 = 2³ × 3 × 5 (Asal çarpanları: 2, 3, 5)',
  },
  {
    id: 'alg-ex-2',
    tag: 'Ters (Harfli) Algoritma',
    question:
      'Yandaki asal çarpan algoritmasında her harf farklı bir doğal sayıyı temsil ettiğine göre A + B + C + D toplamı kaçtır?',
    ladder: [
      { left: 'A', right: '2' },
      { left: 'B', right: '3' },
      { left: 'C', right: '3' },
      { left: 'D', right: '5' },
      { left: '1', right: '' },
    ],
    steps: [
      'En alttaki 1’den başlayıp sağdaki asal bölenlerle çarparak yukarı çıkalım.',
      'D = 1 × 5 = 5, C = 5 × 3 = 15, B = 15 × 3 = 45, A = 45 × 2 = 90.',
      'Toplam: 90 + 45 + 15 + 5 = 155 bulunur.',
    ],
    answer: 'A + B + C + D = 155',
  },
  {
    id: 'alg-ex-3',
    tag: 'Üsleri Bulma',
    question: '180 = 2ᵃ × 3ᵇ × 5ᶜ olduğuna göre a + b + c toplamı kaçtır?',
    ladder: [
      { left: '180', right: '2' },
      { left: '90', right: '2' },
      { left: '45', right: '3' },
      { left: '15', right: '3' },
      { left: '5', right: '5' },
      { left: '1', right: '' },
    ],
    steps: [
      'Sağ sütunda 2 sayısı 2 kez, 3 sayısı 2 kez ve 5 sayısı 1 kez yer alır.',
      '180 = 2² × 3² × 5¹ eşitliğinden a = 2, b = 2, c = 1 olur.',
    ],
    answer: 'a + b + c = 2 + 2 + 1 = 5',
  },
  {
    id: 'alg-ex-4',
    tag: 'Farklı Asal Çarpanlar',
    question:
      '210 sayısının asal çarpan algoritmasını kullanarak farklı asal çarpanlarının toplamını bulunuz.',
    ladder: [
      { left: '210', right: '2' },
      { left: '105', right: '3' },
      { left: '35', right: '5' },
      { left: '7', right: '7' },
      { left: '1', right: '' },
    ],
    steps: [
      '210 ÷ 2 = 105, 105 ÷ 3 = 35, 35 ÷ 5 = 7 ve 7 ÷ 7 = 1.',
      'Sağ sütundaki birbirinden farklı asal çarpanlar: 2, 3, 5 ve 7’dir.',
    ],
    answer: '2 + 3 + 5 + 7 = 17',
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
    id: 'pfa-q1',
    stem: '96 sayısının asal çarpanlarının çarpımı şeklinde üslü yazılışı aşağıdakilerden hangisidir?',
    options: ['2⁴ × 3²', '2⁵ × 3', '2³ × 3²', '2⁶ × 3'],
    correctIndex: 1,
    explanation:
      '96 ÷ 2 = 48, 48 ÷ 2 = 24, 24 ÷ 2 = 12, 12 ÷ 2 = 6, 6 ÷ 2 = 3, 3 ÷ 3 = 1 olduğundan 96 = 2⁵ × 3’tür.',
  },
  {
    id: 'pfa-q2',
    stem: '144 = 2ᵃ × 3ᵇ eşitliğinde a + b toplamı kaçtır?',
    options: ['5', '6', '7', '8'],
    correctIndex: 1,
    explanation:
      '144 = 16 × 9 = 2⁴ × 3² olduğundan a = 4 ve b = 2’dir. Toplamları 4 + 2 = 6 bulunur.',
  },
  {
    id: 'pfa-q3',
    stem: 'Bir sayının asal çarpan algoritmasında sağ sütun yukarıdan aşağıya doğru 2, 2, 3, 7 şeklindedir. Bu sayı kaçtır?',
    options: ['72', '84', '96', '108'],
    correctIndex: 1,
    explanation:
      'Sağ sütundaki tüm asal çarpanların çarpımı sayıyı verir: 2 × 2 × 3 × 7 = 84.',
  },
  {
    id: 'pfa-q4',
    stem: 'Aşağıdaki sayılardan hangisinin yalnızca 2 tane farklı asal çarpanı vardır?',
    options: ['30', '42', '70', '72'],
    correctIndex: 3,
    explanation:
      '30 = 2·3·5 (3), 42 = 2·3·7 (3), 70 = 2·5·7 (3), 72 = 2³·3² olduğundan yalnızca 72’nin 2 farklı asal çarpanı (2 ve 3) vardır.',
  },
  {
    id: 'pfa-q5',
    stem: 'Asal çarpan algoritmasında yukarıdan aşağıya A | 2, B | 2, C | 3, D | 5, 1 veriliyor. Buna göre A − C farkı kaçtır?',
    options: ['30', '40', '45', '50'],
    correctIndex: 2,
    explanation:
      'Aşağıdan yukarıya: D = 1×5 = 5, C = 5×3 = 15, B = 15×2 = 30, A = 30×2 = 60. Buradan A − C = 60 − 15 = 45’tir.',
  },
  {
    id: 'pfa-q6',
    stem: '150 sayısının en büyük asal çarpanı ile en küçük asal çarpanının toplamı kaçtır?',
    options: ['7', '8', '10', '17'],
    correctIndex: 0,
    explanation:
      '150 ÷ 2 = 75, 75 ÷ 3 = 25, 25 ÷ 5 = 5, 5 ÷ 5 = 1 olduğundan asal çarpanları 2, 3 ve 5’tir. En küçük 2, en büyük 5 olup toplamları 7’dir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function PrimeFactorAlgorithmPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PrimeFactorAlgorithmPageProps) {
  const [selectedNumber, setSelectedNumber] = useState<number>(180);
  const [visibleSteps, setVisibleSteps] = useState<number>(5);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Practice mode state ("Kendin Çöz")
  const [practiceTarget, setPracticeTarget] = useState<number>(72);
  const [practiceCurrent, setPracticeCurrent] = useState<number>(72);
  const [practiceRows, setPracticeRows] = useState<{ left: number; right: number }[]>([]);
  const [practiceFeedback, setPracticeFeedback] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  // Reverse puzzle state
  const [reverseIdx, setReverseIdx] = useState<number>(0);
  const [revealedFromBottom, setRevealedFromBottom] = useState<number>(0);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-1');

  const steps = useMemo(() => buildAlgorithmSteps(selectedNumber), [selectedNumber]);
  const primeEntries = useMemo(() => getPrimeExponents(steps), [steps]);
  const factorizationText = useMemo(
    () => formatExponents(primeEntries),
    [primeEntries]
  );

  // Auto-play timer for step-by-step animation
  useEffect(() => {
    if (!isPlaying) return;
    if (visibleSteps >= steps.length) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleSteps((prev) => {
        if (prev + 1 >= steps.length) {
          setIsPlaying(false);
          return steps.length;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleSteps, steps.length]);

  const handleSelectNumber = (next: number) => {
    const clamped = Math.min(500, Math.max(2, Math.floor(next) || 2));
    const nextSteps = buildAlgorithmSteps(clamped);
    setIsPlaying(false);
    setSelectedNumber(clamped);
    setVisibleSteps(nextSteps.length);
  };

  const handleStartPlayback = () => {
    if (visibleSteps >= steps.length) {
      setVisibleSteps(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const activeStep =
    visibleSteps > 0 ? steps[Math.min(visibleSteps, steps.length) - 1] : null;
  const shownRows = steps.slice(0, visibleSteps);
  const remainingNumber =
    visibleSteps === 0
      ? selectedNumber
      : steps[Math.min(visibleSteps, steps.length) - 1].quotient;

  // Practice handlers
  const startPractice = (target: number) => {
    setPracticeTarget(target);
    setPracticeCurrent(target);
    setPracticeRows([]);
    setPracticeFeedback(null);
  };

  const pickRandomPractice = () => {
    const candidates = PRACTICE_POOL.filter((n) => n !== practiceTarget);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    startPractice(chosen);
  };

  const handlePracticeDivisor = (d: number) => {
    if (practiceCurrent === 1) return;
    if (practiceCurrent % d === 0) {
      const next = practiceCurrent / d;
      setPracticeRows((prev) => [...prev, { left: practiceCurrent, right: d }]);
      setPracticeCurrent(next);
      setPracticeFeedback({
        type: 'ok',
        text:
          next === 1
            ? `Harika! ${practiceCurrent} ÷ ${d} = 1 bulundu ve algoritma tamamlandı.`
            : `Doğru: ${practiceCurrent} ÷ ${d} = ${next}. Şimdi ${next} sayısını bölen asal sayıyı seç.`,
      });
    } else {
      setPracticeFeedback({
        type: 'err',
        text: `${practiceCurrent} sayısı ${d} ile kalansız bölünmez (kalan: ${
          practiceCurrent % d
        }). Başka bir asal bölen dene.`,
      });
    }
  };

  const practiceFactorization = useMemo(() => {
    if (practiceCurrent !== 1) return '';
    return formatExponents(getPrimeExponents(buildAlgorithmSteps(practiceTarget)));
  }, [practiceCurrent, practiceTarget]);

  // Reverse puzzle computed values (top to bottom)
  const activeReverse = REVERSE_PUZZLES[reverseIdx];
  const reverseValues = useMemo(() => {
    const total = activeReverse.divisors.length;
    const vals = new Array<number>(total + 1);
    vals[total] = 1;
    for (let i = total - 1; i >= 0; i -= 1) {
      vals[i] = vals[i + 1] * activeReverse.divisors[i];
    }
    return vals;
  }, [activeReverse]);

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
        <span className="text-slate-800 dark:text-slate-200">Asal Çarpan Algoritması</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 1. Ünite · Çarpanlar ve Katlar
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Asal Çarpan Algoritması (Bölen Listesi Yöntemi)
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Pozitif bir tam sayıyı dikey çizgi yöntemiyle adım adım asal çarpanlarına
              ayır, kendi çözüm alıştırmalarını yap, harfli ters algoritma sorularını
              kavrayarak LGS hızını artır.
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
                onClick={() => onNavigate({ name: 'positive-factors' })}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
              >
                Pozitif Çarpanlar Sayfası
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
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Seçili Sayı</p>
              <p className="mt-1 text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {selectedNumber}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Bölme Adımı</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {steps.length}
              </p>
            </div>
            <div className="col-span-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Üslü Gösterim</p>
              <p className="mt-1 font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
                {selectedNumber} = {factorizationText}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 tabular-nums dark:text-slate-400">
                Farklı asal çarpan ({primeEntries.length} adet):{' '}
                <strong>{primeEntries.map(([p]) => p).join(', ')}</strong>
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4 Core Rules */}
      <section className="mt-8" aria-labelledby="alg-rules-heading">
        <h2
          id="alg-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Algoritmanın 4 Altın Kuralı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Dikey Çizgi Çiz</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Verilen sayının sağına uzun bir dikey çizgi çek. Sol sütuna bölümleri, sağ
              sütuna ise <strong>yalnızca asal bölenleri</strong> yaz.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">2. En Küçük Asaldan Başla</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              İlk olarak en küçük asal sayı olan <strong>2</strong> ile bölmeyi dene.
              Bölünmüyorsa sırayla <strong>3, 5, 7, 11...</strong> asal sayılarına geç.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">3. 1’e Ulaşınca Bitir</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Sol sütunda <strong className="tabular-nums">1</strong> sayısı elde
              edildiğinde bölme işlemi tamamlanır. Sağ sütunda sadece asal sayılar kalır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">4. Üslü Biçimde Yaz</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tekrar eden asal bölenleri üslü ifade olarak topla. Örneğin üç tane 2 varsa{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">2³</span>{' '}
              şeklinde çarpım halinde göster.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Step-by-Step Algorithm Visualizer */}
      <section className="mt-10" aria-labelledby="step-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
                Adım Adım Oynatıcı
              </p>
              <h2
                id="step-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Etkileşimli Bölen Listesi Laboratuvarı
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                2 ile 500 arasında bir sayı gir ve bölme adımlarını tek tek ya da
                otomatik oynatarak takip et.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="algo-number-input"
                className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-300"
              >
                Sayı:
              </label>
              <input
                id="algo-number-input"
                type="number"
                min={2}
                max={500}
                value={selectedNumber}
                onChange={(e) => handleSelectNumber(Number(e.target.value))}
                className="h-10 w-24 rounded-lg border border-slate-300 bg-white px-3 text-center text-base font-bold text-[#0F2D59] tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
              />
            </div>
          </div>

          {/* Preset chips */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı seçim:</span>
            {PRESET_NUMBERS.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleSelectNumber(num)}
                className={`h-8 rounded-lg border px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                  selectedNumber === num
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {num}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStartPlayback}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white hover:bg-[#193d73]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Duraklat
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {visibleSteps >= steps.length ? 'Baştan Oynat' : 'Otomatik Oynat'}
                </>
              )}
            </button>
            <button
              type="button"
              disabled={visibleSteps <= 0}
              onClick={() => {
                setIsPlaying(false);
                setVisibleSteps((p) => Math.max(0, p - 1));
              }}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Önceki Adım
            </button>
            <button
              type="button"
              disabled={visibleSteps >= steps.length}
              onClick={() => {
                setIsPlaying(false);
                setVisibleSteps((p) => Math.min(steps.length, p + 1));
              }}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Sonraki Adım
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setVisibleSteps(steps.length);
              }}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Tümünü Göster
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setVisibleSteps(0);
              }}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
            <span className="ml-auto text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-400">
              Adım: {visibleSteps} / {steps.length}
            </span>
          </div>

          {/* Ladder + Live explanation */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Authentic Turkish Division Ladder */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <div className="w-full max-w-[220px]">
                <div className="mb-2 flex items-center text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  <span className="w-1/2 pr-4 text-right">Bölünen</span>
                  <span className="w-1/2 pl-4 text-left text-emerald-700 dark:text-emerald-400">Asal Bölen</span>
                </div>

                {shownRows.map((row, idx) => {
                  const isCurrent = idx === shownRows.length - 1;
                  return (
                    <div
                      key={`${row.dividend}-${idx}`}
                      className={`flex items-center rounded transition-colors ${
                        isCurrent ? 'bg-blue-50/90' : ''
                      }`}
                    >
                      <span className="w-1/2 py-1.5 pr-4 text-right font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                        {row.dividend}
                      </span>
                      <span className="w-1/2 border-l-2 border-[#0F2D59] py-1.5 pl-4 font-mono text-lg font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                        {row.divisor}
                      </span>
                    </div>
                  );
                })}

                <div className="flex items-center">
                  <span
                    className={`w-1/2 py-1.5 pr-4 text-right font-mono text-lg font-bold tabular-nums ${
                      remainingNumber === 1 ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#0F2D59] dark:text-amber-400'
                    }`}
                  >
                    {remainingNumber}
                  </span>
                  <span className="w-1/2 border-l-2 border-[#0F2D59] py-1.5 pl-4 font-mono text-sm text-slate-400">
                    {remainingNumber === 1 ? 'Bitti' : '?'}
                  </span>
                </div>
              </div>
            </div>

            {/* Step Narrative & Summary */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Anlık Adım Açıklaması</p>
                {activeStep ? (
                  <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeStep.skippedPrimes.length > 0 && (
                      <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/35 dark:text-amber-200">
                        <strong className="tabular-nums">
                          {activeStep.dividend}
                        </strong>{' '}
                        sayısı{' '}
                        <strong className="tabular-nums">
                          {activeStep.skippedPrimes.join(', ')}
                        </strong>{' '}
                        asal sayılarına tam bölünmediği için bir sonraki asal sayı olan{' '}
                        <strong className="tabular-nums">{activeStep.divisor}</strong>’a
                        geçildi.
                      </p>
                    )}
                    <p className="font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                      {activeStep.dividend} ÷ {activeStep.divisor} ={' '}
                      <span className="text-emerald-700 dark:text-emerald-400">{activeStep.quotient}</span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {activeStep.quotient === 1
                        ? 'Sol sütunda 1’e ulaşıldı. Sağ sütundaki tüm asal bölenleri üslü biçimde çarpalım.'
                        : `Sağ sütuna ${activeStep.divisor} yazılır; şimdi sol sütundaki ${activeStep.quotient} ile devam edilir.`}
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    Başlangıçta <strong>{selectedNumber}</strong> sayısı dikey çizginin
                    soluna yazılır. İlk adımı görmek için <strong>Sonraki Adım</strong>{' '}
                    veya <strong>Otomatik Oynat</strong> düğmesine tıkla.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Şimdiye Kadar Toplanan Asallar
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {shownRows.length > 0
                      ? shownRows.map((r) => r.divisor).join(' × ')
                      : 'Henüz adım yok'}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
                  <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    Sonuç (Üslü Gösterim)
                  </p>
                  <p className="mt-1.5 font-mono text-base font-bold text-emerald-900 dark:text-emerald-200">
                    {selectedNumber} = {factorizationText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Practice + Reverse Puzzle Side by Side */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Kendin Çöz (Interactive Divider Choice) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Kendin Çöz Pratiği
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Doğru Asal Böleni Seç
              </h2>
            </div>
            <button
              type="button"
              onClick={pickRandomPractice}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Yeni Sayı
            </button>
          </div>

          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            <strong>{practiceTarget}</strong> sayısını 1’e ulaşana kadar aşağıdaki asal
            sayı düğmeleriyle böl.
          </p>

          {/* Divisor buttons */}
          <div className="mt-4 flex flex-wrap gap-2">
            {PRACTICE_DIVISOR_BUTTONS.map((p) => (
              <button
                key={p}
                type="button"
                disabled={practiceCurrent === 1}
                onClick={() => handlePracticeDivisor(p)}
                className="inline-flex h-10 w-12 items-center justify-center rounded-lg border border-[#0F2D59]/30 bg-slate-50 font-mono text-sm font-bold text-[#0F2D59] transition-colors hover:border-[#0F2D59] hover:bg-[#0F2D59] hover:text-white disabled:cursor-default disabled:opacity-40 dark:bg-slate-800/70 dark:text-amber-400"
              >
                ÷{p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => startPractice(practiceTarget)}
              className="ml-auto inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Temizle
            </button>
          </div>

          {practiceFeedback && (
            <p
              className={`mt-3 rounded-lg px-3 py-2 text-xs font-medium ${
                practiceFeedback.type === 'ok'
                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
              }`}
            >
              {practiceFeedback.text}
            </p>
          )}

          {/* Practice ladder */}
          <div className="mt-4 flex flex-col items-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
            <div className="w-full max-w-[180px] font-mono text-base font-bold">
              {practiceRows.map((row, idx) => (
                <div key={`pr-${idx}`} className="flex items-center">
                  <span className="w-1/2 py-1 pr-3 text-right text-slate-900 tabular-nums dark:text-slate-100">
                    {row.left}
                  </span>
                  <span className="w-1/2 border-l-2 border-[#0F2D59] py-1 pl-3 text-emerald-700 tabular-nums dark:text-emerald-400">
                    {row.right}
                  </span>
                </div>
              ))}
              <div className="flex items-center">
                <span
                  className={`w-1/2 py-1 pr-3 text-right tabular-nums ${
                    practiceCurrent === 1 ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#0F2D59] dark:text-amber-400'
                  }`}
                >
                  {practiceCurrent}
                </span>
                <span className="w-1/2 border-l-2 border-[#0F2D59] py-1 pl-3 text-slate-400">
                  {practiceCurrent === 1 ? '✓' : '?'}
                </span>
              </div>
            </div>

            {practiceCurrent === 1 && (
              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 font-mono text-xs font-bold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Sonuç: {practiceTarget} = {practiceFactorization}
              </p>
            )}
          </div>
        </div>

        {/* Ters (Harfli) Algoritma Çözücüsü */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                LGS Klasik Soru Tipi
              </p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Harfli Ters Algoritma (Aşağıdan Yukarıya)
              </h2>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {REVERSE_PUZZLES.map((pz, idx) => (
              <button
                key={pz.id}
                type="button"
                onClick={() => {
                  setReverseIdx(idx);
                  setRevealedFromBottom(0);
                }}
                className={`h-8 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
                  reverseIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {pz.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col items-center gap-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-5 sm:flex-row sm:justify-around dark:border-slate-800 dark:bg-slate-950">
            <div className="w-full max-w-[200px] font-mono text-base font-bold">
              {activeReverse.divisors.map((div, rowIdx) => {
                const stepsFromBottom = activeReverse.divisors.length - rowIdx;
                const isRevealed = revealedFromBottom >= stepsFromBottom;
                const letter = LETTER_NAMES[rowIdx] ?? `X${rowIdx}`;
                const nextVal = reverseValues[rowIdx + 1];

                return (
                  <div key={`rv-${rowIdx}`} className="flex items-center">
                    <span
                      className={`w-1/2 py-1.5 pr-3 text-right tabular-nums ${
                        isRevealed ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#0F2D59] dark:text-amber-400'
                      }`}
                    >
                      {isRevealed ? `${letter}=${reverseValues[rowIdx]}` : letter}
                    </span>
                    <span className="flex w-1/2 items-center gap-2 border-l-2 border-[#0F2D59] py-1.5 pl-3 text-slate-800 tabular-nums dark:text-slate-200">
                      <span>{div}</span>
                      {isRevealed && (
                        <span className="font-sans text-[11px] font-normal text-slate-500 dark:text-slate-400">
                          ({nextVal}×{div})
                        </span>
                      )}
                    </span>
                  </div>
                );
              })}
              <div className="flex items-center">
                <span className="w-1/2 py-1.5 pr-3 text-right text-slate-900 tabular-nums dark:text-slate-100">
                  1
                </span>
                <span className="w-1/2 border-l-2 border-[#0F2D59] py-1.5 pl-3 text-xs font-sans font-normal text-slate-500 dark:text-slate-400">
                  Başlangıç
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:w-44">
              <button
                type="button"
                disabled={revealedFromBottom >= activeReverse.divisors.length}
                onClick={() =>
                  setRevealedFromBottom((p) =>
                    Math.min(activeReverse.divisors.length, p + 1)
                  )
                }
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-3 text-xs font-semibold text-white hover:bg-[#193d73] disabled:opacity-40"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Bir Basamak Çık
              </button>
              <button
                type="button"
                onClick={() => setRevealedFromBottom(activeReverse.divisors.length)}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Tümünü Aç
              </button>
              <button
                type="button"
                onClick={() => setRevealedFromBottom(0)}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Gizle
              </button>
              <p className="mt-1 text-center text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                Her harf, bir alt satırdaki sayının sağındaki asal bölenle çarpımına
                eşittir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="alg-examples-heading">
        <h2
          id="alg-examples-heading"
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

              <div className="mt-3 flex flex-1 flex-col gap-4 border-t border-slate-100 pt-3 sm:flex-row sm:items-start dark:border-slate-800">
                <div className="w-24 shrink-0 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5 font-mono text-xs font-bold dark:border-slate-800 dark:bg-slate-950">
                  {ex.ladder.map((row, rIdx) => (
                    <div key={rIdx} className="flex items-center">
                      <span className="w-1/2 pr-2 text-right text-slate-900 tabular-nums dark:text-slate-100">
                        {row.left}
                      </span>
                      <span className="w-1/2 border-l-2 border-[#0F2D59] pl-2 text-emerald-700 tabular-nums dark:text-emerald-400">
                        {row.right || ' '}
                      </span>
                    </div>
                  ))}
                </div>
                <ol className="flex-1 space-y-1.5 text-xs leading-relaxed text-slate-600 list-decimal list-inside dark:text-slate-400">
                  {ex.steps.map((s, sIdx) => (
                    <li key={sIdx}>{s}</li>
                  ))}
                </ol>
              </div>

              <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Cevap: {ex.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Mini Quiz */}
      <section className="mt-10" aria-labelledby="alg-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="alg-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek asal çarpan algoritması bilginizi hemen ölçün.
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
            onClick={() => onNavigate({ name: 'positive-factors' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Pozitif Çarpanlar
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
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
          >
            EBOB–EKOK Laboratuvarı
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
