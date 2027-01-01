import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Box,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TransformationSolidGeometryPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'konu' | 'lab' | 'av' | 'test';
type LabMode = 'donusum' | 'silindir' | 'koni';
type ReflectionAxis = 'x' | 'y' | 'origin' | 'yx';

function fmtTr(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const cleaned = Math.abs(n) < 1e-9 ? 0 : n;
  return cleaned
    .toFixed(digits)
    .replace(/\.?0+$/, '')
    .replace('.', ',');
}

const SUMMARY_CARDS = [
  {
    title: '1. Öteleme Dönüşümü',
    subtitle: 'Yönü ve boyutu koruyan kaydırma',
    items: [
      {
        label: 'Tanım ve Özellikler',
        desc: 'Bir şeklin şekil, boyut ve yönü değişmeden düzlemde sağa–sola veya yukarı–aşağı taşınmasıdır. Öteleme sonunda oluşan görüntü ilk şekle eştir (≅).',
      },
      {
        label: 'Koordinat Kuralı',
        desc: 'P(x, y) noktası a birim sağa (+a) / sola (−a) ve b birim yukarı (+b) / aşağı (−b) ötelendiğinde P′(x + a, y + b) olur.',
      },
    ],
  },
  {
    title: '2. Yansıma (Simetri) Dönüşümü',
    subtitle: 'Ayna görüntüsü ve koordinat kuralları',
    items: [
      {
        label: 'x-Eksenine Göre Yansıma',
        desc: 'x aynı kalır, y’nin işareti değişir: P(x, y) → P′(x, −y).',
      },
      {
        label: 'y-Eksenine Göre Yansıma',
        desc: 'y aynı kalır, x’in işareti değişir: P(x, y) → P′(−x, y).',
      },
      {
        label: 'Orijine Göre & y = x Doğrusuna Göre',
        desc: 'Orijine göre: P(x, y) → P′(−x, −y) (hem x hem y işaret değiştirir). y = x doğrusuna göre: P(x, y) → P′(y, x).',
      },
      {
        label: 'Dikkat: Öteleme ile Farkı',
        desc: 'Yansımada da boyut, açı, çevre ve alan korunur; ancak şeklin yönü simetri doğrusuna göre tersine döner.',
      },
    ],
  },
  {
    title: '3. Dik Prizmalar',
    subtitle: 'Köşe, ayrıt, yüz ve hacim',
    items: [
      {
        label: 'n-gen Dik Prizma Elemanları',
        desc: 'Köşe sayısı: 2n · Ayrıt sayısı: 3n · Yüz sayısı: n + 2. Yan yüzleri dikdörtgen, alt ve üst tabanları eş ve paraleldir.',
      },
      {
        label: 'Yüzey Alanı ve Hacim',
        desc: 'Yüzey Alanı = 2 × Taban Alanı + Taban Çevresi × h. Hacim = Taban Alanı × h.',
      },
    ],
  },
  {
    title: '4. Dik Dairesel Silindir',
    subtitle: 'Daire taban ve dikdörtgen yan yüz',
    items: [
      {
        label: 'Açınım Özelliği',
        desc: 'İki eş daire taban ve bir dikdörtgen yan yüzden oluşur. Dikdörtgenin taban kenarı dairenin çevresine (2πr), diğer kenarı yüksekliğe (h) eşittir.',
      },
      {
        label: 'Alan ve Hacim Formülleri',
        desc: 'Yanal Alan = 2πrh · Toplam Yüzey Alanı = 2πr² + 2πrh · Hacim = πr²h.',
      },
    ],
  },
  {
    title: '5. Dik Piramit ve Dik Dairesel Koni',
    subtitle: 'Tepe noktası ve 1/3 hacim kuralı',
    items: [
      {
        label: 'n-gen Dik Piramit',
        desc: 'Köşe sayısı: n + 1 · Ayrıt sayısı: 2n · Yüz sayısı: n + 1. Yan yüzleri ikizkenar üçgendir. Hacim = (Taban Alanı × h) ÷ 3.',
      },
      {
        label: 'Dik Dairesel Koni',
        desc: 'Tabanı daire, yan yüz açınımı daire dilimidir. Pisagor bağıntısı: r² + h² = l² (l: ana doğru).',
      },
      {
        label: 'Koni Açınım Açısı (α) & Alan',
        desc: 'Merkez açı: α / 360° = r / l. Yanal Alan = πrl · Yüzey Alanı = πr² + πrl.',
      },
      {
        label: 'Silindir–Koni Hacim İlişkisi',
        desc: 'Taban yarıçapları ve yükseklikleri eşit olan silindirin hacmi koninin hacminin 3 katıdır: V(koni) = (πr²h) ÷ 3.',
      },
    ],
  },
];

const PRISM_TABLE = [
  { name: 'Üçgen Dik Prizma', n: 3, vertices: 6, edges: 9, faces: 5 },
  { name: 'Kare Dik Prizma', n: 4, vertices: 8, edges: 12, faces: 6 },
  { name: 'Beşgen Dik Prizma', n: 5, vertices: 10, edges: 15, faces: 7 },
  { name: 'Altıgen Dik Prizma', n: 6, vertices: 12, edges: 18, faces: 8 },
  { name: 'Üçgen Dik Piramit', n: 3, vertices: 4, edges: 6, faces: 4 },
  { name: 'Kare Dik Piramit', n: 4, vertices: 5, edges: 8, faces: 5 },
];

interface DrillItem {
  id: number;
  badge: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 1,
    badge: 'Öteleme',
    prompt: 'A(−3, 4) noktası 5 birim sağa, 2 birim aşağı ötelenirse yeni koordinatları ne olur?',
    options: ['(2, 2)', '(−8, 6)', '(2, 6)'],
    correctIndex: 0,
    explanation: 'Sağa +5, aşağı −2: (−3 + 5, 4 − 2) = (2, 2).',
  },
  {
    id: 2,
    badge: 'Yansıma (x)',
    prompt: 'B(4, −5) noktasının x-eksenine göre yansıması hangi noktadır?',
    options: ['(−4, −5)', '(4, 5)', '(−4, 5)'],
    correctIndex: 1,
    explanation: 'x-eksenine göre yansımada x sabit kalır, y işaret değiştirir: (4, 5).',
  },
  {
    id: 3,
    badge: 'Yansıma (y)',
    prompt: 'C(−2, 7) noktasının y-eksenine göre yansıması hangi noktadır?',
    options: ['(2, 7)', '(−2, −7)', '(2, −7)'],
    correctIndex: 0,
    explanation: 'y-eksenine göre yansımada y sabit kalır, x işaret değiştirir: (2, 7).',
  },
  {
    id: 4,
    badge: 'Dik Prizma',
    prompt: 'Beşgen dik prizmanın toplam ayrıt sayısı kaçtır?',
    options: ['10', '12', '15'],
    correctIndex: 2,
    explanation: 'n-gen dik prizmada ayrıt sayısı 3n’dir. Beşgen için 3 × 5 = 15 ayrıt vardır.',
  },
  {
    id: 5,
    badge: 'Dik Piramit',
    prompt: 'Kare dik piramidin toplam yüz sayısı kaçtır?',
    options: ['4', '5', '6'],
    correctIndex: 1,
    explanation: 'n-gen dik piramitte yüz sayısı n + 1’dir. Kare (n = 4) için 4 + 1 = 5 yüz vardır.',
  },
  {
    id: 6,
    badge: 'Silindir Hacmi',
    prompt: 'Yarıçapı 2 cm, yüksekliği 5 cm olan dik silindirin hacmi kaç cm³’tür? (π = 3)',
    options: ['30 cm³', '45 cm³', '60 cm³'],
    correctIndex: 2,
    explanation: 'V = πr²h = 3 × 2² × 5 = 3 × 4 × 5 = 60 cm³.',
  },
  {
    id: 7,
    badge: 'Koni Ana Doğrusu',
    prompt: 'Taban yarıçapı 3 cm, yüksekliği 4 cm olan dik dairesel koninin ana doğrusu (l) kaç cm’dir?',
    options: ['5 cm', '6 cm', '7 cm'],
    correctIndex: 0,
    explanation: 'r² + h² = l² ⇒ 3² + 4² = 9 + 16 = 25 ⇒ l = 5 cm (3-4-5 üçgeni).',
  },
  {
    id: 8,
    badge: 'Koni Açınım Açısı',
    prompt: 'r = 3 cm ve l = 12 cm olan dik koninin yan yüz açınımındaki merkez açı (α) kaç derecedir?',
    options: ['60°', '90°', '120°'],
    correctIndex: 1,
    explanation: 'α / 360° = r / l = 3 / 12 = 1 / 4 ⇒ α = 90°.',
  },
  {
    id: 9,
    badge: 'Kare Prizma Hacmi',
    prompt: 'Taban kenarı 6 cm ve yüksekliği 8 cm olan kare dik prizmanın hacmi kaç cm³’tür?',
    options: ['144 cm³', '216 cm³', '288 cm³'],
    correctIndex: 2,
    explanation: 'V = Taban Alanı × h = (6 × 6) × 8 = 36 × 8 = 288 cm³.',
  },
  {
    id: 10,
    badge: 'y = x Yansıması',
    prompt: 'P(−4, 9) noktasının y = x doğrusuna göre yansıması hangisidir?',
    options: ['(9, −4)', '(4, −9)', '(−9, 4)'],
    correctIndex: 0,
    explanation: 'y = x doğrusuna göre yansımada x ile y yer değiştirir: (−4, 9) → (9, −4).',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  diagram?: 'cylinder-net' | 'cone-section';
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: 'A(−2, 3) noktası önce 4 birim sağa öteleniyor, ardından elde edilen nokta x-eksenine göre yansıtılıyor. Son noktanın koordinatları hangisidir?',
    options: ['(−2, −3)', '(2, −3)', '(2, 3)', '(−6, 3)'],
    correctIndex: 1,
    explanation:
      'Öteleme: (−2 + 4, 3) = (2, 3). Ardından x-eksenine göre yansımada y işaret değiştirir: (2, −3).',
  },
  {
    id: 2,
    stem: 'Bir şeklin yansıma dönüşümü altındaki görüntüsüyle ilgili aşağıdakilerden hangisi değişir?',
    options: [
      'Kenar uzunlukları',
      'İç açılarının ölçüleri',
      'Şeklin alanı',
      'Şeklin yönü',
    ],
    correctIndex: 3,
    explanation:
      'Yansıma dönüşümü şeklin boyutunu, açısını ve alanını korur; ancak ayna görüntüsü oluştuğundan yönünü değiştirir.',
  },
  {
    id: 3,
    stem: 'Dik üçgen prizmanın köşe, ayrıt ve yüz sayılarının toplamı kaçtır?',
    options: ['18', '20', '22', '24'],
    correctIndex: 1,
    explanation:
      'Üçgen dik prizma (n = 3): Köşe = 2n = 6, Ayrıt = 3n = 9, Yüz = n + 2 = 5. Toplam = 6 + 9 + 5 = 20.',
  },
  {
    id: 4,
    stem: 'Taban yarıçapı 4 cm ve yüksekliği 10 cm olan dik dairesel silindirin yan yüz açınımındaki dikdörtgenin alanı kaç cm²’dir? (π = 3)',
    options: ['120 cm²', '180 cm²', '240 cm²', '336 cm²'],
    correctIndex: 2,
    explanation:
      'Yanal Alan = 2πrh = 2 × 3 × 4 × 10 = 240 cm².',
    diagram: 'cylinder-net',
  },
  {
    id: 5,
    stem: 'Taban yarıçapı 3 cm ve yüksekliği 8 cm olan dik dairesel silindir biçimindeki bir kap tamamen su ile doludur. Kaptaki suyun hacmi kaç cm³’tür? (π = 3)',
    options: ['72 cm³', '144 cm³', '216 cm³', '288 cm³'],
    correctIndex: 2,
    explanation: 'V = πr²h = 3 × 3² × 8 = 3 × 9 × 8 = 216 cm³.',
  },
  {
    id: 6,
    stem: 'Taban ayrıtı 6 cm ve yüksekliği 4 cm olan bir kare dik piramidin hacmi kaç cm³’tür?',
    options: ['24 cm³', '48 cm³', '72 cm³', '144 cm³'],
    correctIndex: 1,
    explanation:
      'V = (Taban Alanı × h) ÷ 3 = (6 × 6 × 4) ÷ 3 = 144 ÷ 3 = 48 cm³.',
  },
  {
    id: 7,
    stem: 'Taban yarıçapı 6 cm ve yüksekliği 8 cm olan dik dairesel koninin yan yüz açınımındaki daire diliminin merkez açısı (α) kaç derecedir?',
    options: ['180°', '200°', '216°', '240°'],
    correctIndex: 2,
    explanation:
      'Ana doğru: l = √(6² + 8²) = √100 = 10 cm. Orantı: α / 360° = r / l = 6 / 10 ⇒ α = 216°.',
    diagram: 'cone-section',
  },
  {
    id: 8,
    stem: 'Taban yarıçapları ve yükseklikleri eşit olan bir dik dairesel silindir ile dik dairesel koniden koninin hacmi 45 cm³ olduğuna göre silindirin hacmi kaç cm³’tür?',
    options: ['90 cm³', '120 cm³', '135 cm³', '180 cm³'],
    correctIndex: 2,
    explanation:
      'Taban yarıçapları ve yükseklikleri eşitse V(silindir) = 3 × V(koni) = 3 × 45 = 135 cm³.',
  },
];

function QuizDiagramSvg({ kind }: { kind: NonNullable<QuizItem['diagram']> }) {
  if (kind === 'cylinder-net') {
    return (
      <svg
        viewBox="0 0 290 165"
        className="mt-3 h-auto w-full max-w-[290px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-700 dark:bg-slate-950/60"
        role="img"
        aria-label="Silindir açınımı"
      >
        <circle cx="145" cy="28" r="18" fill="rgba(15,45,89,0.1)" stroke="#0F2D59" strokeWidth="1.8" className="dark:stroke-sky-300" />
        <rect x="65" y="48" width="160" height="68" fill="rgba(217,119,6,0.12)" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="145" cy="136" r="18" fill="rgba(15,45,89,0.1)" stroke="#0F2D59" strokeWidth="1.8" className="dark:stroke-sky-300" />
        <text x="145" y="32" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">r = 4</text>
        <text x="145" y="85" textAnchor="middle" className="fill-amber-800 text-xs font-bold dark:fill-amber-300">2πr × h = ?</text>
        <text x="233" y="86" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-200">h = 10</text>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 260 165"
      className="mt-3 h-auto w-full max-w-[260px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-700 dark:bg-slate-950/60"
      role="img"
      aria-label="Dik dairesel koni kesiti"
    >
      <polygon
        points="130,22 65,132 195,132"
        fill="rgba(15,45,89,0.08)"
        stroke="#0F2D59"
        strokeWidth="2"
        className="dark:stroke-sky-300"
      />
      <ellipse cx="130" cy="132" rx="65" ry="12" fill="rgba(15,45,89,0.08)" stroke="#0F2D59" strokeWidth="1.6" className="dark:stroke-sky-300" />
      <line x1="130" y1="22" x2="130" y2="132" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <line x1="130" y1="132" x2="195" y2="132" stroke="#D97706" strokeWidth="2" />
      <rect x="130" y="122" width="10" height="10" fill="none" stroke="#DC2626" strokeWidth="1.3" />
      <text x="115" y="82" className="fill-red-600 text-[11px] font-bold dark:fill-red-400">h=8</text>
      <text x="155" y="127" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-400">r=6</text>
      <text x="171" y="76" className="fill-[#0F2D59] text-[11px] font-bold dark:fill-sky-300">l=?</text>
    </svg>
  );
}

const BASE_TRI: [number, number][] = [
  [1, 1],
  [4, 1],
  [1, 3],
];

export default function TransformationSolidGeometryPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TransformationSolidGeometryPageProps) {
  const isCompleted = progress.completedUnitIds.includes('mat-8');
  const [activeTab, setActiveTab] = useState<StudioTab>('konu');
  const [labMode, setLabMode] = useState<LabMode>('donusum');

  // Lab A: Translation & Reflection
  const [txMode, setTxMode] = useState<'otele' | 'yansi'>('otele');
  const [dx, setDx] = useState(-5);
  const [dy, setDy] = useState(2);
  const [axis, setAxis] = useState<ReflectionAxis>('x');

  // Lab B: Cylinder net & calculator
  const [piVal, setPiVal] = useState<3 | 3.14>(3);
  const [cylR, setCylR] = useState(3);
  const [cylH, setCylH] = useState(8);

  // Lab C: Cone slant height & sector
  const [coneR, setConeR] = useState(6);
  const [coneH, setConeH] = useState(8);

  // Drill & Quiz state
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const transformedTri = useMemo(() => {
    return BASE_TRI.map(([x, y]) => {
      if (txMode === 'otele') return [x + dx, y + dy] as [number, number];
      if (axis === 'x') return [x, -y] as [number, number];
      if (axis === 'y') return [-x, y] as [number, number];
      if (axis === 'origin') return [-x, -y] as [number, number];
      return [y, x] as [number, number];
    });
  }, [txMode, dx, dy, axis]);

  const cylStats = useMemo(() => {
    const baseCirc = 2 * piVal * cylR;
    const baseArea = piVal * cylR * cylR;
    const lateral = baseCirc * cylH;
    const total = 2 * baseArea + lateral;
    const vol = baseArea * cylH;
    return { baseCirc, baseArea, lateral, total, vol };
  }, [piVal, cylR, cylH]);

  const coneStats = useMemo(() => {
    const l = Math.sqrt(coneR * coneR + coneH * coneH);
    const alpha = (360 * coneR) / l;
    const baseArea = piVal * coneR * coneR;
    const lateral = piVal * coneR * l;
    const total = baseArea + lateral;
    const vol = (baseArea * coneH) / 3;
    const isExactL = Math.abs(l - Math.round(l)) < 1e-6;
    return { l, alpha, baseArea, lateral, total, vol, isExactL };
  }, [piVal, coneR, coneH]);

  const drillAnsweredCount = Object.keys(drillAnswers).length;
  const drillCorrectCount = DRILL_ITEMS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;
  const quizAnsweredCount = Object.keys(quizAnswers).length;
  const quizCorrectCount = QUIZ_ITEMS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  // Coordinate mapping helper (-8..8 -> 20..300)
  const mapCoord = (x: number, y: number) => ({
    px: 160 + x * 17,
    py: 160 - y * 17,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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
        <span className="text-slate-900 dark:text-slate-100">
          Dönüşüm Geometrisi ve Geometrik Cisimler
        </span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
            Matematik · 8. Ünite · Etkileşimli Geometri Laboratuvarı
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Dönüşüm Geometrisi ve Geometrik Cisimler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Koordinat düzleminde öteleme ve yansımayı canlı test et; dik prizma, silindir,
            piramit ve koninin açınımlarını, yüzey alanlarını ve hacimlerini etkileşimli
            modellerle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('mat-8')}
          className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start whitespace-nowrap rounded-lg border px-4 text-xs font-semibold transition-colors lg:self-auto ${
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
          <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Öteleme Kuralı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            (x + a, y + b)
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Silindir Hacmi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            V = πr²h
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Koni Açınım Açısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            α / 360° = r / l
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma sekmeleri"
        className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {(
          [
            { id: 'konu', label: 'Konu Özeti (5)', icon: BookOpen },
            { id: 'lab', label: 'Dönüşüm & Cisim Labı', icon: Compass },
            { id: 'av', label: 'Hızlı Etkinlik (10)', icon: Layers },
            { id: 'test', label: 'Mini Test (8 Soru)', icon: CheckCircle2 },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Özeti */}
      {activeTab === 'konu' && (
        <section className="mt-8 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {SUMMARY_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900 ${
                  idx === 4 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {card.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#0F2D59] dark:text-sky-300">
                    {card.subtitle}
                  </p>
                </div>
                <ul className={`mt-4 grid gap-3 ${idx === 4 ? 'md:grid-cols-2' : ''}`}>
                  {card.items.map((item) => (
                    <li
                      key={item.label}
                      className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50"
                    >
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {item.desc}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Dik Prizma ve Piramit Elemanları Tablosu
            </h3>
            <table className="mt-4 w-full min-w-[460px] text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Cisim</th>
                  <th className="px-3 py-2 font-semibold">Taban (n)</th>
                  <th className="px-3 py-2 font-semibold">Köşe</th>
                  <th className="px-3 py-2 font-semibold">Ayrıt</th>
                  <th className="px-3 py-2 font-semibold">Yüz</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono dark:divide-slate-800/70">
                {PRISM_TABLE.map((row) => (
                  <tr key={row.name}>
                    <td className="py-2.5 pr-4 font-sans font-semibold text-slate-900 dark:text-slate-100">
                      {row.name}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{row.n}</td>
                    <td className="px-3 py-2.5 text-[#0F2D59] dark:text-sky-300">{row.vertices}</td>
                    <td className="px-3 py-2.5 text-[#0F2D59] dark:text-sky-300">{row.edges}</td>
                    <td className="px-3 py-2.5 text-[#0F2D59] dark:text-sky-300">{row.faces}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 2: İnteraktif Dönüşüm & Cisim Labı */}
      {activeTab === 'lab' && (
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'donusum', label: 'Öteleme & Yansıma' },
                  { id: 'silindir', label: 'Silindir Açınımı' },
                  { id: 'koni', label: 'Koni Ana Doğrusu & Açınım' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setLabMode(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    labMode === m.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" aria-hidden="true" />
                  {m.label}
                </button>
              ))}
            </div>

            {labMode !== 'donusum' && (
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="text-slate-500 dark:text-slate-400">π değeri:</span>
                {([3, 3.14] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setPiVal(v)}
                    className={`rounded-md px-2.5 py-1 font-mono ${
                      piVal === v
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {fmtTr(v)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {labMode === 'donusum' && (
            <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    Canlı Koordinat Dönüşümü
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    Mavi <span className="font-mono font-semibold">△ABC</span> üçgenini
                    ötele veya eksenlere göre yansıtarak turuncu{' '}
                    <span className="font-mono font-semibold">△A′B′C′</span> görüntüsünü incele.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTxMode('otele')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      txMode === 'otele'
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'border border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Öteleme
                  </button>
                  <button
                    type="button"
                    onClick={() => setTxMode('yansi')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      txMode === 'yansi'
                        ? 'bg-[#0F2D59] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'border border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Yansıma
                  </button>
                </div>

                {txMode === 'otele' ? (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <span>Yatay Öteleme (dx)</span>
                        <span className="font-mono text-[#0F2D59] dark:text-sky-300">
                          {dx > 0 ? `+${dx} sağa` : dx < 0 ? `${Math.abs(dx)} sola` : '0'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-7}
                        max={3}
                        step={1}
                        value={dx}
                        onChange={(e) => setDx(Number(e.target.value))}
                        className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <span>Dikey Öteleme (dy)</span>
                        <span className="font-mono text-[#0F2D59] dark:text-sky-300">
                          {dy > 0 ? `+${dy} yukarı` : dy < 0 ? `${Math.abs(dy)} aşağı` : '0'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={-7}
                        max={4}
                        step={1}
                        value={dy}
                        onChange={(e) => setDy(Number(e.target.value))}
                        className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'x', label: 'x-Ekseni (x, −y)' },
                        { id: 'y', label: 'y-Ekseni (−x, y)' },
                        { id: 'origin', label: 'Orijin (−x, −y)' },
                        { id: 'yx', label: 'y = x (y, x)' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAxis(opt.id)}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                          axis === opt.id
                            ? 'border-[#0F2D59] bg-[#0F2D59]/10 text-[#0F2D59] dark:border-sky-400 dark:bg-sky-400/15 dark:text-sky-300'
                            : 'border-slate-200 bg-[#F9F8F6] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 font-mono text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
                  {(['A', 'B', 'C'] as const).map((name, i) => (
                    <p key={name}>
                      {name}({BASE_TRI[i][0]}, {BASE_TRI[i][1]}) →{' '}
                      <span className="font-bold text-amber-700 dark:text-amber-400">
                        {name}′({transformedTri[i][0]}, {transformedTri[i][1]})
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              <svg
                viewBox="0 0 320 320"
                className="mx-auto h-auto w-full max-w-[340px] rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label="Koordinat düzleminde öteleme ve yansıma"
              >
                {/* Grid */}
                {Array.from({ length: 17 }, (_, i) => i - 8).map((n) => {
                  const p = 160 + n * 17;
                  return (
                    <g key={n}>
                      <line
                        x1={p}
                        y1={24}
                        x2={p}
                        y2={296}
                        stroke={n === 0 ? '#334155' : '#cbd5e1'}
                        strokeWidth={n === 0 ? 1.8 : 0.7}
                      />
                      <line
                        x1={24}
                        y1={p}
                        x2={296}
                        y2={p}
                        stroke={n === 0 ? '#334155' : '#cbd5e1'}
                        strokeWidth={n === 0 ? 1.8 : 0.7}
                      />
                    </g>
                  );
                })}
                {txMode === 'yansi' && axis === 'yx' && (
                  <line x1={24} y1={296} x2={296} y2={24} stroke="#059669" strokeWidth="1.5" strokeDasharray="5 4" />
                )}
                <text x="298" y="156" className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">x</text>
                <text x="164" y="20" className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">y</text>

                {/* Base Triangle */}
                <polygon
                  points={BASE_TRI.map(([x, y]) => {
                    const c = mapCoord(x, y);
                    return `${c.px},${c.py}`;
                  }).join(' ')}
                  fill="rgba(15,45,89,0.2)"
                  stroke="#0F2D59"
                  strokeWidth="2.2"
                />
                {/* Transformed Triangle */}
                <polygon
                  points={transformedTri
                    .map(([x, y]) => {
                      const c = mapCoord(x, y);
                      return `${c.px},${c.py}`;
                    })
                    .join(' ')}
                  fill="rgba(217,119,6,0.22)"
                  stroke="#D97706"
                  strokeWidth="2.2"
                />
                {(['A', 'B', 'C'] as const).map((name, i) => {
                  const o = mapCoord(BASE_TRI[i][0], BASE_TRI[i][1]);
                  const t = mapCoord(transformedTri[i][0], transformedTri[i][1]);
                  return (
                    <g key={name}>
                      <circle cx={o.px} cy={o.py} r="2.8" fill="#0F2D59" />
                      <circle cx={t.px} cy={t.py} r="2.8" fill="#D97706" />
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {labMode === 'silindir' && (
            <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-5">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Dik Dairesel Silindir Açınımı
                </h2>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Taban Yarıçapı (r)</span>
                    <span className="font-mono text-[#0F2D59] dark:text-sky-300">{cylR} cm</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={cylR}
                    onChange={(e) => setCylR(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Yükseklik (h)</span>
                    <span className="font-mono text-[#0F2D59] dark:text-sky-300">{cylH} cm</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    step={1}
                    value={cylH}
                    onChange={(e) => setCylH(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Taban Çevresi (2πr)</p>
                    <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                      {fmtTr(cylStats.baseCirc)} cm
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Taban Alanı (πr²)</p>
                    <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                      {fmtTr(cylStats.baseArea)} cm²
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Yanal Alan (2πrh)</p>
                    <p className="mt-1 text-base font-bold text-amber-700 dark:text-amber-400">
                      {fmtTr(cylStats.lateral)} cm²
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Toplam Yüzey Alanı</p>
                    <p className="mt-1 text-base font-bold text-[#0F2D59] dark:text-sky-300">
                      {fmtTr(cylStats.total)} cm²
                    </p>
                  </div>
                  <div className="col-span-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                    <p className="font-sans text-emerald-800 dark:text-emerald-300">
                      Hacim (V = πr²h)
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-emerald-900 dark:text-emerald-200">
                      {fmtTr(cylStats.vol)} cm³
                    </p>
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 320 240"
                className="h-auto w-full rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label="Canlı silindir açınımı"
              >
                {(() => {
                  const circleR = 12 + cylR * 3;
                  const rectW = Math.min(250, 90 + cylR * 20);
                  const rectH = Math.min(115, 42 + cylH * 6);
                  const x0 = (320 - rectW) / 2;
                  const y0 = (240 - rectH) / 2;
                  return (
                    <>
                      <circle cx={160} cy={y0 - circleR} r={circleR} fill="rgba(15,45,89,0.12)" stroke="#0F2D59" strokeWidth="2" className="dark:stroke-sky-300" />
                      <rect x={x0} y={y0} width={rectW} height={rectH} fill="rgba(217,119,6,0.14)" stroke="#D97706" strokeWidth="2" />
                      <circle cx={160} cy={y0 + rectH + circleR} r={circleR} fill="rgba(15,45,89,0.12)" stroke="#0F2D59" strokeWidth="2" className="dark:stroke-sky-300" />
                      <text x={160} y={y0 + rectH / 2 - 4} textAnchor="middle" className="fill-amber-800 text-xs font-bold dark:fill-amber-300">
                        2πr = {fmtTr(cylStats.baseCirc)} cm
                      </text>
                      <text x={160} y={y0 + rectH / 2 + 13} textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
                        Yanal Alan = {fmtTr(cylStats.lateral)} cm²
                      </text>
                      <text x={x0 + rectW + 8} y={y0 + rectH / 2 + 4} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">
                        h={cylH}
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          )}

          {labMode === 'koni' && (
            <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-2 dark:border-slate-800 dark:bg-slate-900">
              <div className="space-y-5">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Dik Dairesel Koni: Ana Doğru ve Açınım
                </h2>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Taban Yarıçapı (r)</span>
                    <span className="font-mono text-[#0F2D59] dark:text-sky-300">{coneR} cm</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    step={1}
                    value={coneR}
                    onChange={(e) => setConeR(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span>Yükseklik (h)</span>
                    <span className="font-mono text-[#0F2D59] dark:text-sky-300">{coneH} cm</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={15}
                    step={1}
                    value={coneH}
                    onChange={(e) => setConeH(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0F2D59] dark:accent-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Ana Doğru (l)</p>
                    <p className="mt-1 text-base font-bold text-[#0F2D59] dark:text-sky-300">
                      {coneStats.isExactL ? fmtTr(coneStats.l, 0) : fmtTr(coneStats.l, 2)} cm
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Merkez Açı (α)</p>
                    <p className="mt-1 text-base font-bold text-amber-700 dark:text-amber-400">
                      {fmtTr(coneStats.alpha, 1)}°
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Yanal Alan (πrl)</p>
                    <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                      {fmtTr(coneStats.lateral, 1)} cm²
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F9F8F6] p-3 dark:bg-slate-800/50">
                    <p className="font-sans text-slate-500 dark:text-slate-400">Yüzey Alanı</p>
                    <p className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                      {fmtTr(coneStats.total, 1)} cm²
                    </p>
                  </div>
                  <div className="col-span-2 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                    <p className="font-sans text-emerald-800 dark:text-emerald-300">
                      Hacim (V = πr²h ÷ 3)
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-emerald-900 dark:text-emerald-200">
                      {fmtTr(coneStats.vol, 2)} cm³
                    </p>
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 320 220"
                className="h-auto w-full rounded-lg border border-slate-200 bg-[#F9F8F6] dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label="Koni kesiti ve merkez açı"
              >
                <polygon
                  points="160,28 85,172 235,172"
                  fill="rgba(15,45,89,0.08)"
                  stroke="#0F2D59"
                  strokeWidth="2.2"
                  className="dark:stroke-sky-300"
                />
                <ellipse cx="160" cy="172" rx="75" ry="15" fill="rgba(15,45,89,0.09)" stroke="#0F2D59" strokeWidth="1.8" className="dark:stroke-sky-300" />
                <line x1="160" y1="28" x2="160" y2="172" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
                <line x1="160" y1="172" x2="235" y2="172" stroke="#D97706" strokeWidth="2.4" />
                <rect x="160" y="160" width="12" height="12" fill="none" stroke="#DC2626" strokeWidth="1.5" />
                <text x="150" y="106" textAnchor="end" className="fill-red-600 text-xs font-bold dark:fill-red-400">
                  h = {coneH}
                </text>
                <text x="198" y="166" textAnchor="middle" className="fill-amber-700 text-xs font-bold dark:fill-amber-400">
                  r = {coneR}
                </text>
                <text x="206" y="96" className="fill-[#0F2D59] text-xs font-bold dark:fill-sky-300">
                  l = {fmtTr(coneStats.l, coneStats.isExactL ? 0 : 1)}
                </text>
                <text x="160" y="206" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-300">
                  α / 360° = {coneR} / {fmtTr(coneStats.l, 1)} ⇒ α ≈ {fmtTr(coneStats.alpha, 1)}°
                </text>
              </svg>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Hızlı Etkinlik (10) */}
      {activeTab === 'av' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              İlerleme: {drillAnsweredCount} / {DRILL_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {drillCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setDrillAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {DRILL_ITEMS.map((item) => {
              const selected = drillAnswers[item.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === item.correctIndex;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0F2D59] dark:text-sky-300">
                    {item.id}. {item.badge}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.prompt}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.options.map((opt, idx) => {
                      const chosen = selected === idx;
                      const correctOpt = idx === item.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setDrillAnswers((prev) => ({ ...prev, [item.id]: idx }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 4: Mini Test (8 Soru) */}
      {activeTab === 'test' && (
        <section className="mt-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Çözülen: {quizAnsweredCount} / {QUIZ_ITEMS.length} · Doğru:{' '}
              <span className="text-emerald-700 dark:text-emerald-400">
                {quizCorrectCount}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const selected = quizAnswers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold text-[#0F2D59] dark:text-sky-300">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                    {q.stem}
                  </h3>
                  {q.diagram && <QuizDiagramSvg kind={q.diagram} />}

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const chosen = selected === idx;
                      const correctOpt = idx === q.correctIndex;
                      let cls =
                        'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (correctOpt) {
                          cls =
                            'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200';
                        } else if (chosen) {
                          cls =
                            'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                        } else {
                          cls =
                            'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed sm:text-sm ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <p>
                        <strong className="font-semibold">
                          {isCorrect ? 'Doğru! ' : 'Çözüm: '}
                        </strong>
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'matematik' })}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2D59] hover:underline dark:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Matematik ünitelerine dön
        </button>
      </div>
    </div>
  );
}
