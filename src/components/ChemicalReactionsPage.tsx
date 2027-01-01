import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import MatterUnitNav from './MatterUnitNav';

interface ChemicalReactionsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface ReactionSample {
  id: string;
  title: string;
  equation: string;
  reactantsMass: string;
  productsMass: string;
  totalMass: number;
  atomCheck: string;
  moleculeCountIn: number;
  moleculeCountOut: number;
  hasGasProduct: boolean;
  gasNote: string;
}

const REACTION_SAMPLES: ReactionSample[] = [
  {
    id: 'water',
    title: 'Suyun Oluşumu',
    equation: '2 H₂ + O₂ → 2 H₂O',
    reactantsMass: '4 g H₂ + 32 g O₂',
    productsMass: '36 g H₂O',
    totalMass: 36,
    atomCheck: 'Giren: 4 H, 2 O  =  Ürün: 4 H, 2 O',
    moleculeCountIn: 3,
    moleculeCountOut: 2,
    hasGasProduct: false,
    gasNote: 'Oda sıcaklığında sıvı su oluşur; açık ve kapalı kapta terazi 36 g gösterir.',
  },
  {
    id: 'co2',
    title: 'Karbonun Yanması',
    equation: 'C + O₂ → CO₂ (gaz)',
    reactantsMass: '12 g C + 32 g O₂',
    productsMass: '44 g CO₂',
    totalMass: 44,
    atomCheck: 'Giren: 1 C, 2 O  =  Ürün: 1 C, 2 O',
    moleculeCountIn: 2,
    moleculeCountOut: 1,
    hasGasProduct: true,
    gasNote: 'Açık kapta CO₂ gazı uçup giderse terazideki değer 44 g’dan düşük ölçülür; fakat kaçan gaz dahil toplam kütle yine 44 g’dır.',
  },
  {
    id: 'caco3',
    title: 'Kireç Taşının Isıtılması',
    equation: 'CaCO₃ → CaO (katı) + CO₂ (gaz)',
    reactantsMass: '100 g CaCO₃',
    productsMass: '56 g CaO + 44 g CO₂',
    totalMass: 100,
    atomCheck: 'Giren: 1 Ca, 1 C, 3 O  =  Ürün: 1 Ca, 1 C, 3 O',
    moleculeCountIn: 1,
    moleculeCountOut: 2,
    hasGasProduct: true,
    gasNote: 'Açık kapta 44 g CO₂ gazı ortamdan ayrılır ve terazi yalnızca 56 g CaO katısını tartar. Kapalı kapta ise terazi 100 g gösterir.',
  },
];

interface RuleCard {
  label: string;
  status: 'kept' | 'varies';
  detail: string;
}

const CONSERVATION_RULES: RuleCard[] = [
  { label: 'Toplam kütle', status: 'kept', detail: 'Girenlerin toplam kütlesi = Ürünlerin toplam kütlesi.' },
  { label: 'Atom sayısı ve cinsi', status: 'kept', detail: 'Tepkimede yeni atom oluşmaz ve atom yok olmaz.' },
  { label: 'Toplam proton, nötron, elektron', status: 'kept', detail: 'Atomların çekirdek ve toplam tanecik sayısı korunur.' },
  { label: 'Molekül sayısı', status: 'varies', detail: 'Örn. 2 H₂ + O₂ → 2 H₂O’da 3 molekül girer, 2 molekül çıkar.' },
  { label: 'Fiziksel hâl ve hacim', status: 'varies', detail: 'Katıdan gaz oluşabilir; renk, koku ve hacim değişebilir.' },
  { label: 'Kimyasal özellikler', status: 'varies', detail: 'Oluşan ürün girenlerden tamamen farklı özellik taşır.' },
];

interface QuickDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const QUICK_DRILLS: QuickDrill[] = [
  {
    id: 'kd-1',
    prompt: 'A + B → C tepkimesinde 14 g A ve 18 g B tamamen harcanırsa kaç g C oluşur?',
    options: ['4 g', '32 g', '16 g'],
    correctIndex: 1,
    explanation: 'Kütle korunumu: 14 g + 18 g = 32 g C oluşur.',
  },
  {
    id: 'kd-2',
    prompt: 'Kimyasal tepkimede toplam atom sayısı her zaman:',
    options: ['Korunur', 'Artar', 'Azalır'],
    correctIndex: 0,
    explanation: 'Bağlar kopup yeniden kurulur ancak atomların cinsi ve sayısı asla değişmez.',
  },
  {
    id: 'kd-3',
    prompt: 'Kapalı kapta gerçekleşen bir tepkimede toplam molekül sayısı:',
    options: ['Her zaman artar', 'Her zaman korunur', 'Değişebilir'],
    correctIndex: 2,
    explanation: 'Bazı tepkimelerde molekül sayısı korunurken bazılarında artar veya azalır.',
  },
  {
    id: 'kd-4',
    prompt: 'X + Y → Z tepkimesinde başlangıçta 25 g X ve 20 g Y var; sonunda 5 g Y artıyorsa kaç g Z oluşmuştur?',
    options: ['45 g', '40 g', '35 g'],
    correctIndex: 1,
    explanation: 'Harcanan X = 25 g, harcanan Y = 20 − 5 = 15 g. Toplam oluşan Z = 25 + 15 = 40 g.',
  },
  {
    id: 'kd-5',
    prompt: 'Açık kapta gaz çıkışı olan bir tepkimede terazinin gösterdiği değer neden azalır?',
    options: ['Atomlar yok olduğu için', 'Kütle yok olduğu için', 'Gaz kaptan uzaklaştığı için'],
    correctIndex: 2,
    explanation: 'Gerçek kütle korunur; sadece oluşan gaz açık kaptan kaçtığı için terazi daha düşük okur.',
  },
  {
    id: 'kd-6',
    prompt: 'Tepkime denkleminde okun (→) sol tarafında yer alan maddelere ne ad verilir?',
    options: ['Girenler (Tepkimeye girenler)', 'Ürünler', 'Çökeltiler'],
    correctIndex: 0,
    explanation: 'Okun sol tarafı girenleri, sağ tarafı ise oluşan ürünleri gösterir.',
  },
];

interface ReactionQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const REACTION_QUIZ: ReactionQuizQ[] = [
  {
    id: 'rq-1',
    stem: 'Kapalı bir kapta gerçekleşen X + Y → Z kimyasal tepkimesinde 16 g X ile 28 g Y tamamen tepkimeye giriyor. Buna göre oluşan Z maddesinin kütlesi kaç gramdır?',
    options: ['12 g', '28 g', '40 g', '44 g'],
    correctIndex: 3,
    explanation:
      'Kütlenin korunumu yasasına göre girenlerin toplam kütlesi ürünlerin toplam kütlesine eşittir: 16 + 28 = 44 g.',
  },
  {
    id: 'rq-2',
    stem: 'Bir kapta 20 g A ve 30 g B maddesi tepkimeye konuluyor. Tepkime sonunda kapta 0 g A ve 10 g B kaldığına göre kaç gram C ürünü oluşmuştur?',
    options: ['20 g', '30 g', '40 g', '50 g'],
    correctIndex: 2,
    explanation:
      'A’nın tamamı (20 g) ve B’nin 30 − 10 = 20 g’ı harcanmıştır. Oluşan C = 20 + 20 = 40 g’dır.',
  },
  {
    id: 'rq-3',
    stem: 'Kimyasal tepkimelerde aşağıdakilerden hangisi her zaman korunmaz?',
    options: [
      'Toplam kütle',
      'Atom sayısı',
      'Atom cinsi',
      'Molekül sayısı',
    ],
    correctIndex: 3,
    explanation:
      'Toplam kütle, atom cinsi ve atom sayısı her zaman korunur; molekül sayısı ise tepkimeye göre değişebilir.',
  },
  {
    id: 'rq-4',
    stem: 'Ağzı açık bir beherde sirke ile karbonat tepkimeye girdiğinde CO₂ gazı çıkışı gözleniyor ve elektronik terazi ilk değere göre daha küçük bir kütle ölçüyor. Bunun nedeni aşağıdakilerden hangisidir?',
    options: [
      'Kimyasal tepkimede atomların bir kısmı yok olmuştur.',
      'Oluşan gaz atmosfere kaçtığı için terazi dışında kalmıştır.',
      'Tepkimeye giren maddeler fiziksel değişim geçirmiştir.',
      'Kütle korunumu yalnızca katılarda geçerlidir.',
    ],
    correctIndex: 1,
    explanation:
      'Toplam kütle yine korunur; ancak açığa çıkan CO₂ gazı açık kaptan uzaklaştığından terazi kalan maddeleri tartar.',
  },
  {
    id: 'rq-5',
    stem: 'Bir kimyasal tepkimeye ait kütle–zaman grafiğinde X ve Y maddelerinin kütlesi zamanla azalırken Z maddesinin kütlesi sıfırdan başlayarak artmaktadır. Bu tepkimenin denklemi aşağıdakilerden hangisidir?',
    options: [
      'Z → X + Y',
      'X + Z → Y',
      'X + Y → Z',
      'Y + Z → X',
    ],
    correctIndex: 2,
    explanation:
      'Kütlesi azalan maddeler tepkimeye girenleri (okun solunu), kütlesi artan maddeler ise ürünleri (okun sağını) gösterir: X + Y → Z.',
  },
  {
    id: 'rq-6',
    stem: '2 H₂ + O₂ → 2 H₂O tepkimesini inceleyen bir öğrenci hangi sonuca ulaşır?',
    options: [
      'Tepkimede 3 molekül girmiş, 2 molekül çıkmıştır; atom sayıları ise korunmuştur.',
      'Tepkimede atom cinsi değişmiş, yeni bir element oluşmuştur.',
      'Toplam 4 hidrojen atomu girmiş, 2 hidrojen atomu çıkmıştır.',
      'Oluşan su molekülü hidrojen ve oksijenle aynı yanıcı özelliği taşır.',
    ],
    correctIndex: 0,
    explanation:
      'Girenlerde 2 H₂ + 1 O₂ = 3 molekül (4 H, 2 O), ürünlerde 2 H₂O = 2 molekül (4 H, 2 O) vardır. Atom sayısı korunur, molekül sayısı değişir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function MassTimeGraph({ leftover }: { leftover: boolean }) {
  return (
    <svg
      viewBox="0 0 380 200"
      className="h-52 w-full max-w-md"
      role="img"
      aria-label={
        leftover
          ? 'Artanlı tepkime kütle zaman grafiği: A sıfıra iner, B on gramda kalır, C kırk grama çıkar.'
          : 'Tam verimli tepkime kütle zaman grafiği: A ve B sıfıra iner, C kırk grama çıkar.'
      }
    >
      {/* Grid */}
      {[40, 80, 120, 160].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="350"
          y2={y}
          stroke="#E2E8F0"
          strokeDasharray="3 3"
        />
      ))}

      {/* Axes */}
      <line x1="48" y1="20" x2="48" y2="165" stroke="#334155" strokeWidth="1.8" />
      <line x1="48" y1="165" x2="355" y2="165" stroke="#334155" strokeWidth="1.8" />

      {/* Y labels */}
      {[
        [165, '0'],
        [130, '10'],
        [95, '20'],
        [60, '30'],
        [25, '40'],
      ].map(([y, txt]) => (
        <text
          key={txt as string}
          x="38"
          y={(y as number) + 4}
          textAnchor="end"
          className="fill-slate-500 text-[10px]"
          style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
        >
          {txt}
        </text>
      ))}
      <text x="14" y="18" className="fill-slate-600 text-[10px] font-semibold">
        Kütle (g)
      </text>
      <text x="345" y="186" textAnchor="end" className="fill-slate-600 text-[10px] font-semibold">
        Zaman →
      </text>

      {/* Reactant A: 20 -> 0 */}
      <path
        d="M48 95 L280 165 L340 165"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text x="64" y="88" className="fill-blue-800 text-[10px] font-bold">
        A (20 → 0 g)
      </text>

      {/* Reactant B: either 30 -> 10 (leftover) or 20 -> 0 (complete) */}
      {leftover ? (
        <>
          <path
            d="M48 60 L280 130 L340 130"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text x="64" y="53" className="fill-amber-800 text-[10px] font-bold">
            B (30 → 10 g artar)
          </text>
        </>
      ) : (
        <>
          <path
            d="M48 95 L280 165 L340 165"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <text x="155" y="114" className="fill-amber-800 text-[10px] font-bold">
            B (20 → 0 g)
          </text>
        </>
      )}

      {/* Product C: 0 -> 40 g */}
      <path
        d="M48 165 L280 25 L340 25"
        fill="none"
        stroke="#047857"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text x="275" y="19" textAnchor="middle" className="fill-emerald-800 text-[10px] font-bold">
        C (0 → 40 g)
      </text>
    </svg>
  );
}

export default function ChemicalReactionsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ChemicalReactionsPageProps) {
  const [reactionId, setReactionId] = useState<string>('co2');
  const [container, setContainer] = useState<'closed' | 'open'>('closed');
  const [graphLeftover, setGraphLeftover] = useState<boolean>(true);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const activeReaction =
    REACTION_SAMPLES.find((r) => r.id === reactionId) ?? REACTION_SAMPLES[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = QUICK_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = REACTION_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = REACTION_QUIZ.filter(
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
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Kimyasal Tepkimeler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Kimyasal Tepkimeler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Kütlenin korunumu yasasını açık ve kapalı kap senaryolarıyla incele;
            kütle–zaman grafiklerini yorumla ve korunan–değişebilen özellikleri
            çözümlü sorularla pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('fen-4')}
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

      <MatterUnitNav active="chemical-reactions" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Yasa</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            Kütlenin Korunumu
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Denklem Kuralı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Girenler → Ürünler
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Reaction & Mass Conservation Simulator */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Kütlenin Korunumu Laboratuvarı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Tepkime ve kap tipini seçerek atom, molekül ve terazi değerini karşılaştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Kap tipi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={container === 'closed'}
              onClick={() => setContainer('closed')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                container === 'closed'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Kapalı Kap
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={container === 'open'}
              onClick={() => setContainer('open')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                container === 'open'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Açık Kap
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2">
            {REACTION_SAMPLES.map((r) => {
              const active = r.id === reactionId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReactionId(r.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {r.title}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-center font-mono text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              {activeReaction.equation}
            </p>
            <p className="mt-1 text-center font-mono text-xs text-emerald-800 dark:text-emerald-300">
              {activeReaction.atomCheck}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4 text-center dark:border-blue-800/70 dark:bg-blue-950/30">
                <p className="text-xs font-semibold text-blue-900 dark:text-blue-200">Girenler (Sol)</p>
                <p className="mt-1 font-mono text-sm font-bold text-blue-950 dark:text-blue-100">
                  {activeReaction.reactantsMass}
                </p>
                <p className="mt-1 text-[11px] text-blue-800 dark:text-blue-300">
                  Toplam: {activeReaction.totalMass} g · {activeReaction.moleculeCountIn}{' '}
                  molekül
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 text-center dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">Ürünler (Sağ)</p>
                <p className="mt-1 font-mono text-sm font-bold text-emerald-950 dark:text-emerald-100">
                  {activeReaction.productsMass}
                </p>
                <p className="mt-1 text-[11px] text-emerald-800 dark:text-emerald-300">
                  Toplam: {activeReaction.totalMass} g · {activeReaction.moleculeCountOut}{' '}
                  molekül
                </p>
              </div>
              <div
                className={`rounded-lg border p-4 text-center ${
                  container === 'open' && activeReaction.hasGasProduct
                    ? 'border-amber-200 bg-amber-50/70 dark:border-amber-800/70'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Terazi Okuması ({container === 'closed' ? 'Kapalı' : 'Açık'} Kap)
                </p>
                <p
                  className={`mt-1 font-mono text-sm font-bold ${
                    container === 'open' && activeReaction.hasGasProduct
                      ? 'text-amber-900 dark:text-amber-200'
                      : 'text-[#0F2D59] dark:text-amber-400'
                  }`}
                >
                  {container === 'open' && activeReaction.hasGasProduct
                    ? `< ${activeReaction.totalMass} g (gaz kaçar)`
                    : `${activeReaction.totalMass} g (değişmez)`}
                </p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  Gerçek toplam kütle her zaman {activeReaction.totalMass} g
                </p>
              </div>
            </div>

            <p className="mt-4 rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <strong className="text-[#0F2D59] dark:text-amber-400">Gözlem Notu: </strong>
              {activeReaction.gasNote}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Mass-Time Graph + Conserved vs Changing */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                2. Kütle–Zaman Grafiği
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Azalanlar girenleri, artanlar ürünleri gösterir.
              </p>
            </div>
            <div className="inline-flex gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setGraphLeftover(true)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  graphLeftover ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Artanlı
              </button>
              <button
                type="button"
                onClick={() => setGraphLeftover(false)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  !graphLeftover ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Tam Verimli
              </button>
            </div>
          </div>

          <div className="mt-4 flex justify-center rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
            <MassTimeGraph leftover={graphLeftover} />
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {graphLeftover
              ? 'Denklem: A + B → C. Harcanan A = 20 g, harcanan B = 30 − 10 = 20 g. Oluşan C = 20 + 20 = 40 g (10 g B artar).'
              : 'Denklem: A + B → C. Hem A (20 g) hem B (20 g) tamamen biter. Oluşan C = 20 + 20 = 40 g (artan madde yok).'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Korunan ve Değişebilen Özellikler
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            LGS sorularının en sık yokladığı 6 özellik karşılaştırması.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {CONSERVATION_RULES.map((rule) => (
              <div
                key={rule.label}
                className={`rounded-lg border p-3.5 ${
                  rule.status === 'kept'
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/70'
                    : 'border-amber-200 bg-amber-50/50 dark:border-amber-800/70 dark:bg-amber-950/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">{rule.label}</p>
                  <span
                    className={`text-[10px] font-bold ${
                      rule.status === 'kept' ? 'text-emerald-800 dark:text-emerald-300' : 'text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {rule.status === 'kept' ? 'Korunur' : 'Değişebilir'}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {rule.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Kütle ve Kural Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Altı kısa soruda kütle korunumu ve tepkime kurallarını uygula.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{QUICK_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {QUICK_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.correctIndex;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {item.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700';
                    if (answered) {
                      if (correctOpt) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({
                            ...prev,
                            [item.id]: optIdx,
                          }))
                        }
                        className={`min-h-[34px] rounded-md border px-1.5 py-1 text-[11px] font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p
                    className={`mt-2.5 flex items-start gap-1.5 border-t border-slate-100 pt-2 text-[11px] leading-relaxed dark:border-slate-800 ${
                      isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      <strong>{isCorrect ? 'Doğru: ' : 'Çözüm: '}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Kimyasal Tepkimeler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{REACTION_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
              >
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {REACTION_QUIZ.map((question, qIdx) => {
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

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'physical-chemical-changes' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Fiziksel ve Kimyasal Değişimler
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'acids-bases' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Asitler ve Bazlar
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
