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

interface PhysicalChemicalChangesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type ChangeType = 'physical' | 'chemical';

const CONFUSED_PAIRS: {
  topic: string;
  physical: string;
  chemical: string;
}[] = [
  {
    topic: 'Mum',
    physical: 'Mumun erimesi (hâl değişimi, ısı alınca sıvılaşır)',
    chemical: 'Mumun fitilinin yanması (yeni gaz ve ısı oluşur)',
  },
  {
    topic: 'Şeker',
    physical: 'Şekerin suda çözünmesi (tanecikler ayrılır, kimlik korunur)',
    chemical: 'Şekerin ısıtılarak karamelize olması / yanması',
  },
  {
    topic: 'Süt',
    physical: 'Sütten tereyağı elde edilmesi (çalkalama / ayrıştırma)',
    chemical: 'Sütten yoğurt veya peynir yapılması (mayalanma)',
  },
  {
    topic: 'Demir',
    physical: 'Demirin eğilmesi veya toz hâline getirilmesi',
    chemical: 'Demirin nemli ortamda paslanması (oksitlenme)',
  },
  {
    topic: 'Kâğıt & Odun',
    physical: 'Kâğıdın yırtılması, odunun talaş olması',
    chemical: 'Kâğıdın veya odunun yanarak kül ve dumana dönüşmesi',
  },
  {
    topic: 'Su',
    physical: 'Suyun donması, buharlaşması ve kaynaması',
    chemical: 'Suyun elektrolizle hidrojen ve oksijen gazlarına ayrılması',
  },
];

interface ClassifyItem {
  id: string;
  event: string;
  type: ChangeType;
  explanation: string;
}

const CLASSIFY_DRILLS: ClassifyItem[] = [
  {
    id: 'pc-1',
    event: 'Buzun eriyerek suya dönüşmesi',
    type: 'physical',
    explanation: 'Hâl değişimidir; su moleküllerinin kimyasal yapısı değişmez.',
  },
  {
    id: 'pc-2',
    event: 'Ekmeğin küflenmesi',
    type: 'chemical',
    explanation: 'Küf mantarlarının faaliyetiyle renk, koku ve madde yapısı değişir.',
  },
  {
    id: 'pc-3',
    event: 'Tuzun suda çözünmesi',
    type: 'physical',
    explanation: 'Buharlaştırma ile tuz geri elde edilebilir; yeni madde oluşmaz.',
  },
  {
    id: 'pc-4',
    event: 'Gümüş kaşığın zamanla kararması',
    type: 'chemical',
    explanation: 'Gümüşün havadaki maddelerle tepkimeye girerek yeni bileşik oluşturmasıdır.',
  },
  {
    id: 'pc-5',
    event: 'Cam bardağın kırılması',
    type: 'physical',
    explanation: 'Yalnızca şekil ve boyut değişir; camın iç yapısı aynıdır.',
  },
  {
    id: 'pc-6',
    event: 'Limon suyuna karbonat eklenince köpürmesi',
    type: 'chemical',
    explanation: 'Asit–baz tepkimesi sonucu yeni gaz (CO₂) çıkışı gerçekleşir.',
  },
  {
    id: 'pc-7',
    event: 'Gökkuşağının oluşumu',
    type: 'physical',
    explanation: 'Işığın yağmur damlalarında kırılması ve renklerine ayrılmasıdır.',
  },
  {
    id: 'pc-8',
    event: 'Kesilen elmanın bir süre sonra kararması',
    type: 'chemical',
    explanation: 'Oksijenle tepkime (oksitlenme) sonucu renk ve yapı değişir.',
  },
  {
    id: 'pc-9',
    event: 'Bakır telin bükülüp şekil verilmesi',
    type: 'physical',
    explanation: 'Dış görünüş değişir, bakırın kimyasal kimliği korunur.',
  },
  {
    id: 'pc-10',
    event: 'Hamurun mayalanarak kabarması',
    type: 'chemical',
    explanation: 'Mayalanma sırasında gaz çıkışı olur ve maddenin yapısı değişir.',
  },
];

interface ChangeQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const CHANGE_QUIZ: ChangeQuizQ[] = [
  {
    id: 'pcq-1',
    stem: 'Aşağıdaki olaylardan hangisi gerçekleşirken maddenin tanecik yapısı ve kimyasal kimliği değişmez?',
    options: [
      'Demirin nemli havada paslanması',
      'Sütten yoğurt yapılması',
      'İyotun alkolde çözünmesi',
      'Odunun sobada yanması',
    ],
    correctIndex: 2,
    explanation:
      'Çözünme olayları fiziksel değişimdir; maddenin yalnızca tanecikler arası düzeni değişir, iç yapısı korunur.',
  },
  {
    id: 'pcq-2',
    stem: 'Bir deneyde şeffaf iki sıvı karıştırıldığında kapta sarı renkli katı bir çökelti oluşuyor ve kabın sıcaklığı artıyor. Bu olayla ilgili aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Fiziksel değişim gerçekleşmiştir.',
      'Kimyasal değişim gerçekleşmiştir.',
      'Yalnızca hâl değişimi olmuştur.',
      'Maddenin sadece şekli değişmiştir.',
    ],
    correctIndex: 1,
    explanation:
      'Çökelti oluşumu, renk değişimi ve ısı açığa çıkması kimyasal değişimin en güçlü göstergeleridir.',
  },
  {
    id: 'pcq-3',
    stem: 'Mumun yanması sırasında fitil çevresindeki katı mum sıvı hâle geçerken, alev kısmında karbondioksit ve su buharı oluşur. Bu olayların türleri aşağıdakilerden hangisinde doğru verilmiştir?',
    options: [
      'İkisi de fiziksel değişimdir.',
      'İkisi de kimyasal değişimdir.',
      'Erime fiziksel, yanma kimyasal değişimdir.',
      'Erime kimyasal, yanma fiziksel değişimdir.',
    ],
    correctIndex: 2,
    explanation:
      'Mumun erimesi bir hâl değişimi olduğundan fiziksel, alevde yanıp yeni gazlar oluşturması ise kimyasal değişimdir.',
  },
  {
    id: 'pcq-4',
    stem: 'Aşağıdaki günlük hayat örneklerinden hangisi diğer üçünden farklı türde bir değişimdir?',
    options: [
      'Hamurun yoğurulup şekil verilmesi',
      'Domatesin rendelenmesi',
      'Naftalinin süblimleşmesi',
      'Elmanın çürümesi',
    ],
    correctIndex: 3,
    explanation:
      'Yoğurma, rendeleme ve süblimleşme fiziksel değişimdir; çürüme ise maddenin yapısını bozan kimyasal bir değişimdir.',
  },
  {
    id: 'pcq-5',
    stem: 'Kimyasal değişimle ilgili aşağıdaki yargılardan hangisi yanlıştır?',
    options: [
      'Atomlar arasındaki eski bağlar kırılıp yeni bağlar oluşabilir.',
      'Değişim sonucunda yeni özelliklere sahip maddeler meydana gelir.',
      'Maddenin yalnızca dış görünüşü ve boyutu değişir.',
      'Gaz çıkışı, renk değişimi ve koku oluşumu görülebilir.',
    ],
    correctIndex: 2,
    explanation:
      'Yalnızca dış görünüş ve boyutun değişmesi fiziksel değişimin tanımıdır; kimyasal değişimde maddenin iç yapısı değişir.',
  },
  {
    id: 'pcq-6',
    stem: 'Bir kapta bulunan suya elektrik akımı verildiğinde (elektroliz) su molekülleri hidrojen ve oksijen gazlarına ayrışıyor. Bu olay hakkında hangisi doğrudur?',
    options: [
      'Suyun kaynaması gibi fiziksel bir olaydır.',
      'Yeni gaz maddeler oluştuğu için kimyasal değişimdir.',
      'Gözle görünür gaz çıkışı olduğu hâlde molekül yapısı korunmuştur.',
      'Oluşan gazlar suyla tamamen aynı özelliktedir.',
    ],
    correctIndex: 1,
    explanation:
      'Elektrolizde suyun kimyasal bağları kopar ve farklı özellikte yeni maddeler (H₂ ve O₂) oluşur; bu nedenle kimyasal değişimdir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function ParticleDiagram({ mode }: { mode: ChangeType }) {
  if (mode === 'physical') {
    return (
      <svg
        viewBox="0 0 360 120"
        className="h-28 w-full max-w-md"
        role="img"
        aria-label="Fiziksel değişim tanecik modeli: Moleküllerin iç yapısı aynı kalır, sadece aralarındaki mesafe artar."
      >
        {/* Before */}
        <rect x="8" y="12" width="132" height="96" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="74" y="29" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
          Başlangıç (Katı)
        </text>
        {[
          [48, 56],
          [78, 56],
          [108, 56],
          [48, 82],
          [78, 82],
          [108, 82],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx - 5} cy={cy} r="6.5" fill="#1D4ED8" />
            <circle cx={cx + 5} cy={cy} r="4.5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
          </g>
        ))}

        {/* Arrow */}
        <line x1="154" y1="60" x2="202" y2="60" stroke="#0F2D59" strokeWidth="2.5" />
        <polygon points="200,54 212,60 200,66" fill="#0F2D59" />
        <text x="182" y="50" textAnchor="middle" className="fill-[#0F2D59] text-[9px] font-semibold">
          Isı / Etki
        </text>

        {/* After */}
        <rect x="220" y="12" width="132" height="96" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="286" y="29" textAnchor="middle" className="fill-blue-900 text-[10px] font-semibold">
          Sonuç (Aynı Molekül)
        </text>
        {[
          [246, 52],
          [294, 48],
          [328, 66],
          [256, 86],
          [292, 84],
          [326, 94],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx - 5} cy={cy} r="6.5" fill="#1D4ED8" />
            <circle cx={cx + 5} cy={cy} r="4.5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 120"
      className="h-28 w-full max-w-md"
      role="img"
      aria-label="Kimyasal değişim tanecik modeli: Bağlar kırılır ve farklı özellikte yeni moleküller oluşur."
    >
      {/* Before */}
      <rect x="8" y="12" width="132" height="96" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="74" y="29" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">
        Giren Maddeler
      </text>
      {/* Blue pair */}
      <circle cx="44" cy="60" r="7.5" fill="#1D4ED8" />
      <circle cx="59" cy="60" r="7.5" fill="#1D4ED8" />
      <text x="76" y="64" textAnchor="middle" className="fill-slate-500 text-xs font-bold">
        +
      </text>
      {/* Amber pair */}
      <circle cx="96" cy="60" r="7.5" fill="#D97706" />
      <circle cx="111" cy="60" r="7.5" fill="#D97706" />
      <text x="74" y="92" textAnchor="middle" className="fill-slate-500 text-[9px]">
        Mavi-Mavi ve Turuncu-Turuncu
      </text>

      {/* Arrow */}
      <line x1="154" y1="60" x2="202" y2="60" stroke="#047857" strokeWidth="2.5" />
      <polygon points="200,54 212,60 200,66" fill="#047857" />
      <text x="182" y="50" textAnchor="middle" className="fill-emerald-800 text-[9px] font-semibold">
        Tepkime
      </text>

      {/* After */}
      <rect x="220" y="12" width="132" height="96" rx="10" fill="#ECFDF5" stroke="#6EE7B7" />
      <text x="286" y="29" textAnchor="middle" className="fill-emerald-900 text-[10px] font-semibold">
        Yeni Ürünler
      </text>
      {/* Mixed pairs */}
      <circle cx="256" cy="60" r="7.5" fill="#1D4ED8" />
      <circle cx="271" cy="60" r="7.5" fill="#D97706" />
      <circle cx="304" cy="60" r="7.5" fill="#1D4ED8" />
      <circle cx="319" cy="60" r="7.5" fill="#D97706" />
      <text x="286" y="92" textAnchor="middle" className="fill-emerald-800 text-[9px]">
        Yeni bağlar kuruldu (Kimlik değişti)
      </text>
    </svg>
  );
}

export default function PhysicalChemicalChangesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: PhysicalChemicalChangesPageProps) {
  const [modelMode, setModelMode] = useState<ChangeType>('physical');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, ChangeType>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = CLASSIFY_DRILLS.filter(
    (d) => drillAnswers[d.id] === d.type
  ).length;

  const quizAnswered = CHANGE_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = CHANGE_QUIZ.filter(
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
        <span className="text-slate-900 dark:text-slate-100">Fiziksel ve Kimyasal Değişimler</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Fiziksel ve Kimyasal Değişimler
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Tanecik modelleri üzerinden fiziksel ve kimyasal değişim farkını incele;
            sık karıştırılan örnek ikililerini karşılaştır ve 10 olaylık sınıflandırma
            alıştırmasıyla kendini dene.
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

      <MatterUnitNav active="physical-chemical-changes" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Temel Ölçüt</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            İç Yapı / Kimlik
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Sınıflandırma</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            10 olay alıştırması
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: Particle Model Switcher */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Tanecik Modeliyle Karşılaştırma
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Değişim türünü seçerek moleküllerde ve bağ yapısında neyin değiştiğini gör.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Değişim türü"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={modelMode === 'physical'}
              onClick={() => setModelMode('physical')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                modelMode === 'physical'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Fiziksel Değişim
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modelMode === 'chemical'}
              onClick={() => setModelMode('chemical')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                modelMode === 'chemical'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Kimyasal Değişim
            </button>
          </div>
        </div>

        <div
          className={`mt-5 grid grid-cols-1 gap-6 rounded-xl border p-5 sm:p-6 lg:grid-cols-12 lg:items-center ${
            modelMode === 'physical'
              ? 'border-blue-200 bg-blue-50/40 dark:border-blue-800/70'
              : 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-800/70'
          }`}
        >
          <div className="flex justify-center rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <ParticleDiagram mode={modelMode} />
          </div>

          <div className="space-y-3 lg:col-span-6">
            <h3
              className={`font-display text-xl font-bold ${
                modelMode === 'physical' ? 'text-blue-950 dark:text-blue-100' : 'text-emerald-950 dark:text-emerald-100'
              }`}
            >
              {modelMode === 'physical'
                ? 'Fiziksel Değişim: Kimlik Korunur'
                : 'Kimyasal Değişim: Yeni Madde Oluşur'}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {modelMode === 'physical' ? (
                <>
                  <li>• Maddenin yalnızca dış görünüşü, boyutu, şekli veya hâli değişir.</li>
                  <li>• Molekül yapısı (kimliği) değişmez, yeni bir madde oluşmaz.</li>
                  <li>• Genellikle fiziksel yöntemlerle geri döndürülebilir.</li>
                  <li>• İpuçları: Erime, donma, buharlaşma, kesme, yırtma, çözünme.</li>
                </>
              ) : (
                <>
                  <li>• Maddenin iç yapısı ve taneciklerin bağ düzeni tamamen değişir.</li>
                  <li>• Eski özelliklerini kaybeden yeni maddeler meydana gelir.</li>
                  <li>• Genellikle eski hâline kolayca döndürülemez.</li>
                  <li>• İpuçları: Gaz çıkışı, çökelti, renk/koku değişimi, ısı ve ışık.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 2: Frequently Confused Pairs */}
      <section className="mt-12">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            2. LGS’de Sık Karıştırılan İkililer
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Aynı maddenin geçirdiği fiziksel ve kimyasal değişimleri yan yana kıyasla.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CONFUSED_PAIRS.map((item) => (
            <div
              key={item.topic}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {item.topic}
              </p>
              <div className="mt-3 space-y-2">
                <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-2.5 text-xs text-blue-950 dark:text-blue-100">
                  <strong className="font-semibold text-blue-800 dark:text-blue-300">Fiziksel: </strong>
                  {item.physical}
                </div>
                <div className="rounded-lg border border-emerald-100 bg-emerald-50/70 p-2.5 text-xs text-emerald-950 dark:text-emerald-100">
                  <strong className="font-semibold text-emerald-800 dark:text-emerald-300">Kimyasal: </strong>
                  {item.chemical}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Classification Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Hızlı Sınıflandırma: Fiziksel mi, Kimyasal mı?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Günlük hayattan verilen 10 olayı doğru başlıkla eşleştir.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {drillAnswered > 0 && (
              <>
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {drillCorrect}/{CLASSIFY_DRILLS.length} doğru
                </span>
                <button
                  type="button"
                  onClick={() => setDrillAnswers({})}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 dark:text-emerald-300"
                >
                  Sıfırla
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {CLASSIFY_DRILLS.map((item) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.type;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.event}</p>
                  <div className="flex shrink-0 gap-1.5">
                    {(['physical', 'chemical'] as const).map((choice) => {
                      const selected = chosen === choice;
                      const correctOpt = choice === item.type;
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
                          key={choice}
                          type="button"
                          disabled={answered}
                          onClick={() =>
                            setDrillAnswers((prev) => ({
                              ...prev,
                              [item.id]: choice,
                            }))
                          }
                          className={`h-8 rounded-md border px-3 text-xs font-semibold transition-colors disabled:cursor-default ${cls}`}
                        >
                          {choice === 'physical' ? 'Fiziksel' : 'Kimyasal'}
                        </button>
                      );
                    })}
                  </div>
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

      {/* SECTION 4: Quiz */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              4. Fiziksel ve Kimyasal Değişimler Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{CHANGE_QUIZ.length} yanıtlandı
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
          {CHANGE_QUIZ.map((question, qIdx) => {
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
          onClick={() => onNavigate({ name: 'element-properties' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Elementlerin Özellikleri
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'chemical-reactions' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Kimyasal Tepkimeler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
