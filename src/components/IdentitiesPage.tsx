import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface IdentitiesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface LabEquality {
  id: string;
  label: string;
  lhsText: string;
  rhsText: string;
  kind: 'Özdeşlik' | 'Denklem';
  evalLhs: (x: number) => number;
  evalRhs: (x: number) => number;
  note: string;
}

const LAB_EQUALITIES: LabEquality[] = [
  {
    id: 'eq-1',
    label: '2(x + 3) = 2x + 6',
    lhsText: '2(x + 3)',
    rhsText: '2x + 6',
    kind: 'Özdeşlik',
    evalLhs: (x) => 2 * (x + 3),
    evalRhs: (x) => 2 * x + 6,
    note: 'Hangi x değerini seçersen seç sol ve sağ taraf daima eşittir.',
  },
  {
    id: 'eq-2',
    label: '(x − 3)(x + 3) = x² − 9',
    lhsText: '(x − 3)(x + 3)',
    rhsText: 'x² − 9',
    kind: 'Özdeşlik',
    evalLhs: (x) => (x - 3) * (x + 3),
    evalRhs: (x) => x * x - 9,
    note: 'İki kare farkı özdeşliğidir; tüm gerçek sayılar için sağlanır.',
  },
  {
    id: 'eq-3',
    label: '3x + 1 = 10',
    lhsText: '3x + 1',
    rhsText: '10',
    kind: 'Denklem',
    evalLhs: (x) => 3 * x + 1,
    evalRhs: () => 10,
    note: 'Yalnızca x = 3 için eşitlik sağlanır; bu yüzden denklemdir.',
  },
  {
    id: 'eq-4',
    label: '(x + 2)² = x² + 4',
    lhsText: '(x + 2)²',
    rhsText: 'x² + 4',
    kind: 'Denklem',
    evalLhs: (x) => (x + 2) * (x + 2),
    evalRhs: (x) => x * x + 4,
    note: '4x terimi unutulduğu için özdeşlik değildir; yalnızca x = 0 için sağlanır.',
  },
  {
    id: 'eq-5',
    label: 'x(x + 1) = x² + x',
    lhsText: 'x(x + 1)',
    rhsText: 'x² + x',
    kind: 'Özdeşlik',
    evalLhs: (x) => x * (x + 1),
    evalRhs: (x) => x * x + x,
    note: 'Çarpmanın toplama üzerine dağılma özelliğidir; her x değeri için doğrudur.',
  },
];

type BuilderMode = 'sum-sq' | 'diff-sq' | 'diff-squares';

interface ClassifyItem {
  id: string;
  expr: string;
  answer: 'Özdeşlik' | 'Denklem';
  explanation: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 'cl-1',
    expr: '5(x − 2) = 5x − 10',
    answer: 'Özdeşlik',
    explanation: 'Dağılma özelliği uygulandığında her iki taraf birebir aynıdır.',
  },
  {
    id: 'cl-2',
    expr: 'x² − 16 = 0',
    answer: 'Denklem',
    explanation: 'Yalnızca x = 4 ve x = −4 değerleri için doğru olduğundan denklemdir.',
  },
  {
    id: 'cl-3',
    expr: '(a + 4)² = a² + 8a + 16',
    answer: 'Özdeşlik',
    explanation: 'İki terimin toplamının karesi özdeşliğinin tam açılımıdır.',
  },
  {
    id: 'cl-4',
    expr: '(x − 1)² = x² − 1',
    answer: 'Denklem',
    explanation: 'Doğru açılım x² − 2x + 1’dir; bu ifade sadece x = 1 için sağlanır.',
  },
  {
    id: 'cl-5',
    expr: '(2x − 5)(2x + 5) = 4x² − 25',
    answer: 'Özdeşlik',
    explanation: 'İki kare farkı özdeşliğidir; tüm gerçek sayılarda eşitlik bozulmaz.',
  },
  {
    id: 'cl-6',
    expr: '4x + 7 = 2x + 15',
    answer: 'Denklem',
    explanation: 'Sadeleştirildiğinde sadece x = 4 çözümünü verir; denklemdir.',
  },
];

const MENTAL_MATH_EXAMPLES = [
  {
    id: 'mm-1',
    title: '98² hesabı',
    identity: 'Tam Kare (Fark)',
    steps: '(100 − 2)² = 100² − 2·100·2 + 2² = 10 000 − 400 + 4 = 9604',
  },
  {
    id: 'mm-2',
    title: '104² hesabı',
    identity: 'Tam Kare (Toplam)',
    steps: '(100 + 4)² = 100² + 2·100·4 + 4² = 10 000 + 800 + 16 = 10 816',
  },
  {
    id: 'mm-3',
    title: '52 × 48 çarpımı',
    identity: 'İki Kare Farkı',
    steps: '(50 + 2)(50 − 2) = 50² − 2² = 2500 − 4 = 2496',
  },
];

interface IdentityQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const IDENTITIES_QUIZ: IdentityQuizQ[] = [
  {
    id: 'oz-1',
    stem: 'Aşağıdaki eşitliklerden hangisi bir özdeşliktir?',
    options: [
      '2x + 4 = 10',
      '(x + 3)² = x² + 9',
      '3(x − 2) + 6 = 3x',
      'x² = 16',
    ],
    correctIndex: 2,
    explanation:
      '3(x − 2) + 6 = 3x − 6 + 6 = 3x olduğundan her x gerçek sayısı için eşitlik sağlanır.',
  },
  {
    id: 'oz-2',
    stem: '4(x − 2) + A = 4x + 5 eşitliği bir özdeşlik olduğuna göre A sayısı kaçtır?',
    options: ['−3', '3', '11', '13'],
    correctIndex: 3,
    explanation:
      'Sol taraf: 4x − 8 + A. Sağ taraftaki 4x + 5’e eşit olması için −8 + A = 5 ⇒ A = 13 bulunur.',
  },
  {
    id: 'oz-3',
    stem: '98² işleminin sonucunu tam kare özdeşliği ile hesaplayan bir öğrenci hangi adımı izler?',
    options: [
      '100² − 2² = 9996',
      '100² − 2·100·2 + 2² = 9604',
      '100² − 100·2 + 2² = 9804',
      '100² + 2·100·2 + 2² = 10 404',
    ],
    correctIndex: 1,
    explanation:
      '98² = (100 − 2)² = 10 000 − 400 + 4 = 9604.',
  },
  {
    id: 'oz-4',
    stem: 'x − y = 6 ve x · y = 10 olduğuna göre x² + y² ifadesinin değeri kaçtır?',
    options: ['16', '36', '46', '56'],
    correctIndex: 3,
    explanation:
      '(x − y)² = x² − 2xy + y² ⇒ 6² = x² + y² − 2(10) ⇒ 36 = x² + y² − 20 ⇒ x² + y² = 56.',
  },
  {
    id: 'oz-5',
    stem: '9x² + kx + 16 ifadesi bir tam kare özdeşliği belirttiğine göre k’nin pozitif değeri kaçtır?',
    options: ['12', '18', '24', '36'],
    correctIndex: 2,
    explanation:
      '9x² = (3x)² ve 16 = 4² olduğundan (3x + 4)² = 9x² + 2·3x·4 + 16 = 9x² + 24x + 16 ⇒ k = 24.',
  },
  {
    id: 'oz-6',
    stem: 'Bir kenarı (x + 5) cm olan kare kartondan bir kenarı x cm olan kare kesilip çıkarılıyor. Kalan bölgenin alanını (cm²) veren özdeşlik hangisidir?',
    options: ['25', '5x + 25', '10x + 25', '2x² + 10x + 25'],
    correctIndex: 2,
    explanation:
      '(x + 5)² − x² = (x² + 10x + 25) − x² = 10x + 25 (veya iki kare farkıyla: 5 · (2x + 5) = 10x + 25).',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function IdentitiesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: IdentitiesPageProps) {
  const [selectedLabIdx, setSelectedLabIdx] = useState(0);
  const [xVal, setXVal] = useState(2);

  const [builderMode, setBuilderMode] = useState<BuilderMode>('sum-sq');
  const [pVal, setPVal] = useState(2);
  const [qVal, setQVal] = useState(3);

  const [classifyAnswers, setClassifyAnswers] = useState<Record<string, 'Özdeşlik' | 'Denklem'>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('mat-5');
  const activeEq = LAB_EQUALITIES[selectedLabIdx];
  const lhsVal = activeEq.evalLhs(xVal);
  const rhsVal = activeEq.evalRhs(xVal);
  const sidesEqual = lhsVal === rhsVal;

  const expansion = useMemo(() => {
    const pTerm = pVal === 1 ? 'x' : `${pVal}x`;
    const pSq = pVal * pVal;
    const pSqTerm = pSq === 1 ? 'x²' : `${pSq}x²`;
    const mid = 2 * pVal * qVal;
    const qSq = qVal * qVal;

    if (builderMode === 'sum-sq') {
      return {
        title: 'İki Terimin Toplamının Karesi',
        lhs: `(${pTerm} + ${qVal})²`,
        step1: `(${pTerm})² + 2 · (${pTerm}) · ${qVal} + ${qVal}²`,
        rhs: `${pSqTerm} + ${mid}x + ${qSq}`,
        highlight: `Ortadaki terim (+${mid}x), birinci ve ikinci terim çarpımının 2 katıdır.`,
      };
    }

    if (builderMode === 'diff-sq') {
      return {
        title: 'İki Terimin Farkının Karesi',
        lhs: `(${pTerm} − ${qVal})²`,
        step1: `(${pTerm})² − 2 · (${pTerm}) · ${qVal} + ${qVal}²`,
        rhs: `${pSqTerm} − ${mid}x + ${qSq}`,
        highlight: `Sadece ortadaki terim (−${mid}x) eksidir; son terim (+${qSq}) daima pozitiftir.`,
      };
    }

    return {
      title: 'İki Kare Farkı Özdeşliği',
      lhs: `(${pTerm} − ${qVal})(${pTerm} + ${qVal})`,
      step1: `(${pTerm})² − (${qVal})²`,
      rhs: `${pSqTerm} − ${qSq}`,
      highlight: `Ortadaki +${pVal * qVal}x ve −${pVal * qVal}x terimleri birbirini sıfırladığı için ortada terim kalmaz.`,
    };
  }, [builderMode, pVal, qVal]);

  const classifyAnswered = Object.keys(classifyAnswers).length;
  const classifyCorrect = CLASSIFY_ITEMS.filter(
    (item) => classifyAnswers[item.id] === item.answer
  ).length;

  const quizAnswered = IDENTITIES_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = IDENTITIES_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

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
        <span className="text-slate-900 dark:text-slate-100">Özdeşlikler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
            Matematik · 5. Ünite · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Özdeşlikler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Özdeşlik ile denklem arasındaki farkı değer vererek test et, üç temel
            özdeşliğin adım adım açılımını oluştur, zihinden işlem stratejilerini
            öğren ve çözümlü testle konuyu pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-5')}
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
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">3 Temel Özdeşlik</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            (a+b)² · (a−b)² · a²−b²
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tahmini Süre</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            45 dk
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Identity vs Equation Value Tester */}
      <section className="mt-10">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            1. Özdeşlik mi, Denklem mi? Değer Testi
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            İçinde bilinmeyen bulunan her eşitlik özdeşlik değildir. Aşağıdan bir eşitlik
            seçip <span className="font-mono font-medium text-slate-800 dark:text-slate-200">x</span> değerini
            değiştirerek iki tarafın eşit kalıp kalmadığını gör.
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-5 dark:border-slate-800">
            {LAB_EQUALITIES.map((eq, idx) => (
              <button
                key={eq.id}
                type="button"
                onClick={() => setSelectedLabIdx(idx)}
                className={`h-9 rounded-md border px-3.5 font-mono text-xs font-semibold transition-colors ${
                  idx === selectedLabIdx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {eq.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="id-x-slider">Denenen x değeri</label>
                  <span className="font-mono text-lg font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    x = {xVal}
                  </span>
                </div>
                <input
                  id="id-x-slider"
                  type="range"
                  min={-5}
                  max={10}
                  value={xVal}
                  onChange={(e) => setXVal(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0F2D59]"
                />
                <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
                  <span>−5</span>
                  <span>0</span>
                  <span>5</span>
                  <span>10</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-center">
                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Sol Taraf</p>
                  <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
                    {activeEq.lhsText}
                  </p>
                  <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {lhsVal}
                  </p>
                </div>

                <div className="text-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-bold ${
                      sidesEqual
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                    }`}
                  >
                    {sidesEqual ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Eşit (=)
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Eşit Değil (≠)
                      </>
                    )}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-center dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Sağ Taraf</p>
                  <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
                    {activeEq.rhsText}
                  </p>
                  <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {rhsVal}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <span
                  className={`font-semibold ${
                    activeEq.kind === 'Özdeşlik'
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : 'text-amber-800 dark:text-amber-300'
                  }`}
                >
                  Tür: {activeEq.kind}.{' '}
                </span>
                {activeEq.note}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Step-by-Step Identity Expander */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Üç Temel Özdeşlik Açılım Oluşturucu
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Katsayıları ayarlayarak açılımın ara adımını ve son halini canlı incele.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Özdeşlik türü"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {(
              [
                { id: 'sum-sq', label: '(px + q)²' },
                { id: 'diff-sq', label: '(px − q)²' },
                { id: 'diff-squares', label: '(px − q)(px + q)' },
              ] as const
            ).map((tab) => {
              const active = builderMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBuilderMode(tab.id)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="id-p-slider">x’in katsayısı (p)</label>
                  <span className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {pVal}
                  </span>
                </div>
                <input
                  id="id-p-slider"
                  type="range"
                  min={1}
                  max={5}
                  value={pVal}
                  onChange={(e) => setPVal(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F2D59]"
                />
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
                  <label htmlFor="id-q-slider">Sabit sayı (q)</label>
                  <span className="font-mono text-sm font-bold text-amber-800 tabular-nums dark:text-amber-300">
                    {qVal}
                  </span>
                </div>
                <input
                  id="id-q-slider"
                  type="range"
                  min={1}
                  max={9}
                  value={qVal}
                  onChange={(e) => setQVal(Number(e.target.value))}
                  className="mt-2 w-full accent-amber-700"
                />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {expansion.title}
                </p>
                <p className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-100">
                  {expansion.lhs}
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 font-mono text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                <span className="mr-2 font-sans text-xs font-semibold text-slate-400">
                  Açılım:
                </span>
                {expansion.step1}
              </div>

              <div className="rounded-lg border border-slate-300 bg-[#0F2D59]/5 px-4 py-3.5 font-mono text-lg font-bold text-[#0F2D59] dark:border-slate-700 dark:text-amber-400">
                = {expansion.rhs}
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {expansion.highlight}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Zihinden İşlem Örnekleri
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Büyük sayıları doğrudan çarpmak yerine en yakın onluğa göre özdeşlik kur.
            </p>
            <div className="mt-4 space-y-3">
              {MENTAL_MATH_EXAMPLES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </p>
                    <span className="text-[11px] font-medium text-[#0F2D59] dark:text-amber-400">
                      {item.identity}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-700 tabular-nums dark:text-slate-300">
                    {item.steps}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Classification Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Sınıflandırma: Özdeşlik mi, Denklem mi?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Her eşitliğin türünü seçerek anında geri bildirim al.
            </p>
          </div>
          {classifyAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {classifyCorrect}/{CLASSIFY_ITEMS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {CLASSIFY_ITEMS.map((item) => {
            const chosen = classifyAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.expr}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(['Özdeşlik', 'Denklem'] as const).map((choice) => {
                    const selected = chosen === choice;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (choice === item.answer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setClassifyAnswers((prev) => ({
                            ...prev,
                            [item.id]: choice,
                          }))
                        }
                        className={`h-9 rounded-md border text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-xs leading-relaxed dark:border-slate-800 ${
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
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Problem Solving Strategies */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          4. LGS Özdeşlik Sorularında 3 Altın Strateji
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-[#0F2D59] dark:text-amber-400">
              Değer Bulma
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              a + b ve ab Verildiğinde
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <span className="font-mono text-slate-800 dark:text-slate-200">a² + b²</span> sorulduğunda
              verilen toplamın veya farkın karesini al,{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">2ab</span> değerini yerine koy.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Tam Kare Kontrolü
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Eksik Terimi Bulma
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Bir üç terimlinin tam kare olması için ortadaki terim, baştaki ve sondaki
              kare ifadelerin kökleri çarpımının{' '}
              <strong className="text-slate-900 dark:text-slate-100">2 katı</strong> (veya −2 katı) olmalıdır.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-semibold text-amber-800 dark:text-amber-300">
              Kesme · Alan Soruları
            </p>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Kalan Alan = Büyük − Küçük
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Kareden küçük kare kesilen yeni nesil sorularda önce{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">a² − b²</span> kur, ardından{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">(a−b)(a+b)</span> ile sadeleştir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              5. Özdeşlikler Konu Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve adım adım çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{IDENTITIES_QUIZ.length} yanıtlandı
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
          {IDENTITIES_QUIZ.map((question, qIdx) => {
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
                          <span className="font-mono">{option}</span>
                        </span>

                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0 dark:text-red-400">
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
        <button
          type="button"
          onClick={() => onNavigate({ name: 'algebraic-expressions' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Cebirsel İfadeler
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'linear-equations' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Doğrusal Denklemler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
