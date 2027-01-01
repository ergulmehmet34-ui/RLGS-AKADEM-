import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Snowflake,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';
import MatterUnitNav from './MatterUnitNav';

interface PhaseChangesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type CurveMode = 'heating' | 'cooling';

interface StageInfo {
  id: number;
  code: string;
  label: string;
  stateLabel: string;
  tempBehavior: string;
  energyBehavior: string;
  formula: string;
  particleNote: string;
  energyKj: number;
  isPlateau: boolean;
}

interface LatentSubstance {
  id: string;
  name: string;
  meltC: number;
  boilC: number;
  lMelt: number; // J/g
  lBoil: number; // J/g
  note: string;
}

const LATENT_SUBSTANCES: LatentSubstance[] = [
  { id: 'water', name: 'Su', meltC: 0, boilC: 100, lMelt: 334, lBoil: 2257, note: 'Erime ve buharlaşma ısısı çok yüksektir' },
  { id: 'alcohol', name: 'Etil Alkol', meltC: -114, boilC: 78, lMelt: 109, lBoil: 855, note: 'Suya göre kolay buharlaşır' },
  { id: 'iron', name: 'Demir', meltC: 1538, boilC: 2862, lMelt: 247, lBoil: 6090, note: 'Çok yüksek sıcaklıkta erir' },
  { id: 'copper', name: 'Bakır', meltC: 1085, boilC: 2562, lMelt: 205, lBoil: 4730, note: 'İletken ve yüksek kaynama noktalı' },
  { id: 'lead', name: 'Kurşun', meltC: 327, boilC: 1749, lMelt: 23, lBoil: 858, note: 'Erime ısısı oldukça düşüktür' },
  { id: 'mercury', name: 'Cıva', meltC: -39, boilC: 357, lMelt: 11, lBoil: 295, note: 'Oda sıcaklığında sıvı metal' },
];

interface PhaseTransition {
  id: string;
  name: string;
  fromTo: string;
  type: 'endothermic' | 'exothermic';
  particleChange: string;
  example: string;
}

const PHASE_TRANSITIONS: PhaseTransition[] = [
  {
    id: 'melting',
    name: 'Erime',
    fromTo: 'Katı → Sıvı',
    type: 'endothermic',
    particleChange: 'Tanecikler arası bağlar zayıflar, düzensizlik artar.',
    example: 'Buzun suda erimesi, dondurmanın güneş altında yumuşaması.',
  },
  {
    id: 'vaporization',
    name: 'Buharlaşma / Kaynama',
    fromTo: 'Sıvı → Gaz',
    type: 'endothermic',
    particleChange: 'Tanecikler hızlanır ve sıvı yüzeyinden koparak serbest kalır.',
    example: 'Islak çamaşırların kuruması, terin vücudu serinletmesi.',
  },
  {
    id: 'sublimation',
    name: 'Süblimleşme',
    fromTo: 'Katı → Gaz',
    type: 'endothermic',
    particleChange: 'Katı tanecikleri sıvı hale geçmeden doğrudan gaz olur.',
    example: 'Naftalin tabletlerinin ve kuru buzun (katı CO₂) buharlaşması.',
  },
  {
    id: 'freezing',
    name: 'Donma',
    fromTo: 'Sıvı → Katı',
    type: 'exothermic',
    particleChange: 'Tanecikler yavaşlar, birbirine yaklaşır ve düzenli hale geçer.',
    example: 'Suyun buz tutması, erimiş mumun soğuyarak katılaşması.',
  },
  {
    id: 'condensation',
    name: 'Yoğuşma',
    fromTo: 'Gaz → Sıvı',
    type: 'exothermic',
    particleChange: 'Gaz tanecikleri enerji kaybedip birbirine yaklaşarak sıvı oluşturur.',
    example: 'Soğuk camda buğu oluşması, gökyüzünde yağmur damlacıkları.',
  },
  {
    id: 'deposition',
    name: 'Kırağılaşma',
    fromTo: 'Gaz → Katı',
    type: 'exothermic',
    particleChange: 'Gaz tanecikleri sıvı hale uğramadan doğrudan katı kristallere dönüşür.',
    example: 'Soğuk sabahlarda ot ve araç camlarında kırağı oluşması.',
  },
];

const EVERYDAY_EXAMPLES = [
  {
    title: 'Meyve–Sebze Depolarına Su Konması',
    body: 'Soğuk gecelerde depodaki su donarken dışarı ısı verir (ekzotermik). Bu ısı, meyve ve sebzelerin donmasını geciktirir.',
  },
  {
    title: 'Terleme ve Kesilmiş Karpuzun Soğuması',
    body: 'Buharlaşma ısı alan bir olaydır. Ciltteki ter veya karpuz yüzeyindeki su buharlaşırken çevresinden ısı alarak serinlik sağlar.',
  },
  {
    title: 'Kar Yağarken Havanın Yumuşaması',
    body: 'Su buharı yoğuşup donarak kar kristallerine dönüşürken atmosfere ısı verir. Bu nedenle kar yağışı başlarken hava bir miktar ılır.',
  },
  {
    title: 'Kışın Yollara Tuz Dökülmesi',
    body: 'Saf suya tuz karıştırıldığında donma noktası 0 °C’nin altına iner. Böylece yolların buzlanması önlenir veya buzlar daha kolay erir.',
  },
];

interface PhaseDrill {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const PHASE_DRILLS: PhaseDrill[] = [
  {
    id: 'pd-1',
    prompt: 'Saf bir maddenin hal değiştirdiği sırada sıcaklığı nasıl değişir?',
    options: ['Sürekli artar', 'Sabit kalır', 'Sürekli azalır'],
    correctIndex: 1,
    explanation: 'Alınan veya verilen ısı sıcaklık değişimi yerine tanecikler arası bağları değiştirmek için kullanılır.',
  },
  {
    id: 'pd-2',
    prompt: 'Aşağıdaki hal değişimlerinden hangisi çevresinden ısı alarak gerçekleşir?',
    options: ['Yoğuşma', 'Kırağılaşma', 'Süblimleşme'],
    correctIndex: 2,
    explanation: 'Süblimleşme katıdan gaza geçiştir; taneciklerin bağlarını koparması için ısı alması gerekir.',
  },
  {
    id: 'pd-3',
    prompt: '1 g suyun erimesi 334 J, kaynaması 2257 J gerektirir. Aynı kütleli buz ve kaynama sıcaklığındaki sudan hangisi daha uzun sürede hal değiştirir?',
    options: ['Kaynama sıcaklığındaki su', 'Erime sıcaklığındaki buz', 'İkisi aynı sürede'],
    correctIndex: 0,
    explanation: 'Buharlaşma ısısı erime ısısından yaklaşık 6,8 kat büyük olduğundan kaynama çok daha uzun sürer.',
  },
  {
    id: 'pd-4',
    prompt: 'Aynı saf maddenin kütlesi 2 katına çıkarılırsa erime ısısı (Lₑ) nasıl değişir?',
    options: ['2 katına çıkar', 'Yarıya iner', 'Değişmez'],
    correctIndex: 2,
    explanation: 'Hal değişim ısısı (L) ayırt edici bir özelliktir; madde miktarına bağlı değildir. Değişen şey gereken toplam ısıdır (Q).',
  },
  {
    id: 'pd-5',
    prompt: 'Soğuma grafiğinde madde gaz halden sıvı hale geçerken grafik çizgisi nasıl görünür?',
    options: ['Yatay (düz) çizgi', 'Yukarı eğimli çizgi', 'Aşağı dik çizgi'],
    correctIndex: 0,
    explanation: 'Yoğuşma boyunca sıcaklık sabit kaldığı için grafik yatay bir basamak oluşturur.',
  },
  {
    id: 'pd-6',
    prompt: '“Elinize kolonya sürdüğünüzde serinlik hissedersiniz.” Bu olay hangi hal değişimiyle açıklanır?',
    options: ['Donma (ısı verir)', 'Buharlaşma (ısı alır)', 'Kırağılaşma (ısı verir)'],
    correctIndex: 1,
    explanation: 'Alkol elinizden ısı alarak buharlaştığı için eliniz ısı kaybeder ve serinler.',
  },
];

interface PhaseQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PHASE_QUIZ: PhaseQuizQ[] = [
  {
    id: 'pq-1',
    stem: 'Başlangıçta katı olan saf bir madde özdeş ısıtıcıyla ısıtıldığında sıcaklığı 5. ile 9. dakikalar arasında 80 °C’de sabit kalıyor. Bu zaman aralığı için hangisi doğrudur?',
    options: [
      'Madde ısı almayı durdurmuştur.',
      'Madde katı–sıvı karışımı halinde erimektedir.',
      'Madde tamamen gaz hale geçmiştir.',
      'Maddenin kütlesi yarıya inmiştir.',
    ],
    correctIndex: 1,
    explanation:
      'Sıcaklığın ilk kez sabit kaldığı yatay bölge erime sürecidir; bu aralıkta kapta katı ve sıvı bir arada bulunur.',
  },
  {
    id: 'pq-2',
    stem: '0 °C’deki 200 g buzu tamamen 0 °C’de suya dönüştürmek için kaç kilojoule (kJ) ısı verilmelidir? (Lₑ = 334 J/g)',
    options: ['33,4 kJ', '66,8 kJ', '167,0 kJ', '451,4 kJ'],
    correctIndex: 1,
    explanation:
      'Q = m · Lₑ = 200 g × 334 J/g = 66 800 J = 66,8 kJ ısı gerekir.',
  },
  {
    id: 'pq-3',
    stem: 'Aşağıdaki hal değişimi çiftlerinden hangisinin her ikisi de çevresine ısı vererek gerçekleşir?',
    options: [
      'Erime – Buharlaşma',
      'Süblimleşme – Erime',
      'Donma – Kırağılaşma',
      'Yoğuşma – Buharlaşma',
    ],
    correctIndex: 2,
    explanation:
      'Donma (sıvı → katı) ve kırağılaşma (gaz → katı) olaylarında madde tanecikleri enerji kaybederek dışarı ısı verir.',
  },
  {
    id: 'pq-4',
    stem: 'Eşit kütleli X ve Y saf sıvıları aynı ortamda özdeş ısıtıcılarla ısıtılıyor. İkisinin de kaynama sıcaklığında tamamen gaz hale geçme süresi X için 4 dk, Y için 12 dk sürdüğüne göre hangisi kesinlikle doğrudur?',
    options: [
      'Y’nin buharlaşma ısısı X’in 3 katıdır.',
      'X’in kütlesi Y’nin 3 katıdır.',
      'Y’nin kaynama sıcaklığı daha düşüktür.',
      'X’in öz ısısı daha büyüktür.',
    ],
    correctIndex: 0,
    explanation:
      'Eşit kütlede ve özdeş ısıtıcıda verilen ısı süreyle doğru orantılıdır (Q = m · Lᵦ). Süre 3 katı olduğuna göre Y’nin buharlaşma ısısı da X’in 3 katıdır.',
  },
  {
    id: 'pq-5',
    stem: '100 °C’deki 100 g su buharı tamamen 100 °C’deki sıvı suya yoğuştuğunda çevresine ne kadar ısı verir? (Lᵦ = 2257 J/g)',
    options: ['22,57 kJ', '33,4 kJ', '100,0 kJ', '225,7 kJ'],
    correctIndex: 3,
    explanation:
      'Yoğuşma ısısı buharlaşma ısısına eşittir: Q = 100 g × 2257 J/g = 225 700 J = 225,7 kJ.',
  },
  {
    id: 'pq-6',
    stem: 'Aynı saf katı maddeden 100 g yerine 200 g alınarak aynı ısıtıcıyla eritilirse erime noktası ve erime süresi nasıl değişir?',
    options: [
      'İkisi de 2 katına çıkar.',
      'Erime noktası değişmez, erime süresi 2 katına çıkar.',
      'Erime noktası yarıya iner, erime süresi değişmez.',
      'İkisi de değişmez.',
    ],
    correctIndex: 1,
    explanation:
      'Erime noktası ayırt edici özelliktir ve kütleye bağlı değildir; ancak kütle 2 katına çıktığı için gereken ısı (Q = m·L) ve süre 2 katına çıkar.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function PhaseChangesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PhaseChangesPageProps) {
  const [curveMode, setCurveMode] = useState<CurveMode>('heating');
  const [activeStageIdx, setActiveStageIdx] = useState(1);
  const [massG, setMassG] = useState(100);
  const [selectedTransitionId, setSelectedTransitionId] = useState('melting');
  const [calcSubId, setCalcSubId] = useState('water');
  const [calcProcess, setCalcProcess] = useState<'melt' | 'boil'>('melt');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');

  // Exact energy calculations for water (-20°C to 120°C) in kJ
  const qSolid = (massG * 2.09 * 20) / 1000;
  const qMelt = (massG * 334) / 1000;
  const qLiquid = (massG * 4.18 * 100) / 1000;
  const qBoil = (massG * 2257) / 1000;
  const qGas = (massG * 2.01 * 20) / 1000;
  const totalQ = qSolid + qMelt + qLiquid + qBoil + qGas;

  const heatingStages: StageInfo[] = [
    {
      id: 0,
      code: 'I',
      label: 'Katı Isınması',
      stateLabel: 'Katı (Buz)',
      tempBehavior: 'Artar (-20 °C → 0 °C)',
      energyBehavior: 'Kinetik enerji artar',
      formula: 'Q = m · c_buz · ΔT',
      particleNote: 'Buz tanecikleri yerinde daha hızlı titreşir.',
      energyKj: qSolid,
      isPlateau: false,
    },
    {
      id: 1,
      code: 'II',
      label: 'Erime Bölgesi',
      stateLabel: 'Katı + Sıvı',
      tempBehavior: 'Sabit Kalır (0 °C)',
      energyBehavior: 'Bağlar zayıflar (hal değişimi)',
      formula: 'Q = m · L_erime',
      particleNote: 'Verilen ısı sıcaklığı artırmaz; buz eriyip suya dönüşür.',
      energyKj: qMelt,
      isPlateau: true,
    },
    {
      id: 2,
      code: 'III',
      label: 'Sıvı Isınması',
      stateLabel: 'Sıvı (Su)',
      tempBehavior: 'Artar (0 °C → 100 °C)',
      energyBehavior: 'Kinetik enerji artar',
      formula: 'Q = m · c_su · ΔT',
      particleNote: 'Su tanecikleri hızlanır, aralarındaki hareketlilik büyür.',
      energyKj: qLiquid,
      isPlateau: false,
    },
    {
      id: 3,
      code: 'IV',
      label: 'Kaynama Bölgesi',
      stateLabel: 'Sıvı + Gaz',
      tempBehavior: 'Sabit Kalır (100 °C)',
      energyBehavior: 'Bağlar kopar (hal değişimi)',
      formula: 'Q = m · L_buhar',
      particleNote: 'En yüksek ısıyı gerektiren aşamadır; su buhara dönüşür.',
      energyKj: qBoil,
      isPlateau: true,
    },
    {
      id: 4,
      code: 'V',
      label: 'Gaz Isınması',
      stateLabel: 'Gaz (Su Buharı)',
      tempBehavior: 'Artar (100 °C → 120 °C)',
      energyBehavior: 'Kinetik enerji artar',
      formula: 'Q = m · c_buhar · ΔT',
      particleNote: 'Buhar tanecikleri serbestçe ve hızla hareket eder.',
      energyKj: qGas,
      isPlateau: false,
    },
  ];

  const coolingStages: StageInfo[] = [
    {
      id: 0,
      code: 'I',
      label: 'Gaz Soğuması',
      stateLabel: 'Gaz (Su Buharı)',
      tempBehavior: 'Azalır (120 °C → 100 °C)',
      energyBehavior: 'Kinetik enerji azalır',
      formula: 'Q = m · c_buhar · ΔT',
      particleNote: 'Buhar tanecikleri dışarı ısı vererek yavaşlar.',
      energyKj: qGas,
      isPlateau: false,
    },
    {
      id: 1,
      code: 'II',
      label: 'Yoğuşma Bölgesi',
      stateLabel: 'Gaz + Sıvı',
      tempBehavior: 'Sabit Kalır (100 °C)',
      energyBehavior: 'Dışarı ısı verilir (hal değişimi)',
      formula: 'Q = m · L_yoğuşma',
      particleNote: 'Sıcaklık sabitken buhar yoğunlaşarak sıvı suya döner.',
      energyKj: qBoil,
      isPlateau: true,
    },
    {
      id: 2,
      code: 'III',
      label: 'Sıvı Soğuması',
      stateLabel: 'Sıvı (Su)',
      tempBehavior: 'Azalır (100 °C → 0 °C)',
      energyBehavior: 'Kinetik enerji azalır',
      formula: 'Q = m · c_su · ΔT',
      particleNote: 'Su taneciklerinin ortalama hareket hızı düşer.',
      energyKj: qLiquid,
      isPlateau: false,
    },
    {
      id: 3,
      code: 'IV',
      label: 'Donma Bölgesi',
      stateLabel: 'Sıvı + Katı',
      tempBehavior: 'Sabit Kalır (0 °C)',
      energyBehavior: 'Dışarı ısı verilir (hal değişimi)',
      formula: 'Q = m · L_donma',
      particleNote: 'Sıvı tanecikleri düzenli katı kristal yapıya geçer.',
      energyKj: qMelt,
      isPlateau: true,
    },
    {
      id: 4,
      code: 'V',
      label: 'Katı Soğuması',
      stateLabel: 'Katı (Buz)',
      tempBehavior: 'Azalır (0 °C → -20 °C)',
      energyBehavior: 'Kinetik enerji azalır',
      formula: 'Q = m · c_buz · ΔT',
      particleNote: 'Buz tanecikleri daha yavaş titreşmeye başlar.',
      energyKj: qSolid,
      isPlateau: false,
    },
  ];

  const stages = curveMode === 'heating' ? heatingStages : coolingStages;
  const activeStage = stages[activeStageIdx] ?? stages[0];

  // SVG polyline points (pedagogical balanced x spacing so both plateaus are clearly readable)
  const heatingPoints: [number, number][] = [
    [60, 232], // start -20°C
    [130, 198], // 0°C start melt
    [255, 198], // 0°C end melt
    [355, 76], // 100°C start boil
    [555, 76], // 100°C end boil
    [625, 42], // 120°C end
  ];

  const coolingPoints: [number, number][] = [
    [60, 42], // start 120°C
    [130, 76], // 100°C start condense
    [330, 76], // 100°C end condense
    [430, 198], // 0°C start freeze
    [555, 198], // 0°C end freeze
    [625, 232], // -20°C end
  ];

  const pts = curveMode === 'heating' ? heatingPoints : coolingPoints;
  const polylineStr = pts.map(([x, y]) => `${x},${y}`).join(' ');
  const activeStart = pts[activeStageIdx];
  const activeEnd = pts[activeStageIdx + 1];

  const selectedTransition =
    PHASE_TRANSITIONS.find((t) => t.id === selectedTransitionId) ?? PHASE_TRANSITIONS[0];

  const calcSub =
    LATENT_SUBSTANCES.find((s) => s.id === calcSubId) ?? LATENT_SUBSTANCES[0];
  const calcL = calcProcess === 'melt' ? calcSub.lMelt : calcSub.lBoil;
  const calcEnergyJ = massG * calcL;
  const calcEnergyKj = calcEnergyJ / 1000;

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = PHASE_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = PHASE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = PHASE_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Hal Değişimleri ve Hal Değişim Isısı</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Laboratuvar
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Hal Değişimleri ve Hal Değişim Isısı
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Isınma ve soğuma eğrilerinde sıcaklığın neden sabit kaldığını canlı grafikte
            incele; erime, donma, buharlaşma ve yoğuşma ısılarını Q = m · L bağıntısıyla
            hesaplayarak pekiştir.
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

      <MatterUnitNav active="phase-changes" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Hal Değişim Bağıntısı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            Q = m · L
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Su (Lₑ / Lᵦ)</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            334 / 2257 J/g
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Interactive Heating/Cooling Curve Lab */}
      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Etkileşimli Isınma ve Soğuma Eğrisi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Grafikteki bölgelere tıklayarak suyun her aşamadaki sıcaklık, tanecik ve ısı
              enerjisi değişimini incele.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 self-start dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setCurveMode('heating')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                curveMode === 'heating'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              Isınma Eğrisi
            </button>
            <button
              type="button"
              onClick={() => setCurveMode('cooling')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                curveMode === 'cooling'
                  ? 'bg-[#0F2D59] text-white'
                  : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              Soğuma Eğrisi
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Mass slider */}
          <div className="mb-5 flex flex-col gap-2 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950">
            <div className="flex-1 sm:max-w-sm">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="phase-mass-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                  Su Kütlesi (m)
                </label>
                <span className="font-mono font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {massG} g
                </span>
              </div>
              <input
                id="phase-mass-slider"
                type="range"
                min={50}
                max={500}
                step={50}
                value={massG}
                onChange={(e) => setMassG(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              Toplam enerji (-20 °C ↔ 120 °C):{' '}
              <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {totalQ.toFixed(1).replace('.', ',')} kJ
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* SVG Graph */}
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
              <svg
                viewBox="0 0 680 280"
                className="h-auto w-full min-w-[460px]"
                role="img"
                aria-label={
                  curveMode === 'heating'
                    ? 'Suyun ısınma eğrisi grafiği'
                    : 'Suyun soğuma eğrisi grafiği'
                }
              >
                {/* Horizontal guide lines */}
                <line x1="60" y1="76" x2="640" y2="76" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />
                <line x1="60" y1="198" x2="640" y2="198" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1" />

                {/* Axes */}
                <line x1="60" y1="24" x2="60" y2="245" stroke="#334155" strokeWidth="1.5" />
                <line x1="60" y1="245" x2="650" y2="245" stroke="#334155" strokeWidth="1.5" />

                {/* Y labels */}
                <text x="52" y="46" textAnchor="end" fontSize="11" fill="#475569" fontFamily="monospace">
                  120 °C
                </text>
                <text x="52" y="80" textAnchor="end" fontSize="11" fill="#0F172A" fontWeight="600" fontFamily="monospace">
                  100 °C
                </text>
                <text x="52" y="202" textAnchor="end" fontSize="11" fill="#0F172A" fontWeight="600" fontFamily="monospace">
                  0 °C
                </text>
                <text x="52" y="236" textAnchor="end" fontSize="11" fill="#475569" fontFamily="monospace">
                  -20 °C
                </text>

                {/* X label */}
                <text x="355" y="268" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="600">
                  {curveMode === 'heating' ? 'Alınan Isı / Zaman →' : 'Verilen Isı / Zaman →'}
                </text>

                {/* Main curve */}
                <polyline
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylineStr}
                />

                {/* Active highlighted segment */}
                <line
                  x1={activeStart[0]}
                  y1={activeStart[1]}
                  x2={activeEnd[0]}
                  y2={activeEnd[1]}
                  stroke={curveMode === 'heating' ? '#047857' : '#0F2D59'}
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Clickable stage hit segments & Roman numeral labels */}
                {stages.map((st, idx) => {
                  const p1 = pts[idx];
                  const p2 = pts[idx + 1];
                  const mx = (p1[0] + p2[0]) / 2;
                  const my = (p1[1] + p2[1]) / 2;
                  const isActive = idx === activeStageIdx;
                  const labelY = st.isPlateau ? my - 16 : my - 14;

                  return (
                    <g
                      key={st.id}
                      onClick={() => setActiveStageIdx(idx)}
                      className="cursor-pointer"
                    >
                      <line
                        x1={p1[0]}
                        y1={p1[1]}
                        x2={p2[0]}
                        y2={p2[1]}
                        stroke="transparent"
                        strokeWidth="22"
                      />
                      <circle
                        cx={mx}
                        cy={my}
                        r={isActive ? 11 : 9}
                        fill={
                          isActive
                            ? curveMode === 'heating'
                              ? '#047857'
                              : '#0F2D59'
                            : '#FFFFFF'
                        }
                        stroke={
                          isActive
                            ? curveMode === 'heating'
                              ? '#065F46'
                              : '#0F2D59'
                            : '#64748B'
                        }
                        strokeWidth="2"
                      />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill={isActive ? '#FFFFFF' : '#334155'}
                      >
                        {st.code}
                      </text>
                      {st.isPlateau && (
                        <text
                          x={mx}
                          y={labelY - 4}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="#475569"
                        >
                          {curveMode === 'heating'
                            ? idx === 1
                              ? 'Erime'
                              : 'Kaynama'
                            : idx === 1
                              ? 'Yoğuşma'
                              : 'Donma'}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Stage selector buttons below SVG */}
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {stages.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      idx === activeStageIdx
                        ? curveMode === 'heating'
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {st.code}. {st.label.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Stage Inspector Panel */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    Bölge {activeStage.code}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                      activeStage.isPlateau
                        ? 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/35 dark:text-amber-300 dark:border-amber-800/70'
                        : 'bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-800'
                    }`}
                  >
                    {activeStage.isPlateau ? 'Hal Değişimi (Sıcaklık Sabit)' : 'Sıcaklık Değişir'}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  {activeStage.label}
                </h3>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Fiziksel Hal</dt>
                    <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeStage.stateLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Sıcaklık</dt>
                    <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeStage.tempBehavior}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Enerji Yorumu</dt>
                    <dd className="font-semibold text-slate-900 text-right dark:text-slate-100">
                      {activeStage.energyBehavior}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800">
                    <dt className="text-slate-500 dark:text-slate-400">Bağıntı</dt>
                    <dd className="font-mono font-semibold text-emerald-800 dark:text-emerald-300">
                      {activeStage.formula}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-slate-500 dark:text-slate-400">
                      {curveMode === 'heating' ? 'Alınan Isı' : 'Verilen Isı'} ({massG} g)
                    </dt>
                    <dd className="font-mono text-sm font-bold text-[#0F2D59] tabular-nums dark:text-amber-400">
                      {activeStage.energyKj.toFixed(1).replace('.', ',')} kJ
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-4 rounded-lg border border-emerald-100 bg-emerald-50/60 p-3 text-xs leading-relaxed text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-100">
                <strong>Tanecik Görünümü: </strong>
                {activeStage.particleNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 Phase Transitions + Heat Calculator */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. Hal Değişimleri: Isı Alan ve Isı Veren Olaylar
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Bir olaya tıklayarak tanecik değişimini ve günlük yaşam örneğini gör.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {PHASE_TRANSITIONS.map((t) => {
              const active = t.id === selectedTransitionId;
              const isEndo = t.type === 'endothermic';
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTransitionId(t.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? isEndo
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/35'
                        : 'border-sky-600 bg-sky-50'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {t.name}
                    </span>
                    {isEndo ? (
                      <Flame className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    ) : (
                      <Snowflake className="h-3.5 w-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-400">{t.fromTo}</p>
                  <p
                    className={`mt-1.5 text-[11px] font-semibold ${
                      isEndo ? 'text-amber-800 dark:text-amber-300' : 'text-sky-800'
                    }`}
                  >
                    {isEndo ? 'Isı Alır' : 'Isı Verir'}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              {selectedTransition.name} ({selectedTransition.fromTo})
            </p>
            <p className="mt-1.5">
              <strong>Tanecik Değişimi: </strong>
              {selectedTransition.particleChange}
            </p>
            <p className="mt-1">
              <strong>Günlük Örnek: </strong>
              {selectedTransition.example}
            </p>
          </div>
        </div>

        {/* Q = m · L Calculator */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Hal Değişim Isısı Hesaplayıcı
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Hal değişim sıcaklığındaki maddenin tamamen hal değiştirmesi için gereken ısıyı
            hesapla.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label htmlFor="calc-sub" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Madde Seç
              </label>
              <select
                id="calc-sub"
                value={calcSubId}
                onChange={(e) => setCalcSubId(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {LATENT_SUBSTANCES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (Lₑ: {s.lMelt} · Lᵦ: {s.lBoil} J/g)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCalcProcess('melt')}
                className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                  calcProcess === 'melt'
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Erime / Donma ({calcSub.meltC} °C)
              </button>
              <button
                type="button"
                onClick={() => setCalcProcess('boil')}
                className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                  calcProcess === 'boil'
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                Buharlaşma / Yoğuşma ({calcSub.boilC} °C)
              </button>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
              <p className="font-mono text-xs text-emerald-900 dark:text-emerald-200">
                Q = m · L = {massG} g × {calcL} J/g
              </p>
              <p className="mt-2 font-mono text-2xl font-extrabold text-emerald-950 tabular-nums dark:text-emerald-100">
                {calcEnergyKj.toFixed(1).replace('.', ',')} kJ
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-emerald-800 tabular-nums dark:text-emerald-300">
                ({calcEnergyJ.toLocaleString('tr-TR')} Joule)
              </p>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Kütle üst bölümdeki kaydırıcıdan ({massG} g) alınır. Erime ve donma ısıları
              birbirine eşittir (Lₑ = L_d); aynı şekilde buharlaşma ve yoğuşma ısıları da
              eşittir (Lᵦ = L_y).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Reference Table & Everyday Life */}
      <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[400px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-400">Madde</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">tₑ (°C)</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">tₖ (°C)</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Lₑ (J/g)</th>
                <th className="px-3 py-3 font-semibold text-slate-600 dark:text-slate-400">Lᵦ (J/g)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LATENT_SUBSTANCES.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{s.name}</td>
                  <td className="px-3 py-2.5 font-mono text-slate-700 tabular-nums dark:text-slate-300">{s.meltC}</td>
                  <td className="px-3 py-2.5 font-mono text-slate-700 tabular-nums dark:text-slate-300">{s.boilC}</td>
                  <td className="px-3 py-2.5 font-mono font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
                    {s.lMelt}
                  </td>
                  <td className="px-3 py-2.5 font-mono font-semibold text-[#0F2D59] tabular-nums dark:text-amber-400">
                    {s.lBoil}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
          {EVERYDAY_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">{ex.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{ex.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Quick Drills */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Hal Değişimi Alıştırması
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Sıcaklık sabitliği, ısı yönü ve ayırt edici özellik kurallarını pekiştir.
            </p>
          </div>
          {drillAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {drillCorrect}/{PHASE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PHASE_DRILLS.map((item) => {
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
                        className={`min-h-[36px] rounded-md border px-1.5 py-1 text-[11px] font-semibold leading-tight transition-colors disabled:cursor-default ${cls}`}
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
                      <strong>{isCorrect ? 'Doğru: ' : 'Açıklama: '}</strong>
                      {item.explanation}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Hal Değişimleri ve Hal Değişim Isısı Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve çözümünü anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{PHASE_QUIZ.length} yanıtlandı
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
          {PHASE_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'specific-heat' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Öz Isı
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'simple-machines-overview' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Basit Makinelerin Avantajları
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
