import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MoveLeft,
  MoveRight,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface PowersOfTenPageProps {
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

// Exact decimal shifting using string manipulation (avoids float drift)
function shiftDecimalString(rawCoeff: string, shiftRight: number): {
  display: string;
  isScientific: boolean;
} {
  const cleaned = rawCoeff.trim().replace(/\./g, ',');
  const [intRaw, fracRaw = ''] = cleaned.split(',');
  const combined = `${intRaw}${fracRaw}`.replace(/\D/g, '') || '0';
  let decIndex = intRaw.length + shiftRight; // position of decimal point in combined

  let digits = combined;
  if (decIndex <= 0) {
    digits = '0'.repeat(1 - decIndex) + digits;
    decIndex = 1;
  } else if (decIndex > digits.length) {
    digits = digits + '0'.repeat(decIndex - digits.length);
  }

  let intPart = digits.slice(0, decIndex).replace(/^0+(?=\d)/, '') || '0';
  let fracPart = digits.slice(decIndex).replace(/0+$/, '');

  // Check scientific condition: 1 <= value < 10
  const numericVal = Number(`${intPart}${fracPart ? `.${fracPart}` : ''}`);
  const isScientific = numericVal >= 1 && numericVal < 10;

  return {
    display: fracPart ? `${intPart},${fracPart}` : intPart,
    isScientific,
  };
}

interface PresetItem {
  id: string;
  label: string;
  coeff: string;
  exp: number;
  note: string;
}

const PRESETS: PresetItem[] = [
  { id: 'p1', label: '4,5 × 10⁵', coeff: '4,5', exp: 5, note: 'Büyük sayı' },
  { id: 'p2', label: '0,0072 × 10⁶', coeff: '0,0072', exp: 6, note: 'Küçük katsayı' },
  { id: 'p3', label: '3200 × 10⁻⁴', coeff: '3200', exp: -4, note: 'Negatif üs' },
  { id: 'p4', label: '0,84 × 10⁻²', coeff: '0,84', exp: -2, note: 'Çok küçük sayı' },
  { id: 'p5', label: '6,25 × 10⁻³', coeff: '6,25', exp: -3, note: 'Bilimsel' },
  { id: 'p6', label: '12500 × 10²', coeff: '12500', exp: 2, note: 'Büyük katsayı' },
];

interface DigitCountExample {
  id: string;
  expr: string;
  rewrite: string;
  digits: number;
  zeros: number;
  note: string;
}

const DIGIT_COUNT_EXAMPLES: DigitCountExample[] = [
  {
    id: 'dc-1',
    expr: '48 × 10⁶',
    rewrite: '48 × 10⁶',
    digits: 8,
    zeros: 6,
    note: '48 iki basamaklı, sonuna 6 sıfır gelir ⇒ 2 + 6 = 8 basamaklı.',
  },
  {
    id: 'dc-2',
    expr: '2⁴ × 5⁶',
    rewrite: '2⁴ × 5⁴ × 5² = 25 × 10⁴',
    digits: 6,
    zeros: 4,
    note: 'Eşit sayıda 2 ve 5 eşleşip 10 oluşturur: 25’in sonuna 4 sıfır gelir.',
  },
  {
    id: 'dc-3',
    expr: '4⁵ × 5⁸',
    rewrite: '2¹⁰ × 5⁸ = 2² × 10⁸ = 4 × 10⁸',
    digits: 9,
    zeros: 8,
    note: '4⁵ = 2¹⁰ olur; 8 tane 2 ile 8 tane 5 birleşip 10⁸ oluşturur.',
  },
  {
    id: 'dc-4',
    expr: '2⁷ × 5⁴ × 3',
    rewrite: '2³ × 3 × 10⁴ = 24 × 10⁴',
    digits: 6,
    zeros: 4,
    note: '8 × 3 = 24 iki basamaklı, sonuna 4 sıfır eklenerek 6 basamaklı olur.',
  },
];

interface FillChallenge {
  id: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const FILL_CHALLENGES: FillChallenge[] = [
  {
    id: 'fc-1',
    prompt: '0,0034 × 10⁷ = 34 × 10ˣ ise x kaçtır?',
    options: ['2', '3', '4', '11'],
    correctIndex: 1,
    explanation:
      'Virgül 4 basamak sağa kaydığı için (0,0034 → 34) üs 4 azalır: 7 − 4 = 3.',
  },
  {
    id: 'fc-2',
    prompt: '250 × 10⁴ = 2,5 × 10ˣ ise x kaçtır?',
    options: ['2', '5', '6', '7'],
    correctIndex: 2,
    explanation:
      'Virgül 2 basamak sola kaydığı için (250 → 2,5) üs 2 artar: 4 + 2 = 6.',
  },
  {
    id: 'fc-3',
    prompt: '0,08 × 10⁻³ = 8 × 10ˣ ise x kaçtır?',
    options: ['−5', '−1', '1', '5'],
    correctIndex: 0,
    explanation:
      'Virgül 2 basamak sağa kaydığı için üs 2 azalır: −3 − 2 = −5.',
  },
  {
    id: 'fc-4',
    prompt: '4200 × 10⁻⁶ = 4,2 × 10ˣ ise x kaçtır?',
    options: ['−9', '−4', '−3', '3'],
    correctIndex: 2,
    explanation:
      'Virgül 3 basamak sola kaydığı için üs 3 artar: −6 + 3 = −3.',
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
    id: 'p10-ex-1',
    tag: 'Eşdeğer Yazım',
    question: '0,056 × 10⁸ = 56 × 10ˣ eşitliğinde x tam sayısı kaçtır?',
    steps: [
      '0,056 sayısını 56 yapmak için virgülü 3 basamak sağa kaydırırız (katsayı 10³ kat büyür).',
      'Değerin değişmemesi için 10’un üssü 3 azaltılır: 8 − 3 = 5.',
    ],
    answer: 'x = 5',
  },
  {
    id: 'p10-ex-2',
    tag: 'Üs Eşitleyip Toplama',
    question:
      '3 × 10⁵ + 42 × 10⁴ işleminin sonucunu bilimsel gösterimle yazınız.',
    steps: [
      'Toplama yapabilmek için 10’un kuvvetlerini eşitleyelim: 3 × 10⁵ = 30 × 10⁴.',
      'Katsayıları toplayalım: (30 + 42) × 10⁴ = 72 × 10⁴.',
      'Bilimsel gösterim için virgülü 1 basamak sola kaydırıp üssü 1 artıralım.',
    ],
    answer: '7,2 × 10⁵',
  },
  {
    id: 'p10-ex-3',
    tag: 'Basamak Sayısı',
    question: '2⁵ × 5⁷ çarpımı kaç basamaklı bir doğal sayıdır?',
    steps: [
      '5⁷ = 5⁵ × 5² şeklinde parçalayalım: 2⁵ × 5⁵ × 5².',
      '2⁵ × 5⁵ = (2 × 5)⁵ = 10⁵ ve 5² = 25 olur.',
      '25 × 10⁵ sayısı 25’in sonuna 5 sıfır eklenerek 2 + 5 = 7 basamaklıdır.',
    ],
    answer: '7 basamaklıdır (sondan 5 sıfırlı)',
  },
  {
    id: 'p10-ex-4',
    tag: 'Çok Küçük Sayı',
    question:
      '0,000048 sayısını hem 48’in katı hem de bilimsel gösterim biçiminde yazınız.',
    steps: [
      '48 elde etmek için virgül 6 basamak sağa kayar: 48 × 10⁻⁶.',
      '4,8 elde etmek için virgül 5 basamak sağa kayar: 4,8 × 10⁻⁵.',
    ],
    answer: '48 × 10⁻⁶ = 4,8 × 10⁻⁵',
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
    id: 'p10-q1',
    stem: '0,0007 × 10⁹ ifadesi aşağıdakilerden hangisine eşittir?',
    options: ['7 × 10⁴', '7 × 10⁵', '7 × 10⁶', '70 × 10⁵'],
    correctIndex: 1,
    explanation:
      '0,0007 → 7 için virgül 4 basamak sağa kayar; üs 4 azalır: 9 − 4 = 5 ⇒ 7 × 10⁵.',
  },
  {
    id: 'p10-q2',
    stem: '36000 × 10⁻⁵ = 3,6 × 10ᵃ eşitliğinde a tam sayısı kaçtır?',
    options: ['−9', '−2', '−1', '1'],
    correctIndex: 2,
    explanation:
      '36000 → 3,6 için virgül 4 basamak sola kayar; üs 4 artar: −5 + 4 = −1.',
  },
  {
    id: 'p10-q3',
    stem: '5 × 10⁴ + 23 × 10³ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['2,8 × 10⁴', '7,3 × 10³', '7,3 × 10⁴', '28 × 10⁴'],
    correctIndex: 2,
    explanation:
      '5 × 10⁴ = 50 × 10³ yazılır. Toplam 73 × 10³ = 7,3 × 10⁴ bulunur.',
  },
  {
    id: 'p10-q4',
    stem: '2⁶ × 5⁸ çarpımı kaç basamaklı bir doğal sayıdır?',
    options: ['6', '7', '8', '9'],
    correctIndex: 2,
    explanation:
      '2⁶ × 5⁸ = (2 × 5)⁶ × 5² = 25 × 10⁶ olduğundan 2 + 6 = 8 basamaklıdır.',
  },
  {
    id: 'p10-q5',
    stem: '0,045 × 10⁶ ifadesinin bilimsel gösterimi aşağıdakilerden hangisidir?',
    options: ['45 × 10³', '4,5 × 10⁴', '0,45 × 10⁵', '4,5 × 10⁸'],
    correctIndex: 1,
    explanation:
      'Bilimsel gösterimde katsayı 1 ile 10 arasında olmalıdır. 0,045 → 4,5 (2 sağa) ⇒ üs 6 − 2 = 4 olur.',
  },
  {
    id: 'p10-q6',
    stem: '0,0025 × 10ˣ = 250 eşitliğini sağlayan x tam sayısı kaçtır?',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    explanation:
      '0,0025 sayısında virgül 5 basamak sağa kaydırıldığında 250 elde edilir. Bu yüzden x = 5 olmalıdır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function PowersOfTenPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PowersOfTenPageProps) {
  const [activePresetIdx, setActivePresetIdx] = useState<number>(0);
  const [shiftOffset, setShiftOffset] = useState<number>(0); // + right (exp decreases), - left (exp increases)
  const [digitIdx, setDigitIdx] = useState<number>(0);
  const [fillAnswers, setFillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-2');
  const preset = PRESETS[activePresetIdx];

  const currentShift = useMemo(
    () => shiftDecimalString(preset.coeff, shiftOffset),
    [preset.coeff, shiftOffset]
  );
  const currentExp = preset.exp - shiftOffset;

  const equivalentRows = useMemo(() => {
    return [-3, -2, -1, 0, 1, 2, 3].map((offset) => {
      const shifted = shiftDecimalString(preset.coeff, offset);
      return {
        offset,
        display: shifted.display,
        exp: preset.exp - offset,
        isScientific: shifted.isScientific,
      };
    });
  }, [preset.coeff, preset.exp]);

  const activeDigitEx = DIGIT_COUNT_EXAMPLES[digitIdx];

  const fillCorrect = FILL_CHALLENGES.filter(
    (c) => fillAnswers[c.id] === c.correctIndex
  ).length;
  const fillCount = Object.keys(fillAnswers).length;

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
        <span className="text-slate-800 dark:text-slate-200">10’un Farklı Kuvvetleriyle Yazma</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 2. Ünite · Üslü İfadeler
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Sayıları 10’un Farklı Kuvvetleriyle Yazma
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Virgülü sağa veya sola kaydırarak aynı sayıyı 10’un farklı tam sayı
              kuvvetleriyle ifade et, bilimsel gösterime dönüştür ve sondan sıfır / basamak
              sayısı sorularında hız kazan.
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
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Anlık Eşdeğerlik</p>
            <p className="mt-1 font-mono text-lg font-bold text-slate-700 tabular-nums dark:text-slate-300">
              {preset.label}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
              = {currentShift.display} × 10{toSup(currentExp)}
            </p>
            <p
              className={`mt-1.5 text-xs font-semibold ${
                currentShift.isScientific ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {currentShift.isScientific
                ? '✓ Bu yazım bilimsel gösterimdir (1 ≤ a < 10)'
                : 'Eşdeğer yazım (bilimsel için 1 ≤ a < 10 olmalı)'}
            </p>
          </div>
        </div>
      </header>

      {/* 4 Core Rules */}
      <section className="mt-8" aria-labelledby="p10-rules-heading">
        <h2
          id="p10-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Altın Denge Kuralı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Ters Orantı Dengesi</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                a × 10ⁿ
              </span>{' '}
              ifadesinde katsayı büyürse üs <strong>küçülür</strong>, katsayı küçülürse üs{' '}
              <strong>büyür</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">2. Virgül Sağa → Üs −1</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Virgülü 1 basamak <strong>sağa</strong> kaydırırsan katsayı 10 kat büyür;
              dengelemek için üs <strong>1 azalır</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">3. Virgül Sola → Üs +1</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Virgülü 1 basamak <strong>sola</strong> kaydırırsan katsayı 10 kat küçülür;
              dengelemek için üs <strong>1 artar</strong>.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">4. Bilimsel Gösterim</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Tüm eşdeğer yazımlardan yalnızca{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                1 ≤ |a| &lt; 10
              </span>{' '}
              koşulunu sağlayan tek yazım <strong>bilimsel gösterimdir</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Comma Shifter Lab */}
      <section className="mt-10" aria-labelledby="shifter-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Etkileşimli Virgül Kaydırıcı
            </p>
            <h2
              id="shifter-lab-heading"
              className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
            >
              Katsayı–Üs Denge Laboratuvarı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Örnek bir sayı seç ve virgülü sağa veya sola kaydırarak 10’un kuvvetinin
              nasıl değiştiğini canlı izle.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5 border-y border-slate-100 py-3.5 dark:border-slate-800">
            {PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePresetIdx(idx);
                  setShiftOffset(0);
                }}
                className={`h-8 rounded-lg border px-3 font-mono text-xs font-semibold transition-colors ${
                  activePresetIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Shifter stage */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="text-center">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Kaydırma: {shiftOffset === 0
                    ? 'Başlangıç konumu'
                    : shiftOffset > 0
                      ? `${shiftOffset} basamak sağa (Üs −${shiftOffset})`
                      : `${Math.abs(shiftOffset)} basamak sola (Üs +${Math.abs(shiftOffset)})`}
                </p>
                <div className="mt-4 rounded-xl border border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900">
                  <span className="font-mono text-3xl font-bold text-[#0F2D59] tabular-nums sm:text-4xl dark:text-amber-400">
                    {currentShift.display}
                  </span>
                  <span className="mx-2 font-mono text-2xl font-semibold text-slate-400">
                    ×
                  </span>
                  <span className="font-mono text-3xl font-bold text-emerald-700 tabular-nums sm:text-4xl dark:text-emerald-400">
                    10{toSup(currentExp)}
                  </span>
                </div>

                {currentShift.isScientific && (
                  <p className="mt-3 inline-block rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                    Bilimsel Gösterim (1 ≤ {currentShift.display} &lt; 10)
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={shiftOffset <= -5}
                  onClick={() => setShiftOffset((p) => Math.max(-5, p - 1))}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73] disabled:opacity-40"
                >
                  <MoveLeft className="h-4 w-4" aria-hidden="true" />
                  Sola Kaydır (Üs +1)
                </button>
                <button
                  type="button"
                  onClick={() => setShiftOffset(0)}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
                <button
                  type="button"
                  disabled={shiftOffset >= 5}
                  onClick={() => setShiftOffset((p) => Math.min(5, p + 1))}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#193d73] disabled:opacity-40"
                >
                  Sağa Kaydır (Üs −1)
                  <MoveRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Equivalent table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 lg:col-span-6 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">Değişim</th>
                    <th className="px-4 py-2.5">Eşdeğer Yazım</th>
                    <th className="px-4 py-2.5">Not</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm dark:divide-slate-800">
                  {equivalentRows.map((row) => {
                    const isActive = row.offset === shiftOffset;
                    return (
                      <tr
                        key={row.offset}
                        onClick={() => setShiftOffset(row.offset)}
                        className={`cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-blue-50/80 font-semibold'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <td className="px-4 py-2.5 text-slate-600 tabular-nums dark:text-slate-400">
                          {row.offset === 0
                            ? 'Başlangıç'
                            : row.offset > 0
                              ? `${row.offset} sağa`
                              : `${Math.abs(row.offset)} sola`}
                        </td>
                        <td className="px-4 py-2.5 font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                          {row.display} × 10{toSup(row.exp)}
                        </td>
                        <td className="px-4 py-2.5 text-xs">
                          {row.isScientific ? (
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Bilimsel
                            </span>
                          ) : (
                            <span className="text-slate-400">Eşdeğer</span>
                          )}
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

      {/* Digit Count & Trailing Zeros + Fill-in Practice */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Digit Count Explorer */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            LGS Hız Tekniği
          </p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Basamak ve Sondan Sıfır Sayısı
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {DIGIT_COUNT_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => setDigitIdx(idx)}
                className={`h-8 rounded-lg border px-2.5 font-mono text-xs font-semibold transition-colors ${
                  digitIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {ex.expr}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-slate-100 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-mono text-sm font-bold text-[#0F2D59] dark:text-amber-400">
              {activeDigitEx.rewrite}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Basamak Sayısı</p>
                <p className="mt-0.5 text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {activeDigitEx.digits}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Sondan Sıfır</p>
                <p className="mt-0.5 text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {activeDigitEx.zeros}
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {activeDigitEx.note}
            </p>
          </div>
        </div>

        {/* Exponent Fill-in Challenges */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">Hızlı Alıştırma</p>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Verilmeyen Üssü (x) Bul
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                Doğru: {fillCorrect} / {FILL_CHALLENGES.length}
              </span>
              {fillCount > 0 && (
                <button
                  type="button"
                  onClick={() => setFillAnswers({})}
                  className="inline-flex h-7 items-center gap-1 rounded border border-slate-300 bg-white px-2 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FILL_CHALLENGES.map((ch) => {
              const chosen = fillAnswers[ch.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === ch.correctIndex;
              return (
                <div
                  key={ch.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {ch.prompt}
                  </p>
                  <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                    {ch.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const correctOpt = optIdx === ch.correctIndex;
                      let cls =
                        'border-slate-300 bg-white text-slate-800 hover:border-[#0F2D59] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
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
                            setFillAnswers((prev) => ({ ...prev, [ch.id]: optIdx }))
                          }
                          className={`h-8 rounded border font-mono text-xs font-bold transition-colors disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-2 text-[11px] leading-relaxed ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      {ch.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="p10-examples-heading">
        <h2
          id="p10-examples-heading"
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
      <section className="mt-10" aria-labelledby="p10-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="p10-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek 10’un kuvvetleriyle yazma becerinizi ölçün.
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
            onClick={() => onNavigate({ name: 'exponents-ordering' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Üslü İfadelerde Sıralama
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exponents-add-sub' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Toplama ve Çıkarma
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
