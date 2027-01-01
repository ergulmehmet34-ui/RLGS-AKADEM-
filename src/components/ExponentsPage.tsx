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
import { MAT1_US_TESTS } from '../data/bookletMat1Tests';

interface ExponentsPageProps {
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

function toSup(val: number | string): string {
  return String(val)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

function formatNumberTr(value: number): string {
  if (!Number.isFinite(value)) return '—';
  if (Number.isInteger(value)) return value.toLocaleString('tr-TR');
  return value
    .toFixed(6)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

function computeScientificNotation(input: string): {
  valid: boolean;
  mantissaStr: string;
  exponent: number;
  directionText: string;
  shiftCount: number;
  note: string;
} {
  const cleaned = input.trim().replace(/\s+/g, '').replace(',', '.');
  const num = Number(cleaned);
  if (!cleaned || Number.isNaN(num) || num === 0 || !Number.isFinite(num)) {
    return {
      valid: false,
      mantissaStr: '—',
      exponent: 0,
      directionText: 'Sıfırdan farklı geçerli bir sayı girin',
      shiftCount: 0,
      note: 'Örnek: 0,00045 veya 384000000',
    };
  }

  const absNum = Math.abs(num);
  const exp = Math.floor(Math.log10(absNum));
  const mantissa = num / Math.pow(10, exp);
  const mantissaFormatted = Number(mantissa.toPrecision(8))
    .toString()
    .replace('.', ',');

  const shiftCount = Math.abs(exp);
  const directionText =
    exp === 0
      ? 'Virgül kaydırılmaz (zaten 1 ≤ |a| < 10 aralığında)'
      : exp > 0
        ? `Virgül ${shiftCount} basamak sola kaydırıldı → üs pozitif (+${exp})`
        : `Virgül ${shiftCount} basamak sağa kaydırıldı → üs negatif (${exp})`;

  return {
    valid: true,
    mantissaStr: mantissaFormatted,
    exponent: exp,
    directionText,
    shiftCount,
    note: `Koşul kontrolü: 1 ≤ |${mantissaFormatted}| < 10 sağlanıyor.`,
  };
}

const SCIENTIFIC_PRESETS = [
  { label: '0,00045', value: '0,00045', desc: 'Mikroskobik ölçü' },
  { label: '384000000', value: '384000000', desc: 'Dünya–Ay (m)' },
  { label: '0,0000072', value: '0,0000072', desc: 'Çok küçük sayı' },
  { label: '149600000', value: '149600000', desc: 'Dünya–Güneş (km)' },
];

interface ExpQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const EXPONENTS_QUIZ: ExpQuestion[] = [
  {
    id: 'eq-1',
    stem: '(−2)³ + (−3)² − 2⁰ işleminin sonucu aşağıdakilerden hangisidir?',
    options: ['−2', '0', '1', '2'],
    correctIndex: 1,
    explanation:
      '(−2)³ = −8, (−3)² = +9 ve 2⁰ = 1. İşlem: −8 + 9 − 1 = 0.',
  },
  {
    id: 'eq-2',
    stem: '3⁻² üslü ifadesinin değeri aşağıdakilerden hangisidir?',
    options: ['−9', '−6', '1/6', '1/9'],
    correctIndex: 3,
    explanation:
      'Negatif üs sayının işaretini değiştirmez, çarpma işlemine göre tersini alır: 3⁻² = 1 / 3² = 1/9.',
  },
  {
    id: 'eq-3',
    stem: '(2⁴ × 2⁻⁷) ÷ 2⁻⁵ işleminin sonucu kaçtır?',
    options: ['2', '4', '8', '16'],
    correctIndex: 1,
    explanation:
      'Pay: 2⁴⁺⁽⁻⁷⁾ = 2⁻³. Bölme: 2⁻³ ÷ 2⁻⁵ = 2⁻³⁻⁽⁻⁵⁾ = 2⁻³⁺⁵ = 2² = 4.',
  },
  {
    id: 'eq-4',
    stem: '(3²)³ × 9⁻¹ işleminin en sade üslü biçimi aşağıdakilerden hangisidir?',
    options: ['3²', '3³', '3⁴', '3⁵'],
    correctIndex: 2,
    explanation:
      '(3²)³ = 3⁶. 9⁻¹ = (3²)⁻¹ = 3⁻². Çarpım: 3⁶ × 3⁻² = 3⁴.',
  },
  {
    id: 'eq-5',
    stem: '0,000072 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?',
    options: ['7,2 × 10⁻⁴', '7,2 × 10⁻⁵', '72 × 10⁻⁶', '0,72 × 10⁻⁴'],
    correctIndex: 1,
    explanation:
      'Bilimsel gösterimde katsayı 1 ≤ |a| < 10 olmalıdır. Virgül 5 basamak sağa kaydırılarak 7,2 elde edilir → 7,2 × 10⁻⁵.',
  },
  {
    id: 'eq-6',
    stem: '25⁴ sayısı 5 tabanında aşağıdakilerden hangisine eşittir?',
    options: ['5⁶', '5⁷', '5⁸', '5⁹'],
    correctIndex: 2,
    explanation:
      '25 = 5² olduğundan 25⁴ = (5²)⁴ = 5²·⁴ = 5⁸.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ExponentsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ExponentsPageProps) {
  // Interactive Sign & Exponent Lab
  const [base, setBase] = useState(-3);
  const [exponent, setExponent] = useState(2);
  const [useParens, setUseParens] = useState(true);

  // Scientific Notation Converter
  const [sciInput, setSciInput] = useState('0,00045');

  // Rules Playground
  const [ruleOp, setRuleOp] = useState<'mul' | 'div' | 'pow'>('mul');
  const [ruleBase, setRuleBase] = useState(2);
  const [ruleM, setRuleM] = useState(4);
  const [ruleN, setRuleN] = useState(-2);

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const safeBase = base === 0 ? 1 : base;

  const labResult = useMemo(() => {
    const absBase = Math.abs(safeBase);
    const absExp = Math.abs(exponent);
    const powMag = Math.pow(absBase, absExp);

    const isNegativeBase = safeBase < 0;
    const resultIsNegative =
      isNegativeBase &&
      (useParens ? Math.abs(exponent) % 2 === 1 : true);

    const signPrefix = resultIsNegative ? '−' : '';
    const expression =
      isNegativeBase && useParens
        ? `(${safeBase})${toSup(exponent)}`
        : `${safeBase < 0 ? '−' : ''}${absBase}${toSup(exponent)}`;

    const fractionText =
      exponent === 0
        ? `${signPrefix}1`
        : exponent > 0
          ? `${signPrefix}${powMag.toLocaleString('tr-TR')}`
          : `${signPrefix}1 / ${powMag.toLocaleString('tr-TR')}`;

    const numericValue =
      (resultIsNegative ? -1 : 1) * (exponent >= 0 ? powMag : 1 / powMag);

    let stepText = '';
    if (exponent === 0) {
      stepText = isNegativeBase
        ? useParens
          ? 'Parantez dışı 0. kuvvet daima +1 sonucunu verir.'
          : 'Parantez olmadığı için eksi işareti dışarıda kalır: −(a⁰) = −1.'
        : 'Sıfırdan farklı her sayının 0. kuvveti 1’dir.';
    } else if (exponent > 0) {
      if (isNegativeBase && !useParens) {
        stepText = `−(${Array(exponent).fill(absBase).join(' × ')}) = ${fractionText}`;
      } else {
        const token = isNegativeBase ? `(${safeBase})` : String(safeBase);
        stepText = `${Array(exponent).fill(token).join(' × ')} = ${fractionText}`;
      }
    } else {
      stepText = `Negatif üs ters çevirir: ${
        isNegativeBase && !useParens
          ? `−(1 / ${absBase}${toSup(absExp)})`
          : `1 / ${isNegativeBase ? `(${safeBase})${toSup(absExp)}` : `${absBase}${toSup(absExp)}`}`
      } = ${fractionText}`;
    }

    return {
      expression,
      fractionText,
      decimalText: formatNumberTr(numericValue),
      stepText,
      isSignTrap: isNegativeBase && exponent % 2 === 0,
    };
  }, [safeBase, exponent, useParens]);

  const sciResult = useMemo(() => computeScientificNotation(sciInput), [sciInput]);

  const rulePreview = useMemo(() => {
    if (ruleOp === 'mul') {
      const res = ruleM + ruleN;
      return {
        formula: `${ruleBase}${toSup(ruleM)} × ${ruleBase}${toSup(ruleN)} = ${ruleBase}${toSup(`${ruleM}+(${ruleN})`)} = ${ruleBase}${toSup(res)}`,
        resultExp: res,
        caption: 'Tabanlar aynıyken çarpma işleminde üsler toplanır.',
      };
    }
    if (ruleOp === 'div') {
      const res = ruleM - ruleN;
      return {
        formula: `${ruleBase}${toSup(ruleM)} ÷ ${ruleBase}${toSup(ruleN)} = ${ruleBase}${toSup(`${ruleM}−(${ruleN})`)} = ${ruleBase}${toSup(res)}`,
        resultExp: res,
        caption: 'Tabanlar aynıyken bölmede payın üssünden paydanın üssü çıkarılır.',
      };
    }
    const res = ruleM * ruleN;
    return {
      formula: `(${ruleBase}${toSup(ruleM)})${toSup(ruleN)} = ${ruleBase}${toSup(`${ruleM}×(${ruleN})`)} = ${ruleBase}${toSup(res)}`,
      resultExp: res,
      caption: 'Üssün üssü alınırken üsler birbirleriyle çarpılır.',
    };
  }, [ruleOp, ruleBase, ruleM, ruleN]);

  const isUnitDone = progress.completedUnitIds.includes('mat-2');
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = EXPONENTS_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Üslü İfadeler</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-[#0F2D59] dark:text-amber-400">
            8. Sınıf Matematik · 2. Ünite Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Üslü İfadeler
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Negatif üs, parantez ve işaret farklarını canlı laboratuvarda test et; üslü
            sayılarda işlem kurallarını uygula ve bilimsel gösterim dönüştürücüyle
            pratik yap.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-2')}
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

      {/* TWO-ZONE INTERACTIVE SIGN & NEGATIVE EXPONENT LAB */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Negatif Üs ve İşaret Laboratuvarı
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Tabanı, üssü ve parantez kullanımını değiştirerek sonucu gözlemle.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setBase(-3);
                  setExponent(2);
                  setUseParens((prev) => !prev);
                }}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                (−3)² vs −3² Karşılaştır
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="exp-base" className="font-semibold text-slate-800 dark:text-slate-200">
                    Taban (a)
                  </label>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {safeBase}
                  </span>
                </div>
                <input
                  id="exp-base"
                  type="range"
                  min={-9}
                  max={9}
                  step={1}
                  value={base}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setBase(next === 0 ? 1 : next);
                  }}
                  className="mt-2.5 w-full accent-[#0F2D59]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="exp-power" className="font-semibold text-slate-800 dark:text-slate-200">
                    Üs / Kuvvet (n)
                  </label>
                  <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {exponent}
                  </span>
                </div>
                <input
                  id="exp-power"
                  type="range"
                  min={-4}
                  max={4}
                  step={1}
                  value={exponent}
                  onChange={(e) => setExponent(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#0F2D59]"
                />
              </div>
            </div>

            {/* Parentheses Toggle */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Parantez Durumu</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Negatif tabanlarda parantez sonucu doğrudan değiştirir.
                </p>
              </div>
              <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
                <button
                  type="button"
                  onClick={() => setUseParens(true)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    useParens
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  (a)ⁿ Parantezli
                </button>
                <button
                  type="button"
                  onClick={() => setUseParens(false)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    !useParens
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  aⁿ Parantezsiz
                </button>
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-lg border border-slate-100 bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong>Kritik Kural:</strong> Negatif üs sayıyı negatif yapmaz!{' '}
            <span className="font-mono">2⁻³ = 1/8</span> (pozitiftir). Bir negatif tabanın
            çift kuvveti yalnızca <strong>parantez dışındaysa</strong> pozitiftir.
          </p>
        </div>

        {/* Live Output Panel */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Canlı Değer ve Açılım</p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-center dark:border-slate-800 dark:bg-slate-950">
              <p className="font-mono text-3xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                {labResult.expression}
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                = {labResult.fractionText}
              </p>
              {exponent < 0 && (
                <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Ondalık ≈ {labResult.decimalText}
                </p>
              )}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Adım Adım Açılım</p>
              <p className="mt-1.5 font-mono text-sm text-slate-900 dark:text-slate-100">
                {labResult.stepText}
              </p>
            </div>
          </div>

          {labResult.isSignTrap && (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
              <strong>LGS Tuzak Uyarısı:</strong> Şu an{' '}
              <span className="font-mono font-semibold">
                ({safeBase}){toSup(exponent)}
              </span>{' '}
              pozitifken, parantezsiz{' '}
              <span className="font-mono font-semibold">
                {safeBase}
                {toSup(exponent)}
              </span>{' '}
              negatif çıkar!
            </div>
          )}
        </aside>
      </section>

      {/* SECTION 2: INTERACTIVE EXPONENT RULES PLAYGROUND */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#0F2D59] dark:text-amber-400">İşlem Kuralları</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Üslü İfadelerle İşlem Deneme Alanı
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="İşlem seçimi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'mul', label: 'Çarpma' },
                { id: 'div', label: 'Bölme' },
                { id: 'pow', label: 'Üssün Üssü' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={ruleOp === tab.id}
                onClick={() => setRuleOp(tab.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  ruleOp === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-3 gap-4 lg:col-span-5">
            <div>
              <label
                htmlFor="rule-base"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Taban (a)
              </label>
              <select
                id="rule-base"
                value={ruleBase}
                onChange={(e) => setRuleBase(Number(e.target.value))}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 font-mono text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {[2, 3, 5, 7, 10].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rule-m"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                1. Üs (m)
              </label>
              <input
                id="rule-m"
                type="number"
                min={-6}
                max={8}
                value={ruleM}
                onChange={(e) =>
                  setRuleM(Math.max(-6, Math.min(8, Number(e.target.value) || 0)))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="rule-n"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                2. Üs (n)
              </label>
              <input
                id="rule-n"
                type="number"
                min={-6}
                max={8}
                value={ruleN}
                onChange={(e) =>
                  setRuleN(Math.max(-6, Math.min(8, Number(e.target.value) || 0)))
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3 text-center font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-mono text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
              {rulePreview.formula}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{rulePreview.caption}</p>
          </div>
        </div>

        {/* Summary Rules Table */}
        <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Kural</th>
                <th className="px-4 py-3">Formül</th>
                <th className="px-4 py-3">Örnek</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Negatif Üs</td>
                <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">a⁻ⁿ = 1 / aⁿ</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">5⁻² = 1/25</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Tabanlar Aynı Çarpma</td>
                <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">aᵐ · aⁿ = aᵐ⁺ⁿ</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">2³ · 2⁵ = 2⁸</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Tabanlar Aynı Bölme</td>
                <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">3⁶ ÷ 3² = 3⁴</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Üsler Aynı Çarpma</td>
                <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">aⁿ · bⁿ = (a · b)ⁿ</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">2⁴ · 5⁴ = 10⁴</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Üssün Üssü</td>
                <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">(aᵐ)ⁿ = aᵐ·ⁿ</td>
                <td className="px-4 py-3 font-mono text-slate-600 dark:text-slate-400">(2³)⁴ = 2¹²</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 3: SCIENTIFIC NOTATION CONVERTER */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-[#0F2D59] dark:text-amber-400">10’un Kuvvetleri</p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Bilimsel Gösterim Dönüştürücü
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Bilimsel gösterimde sayı <span className="font-mono font-semibold">a × 10ⁿ</span>{' '}
            biçiminde yazılır ve daima <span className="font-mono font-semibold">1 ≤ |a| &lt; 10</span>{' '}
            şartı sağlanır.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <label
                htmlFor="sci-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Çok Büyük veya Çok Küçük Bir Sayı Gir
              </label>
              <input
                id="sci-input"
                type="text"
                value={sciInput}
                onChange={(e) => setSciInput(e.target.value)}
                placeholder="Örn: 0,00045 veya 384000000"
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 font-mono text-base font-semibold text-slate-900 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-900"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {SCIENTIFIC_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSciInput(preset.value)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-left text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {preset.label}
                  </span>
                  <span className="ml-1.5 text-slate-500 dark:text-slate-400">· {preset.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Bilimsel Gösterim Sonucu</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
              {sciResult.valid
                ? `${sciResult.mantissaStr} × 10${toSup(sciResult.exponent)}`
                : '—'}
            </p>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{sciResult.directionText}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{sciResult.note}</p>
          </div>
        </div>
      </section>

      {/* SECTION 4: MINI LGS TEST */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Üslü İfadeler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {answeredCount} / {EXPONENTS_QUIZ.length} yanıtlandı
              {answeredCount > 0 ? ` · ${correctCount} doğru` : ''}
            </p>
          </div>
          {answeredCount > 0 && (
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
          {EXPONENTS_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Matematik (Üslü İfadeler)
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
                          <span className="font-mono text-sm">{opt}</span>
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
        storageKey="rlgs-booklet-mat1-us"
        sectionTitle="Kitapçık Konu Testleri · Üslü İfadeler"
        sectionSubtitle="Matematik 1. Ünite kitapçığındaki 3 konu testi (24 soru · tüm şekiller ve kartlarla)"
        tests={MAT1_US_TESTS}
        accentHex="#0F2D59"
      />

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'factors' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Çarpanlar ve Katlar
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
            onClick={() => onNavigate({ name: 'exponents-add-sub' })}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0F2D59] bg-white px-4 text-sm font-medium text-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400"
          >
            Toplama ve Çıkarma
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
