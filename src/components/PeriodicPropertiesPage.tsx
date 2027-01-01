import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import MatterUnitNav from './MatterUnitNav';

interface PeriodicPropertiesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type ElementClass = 'metal' | 'semi' | 'nonmetal' | 'noble';

interface ElementItem {
  z: number;
  symbol: string;
  name: string;
  period: 1 | 2 | 3;
  group: number; // 1..8 (A groups)
  groupLabel: string;
  category: ElementClass;
  shells: number[];
  use: string;
  note?: string;
}

const ELEMENTS_18: ElementItem[] = [
  {
    z: 1,
    symbol: 'H',
    name: 'Hidrojen',
    period: 1,
    group: 1,
    groupLabel: '1A',
    category: 'nonmetal',
    shells: [1],
    use: 'Suyun yapısında ve temiz enerji yakıtlarında yer alır.',
    note: 'İstisna: 1A grubunda olmasına rağmen metal değil, ametaldir.',
  },
  {
    z: 2,
    symbol: 'He',
    name: 'Helyum',
    period: 1,
    group: 8,
    groupLabel: '8A',
    category: 'noble',
    shells: [2],
    use: 'Uçan balonlarda ve zeplinlerde kullanılır.',
    note: 'İstisna: Son katmanında 2 elektron olmasına rağmen kararlı olduğu için 8A (soygaz) grubundadır.',
  },
  {
    z: 3,
    symbol: 'Li',
    name: 'Lityum',
    period: 2,
    group: 1,
    groupLabel: '1A',
    category: 'metal',
    shells: [2, 1],
    use: 'Telefon ve elektrikli araç pillerinde kullanılır.',
  },
  {
    z: 4,
    symbol: 'Be',
    name: 'Berilyum',
    period: 2,
    group: 2,
    groupLabel: '2A',
    category: 'metal',
    shells: [2, 2],
    use: 'Uçak ve uzay araçlarının hafif alaşımlarında bulunur.',
  },
  {
    z: 5,
    symbol: 'B',
    name: 'Bor',
    period: 2,
    group: 3,
    groupLabel: '3A',
    category: 'semi',
    shells: [2, 3],
    use: 'Isıya dayanıklı cam (borcam), deterjan ve roket yakıtında kullanılır.',
    note: 'İlk 18 element içindeki iki yarı metalden biridir.',
  },
  {
    z: 6,
    symbol: 'C',
    name: 'Karbon',
    period: 2,
    group: 4,
    groupLabel: '4A',
    category: 'nonmetal',
    shells: [2, 4],
    use: 'Canlıların temel yapı taşıdır; elmas ve grafit formunda bulunur.',
  },
  {
    z: 7,
    symbol: 'N',
    name: 'Azot',
    period: 2,
    group: 5,
    groupLabel: '5A',
    category: 'nonmetal',
    shells: [2, 5],
    use: 'Havanın yaklaşık %78’ini oluşturur; gübre üretiminde kullanılır.',
  },
  {
    z: 8,
    symbol: 'O',
    name: 'Oksijen',
    period: 2,
    group: 6,
    groupLabel: '6A',
    category: 'nonmetal',
    shells: [2, 6],
    use: 'Solunum ve yanma olaylarının vazgeçilmez gazıdır.',
  },
  {
    z: 9,
    symbol: 'F',
    name: 'Flor',
    period: 2,
    group: 7,
    groupLabel: '7A',
    category: 'nonmetal',
    shells: [2, 7],
    use: 'Diş macunlarında ve soğutucu gazlarda yer alır.',
  },
  {
    z: 10,
    symbol: 'Ne',
    name: 'Neon',
    period: 2,
    group: 8,
    groupLabel: '8A',
    category: 'noble',
    shells: [2, 8],
    use: 'Renkli reklam tabelaları ve aydınlatma lambalarında kullanılır.',
  },
  {
    z: 11,
    symbol: 'Na',
    name: 'Sodyum',
    period: 3,
    group: 1,
    groupLabel: '1A',
    category: 'metal',
    shells: [2, 8, 1],
    use: 'Sofra tuzunun (NaCl) ve sabun yapımının temel elementidir.',
  },
  {
    z: 12,
    symbol: 'Mg',
    name: 'Magnezyum',
    period: 3,
    group: 2,
    groupLabel: '2A',
    category: 'metal',
    shells: [2, 8, 2],
    use: 'Hafif metal alaşımlarında ve klorofilin yapısında bulunur.',
  },
  {
    z: 13,
    symbol: 'Al',
    name: 'Alüminyum',
    period: 3,
    group: 3,
    groupLabel: '3A',
    category: 'metal',
    shells: [2, 8, 3],
    use: 'Mutfak gereçleri, folyo ve uçak gövdesi yapımında kullanılır.',
  },
  {
    z: 14,
    symbol: 'Si',
    name: 'Silisyum',
    period: 3,
    group: 4,
    groupLabel: '4A',
    category: 'semi',
    shells: [2, 8, 4],
    use: 'Bilgisayar çipleri, güneş panelleri ve cam üretiminde kullanılır.',
    note: 'İlk 18 element içindeki ikinci yarı metaldir.',
  },
  {
    z: 15,
    symbol: 'P',
    name: 'Fosfor',
    period: 3,
    group: 5,
    groupLabel: '5A',
    category: 'nonmetal',
    shells: [2, 8, 5],
    use: 'Kibrit başları, gübreler ve DNA’nın yapısında bulunur.',
  },
  {
    z: 16,
    symbol: 'S',
    name: 'Kükürt',
    period: 3,
    group: 6,
    groupLabel: '6A',
    category: 'nonmetal',
    shells: [2, 8, 6],
    use: 'Sülfürik asit, kauçuk ve tarım ilaçları üretiminde kullanılır.',
  },
  {
    z: 17,
    symbol: 'Cl',
    name: 'Klor',
    period: 3,
    group: 7,
    groupLabel: '7A',
    category: 'nonmetal',
    shells: [2, 8, 7],
    use: 'İçme suyu ve havuzların dezenfekte edilmesinde kullanılır.',
  },
  {
    z: 18,
    symbol: 'Ar',
    name: 'Argon',
    period: 3,
    group: 8,
    groupLabel: '8A',
    category: 'noble',
    shells: [2, 8, 8],
    use: 'Ampullerde ve kaynak işlemlerinde koruyucu gaz olarak kullanılır.',
  },
];

const CLASS_META: Record<
  ElementClass,
  { label: string; cellBg: string; cellBorder: string; text: string; badge: string }
> = {
  metal: {
    label: 'Metal',
    cellBg: 'bg-blue-50',
    cellBorder: 'border-blue-200',
    text: 'text-blue-900',
    badge: 'bg-blue-100 text-blue-900 border-blue-200',
  },
  semi: {
    label: 'Yarı Metal',
    cellBg: 'bg-amber-50',
    cellBorder: 'border-amber-200',
    text: 'text-amber-900',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  nonmetal: {
    label: 'Ametal',
    cellBg: 'bg-emerald-50',
    cellBorder: 'border-emerald-200',
    text: 'text-emerald-900',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
  noble: {
    label: 'Soygaz',
    cellBg: 'bg-violet-50',
    cellBorder: 'border-violet-200',
    text: 'text-violet-900',
    badge: 'bg-violet-100 text-violet-900 border-violet-200',
  },
};

const TREND_ROWS = {
  period: [
    {
      property: 'Atom numarası (proton sayısı)',
      change: 'Artar',
      tone: 'up' as const,
      detail: 'Her adımda proton sayısı birer birer artar.',
    },
    {
      property: 'Katman (yörünge) sayısı',
      change: 'Değişmez',
      tone: 'flat' as const,
      detail: 'Aynı periyottaki tüm elementlerin katman sayısı aynıdır.',
    },
    {
      property: 'Son katmandaki elektron sayısı',
      change: 'Artar',
      tone: 'up' as const,
      detail: '1A’dan 8A’ya doğru değerlik elektron sayısı birer artar.',
    },
    {
      property: 'Metalik özellik',
      change: 'Azalır',
      tone: 'down' as const,
      detail: 'Solda metaller, sağda ametaller ve soygazlar yer alır.',
    },
    {
      property: 'Ametalik özellik',
      change: 'Artar',
      tone: 'up' as const,
      detail: '7A grubuna doğru elektron alma eğilimi yükselir.',
    },
    {
      property: 'Atom hacmi (çapı)',
      change: 'Azalır',
      tone: 'down' as const,
      detail: 'Proton sayısı arttıkça çekirdek elektronları daha sıkı çeker.',
    },
  ],
  group: [
    {
      property: 'Atom numarası (proton sayısı)',
      change: 'Artar',
      tone: 'up' as const,
      detail: 'Alt satıra indikçe proton sayısı belirgin biçimde artar.',
    },
    {
      property: 'Katman (yörünge) sayısı',
      change: 'Artar',
      tone: 'up' as const,
      detail: 'Her yeni periyotta bir katman daha eklenir.',
    },
    {
      property: 'Son katmandaki elektron sayısı',
      change: 'Değişmez*',
      tone: 'flat' as const,
      detail: 'Genellikle aynıdır; *Helyum (2e⁻ → 8A) istisnadır.',
    },
    {
      property: 'Metalik özellik',
      change: 'Artar',
      tone: 'up' as const,
      detail: 'Dış katmandaki elektronu vermek aşağı indikçe kolaylaşır.',
    },
    {
      property: 'Ametalik özellik',
      change: 'Azalır',
      tone: 'down' as const,
      detail: 'Çap büyüdükçe elektron çekme gücü zayıflar.',
    },
    {
      property: 'Atom hacmi (çapı)',
      change: 'Artar',
      tone: 'up' as const,
      detail: 'Katman sayısı arttığı için atom büyür.',
    },
  ],
};

interface ClassDrillItem {
  id: string;
  statement: string;
  answer: ElementClass;
  explanation: string;
}

const CLASS_DRILLS: ClassDrillItem[] = [
  {
    id: 'cd-1',
    statement: 'Parlaktır, tel ve levha hâline getirilebilir, elektrik ve ısıyı iyi iletir.',
    answer: 'metal',
    explanation: 'Parlaklık, işlenebilirlik ve yüksek iletkenlik metallerin ayırt edici özellikleridir.',
  },
  {
    id: 'cd-2',
    statement: 'Oda sıcaklığında tek atomlu gaz hâlindedir, bileşik oluşturmaz ve kararlıdır.',
    answer: 'noble',
    explanation: 'Son katmanı dolu olduğu için tepkimeye girmeyen elementler 8A grubu soygazlardır.',
  },
  {
    id: 'cd-3',
    statement: 'Yüzeyi mattır, kırılgandır; tel ve levha hâline getirilemez.',
    answer: 'nonmetal',
    explanation: 'Matlık ve kırılganlık ametallerin temel fiziksel özellikleridir.',
  },
  {
    id: 'cd-4',
    statement: 'Fiziksel olarak metallere, kimyasal olarak ametallere benzer (ör. Bor, Silisyum).',
    answer: 'semi',
    explanation: 'Bor ve Silisyum ara özellik gösteren yarı metallerdir.',
  },
  {
    id: 'cd-5',
    statement: 'Oda sıcaklığında katı, sıvı ve gaz hâlde bulunabilir; elektron almaya yatkındır.',
    answer: 'nonmetal',
    explanation: 'Ametaller doğada üç fiziksel hâlde de bulunur ve elektron alarak kararlı olur.',
  },
  {
    id: 'cd-6',
    statement: 'Cıva hariç oda sıcaklığında katıdır; kendi aralarında bileşik yerine alaşım yapar.',
    answer: 'metal',
    explanation: 'Metaller elektron vermeye yatkındır ve birbirleriyle alaşım oluştururlar.',
  },
];

interface PropertiesQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PROPERTIES_QUIZ: PropertiesQuizQ[] = [
  {
    id: 'pq-1',
    stem: 'Atom numarası 11 olan Sodyum (Na) elementinin periyodik sistemdeki yeri ve sınıfı aşağıdakilerden hangisidir?',
    options: [
      '2. Periyot, 1A grubu — Metal',
      '3. Periyot, 1A grubu — Metal',
      '3. Periyot, 2A grubu — Yarı Metal',
      '1. Periyot, 3A grubu — Ametal',
    ],
    correctIndex: 1,
    explanation:
      'Elektron dağılımı 2–8–1 şeklindedir. 3 katmanı olduğu için 3. periyot, son katmanında 1 elektron olduğu için 1A grubunda yer alır ve metaldir.',
  },
  {
    id: 'pq-2',
    stem: 'Son katmanında 2 elektron bulunmasına rağmen 2A yerine 8A grubunda yer alan kararlı element hangisidir?',
    options: ['Berilyum (Be)', 'Magnezyum (Mg)', 'Helyum (He)', 'Hidrojen (H)'],
    correctIndex: 2,
    explanation:
      'Helyum (Z=2) tek katmanını 2 elektronla tamamen doldurduğu için kararlıdır ve soygaz olarak 8A grubunda bulunur.',
  },
  {
    id: 'pq-3',
    stem: 'Periyodik sistemde aynı periyotta soldan sağa doğru gidildikçe aşağıdakilerden hangisi değişmez?',
    options: [
      'Katman (yörünge) sayısı',
      'Atom numarası (proton sayısı)',
      'Son katmandaki elektron sayısı',
      'Ametalik özellik',
    ],
    correctIndex: 0,
    explanation:
      'Aynı yatay sıradaki (periyottaki) tüm elementlerin katman sayısı birbirine eşittir; diğer özellikler düzenli olarak değişir.',
  },
  {
    id: 'pq-4',
    stem: 'Bilgisayar çipleri, güneş panelleri ve ısıya dayanıklı cam üretiminde kullanılan; fiziksel olarak metallere, kimyasal olarak ametallere benzeyen element sınıfı hangisidir?',
    options: ['Metaller', 'Ametaller', 'Yarı Metaller', 'Soygazlar'],
    correctIndex: 2,
    explanation:
      'Bor (B) ve Silisyum (Si) bu sınıfın en bilinen örnekleridir; elektrik iletkenlikleri metaller ile ametaller arasındadır.',
  },
  {
    id: 'pq-5',
    stem: 'Aynı grupta (örneğin 1A’da Li → Na) yukarıdan aşağıya doğru inildikçe aşağıdakilerden hangisi gerçekleşir?',
    options: [
      'Katman sayısı azalır',
      'Atom hacmi (çapı) artar',
      'Metalik özellik azalır',
      'Proton sayısı değişmez',
    ],
    correctIndex: 1,
    explanation:
      'Aynı grupta aşağı inildikçe her satırda yeni bir katman eklendiği için atom çapı, katman sayısı ve metalik özellik artar.',
  },
  {
    id: 'pq-6',
    stem: '1A grubunda bulunmasına rağmen grup üyelerinden farklı olarak ametal özellik gösteren element aşağıdakilerden hangisidir?',
    options: ['Lityum (Li)', 'Sodyum (Na)', 'Helyum (He)', 'Hidrojen (H)'],
    correctIndex: 3,
    explanation:
      'Hidrojen (Z=1) 1 elektronu olduğu için 1A grubunda yer alır ancak metal değil, ametaldir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const QUICK_Z_PICKS = [1, 2, 5, 6, 11, 14, 17, 18];

function BohrDiagram({ shells, symbol, category }: { shells: number[]; symbol: string; category: ElementClass }) {
  const colorMap: Record<ElementClass, string> = {
    metal: '#1D4ED8',
    semi: '#D97706',
    nonmetal: '#047857',
    noble: '#7C3AED',
  };
  const strokeColor = colorMap[category];
  const radii = [30, 50, 70];

  return (
    <svg
      viewBox="0 0 176 176"
      className="h-44 w-44 shrink-0"
      role="img"
      aria-label={`${symbol} atomunun ${shells.length} katmanlı elektron dağılımı: ${shells.join('-')}`}
    >
      {/* Shells */}
      {shells.map((count, sIdx) => {
        const r = radii[sIdx];
        return (
          <g key={sIdx}>
            <circle
              cx="88"
              cy="88"
              r={r}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray={sIdx === shells.length - 1 ? undefined : '4 3'}
            />
            {Array.from({ length: count }).map((_, eIdx) => {
              const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
              const cx = 88 + r * Math.cos(angle);
              const cy = 88 + r * Math.sin(angle);
              return (
                <circle
                  key={eIdx}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill={strokeColor}
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              );
            })}
          </g>
        );
      })}

      {/* Nucleus */}
      <circle cx="88" cy="88" r="16" fill={strokeColor} />
      <text
        x="88"
        y="93"
        textAnchor="middle"
        className="fill-white text-[13px] font-bold"
        style={{ fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
      >
        {symbol}
      </text>
    </svg>
  );
}

export default function PeriodicPropertiesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PeriodicPropertiesPageProps) {
  const [selectedZ, setSelectedZ] = useState<number>(11); // Start on Na
  const [filterClass, setFilterClass] = useState<'all' | ElementClass>('all');
  const [trendMode, setTrendMode] = useState<'period' | 'group'>('period');
  const [labZ, setLabZ] = useState<number>(11);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, ElementClass>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const selectedEl = ELEMENTS_18.find((e) => e.z === selectedZ) ?? ELEMENTS_18[0];
  const labEl = ELEMENTS_18.find((e) => e.z === labZ) ?? ELEMENTS_18[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = CLASS_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = PROPERTIES_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = PROPERTIES_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Periyodik Sistemin Özellikleri</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Periyodik Sistemin Özellikleri
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İlk 18 elementi periyodik tabloda incele; periyot ve grup değişimlerini
            karşılaştır, katman elektron dağılımı laboratuvarıyla elementlerin yerini
            ve sınıfını adım adım bul.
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

      <MatterUnitNav active="periodic-properties" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Yapı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
            7 Periyot · 18 Grup
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Element Sınıfları</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            4 ana sınıf
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive First 18 Elements Grid */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Etkileşimli İlk 18 Element Tablosu
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir elemente tıklayarak sınıfını, katman dizilimini ve günlük hayat
              kullanımını incele.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Element sınıfı filtresi"
            className="flex flex-wrap gap-1.5"
          >
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'metal', label: 'Metaller' },
                { id: 'semi', label: 'Yarı Metaller' },
                { id: 'nonmetal', label: 'Ametaller' },
                { id: 'noble', label: 'Soygazlar' },
              ] as const
            ).map((btn) => {
              const active = filterClass === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilterClass(btn.id)}
                  className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Mini Periodic Grid */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="min-w-[460px]">
              {/* Group Headers */}
              <div className="grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-1.5 pb-2 text-center font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span />
                {['1A', '2A', '3A', '4A', '5A', '6A', '7A', '8A'].map((g) => (
                  <span key={g}>{g}</span>
                ))}
              </div>

              {/* Rows (Periods 1..3) */}
              {[1, 2, 3].map((periodNum) => (
                <div
                  key={periodNum}
                  className="mb-1.5 grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-1.5 last:mb-0"
                >
                  <div className="flex items-center justify-center font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {periodNum}. P
                  </div>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((groupNum) => {
                    const el = ELEMENTS_18.find(
                      (item) => item.period === periodNum && item.group === groupNum
                    );
                    if (!el) {
                      return (
                        <div
                          key={`empty-${periodNum}-${groupNum}`}
                          className="h-14"
                          aria-hidden="true"
                        />
                      );
                    }
                    const meta = CLASS_META[el.category];
                    const isSelected = el.z === selectedZ;
                    const dimmed =
                      filterClass !== 'all' && el.category !== filterClass;

                    return (
                      <button
                        key={`el-${el.z}`}
                        type="button"
                        onClick={() => setSelectedZ(el.z)}
                        className={`flex h-14 flex-col items-center justify-center rounded-lg border transition-all ${meta.cellBg} ${meta.cellBorder} ${meta.text} ${
                          isSelected
                            ? 'ring-2 ring-[#0F2D59] ring-offset-1 font-extrabold'
                            : 'hover:brightness-95'
                        } ${dimmed ? 'opacity-25' : 'opacity-100'}`}
                        aria-label={`${el.name} (${el.symbol}), atom numarası ${el.z}`}
                      >
                        <span className="font-mono text-[10px] leading-none opacity-75 tabular-nums">
                          {el.z}
                        </span>
                        <span className="mt-0.5 font-display text-sm font-bold leading-none">
                          {el.symbol}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Compact Legend */}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {(['metal', 'semi', 'nonmetal', 'noble'] as const).map((cat) => (
                <span key={cat} className="inline-flex items-center gap-1.5">
                  <span
                    className={`inline-block h-3 w-3 rounded-xs border ${CLASS_META[cat].cellBg} ${CLASS_META[cat].cellBorder}`}
                  />
                  {CLASS_META[cat].label}
                </span>
              ))}
            </div>
          </div>

          {/* Element Inspector */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                    Atom Numarası (Z) = {selectedEl.z}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                    {selectedEl.name}{' '}
                    <span className="font-mono text-lg font-semibold text-slate-500 dark:text-slate-400">
                      ({selectedEl.symbol})
                    </span>
                  </h3>
                </div>
                <span
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${CLASS_META[selectedEl.category].badge}`}
                >
                  {CLASS_META[selectedEl.category].label}
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
                <BohrDiagram
                  shells={selectedEl.shells}
                  symbol={selectedEl.symbol}
                  category={selectedEl.category}
                />
                <dl className="w-full space-y-2.5 text-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Periyot</dt>
                    <dd className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {selectedEl.period}. Periyot
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Grup</dt>
                    <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {selectedEl.groupLabel}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-slate-500 dark:text-slate-400">Katman Dizilimi</dt>
                    <dd className="font-mono font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
                      {selectedEl.shells.join(' – ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <strong className="text-slate-900 dark:text-slate-100">Kullanım Alanı: </strong>
                {selectedEl.use}
              </div>

              {selectedEl.note && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:text-amber-100">
                  <strong>LGS Notu: </strong>
                  {selectedEl.note}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Period & Group Trends */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Periyot ve Grup Boyunca Değişen Özellikler
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Soldan sağa veya yukarıdan aşağıya gidildikçe atomik özelliklerin nasıl
              değiştiğini karşılaştır.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Değişim yönü"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={trendMode === 'period'}
              onClick={() => setTrendMode('period')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                trendMode === 'period'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              Aynı Periyot (Soldan → Sağa)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={trendMode === 'group'}
              onClick={() => setTrendMode('group')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                trendMode === 'group'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              Aynı Grup (Yukarı → Aşağı)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TREND_ROWS[trendMode].map((row) => {
            const cardStyle =
              row.tone === 'up'
                ? 'border-emerald-200 bg-emerald-50/40'
                : row.tone === 'down'
                  ? 'border-amber-200 bg-amber-50/40'
                  : 'border-slate-200 bg-white';
            const valueStyle =
              row.tone === 'up'
                ? 'text-emerald-800'
                : row.tone === 'down'
                  ? 'text-amber-800'
                  : 'text-[#0F2D59]';

            return (
              <div
                key={row.property}
                className={`rounded-xl border p-4 ${cardStyle}`}
              >
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{row.property}</p>
                <p className={`mt-1.5 font-display text-xl font-bold ${valueStyle}`}>
                  {row.change}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {row.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Critical LGS Exceptions */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Hidrojen (H · Z=1)',
              body: '1A grubunda bulunur fakat metal değil, ametaldir.',
            },
            {
              title: 'Helyum (He · Z=2)',
              body: 'Son katmanında 2 elektron vardır ama 2A değil, 8A soygazıdır.',
            },
            {
              title: 'Bor (B) ve Silisyum (Si)',
              body: 'İlk 18 element içinde yer alan iki yarı metaldir.',
            },
            {
              title: 'Cıva (Hg)',
              body: 'Metaller içinde oda sıcaklığında sıvı hâlde bulunan tek elementtir.',
            },
          ].map((ex) => (
            <div
              key={ex.title}
              className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{ex.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {ex.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Shell Distribution Lab + Class Drill */}
      <section className="mt-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            3. Katman Dağılımı & Yer Bulma Laboratuvarı
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Atom numarasını seçerek 2–8–8 kuralına göre katmanları doldur; periyot ve
            grup numarasının nasıl belirlendiğini gör.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Slider Lab */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="atomic-z-slider"
                className="text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                Atom Numarası (Proton Sayısı)
              </label>
              <span className="font-mono text-lg font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                Z = {labEl.z} ({labEl.symbol})
              </span>
            </div>

            <input
              id="atomic-z-slider"
              type="range"
              min={1}
              max={18}
              value={labZ}
              onChange={(e) => setLabZ(Number(e.target.value))}
              className="mt-3 w-full accent-emerald-700"
            />

            <div className="mt-3 flex flex-wrap gap-1.5">
              {QUICK_Z_PICKS.map((z) => {
                const el = ELEMENTS_18.find((x) => x.z === z)!;
                const active = labZ === z;
                return (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setLabZ(z)}
                    className={`h-8 rounded-md border px-2.5 font-mono text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {el.symbol} ({el.z})
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col items-center gap-4 border-t border-slate-100 pt-5 sm:flex-row dark:border-slate-800">
              <BohrDiagram
                shells={labEl.shells}
                symbol={labEl.symbol}
                category={labEl.category}
              />

              <div className="w-full space-y-2.5">
                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Elektron Dağılımı
                  </p>
                  <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {labEl.shells.join(' – ')}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Katman → Periyot
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                      {labEl.period}. Periyot
                    </p>
                    </div>
                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Son Katman → Grup
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                      {labEl.groupLabel}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {labEl.z === 2
                    ? 'Dikkat: Helyum’un son katmanında 2 elektron vardır ama 1. katmanı tam dolduğu için 8A (soygazlar) grubundadır.'
                    : labEl.z === 1
                      ? 'Dikkat: Hidrojen 1. periyot 1A grubundadır ama metal değil, ametaldir.'
                      : `${labEl.name} ${labEl.shells.length} katmana sahip olduğundan ${labEl.period}. periyotta, son katmanında ${labEl.shells[labEl.shells.length - 1]} elektron bulunduğundan ${labEl.groupLabel} grubundadır (${CLASS_META[labEl.category].label}).`}
                </p>
              </div>
            </div>
          </div>

          {/* Classification Drill */}
          <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Hızlı Sınıflandırma Alıştırması
              </h3>
              {drillAnswered > 0 && (
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {drillCorrect}/{CLASS_DRILLS.length} doğru
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Verilen özelliği doğru element sınıfıyla eşleştir.
            </p>

            <div className="mt-4 space-y-3">
              {CLASS_DRILLS.map((item) => {
                const chosen = drillAnswers[item.id];
                const answered = chosen !== undefined;
                const isCorrect = answered && chosen === item.answer;

                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3.5 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                      {item.statement}
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {(['metal', 'semi', 'nonmetal', 'noble'] as const).map(
                        (cat) => {
                          const selected = chosen === cat;
                          const correctOpt = cat === item.answer;
                          let cls =
                            'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-700';
                          if (answered) {
                            if (correctOpt) {
                              cls =
                                'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                            } else if (selected) {
                              cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                            } else {
                              cls =
                                'border-slate-200 bg-white/60 text-slate-400 dark:border-slate-800';
                            }
                          }
                          return (
                            <button
                              key={cat}
                              type="button"
                              disabled={answered}
                              onClick={() =>
                                setDrillAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: cat,
                                }))
                              }
                              className={`h-8 rounded-md border px-2 text-[11px] font-semibold transition-colors disabled:cursor-default ${cls}`}
                            >
                              {CLASS_META[cat].label}
                            </button>
                          );
                        }
                      )}
                    </div>
                    {answered && (
                      <p
                        className={`mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>
                          <strong>{isCorrect ? 'Doğru: ' : 'Açıklama: '}</strong>
                          {item.explanation}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Periyodik Sistemin Özellikleri Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{PROPERTIES_QUIZ.length} yanıtlandı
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
          {PROPERTIES_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'periodic-history' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Periyodik Sistemin Tarihçesi
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'element-properties' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Elementlerin Özellikleri
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
