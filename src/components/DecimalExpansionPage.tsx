import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DecimalExpansionPageProps {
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

const PLACE_NAMES: Record<number, string> = {
  4: 'On Binler',
  3: 'Binler',
  2: 'Yüzler',
  1: 'Onlar',
  0: 'Birler',
  '-1': 'Onda Birler',
  '-2': 'Yüzde Birler',
  '-3': 'Binde Birler',
  '-4': 'On Binde Birler',
};

interface DigitColumn {
  digit: number;
  power: number;
  placeName: string;
  isDecimal: boolean;
  valueLabel: string;
}

function parseTurkishDecimal(raw: string): {
  valid: boolean;
  display: string;
  columns: DigitColumn[];
  nonZeroTerms: string[];
  allTerms: string[];
  sumParts: string[];
  error?: string;
} {
  const cleaned = raw.trim().replace(/\./g, ',').replace(/\s+/g, '');
  if (!cleaned) {
    return {
      valid: false,
      display: '',
      columns: [],
      nonZeroTerms: [],
      allTerms: [],
      sumParts: [],
      error: 'Bir ondalık sayı girin (örnek: 340,205).',
    };
  }
  if (!/^\d+(,\d+)?$/.test(cleaned)) {
    return {
      valid: false,
      display: '',
      columns: [],
      nonZeroTerms: [],
      allTerms: [],
      sumParts: [],
      error: 'Yalnızca rakam ve virgül kullanın (örnek: 125,04).',
    };
  }

  const [intPartRaw, fracPartRaw = ''] = cleaned.split(',');
  const intPart = intPartRaw.replace(/^0+(?=\d)/, '') || '0';
  if (intPart.length > 5) {
    return {
      valid: false,
      display: '',
      columns: [],
      nonZeroTerms: [],
      allTerms: [],
      sumParts: [],
      error: 'Tam kısımda en fazla 5 basamak girebilirsiniz.',
    };
  }
  if (fracPartRaw.length > 4) {
    return {
      valid: false,
      display: '',
      columns: [],
      nonZeroTerms: [],
      allTerms: [],
      sumParts: [],
      error: 'Ondalık kısımda en fazla 4 basamak girebilirsiniz.',
    };
  }

  const columns: DigitColumn[] = [];
  for (let i = 0; i < intPart.length; i += 1) {
    const digit = Number(intPart[i]);
    const power = intPart.length - 1 - i;
    const placeVal = digit * Math.pow(10, power);
    columns.push({
      digit,
      power,
      placeName: PLACE_NAMES[power] ?? `10${toSup(power)}`,
      isDecimal: false,
      valueLabel: placeVal.toLocaleString('tr-TR'),
    });
  }

  for (let j = 0; j < fracPartRaw.length; j += 1) {
    const digit = Number(fracPartRaw[j]);
    const power = -(j + 1);
    const valStr =
      digit === 0 ? '0' : `0,${'0'.repeat(j)}${digit}`;
    columns.push({
      digit,
      power,
      placeName: PLACE_NAMES[power] ?? `10${toSup(power)}`,
      isDecimal: true,
      valueLabel: valStr,
    });
  }

  const nonZeroTerms = columns
    .filter((c) => c.digit !== 0)
    .map((c) => `${c.digit} × 10${toSup(c.power)}`);

  const allTerms = columns.map((c) => `${c.digit} × 10${toSup(c.power)}`);
  const sumParts = columns.filter((c) => c.digit !== 0).map((c) => c.valueLabel);
  const display = fracPartRaw ? `${intPart},${fracPartRaw}` : intPart;

  return {
    valid: true,
    display,
    columns,
    nonZeroTerms,
    allTerms,
    sumParts,
  };
}

const PRESET_DECIMALS = [
  '340,205',
  '45,67',
  '1205,04',
  '0,078',
  '702,009',
  '81,5',
  '5,003',
];

interface ReversePuzzle {
  id: string;
  expression: string;
  answer: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const REVERSE_PUZZLES: ReversePuzzle[] = [
  {
    id: 'dec-r1',
    expression: '5 × 10² + 3 × 10⁰ + 7 × 10⁻²',
    answer: '503,07',
    options: ['53,07', '503,7', '503,07', '503,007'],
    correctIndex: 2,
    explanation:
      '10¹ (onlar) ve 10⁻¹ (onda birler) basamakları olmadığı için yerlerine 0 yazılır: 500 + 3 + 0,07 = 503,07.',
  },
  {
    id: 'dec-r2',
    expression: '4 × 10¹ + 6 × 10⁻¹ + 2 × 10⁻³',
    answer: '40,602',
    options: ['4,602', '40,62', '40,062', '40,602'],
    correctIndex: 3,
    explanation:
      '10⁰ (birler) ve 10⁻² (yüzde birler) eksik olduğu için 0 eklenir: 40 + 0,6 + 0,002 = 40,602.',
  },
  {
    id: 'dec-r3',
    expression: '8 × 10⁰ + 5 × 10⁻² + 9 × 10⁻³',
    answer: '8,059',
    options: ['8,59', '8,059', '80,59', '0,859'],
    correctIndex: 1,
    explanation:
      '10⁻¹ (onda birler) basamağı bulunmadığı için virgülden hemen sonra 0 gelir: 8 + 0,05 + 0,009 = 8,059.',
  },
  {
    id: 'dec-r4',
    expression: '3 × 10² + 2 × 10¹ + 1 × 10⁻³',
    answer: '320,001',
    options: ['320,001', '320,01', '32,001', '302,001'],
    correctIndex: 0,
    explanation:
      '10⁰, 10⁻¹ ve 10⁻² basamakları 0’dır: 300 + 20 + 0,001 = 320,001.',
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
    id: 'dec-ex-1',
    tag: 'Standart Çözümleme',
    question:
      '405,082 ondalık gösterimini 10’un tam sayı kuvvetlerini kullanarak çözümleyiniz.',
    steps: [
      'Tam kısım basamakları: 4 (10²), 0 (10¹), 5 (10⁰).',
      'Ondalık kısım basamakları: 0 (10⁻¹), 8 (10⁻²), 2 (10⁻³).',
      '0 ile çarpılan terimler atlanarak toplam biçiminde yazılır.',
    ],
    answer: '4 × 10² + 5 × 10⁰ + 8 × 10⁻² + 2 × 10⁻³',
  },
  {
    id: 'dec-ex-2',
    tag: 'Ters Çözümleme',
    question:
      '7 × 10¹ + 4 × 10⁻¹ + 9 × 10⁻³ biçiminde çözümlenen ondalık ifadeyi yazınız.',
    steps: [
      'En büyük üs 10¹ (onlar) ve en küçük üs 10⁻³ (binde birler) olduğundan basamak sırası: 10¹, 10⁰, 10⁻¹, 10⁻², 10⁻³.',
      'Eksik olan 10⁰ ve 10⁻² basamaklarına 0 koyalım.',
      '70 + 0,4 + 0,009 = 70,409 elde edilir.',
    ],
    answer: '70,409',
  },
  {
    id: 'dec-ex-3',
    tag: 'Bilinmeyen Üs Toplamı',
    question:
      '62,045 = 6 × 10ᵃ + 2 × 10ᵇ + 4 × 10ᶜ + 5 × 10ᵈ olduğuna göre a + b + c + d toplamı kaçtır?',
    steps: [
      '6 onlar basamağında ⇒ a = 1; 2 birler basamağında ⇒ b = 0.',
      '4 yüzde birler basamağında ⇒ c = −2; 5 binde birler basamağında ⇒ d = −3.',
      'Toplam: 1 + 0 + (−2) + (−3) = −4.',
    ],
    answer: '−4',
  },
  {
    id: 'dec-ex-4',
    tag: 'Günlük Hayat Problemi',
    question:
      'A paketinin kütlesi (2×10⁰ + 3×10⁻¹ + 5×10⁻³) kg, B paketinin kütlesi (2×10⁰ + 3×10⁻² + 9×10⁻³) kg’dır. Kütle farkı kaç kg’dır?',
    steps: [
      'A paketi = 2 + 0,3 + 0,005 = 2,305 kg.',
      'B paketi = 2 + 0,03 + 0,009 = 2,039 kg.',
      'Fark: 2,305 − 2,039 = 0,266 kg.',
    ],
    answer: '0,266 kg',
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
    id: 'dec-q1',
    stem: '304,05 ondalık gösteriminin 10’un tam sayı kuvvetleriyle çözümlenmiş hâli aşağıdakilerden hangisidir?',
    options: [
      '3 × 10² + 4 × 10¹ + 5 × 10⁻²',
      '3 × 10² + 4 × 10⁰ + 5 × 10⁻¹',
      '3 × 10² + 4 × 10⁰ + 5 × 10⁻²',
      '3 × 10¹ + 4 × 10⁰ + 5 × 10⁻²',
    ],
    correctIndex: 2,
    explanation:
      '3 yüzler (10²), 4 birler (10⁰) ve 5 yüzde birler (10⁻²) basamağındadır: 3×10² + 4×10⁰ + 5×10⁻².',
  },
  {
    id: 'dec-q2',
    stem: 'Çözümlenmiş hâli 6 × 10¹ + 2 × 10⁰ + 4 × 10⁻¹ + 7 × 10⁻³ olan ondalık gösterim hangisidir?',
    options: ['62,47', '62,407', '62,047', '602,407'],
    correctIndex: 1,
    explanation:
      '10⁻² (yüzde birler) basamağı eksik olduğundan yerine 0 yazılır: 60 + 2 + 0,4 + 0,007 = 62,407.',
  },
  {
    id: 'dec-q3',
    stem: '50,803 = 5 × 10ᵃ + 8 × 10ᵇ + 3 × 10ᶜ eşitliğinde a + b + c toplamı kaçtır?',
    options: ['−5', '−3', '−2', '0'],
    correctIndex: 1,
    explanation:
      '5 onlar (a = 1), 8 onda birler (b = −1), 3 binde birler (c = −3) basamağındadır. Toplam: 1 + (−1) + (−3) = −3.',
  },
  {
    id: 'dec-q4',
    stem: '9 × 10⁻¹ + 4 × 10⁻² çözümlenmiş hâline eşit olan ondalık ifade aşağıdakilerden hangisidir?',
    options: ['9,4', '0,94', '0,904', '0,094'],
    correctIndex: 1,
    explanation: '9 × 10⁻¹ = 0,9 ve 4 × 10⁻² = 0,04 olduğundan toplam 0,94’tür.',
  },
  {
    id: 'dec-q5',
    stem: 'Kütleleri verilen dört maddeden hangisi en hafiftir? K: 1×10⁰+2×10⁻¹+5×10⁻³, L: 1×10⁰+2×10⁻¹+4×10⁻², M: 1×10⁰+2×10⁻²+9×10⁻³, N: 1×10⁰+3×10⁻¹',
    options: ['K', 'L', 'M', 'N'],
    correctIndex: 2,
    explanation:
      'K = 1,205; L = 1,240; M = 1,029; N = 1,300. En küçük kütle M = 1,029’dur.',
  },
  {
    id: 'dec-q6',
    stem: '200,008 sayısının 10’un tam sayı kuvvetleriyle çözümlenmiş hâlinde kaç tane terim yer alır?',
    options: ['2', '3', '4', '6'],
    correctIndex: 0,
    explanation:
      'Sıfır olan basamaklar çözümlenmiş ifadede yazılmaz: 2 × 10² + 8 × 10⁻³ olmak üzere 2 terim vardır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function DecimalExpansionPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DecimalExpansionPageProps) {
  const [inputValue, setInputValue] = useState<string>('340,205');
  const [showZeroTerms, setShowZeroTerms] = useState<boolean>(false);
  const [reverseAnswers, setReverseAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isUnitCompleted = progress.completedUnitIds.includes('mat-2');

  const parsed = useMemo(() => parseTurkishDecimal(inputValue), [inputValue]);

  const reverseCorrect = REVERSE_PUZZLES.filter(
    (p) => reverseAnswers[p.id] === p.correctIndex
  ).length;
  const reverseAnswered = Object.keys(reverseAnswers).length;

  const quizCorrect = MINI_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizAnswered = Object.keys(quizAnswers).length;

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
        <span className="text-slate-800 dark:text-slate-200">Ondalık İfadelerin Çözümlenmesi</span>
      </nav>

      {/* Hero Header */}
      <header className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F2D59] uppercase dark:text-amber-400">
              Matematik · 2. Ünite · Üslü İfadeler
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              Ondalık İfadelerin Çözümlenmesi
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Ondalık sayıları 10’un tam sayı kuvvetleriyle basamak basamak çözümle,
              sıfır tuzaklarını keşfet ve çözümlenmiş ifadeleri geri ondalık sayıya
              dönüştürme alıştırmalarıyla hız kazan.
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
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Canlı Örnek</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
              {parsed.valid ? parsed.display : '340,205'}
            </p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-emerald-700 dark:text-emerald-400">
              {parsed.valid && parsed.nonZeroTerms.length > 0
                ? parsed.nonZeroTerms.join(' + ')
                : '0'}
            </p>
          </div>
        </div>
      </header>

      {/* 4 Core Rule Cards */}
      <section className="mt-8" aria-labelledby="dec-rules-heading">
        <h2
          id="dec-rules-heading"
          className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
        >
          Temel Kurallar ve Sıfır Tuzağı
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">1. Virgülün Solu</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Birler basamağından sola doğru üsler 0’dan artar:{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">
                10⁰, 10¹, 10², 10³...
              </span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">2. Virgülün Sağı</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Virgülün sağındaki ilk basamak{' '}
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">10⁻¹</span>{' '}
              (onda birler), sonra{' '}
              <span className="font-mono text-xs text-slate-800 dark:text-slate-200">10⁻², 10⁻³...</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">3. Sıfırlar Yazılmaz</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Değeri 0 olan basamaklar{' '}
              <span className="font-mono text-xs">0 × 10ⁿ = 0</span> olduğundan çözümlü
              ifadeden çıkarılır.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">4. Geri Yazarken Dikkat</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Çözümlenmiş hâlden ondalık sayıya geçerken <strong>eksik olan her 10’un
              kuvvetinin yerine 0</strong> konulmalıdır.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Decimal Decomposition Lab */}
      <section className="mt-10" aria-labelledby="dec-lab-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Binary className="h-3.5 w-3.5" aria-hidden="true" />
                Etkileşimli Çözümleyici
              </p>
              <h2
                id="dec-lab-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Basamak Tablosu ve 10’un Kuvvetleriyle Çözümleme
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Herhangi bir ondalık sayı yaz (örnek: 340,205) ve basamak değerlerini anında
                incele.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <label
                htmlFor="decimal-input"
                className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-300"
              >
                Ondalık Sayı:
              </label>
              <input
                id="decimal-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="340,205"
                className="h-10 w-36 rounded-lg border border-slate-300 bg-white px-3 text-center font-mono text-base font-bold text-[#0F2D59] tabular-nums focus:border-[#0F2D59] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-amber-400"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 py-3.5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-500 dark:text-slate-400">Örnekler:</span>
              {PRESET_DECIMALS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setInputValue(val)}
                  className={`h-8 rounded-lg border px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    inputValue.replace(/\./g, ',') === val
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showZeroTerms}
                onChange={(e) => setShowZeroTerms(e.target.checked)}
                className="h-4 w-4 rounded accent-[#0F2D59]"
              />
              0 olan basamakları da göster
            </label>
          </div>

          {!parsed.valid ? (
            <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-900 dark:bg-red-950/40 dark:text-red-200">
              {parsed.error}
            </p>
          ) : (
            <>
              {/* Place-value visual columns */}
              <div className="mt-5 overflow-x-auto pb-2">
                <div className="mx-auto flex w-max items-stretch gap-2">
                  {parsed.columns.map((col, idx) => {
                    const prev = parsed.columns[idx - 1];
                    const showComma = prev && !prev.isDecimal && col.isDecimal;
                    const isZero = col.digit === 0;

                    return (
                      <div key={`col-${col.power}`} className="flex items-stretch gap-2">
                        {showComma && (
                          <div className="flex items-center justify-center px-1 font-mono text-3xl font-bold text-[#0F2D59] dark:text-amber-400">
                            ,
                          </div>
                        )}
                        <div
                          className={`flex min-w-[84px] flex-col items-center rounded-xl border p-3 text-center transition-colors ${
                            isZero
                              ? 'border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800/70'
                              : col.isDecimal
                                ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100'
                                : 'border-blue-200 bg-blue-50/50 text-slate-900 dark:border-blue-800/70 dark:text-slate-100'
                          }`}
                        >
                          <span className="text-[10px] font-semibold tracking-wide uppercase opacity-80">
                            {col.placeName}
                          </span>
                          <span className="mt-1 font-mono text-2xl font-bold tabular-nums">
                            {col.digit}
                          </span>
                          <span
                            className={`mt-1 font-mono text-xs font-bold ${
                              isZero
                                ? 'text-slate-400'
                                : col.isDecimal
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : 'text-[#0F2D59] dark:text-amber-400'
                            }`}
                          >
                            10{toSup(col.power)}
                          </span>
                          <span className="mt-1.5 border-t border-slate-200/70 pt-1 font-mono text-[11px] tabular-nums opacity-85 dark:border-slate-700/70">
                            {col.valueLabel}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Expanded Outputs */}
              <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                    10’un Kuvvetleriyle Çözümlenmiş Hâli
                  </p>
                  <p className="mt-2 font-mono text-base font-bold leading-relaxed text-slate-900 sm:text-lg dark:text-slate-100">
                    {(showZeroTerms ? parsed.allTerms : parsed.nonZeroTerms).length > 0
                      ? (showZeroTerms ? parsed.allTerms : parsed.nonZeroTerms).join(
                          ' + '
                        )
                      : '0'}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-800/70">
                  <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Basamak Değerleri Toplamı
                  </p>
                  <p className="mt-2 font-mono text-base font-bold leading-relaxed text-emerald-900 sm:text-lg tabular-nums dark:text-emerald-200">
                    {parsed.sumParts.length > 0 ? parsed.sumParts.join(' + ') : '0'} ={' '}
                    {parsed.display}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Reverse Expansion Practice */}
      <section className="mt-10" aria-labelledby="reverse-dec-heading">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ters İşlem Pratiği
              </p>
              <h2
                id="reverse-dec-heading"
                className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100"
              >
                Çözümlenmiş İfadeyi Ondalık Sayıya Dönüştür
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                Doğru: {reverseCorrect} / {REVERSE_PUZZLES.length}
              </span>
              {reverseAnswered > 0 && (
                <button
                  type="button"
                  onClick={() => setReverseAnswers({})}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {REVERSE_PUZZLES.map((pz, idx) => {
              const chosen = reverseAnswers[pz.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === pz.correctIndex;

              return (
                <div
                  key={pz.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
                >
                  <p className="text-[11px] font-semibold text-[#0F2D59] dark:text-amber-400">
                    Alıştırma {idx + 1}
                  </p>
                  <p className="mt-1.5 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {pz.expression}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {pz.options.map((opt, optIdx) => {
                      const selected = chosen === optIdx;
                      const correctOpt = optIdx === pz.correctIndex;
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
                            setReverseAnswers((prev) => ({ ...prev, [pz.id]: optIdx }))
                          }
                          className={`h-9 rounded-lg border font-mono text-sm font-bold tabular-nums transition-colors disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                      }`}
                    >
                      <strong>{isCorrect ? 'Doğru: ' : `Yanlış (${pz.answer}): `}</strong>
                      {pz.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Worked LGS Examples */}
      <section className="mt-10" aria-labelledby="dec-examples-heading">
        <h2
          id="dec-examples-heading"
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
      <section className="mt-10" aria-labelledby="dec-quiz-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="dec-quiz-heading"
              className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-100"
            >
              Konu Kavrama Mini Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              6 soruyu çözerek ondalık ifadelerin çözümlenmesi bilginizi ölçün.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-200">
              Doğru: {quizCorrect} / {MINI_QUIZ.length}
            </span>
            {quizAnswered > 0 && (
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
            onClick={() => onNavigate({ name: 'exponents-ordering' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Üslü İfadelerde Sıralama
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
