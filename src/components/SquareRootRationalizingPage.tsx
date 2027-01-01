import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Radical,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SquareRootRationalizingPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

function simplifyRadical(n: number): { outside: number; inside: number } {
  const safe = Math.max(1, Math.floor(n));
  let outside = 1;
  let inside = safe;
  for (let d = 2; d * d <= inside; d += 1) {
    while (inside % (d * d) === 0) {
      outside *= d;
      inside /= d * d;
    }
  }
  return { outside, inside };
}

function getPrimePairs(n: number): { prime: number; count: number }[] {
  const map = new Map<number, number>();
  let rem = Math.max(1, Math.floor(n));
  let d = 2;
  while (d * d <= rem) {
    while (rem % d === 0) {
      map.set(d, (map.get(d) ?? 0) + 1);
      rem /= d;
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (rem > 1) map.set(rem, (map.get(rem) ?? 0) + 1);
  return Array.from(map.entries()).map(([prime, count]) => ({ prime, count }));
}

function formatRadical(outside: number, inside: number): string {
  if (inside === 1) return String(outside);
  if (outside === 1) return `√${inside}`;
  return `${outside}√${inside}`;
}

const PRESETS = [8, 12, 18, 20, 24, 27, 45, 50, 72, 75, 98, 108, 128];

interface MatcherChallenge {
  id: string;
  baseExpr: string;
  simplified: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const MATCHER_CHALLENGES: MatcherChallenge[] = [
  {
    id: 'm-1',
    baseExpr: '√12',
    simplified: '2√3',
    options: ['√2', '√18', '√27', '√32'],
    correctIndex: 2,
    explanation: '√12 = 2√3 ve √27 = 3√3. Çarpımları: 2√3 × 3√3 = 6 × 3 = 18 ∈ ℕ.',
  },
  {
    id: 'm-2',
    baseExpr: '√20',
    simplified: '2√5',
    options: ['√8', '√12', '√45', '√50'],
    correctIndex: 2,
    explanation: '√20 = 2√5 ve √45 = 3√5. Çarpımları: 2√5 × 3√5 = 6 × 5 = 30 ∈ ℕ.',
  },
  {
    id: 'm-3',
    baseExpr: '√48',
    simplified: '4√3',
    options: ['√12', '√24', '√28', '√32'],
    correctIndex: 0,
    explanation: '√48 = 4√3 ve √12 = 2√3. Çarpımları: 4√3 × 2√3 = 8 × 3 = 24 ∈ ℕ.',
  },
  {
    id: 'm-4',
    baseExpr: '√75',
    simplified: '5√3',
    options: ['√15', '√20', '√27', '√50'],
    correctIndex: 2,
    explanation: '√75 = 5√3 ve √27 = 3√3. Çarpımları: 5√3 × 3√3 = 15 × 3 = 45 ∈ ℕ.',
  },
  {
    id: 'm-5',
    baseExpr: '√98',
    simplified: '7√2',
    options: ['√12', '√27', '√50', '√45'],
    correctIndex: 2,
    explanation: '√98 = 7√2 ve √50 = 5√2. Çarpımları: 7√2 × 5√2 = 35 × 2 = 70 ∈ ℕ.',
  },
  {
    id: 'm-6',
    baseExpr: '√63',
    simplified: '3√7',
    options: ['√14', '√28', '√32', '√45'],
    correctIndex: 1,
    explanation: '√63 = 3√7 ve √28 = 2√7. Çarpımları: 3√7 × 2√7 = 6 × 7 = 42 ∈ ℕ.',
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
    id: 'sr-ex-1',
    tag: 'En Küçük Çarpan',
    question:
      '√72 sayısını doğal sayı yapan en küçük pozitif kareköklü çarpanı ve çarpım sonucunu bulunuz.',
    steps: [
      '72 = 36 × 2 olduğundan √72 = 6√2 şeklinde sadeleştirilir.',
      'Kök içinde yalnızca 2 kaldığı için en küçük kareköklü çarpan √2’dir.',
      'Sağlama: 6√2 × √2 = 6 × 2 = 12 (doğal sayı).',
    ],
    answer: 'En küçük çarpan √2, sonuç 12',
  },
  {
    id: 'sr-ex-2',
    tag: 'Doğal Sayı Yapmayanı Bul',
    question:
      '√24 sayısı aşağıdakilerden hangisiyle çarpılırsa sonuç bir doğal sayı OLMAZ: √6, √18, √54, √96?',
    steps: [
      '√24 = 2√6 olduğundan kök içi 6 olan ifadelerle çarpımı doğal sayı olur.',
      '√6 = 1√6, √54 = 3√6, √96 = 4√6 hepsi √6’nın katıdır.',
      'Ancak √18 = 3√2’dir ve 2√6 × 3√2 = 6√12 = 12√3 bir doğal sayı değildir.',
    ],
    answer: '√18 (sonuç 12√3 olur)',
  },
  {
    id: 'sr-ex-3',
    tag: 'Geometri / Alan Sorusu',
    question:
      'Kısa kenarı √18 cm olan bir dikdörtgenin alanının cm² cinsinden doğal sayı olması için uzun kenarı √8, √27, √32, √50 sayılarından hangisi olamaz?',
    steps: [
      '√18 = 3√2 olduğundan diğer kenarın da sade hâlinde √2 bulunmalıdır.',
      '√8 = 2√2, √32 = 4√2 ve √50 = 5√2 olduğu için alanları doğal sayı çıkar.',
      '√27 = 3√3 olduğundan alan 3√2 × 3√3 = 9√6 doğal sayı olmaz.',
    ],
    answer: '√27 olamaz',
  },
  {
    id: 'sr-ex-4',
    tag: 'Ortak Grup Tespiti',
    question:
      '√45 ile çarpıldığında sonucu doğal sayı yapan 4 farklı kareköklü sayı yazınız.',
    steps: [
      '√45 = 3√5 olarak sadeleştirilir.',
      'k√5 (k = 1, 2, 3, 4...) biçimindeki tüm sayılar sonucu doğal sayı yapar.',
      'Örnekler: √5, 2√5 = √20, 3√5 = √45, 4√5 = √80, 5√5 = √125.',
    ],
    answer: '√5, √20, √80, √125 (sonsuz tane vardır)',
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
    id: 'srr-q1',
    stem: '√50 sayısı aşağıdakilerden hangisiyle çarpıldığında sonuç bir doğal sayı OLMAZ?',
    options: ['√8', '√18', '√24', '√32'],
    correctIndex: 2,
    explanation:
      '√50 = 5√2’dir. √8 = 2√2, √18 = 3√2 ve √32 = 4√2 doğal sayı yaparken √24 = 2√6 olduğundan sonuç doğal sayı olmaz.',
  },
  {
    id: 'srr-q2',
    stem: '√45 ifadesi ile çarpıldığında sonucu doğal sayı yapan en küçük pozitif kareköklü sayı aşağıdakilerden hangisidir?',
    options: ['√3', '√5', '√15', '3√5'],
    correctIndex: 1,
    explanation:
      '√45 = 3√5 olduğundan kök içindeki 5’i eşleyen en küçük kareköklü çarpan √5’tir (3√5 × √5 = 15).',
  },
  {
    id: 'srr-q3',
    stem: '√24 · √A çarpımının bir doğal sayı olması için A yerine yazılabilecek en küçük pozitif tam sayı kaçtır?',
    options: ['2', '3', '6', '24'],
    correctIndex: 2,
    explanation:
      '√24 = 2√6 olduğundan A = 6 seçilirse √24 · √6 = √144 = 12 elde edilir.',
  },
  {
    id: 'srr-q4',
    stem: '√72 sayısı √8 ile çarpıldığında sonuç hangi doğal sayıya eşit olur?',
    options: ['12', '18', '24', '36'],
    correctIndex: 2,
    explanation:
      '√72 = 6√2 ve √8 = 2√2 olduğu için çarpımları 6√2 × 2√2 = 12 × 2 = 24’tür.',
  },
  {
    id: 'srr-q5',
    stem: 'Kısa kenar uzunluğu √27 cm olan bir dikdörtgenin alanının cm² cinsinden doğal sayı olması için uzun kenarı aşağıdakilerden hangisi olabilir?',
    options: ['√8', '√18', '√32', '√75'],
    correctIndex: 3,
    explanation:
      '√27 = 3√3 ve √75 = 5√3 olduğundan alanları 3√3 × 5√3 = 45 cm² (doğal sayı) olur.',
  },
  {
    id: 'srr-q6',
    stem: '√12, √20, √27, √45, √48 sayılarından kaç tanesi √3 ile çarpıldığında sonuç bir doğal sayı olur?',
    options: ['1', '2', '3', '4'],
    correctIndex: 2,
    explanation:
      '√12 = 2√3, √27 = 3√3 ve √48 = 4√3 olmak üzere 3 tanesinin kök içi 3’tür. (√20 = 2√5, √45 = 3√5.)',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function SquareRootRationalizingPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SquareRootRationalizingPageProps) {
  const [selectedN, setSelectedN] = useState<number>(18);
  const [matcherAnswers, setMatcherAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-3');

  const analysis = useMemo(() => {
    const { outside, inside } = simplifyRadical(selectedN);
    const simplifiedText = formatRadical(outside, inside);
    const isPerfectSquare = inside === 1;
    const primes = getPrimePairs(selectedN);

    const family = [1, 2, 3, 4, 5, 6].map((k) => {
      const singleRoot = inside * k * k;
      const product = outside * k * inside;
      return {
        k,
        factorText: isPerfectSquare ? `${k} (√${k * k})` : formatRadical(k, inside),
        singleRootText: `√${singleRoot}`,
        product,
      };
    });

    return {
      outside,
      inside,
      simplifiedText,
      isPerfectSquare,
      primes,
      family,
    };
  }, [selectedN]);

  const handleSelectN = (val: number) => {
    setSelectedN(Math.min(200, Math.max(2, Math.floor(val) || 2)));
  };

  const matcherCorrect = MATCHER_CHALLENGES.filter(
    (m) => matcherAnswers[m.id] === m.correctIndex
  ).length;
  const matcherCount = Object.keys(matcherAnswers).length;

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
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-3' })
          }
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Kareköklü İfadeler
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-800 dark:text-slate-200">Doğal Sayı Yapan Çarpanlar</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 3. Ünite · Kareköklü İfadeler
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Kareköklü İfadeyi Doğal Sayı Yapan Çarpanlar
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Herhangi bir kareköklü ifadeyi <strong>a√b</strong> biçimine indirgeyerek
              çarpıldığında sonucu doğal sayı yapan en küçük çarpanı ve tüm çarpan
              ailesini canlı laboratuvarda keşfet.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleUnitComplete('mat-3')}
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
                onClick={() => onNavigate({ name: 'square-roots' })}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
              >
                Kareköklü İfadeler Laboratuvarı
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-3 sm:max-w-sm lg:w-72 lg:shrink-0">
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Sade Hâli</p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] dark:text-amber-400">
                {analysis.simplifiedText}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">En Küçük Çarpan</p>
              <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {analysis.isPerfectSquare ? '1' : `√${analysis.inside}`}
              </p>
            </div>
            <div className="col-span-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800/70">
              <p className="font-mono text-xs font-bold text-emerald-900 dark:text-emerald-200">
                {analysis.isPerfectSquare
                  ? `√${selectedN} = ${analysis.outside} (zaten doğal sayı!)`
                  : `${analysis.simplifiedText} × √${analysis.inside} = ${
                      analysis.outside * analysis.inside
                    } (doğal sayı)`}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 4 Core Rule Cards */}
      <section className="mt-8" aria-labelledby="srr-rules-heading">
        <h2
          id="srr-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Temel Mantık (3 Adımda Çözüm)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Önce a√b Yaz</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tam kare çarpanları kök dışına çıkar:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">√18 = 3√2</span>,{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">√75 = 5√3</span>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">2. Kök İçini Eşle</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Kök içinde kalan <strong>√b</strong> ile çarpınca kök kalkar:{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                √b × √b = b
              </span>
              .
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">3. Tüm k√b Ailesi</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Yalnızca √b değil; <strong>2√b, 3√b, 4√b...</strong> (yani{' '}
              <span className="font-mono text-xs">√b, √4b, √9b</span>) gibi sonsuz sayıda
              çarpan doğal sayı yapar.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">4. Tam Kare İstisnası</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Sayı zaten tam kareyse (√16 = 4) yalnızca başka tam kare sayılarla (1, 4, 9...)
              çarpımı doğal sayı olur.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Factor Family Finder Lab */}
      <section className="mt-10" aria-labelledby="srr-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Radical className="h-3.5 w-3.5" aria-hidden="true" />
                Etkileşimli Laboratuvar
              </p>
              <h2
                id="srr-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Doğal Sayı Yapan Çarpan Ailesi Bulucu
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                2 ile 200 arasında bir kök içi sayı seç; asal çarpan eşleşmesini ve ilk 6
                doğal sayı yapan çarpanı anında gör.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="rad-n-input"
                className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-300"
              >
                Kök İçi (n):
              </label>
              <input
                id="rad-n-input"
                type="number"
                min={2}
                max={200}
                value={selectedN}
                onChange={(e) => handleSelectN(Number(e.target.value))}
                className="h-10 w-24 rounded-lg border border-slate-300 bg-white px-3 text-center font-mono text-base font-bold text-[#0F2D59] tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı seçim:</span>
            {PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleSelectN(n)}
                className={`h-8 rounded-lg border px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                  selectedN === n
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                √{n}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Prime pairing visual */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Asal Çarpanların Eşleşme Durumu
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {analysis.primes.map(({ prime, count }) => {
                    const isOdd = count % 2 === 1;
                    return (
                      <div
                        key={prime}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                          isOdd
                            ? 'border-amber-300 bg-amber-50 text-amber-950 dark:bg-amber-950/35 dark:text-amber-100'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                        }`}
                      >
                        <span className="font-mono text-sm font-bold">
                          {prime} ({count} adet)
                        </span>
                        <p className="mt-0.5 text-[11px] font-normal">
                          {isOdd
                            ? 'Tek! 1 tane daha lazım'
                            : 'Çift! Kök dışına çıkar'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Sadeleştirme</p>
                <p className="mt-1 font-mono text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  √{selectedN} = {analysis.simplifiedText}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {analysis.isPerfectSquare
                    ? 'Tüm asal çarpanlar çift sayıda olduğundan zaten doğal sayıdır.'
                    : `Tek kalan asalların çarpımı ${analysis.inside} olduğu için eksik çarpan √${analysis.inside}’dir.`}
                </p>
              </div>
            </div>

            {/* Family Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 lg:col-span-7 dark:border-slate-800">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">Çarpan (k√b)</th>
                    <th className="px-4 py-2.5">Tek Kök Hâli</th>
                    <th className="px-4 py-2.5">Çarpım Sonucu (∈ ℕ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm dark:divide-slate-800">
                  {analysis.family.map((row) => (
                    <tr
                      key={row.k}
                      className={row.k === 1 ? 'bg-emerald-50/50 font-semibold' : ''}
                    >
                      <td className="px-4 py-2.5 font-mono font-bold text-[#0F2D59] dark:text-amber-400">
                        {row.factorText}
                        {row.k === 1 && (
                          <span className="ml-2 font-sans text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                            En küçük
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-300">
                        {row.singleRootText}
                      </td>
                      <td className="px-4 py-2.5 font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                        {analysis.simplifiedText} × {row.factorText} = {row.product}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Matcher Game */}
      <section className="mt-10" aria-labelledby="matcher-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Eşleştirme Oyunu
              </p>
              <h2
                id="matcher-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Hangisiyle Çarpılırsa Doğal Sayı Olur?
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                Doğru: {matcherCorrect} / {MATCHER_CHALLENGES.length}
              </span>
              {matcherCount > 0 && (
                <button
                  type="button"
                  onClick={() => setMatcherAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MATCHER_CHALLENGES.map((m) => {
              const chosen = matcherAnswers[m.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === m.correctIndex;
              return (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xl font-bold text-[#0F2D59] dark:text-amber-400">
                      {m.baseExpr}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {isAnswered ? `= ${m.simplified}` : 'Eşini bul'}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {m.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const correctOpt = optIdx === m.correctIndex;
                      let cls =
                        'border-slate-300 bg-white text-slate-800 hover:border-[#0F2D59] hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls = 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (selected && !correctOpt) {
                          cls = 'border-red-400 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200';
                        } else {
                          cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setMatcherAnswers((prev) => ({ ...prev, [m.id]: optIdx }))
                          }
                          className={`h-9 rounded-lg border font-mono text-sm font-bold transition-colors disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-2.5 text-[11px] leading-relaxed ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {m.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="srr-examples-heading">
        <h2
          id="srr-examples-heading"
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
      <section className="mt-10" aria-labelledby="srr-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="srr-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek kareköklü ifadeleri doğal sayı yapma bilginizi ölçün.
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
            onNavigate({ name: 'subject-detail', slug: 'matematik', unitId: 'mat-3' })
          }
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kareköklü İfadeler Ünitesi
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'square-roots' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Kareköklü İfadeler Laboratuvarı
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
