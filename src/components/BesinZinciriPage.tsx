import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Leaf,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface BesinZinciriPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/besin_zinciri_hero_1797844395714.jpg';

type RoleTab = 'uretici' | 'tuketici' | 'ayristirici';

const ROLE_INFO: Record<
  RoleTab,
  {
    label: string;
    subtitle: string;
    cards: { title: string; meta: string; text: string }[];
    tip: string;
  }
> = {
  uretici: {
    label: 'Üreticiler',
    subtitle: 'Kendi besinini fotosentez yoluyla üreten ve her besin zincirinin ilk basamağında yer alan canlılardır.',
    cards: [
      {
        title: 'Güneş Enerjisini Dönüştürür',
        meta: 'Fotosentez · Başlangıç Basamağı',
        text: 'Işık enerjisini kimyasal bağ enerjisine (besin) çevirerek ekosistemin temel enerji kaynağını oluştururlar.',
      },
      {
        title: 'Başlıca Örnekler',
        meta: 'Kara ve Su Ekosistemleri',
        text: 'Yeşil bitkiler, ağaçlar, otlar, su yosunları (algler), fitoplanktonlar ve siyanobakteriler üreticidir.',
      },
      {
        title: 'Temel İlke',
        meta: 'Biyokütle ve Sayı',
        text: 'Besin piramidinin en geniş tabanında bulunurlar; en yüksek toplam enerji ve biyokütleye sahiptirler.',
      },
    ],
    tip: 'Tüm besin zincirleri istisnasız bir üretici canlıyla (ör. ot, buğday, su yosunu) başlar; ok yönü yenenden yiyene doğru çizilir.',
  },
  tuketici: {
    label: 'Tüketiciler',
    subtitle: 'Kendi besinini üretemeyen ve enerji ihtiyacını diğer canlıları yiyerek karşılayan canlılardır.',
    cards: [
      {
        title: 'Otçullar (Herbivor)',
        meta: '1. Derece Tüketici',
        text: 'Doğrudan üreticilerle beslenirler. Örnek: çekirge, tavşan, koyun, inek, geyik ve keçi.',
      },
      {
        title: 'Etçiller (Karnivor)',
        meta: '2. ve 3. Derece Tüketici',
        text: 'Diğer hayvanlarla beslenirler. Örnek: kurbağa, yılan, aslan, şahin, kartal ve tilki.',
      },
      {
        title: 'Hepçiller (Omnivor)',
        meta: 'Çok Yönlü Beslenme',
        text: 'Hem bitkisel hem hayvansal besinlerle beslenirler. Örnek: insan, ayı, tavuk, karga ve fare.',
      },
    ],
    tip: 'Bir canlı birden fazla besin zincirinde farklı basamaklarda yer alabilir; bu zincirlerin kesişimiyle “besin ağı” oluşur.',
  },
  ayristirici: {
    label: 'Ayrıştırıcılar (Çürükçüller)',
    subtitle: 'Ölü canlı kalıntılarını ve atıkları parçalayarak toprağa mineral kazandıran geri dönüşüm kahramanlarıdır.',
    cards: [
      {
        title: 'Madde Döngüsünü Sağlar',
        meta: 'Her Basamakta Görevli',
        text: 'Üretici ve tüketici fark etmeksizin her basamaktaki atıkları ayrıştırarak inorganik maddeleri doğaya döndürürler.',
      },
      {
        title: 'Başlıca Örnekler',
        meta: 'Mantar ve Bakteriler',
        text: 'Şapkalı mantarlar, küf mantarları ve çürükçül bakteriler başlıca ayrıştırıcılardır.',
      },
      {
        title: 'Yok Olurlarsa Ne Olur?',
        meta: 'Ekosistem Dengesi',
        text: 'Atıklar birikir, toprağın mineral yapısı fakirleşir ve üreticiler beslenemediği için tüm yaşam zinciri çöker.',
      },
    ],
    tip: 'Ayrıştırıcılar besin piramidinin tek bir katında değil, tüm katların yanından geçen düşey bir sütunda gösterilir.',
  },
};

interface TrophicLevel {
  id: string;
  tier: number;
  label: string;
  role: string;
  organism: string;
  divisor: number;
  widthClass: string;
  barClass: string;
  biomass: string;
  accumulation: string;
  population: string;
  note: string;
}

const PYRAMID_LEVELS: TrophicLevel[] = [
  {
    id: 't4',
    tier: 4,
    label: 'Üçüncül Tüketici',
    role: 'Etçil · Zirve Yırtıcı',
    organism: 'Tilki / Şahin',
    divisor: 1000,
    widthClass: 'w-[40%]',
    barClass: 'bg-amber-600 text-white',
    biomass: 'En az',
    accumulation: 'En fazla (Zehir birikimi zirvede)',
    population: 'Genellikle en az',
    note: 'Her basamakta enerjinin %90’ı yaşamsal faaliyetler ve ısı olarak çevreye yayıldığı için zirveye üreticinin yalnızca binde biri (%0,1) ulaşır.',
  },
  {
    id: 't3',
    tier: 3,
    label: 'İkincil Tüketici',
    role: 'Etçil / Böcekçil',
    organism: 'Ötücü Kuş / Kurbağa',
    divisor: 100,
    widthClass: 'w-[58%]',
    barClass: 'bg-emerald-700 text-white',
    biomass: 'Düşük',
    accumulation: 'Yüksek',
    population: 'Az',
    note: 'Birincil tüketicide depolanan enerjinin sadece %10’u bu basamağa aktarılır; biyolojik birikim ise belirgin biçimde artar.',
  },
  {
    id: 't2',
    tier: 2,
    label: 'Birincil Tüketici',
    role: 'Otçul (Herbivor)',
    organism: 'Çekirge / Tavşan',
    divisor: 10,
    widthClass: 'w-[78%]',
    barClass: 'bg-emerald-600 text-white',
    biomass: 'Orta',
    accumulation: 'Düşük–Orta',
    population: 'Fazla',
    note: 'Üreticilerden aldığı enerjinin yaklaşık %90’ını hareket, büyüme ve ısı olarak harcar; kalan %10’u dokularında depolar.',
  },
  {
    id: 't1',
    tier: 1,
    label: 'Üretici',
    role: 'Fotosentez Yapanlar',
    organism: 'Çayır Otu / Yonca',
    divisor: 1,
    widthClass: 'w-full',
    barClass: 'bg-emerald-500 text-white',
    biomass: 'En fazla',
    accumulation: 'En az',
    population: 'En fazla',
    note: 'Güneş ışığını kullanarak ürettiği besin enerjisinin tamamı piramidin başlangıç enerjisidir (%100).',
  },
];

const ENERGY_STARTS = [10000, 50000, 100000] as const;

type ChainOrganism = 'ot' | 'cekirge' | 'kurbaga' | 'yilan' | 'sahin';
type ShiftMode = 'azalsa' | 'artsa';

const CHAIN_LIST: { id: ChainOrganism; label: string; role: string }[] = [
  { id: 'ot', label: 'Ot', role: 'Üretici' },
  { id: 'cekirge', label: 'Çekirge', role: '1. Tüketici' },
  { id: 'kurbaga', label: 'Kurbağa', role: '2. Tüketici' },
  { id: 'yilan', label: 'Yılan', role: '3. Tüketici' },
  { id: 'sahin', label: 'Şahin', role: '4. Tüketici' },
];

type ArrowDir = 'up' | 'down' | 'target';

function computeChainShift(
  target: ChainOrganism,
  mode: ShiftMode
): { shifts: Record<ChainOrganism, ArrowDir>; reason: string } {
  const order: ChainOrganism[] = ['ot', 'cekirge', 'kurbaga', 'yilan', 'sahin'];
  const idx = order.indexOf(target);
  const shifts: Record<ChainOrganism, ArrowDir> = {
    ot: 'up',
    cekirge: 'up',
    kurbaga: 'up',
    yilan: 'up',
    sahin: 'up',
  };
  const targetDir: ArrowDir = mode === 'artsa' ? 'up' : 'down';
  shifts[target] = 'target';

  // Right side (predators) moves in the same direction as target
  for (let i = idx + 1; i < order.length; i++) {
    shifts[order[i]] = targetDir;
  }
  // Left side (prey) alternates direction from target
  for (let i = idx - 1; i >= 0; i--) {
    const distance = idx - i;
    if (distance % 2 === 1) {
      shifts[order[i]] = mode === 'artsa' ? 'down' : 'up';
    } else {
      shifts[order[i]] = targetDir;
    }
  }

  const label = CHAIN_LIST[idx].label;
  const action = mode === 'artsa' ? 'artarsa' : 'azalırsa';
  const prevLabel = idx > 0 ? CHAIN_LIST[idx - 1].label : null;
  const nextLabel = idx < order.length - 1 ? CHAIN_LIST[idx + 1].label : null;

  const parts: string[] = [];
  if (prevLabel) {
    parts.push(
      mode === 'artsa'
        ? `${label} daha fazla ${prevLabel} tüketeceği için ${prevLabel} sayısı azalır`
        : `${label} azalınca daha az ${prevLabel} tüketileceğinden ${prevLabel} sayısı artar`
    );
  }
  if (nextLabel) {
    parts.push(
      mode === 'artsa'
        ? `${nextLabel} daha çok besin bulacağı için ${nextLabel} sayısı artar`
        : `${nextLabel} besin sıkıntısı yaşayacağı için ${nextLabel} sayısı azalır`
    );
  }

  return {
    shifts,
    reason: `${label} sayısı ${action}: ${parts.join('; ')}.`,
  };
}

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILL: DrillItem[] = [
  {
    id: 'bz-d1',
    clue: 'Üreticide 10.000 J enerji varsa 2. tüketici (3. basamak) canlısına kaç J enerji aktarılır?',
    options: ['1.000 J', '100 J', '10 J'],
    correctIndex: 1,
    explanation: 'Üretici: 10.000 J → 1. tüketici: 1.000 J → 2. tüketici: 100 J (%10 kuralı).',
  },
  {
    id: 'bz-d2',
    clue: 'Besin piramidinde tabandan tepeye doğru çıkıldıkça aşağıdakilerden hangisi ARTAR?',
    options: ['Aktarılan enerji', 'Biyokütle', 'Biyolojik birikim (zehirli madde)'],
    correctIndex: 2,
    explanation: 'Çözünmeyen zararlı maddeler üst basamaklara doğru vücutta birikerek artar.',
  },
  {
    id: 'bz-d3',
    clue: 'Ölü bitki ve hayvan atıklarını parçalayıp toprağa mineral kazandıran canlı grubu hangisidir?',
    options: ['Ayrıştırıcılar', 'Birincil tüketiciler', 'Üreticiler'],
    correctIndex: 0,
    explanation: 'Çürükçül mantar ve bakteriler tüm basamaklarda ayrıştırma görevi yapar.',
  },
  {
    id: 'bz-d4',
    clue: '“Ot → Tavşan → Tilki” zincirinde tilki sayısı aniden azalırsa tavşan sayısı ilk olarak nasıl değişir?',
    options: ['Artar', 'Azalır', 'Değişmez'],
    correctIndex: 0,
    explanation: 'Tilki azaldığında tavşanın üzerindeki av baskısı düşer; tavşan sayısı önce artar.',
  },
  {
    id: 'bz-d5',
    clue: 'Hem etle hem otla beslenen canlılara (ör. insan, ayı, karga) ne ad verilir?',
    options: ['Otçul', 'Etçil', 'Hepçil'],
    correctIndex: 2,
    explanation: 'Hem bitkisel hem hayvansal besin tüketen canlılar hepçil (omnivor) grubundadır.',
  },
  {
    id: 'bz-d6',
    clue: 'Aynı ekosistemde birden fazla besin zincirinin birbiriyle kesişerek oluşturduğu yapıya ne denir?',
    options: ['Biyolojik birikim', 'Besin ağı', 'Fotosentez'],
    correctIndex: 1,
    explanation: 'Bir canlının farklı zincirlerde yer almasıyla karmaşık bir besin ağı oluşur.',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: QuizItem[] = [
  {
    id: 'bz-q1',
    stem: '“Su yosunu → Küçük balık → Büyük balık → Kartal” besin zincirinde başlangıçtaki enerji kaynağı ve ilk basamak canlısı sırasıyla hangisidir?',
    options: [
      'Güneş — Su yosunu',
      'Rüzgâr — Küçük balık',
      'Toprak — Kartal',
      'Mantar — Büyük balık',
    ],
    correctIndex: 0,
    explanation: 'Ekosistemin temel enerji kaynağı Güneş’tir; zinciri ise fotosentez yapan üretici (su yosunu) başlatır.',
  },
  {
    id: 'bz-q2',
    stem: 'Bir besin piramidinde 1. basamaktan 4. basamağa doğru çıkıldıkça enerji miktarı 100.000 J’den kaça düşer?',
    options: ['10.000 J', '1.000 J', '100 J', '10 J'],
    correctIndex: 2,
    explanation: '1. basamak: 100.000 J → 2. basamak: 10.000 J → 3. basamak: 1.000 J → 4. basamak: 100 J.',
  },
  {
    id: 'bz-q3',
    stem: 'Bir gölde suya karışan tarım ilacı kalıntısının (DDT) en fazla hangi canlı grubunun dokularında birikmesi beklenir?',
    options: [
      'Su yosunlarında (üretici)',
      'Su pirelerinde (1. tüketici)',
      'Küçük balıklarda (2. tüketici)',
      'Balıkçıl kuşlarda (en üst tüketici)',
    ],
    correctIndex: 3,
    explanation: 'Biyolojik birikim piramidin en üst basamağındaki tüketicilerde en yüksek düzeye ulaşır.',
  },
  {
    id: 'bz-q4',
    stem: '“Buğday → Fare → Yılan → Atmaca” zincirinde yılanların sayısı bir hastalık nedeniyle hızla azalırsa aşağıdakilerden hangisi beklenir?',
    options: [
      'Fare sayısı artar, buğday azalır, atmaca sayısı azalır.',
      'Fare sayısı azalır, buğday artar, atmaca artar.',
      'Tüm canlıların sayısı aynı oranda artar.',
      'Sadece ayrıştırıcılar ortadan kalkar.',
    ],
    correctIndex: 0,
    explanation: 'Yılan azalınca avı olan fare çoğalır; fare çoğalınca buğday azalır; yılanla beslenen atmaca ise besin bulamadığı için azalır.',
  },
  {
    id: 'bz-q5',
    stem: 'Bir ekosistemden ayrıştırıcı canlılar (mantar ve çürükçül bakteriler) tamamen çıkarılırsa ilk olarak nasıl bir sorun yaşanır?',
    options: [
      'Üreticiler daha hızlı fotosentez yapar.',
      'Ölü atıklar birikir ve toprağa mineral dönüşü durur.',
      'Enerji aktarımı %10 yerine %100 olur.',
      'Biyolojik birikim sıfırlanır.',
    ],
    correctIndex: 1,
    explanation: 'Ayrıştırıcılar olmadığında madde döngüsü bozulur, atıklar ayrışmaz ve üreticiler mineral sıkıntısı çeker.',
  },
  {
    id: 'bz-q6',
    stem: 'Enerji piramidinde bir basamaktan bir üst basamağa geçerken enerjinin yaklaşık %90’ı neden aktarılmaz?',
    options: [
      'Tamamı zehirli maddeye dönüştüğü için',
      'Canlıların yaşamsal faaliyetlerinde kullanılıp ısı olarak çevreye yayıldığı için',
      'Güneş ışığı gece azaldığı için',
      'Üreticiler suyu ememediği için',
    ],
    correctIndex: 1,
    explanation: 'Her canlı aldığı enerjinin büyük bölümünü solunum, hareket ve ısı enerjisi olarak tüketir; yalnızca %10’unu aktarabilir.',
  },
  {
    id: 'bz-q7',
    stem: 'Aşağıdaki canlılardan hangisi besin piramidinde her basamaktaki canlılarla doğrudan ilişki içindedir?',
    options: ['Çekirge', 'Şahin', 'Çürükçül bakteri', 'Buğday'],
    correctIndex: 2,
    explanation: 'Ayrıştırıcılar (çürükçül bakteri ve mantarlar) tüm basamaklardaki atıkları parçalar.',
  },
  {
    id: 'bz-q8',
    stem: 'Bir ekosistemdeki canlı sayıları K: 25, L: 8.500, M: 180, N: 1.200 olarak verilmiştir. Bu canlılardan besin piramidi oluşturulursa piramidin tabanından tepesine doğru sıralama nasıl olur?',
    options: [
      'K → M → N → L',
      'L → N → M → K',
      'N → L → K → M',
      'M → K → L → N',
    ],
    correctIndex: 1,
    explanation: 'Genellikle tabandan tepeye doğru birey sayısı azalır: L (8.500) → N (1.200) → M (180) → K (25).',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function BesinZinciriPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: BesinZinciriPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [roleTab, setRoleTab] = useState<RoleTab>('uretici');
  const [startEnergy, setStartEnergy] = useState<number>(10000);
  const [selectedTierId, setSelectedTierId] = useState<string>('t1');
  const [selectedOrg, setSelectedOrg] = useState<ChainOrganism>('kurbaga');
  const [shiftMode, setShiftMode] = useState<ShiftMode>('azalsa');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-6');
  const activeRole = ROLE_INFO[roleTab];
  const activeLevel =
    PYRAMID_LEVELS.find((l) => l.id === selectedTierId) ?? PYRAMID_LEVELS[3];
  const chainResult = computeChainShift(selectedOrg, shiftMode);

  const formatNum = (val: number) =>
    new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 }).format(val);

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILL.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'fen-bilimleri', unitId: 'fen-6' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Fen Bilimleri · 6. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Fen Bilimleri</span>
                <span aria-hidden="true">·</span>
                <span>6. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 40 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Besin Zinciri ve Enerji Akışı
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Üreticilerden ayrıştırıcılara canlıların beslenme ilişkilerini, %10 enerji
                aktarımı kuralını gösteren etkileşimli ekoloji piramidini ve popülasyon
                değişimi simülatörünü deneyimleyerek konuyu kalıcı olarak öğren.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Ekoloji Piramidi · %10 Kuralı · Popülasyon Simülatörü · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('fen-6')}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            </div>
          </div>

          <div className="h-56 border-t border-slate-200 bg-emerald-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-emerald-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-emerald-50/70 p-8 text-center">
                <Leaf className="h-8 w-8 text-[#047857]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Besin Zinciri ve Enerji Akışı
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Üretici · Tüketici · Ayrıştırıcı
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Gün doğan çayır ekosisteminde otlar ve yonca, çekirge, ötücü kuş, tilki ve topraktaki ayrıştırıcı mantarları gösteren bilimsel kesit illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Producers, Consumers, Decomposers */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Beslenme İlişkileri</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Üreticiler, Tüketiciler ve Ayrıştırıcılar
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['uretici', 'tuketici', 'ayristirici'] as const).map((key) => {
            const active = roleTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setRoleTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {ROLE_INFO[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{activeRole.subtitle}</p>
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {activeRole.cards.map((card, i) => (
              <div key={card.title} className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs text-[#047857] tabular-nums">
                  {String(i + 1).padStart(2, '0')} · {card.meta}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong className="font-semibold text-emerald-900 dark:text-emerald-200">Sınav İpucu:</strong>{' '}
            {activeRole.tip}
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Ecological Pyramid */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">02. Etkileşimli Laboratuvar</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Ekoloji Piramidi ve %10 Enerji Kuralı
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            {ENERGY_STARTS.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setStartEnergy(val)}
                className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                  startEnergy === val
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {formatNum(val)} J
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Interactive Pyramid Visual */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              İncelemek istediğin basamağa tıkla; üst katlara her seferinde enerjinin{' '}
              <strong className="text-slate-800 dark:text-slate-200">%10’u</strong> aktarılır.
            </p>

            <div className="mt-6 flex items-stretch gap-3">
              <div className="flex flex-1 flex-col items-center gap-2.5">
                {PYRAMID_LEVELS.map((lvl) => {
                  const selected = lvl.id === activeLevel.id;
                  const energy = startEnergy / lvl.divisor;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setSelectedTierId(lvl.id)}
                      className={`${lvl.widthClass} flex min-h-[58px] flex-col items-center justify-center rounded-lg px-3 py-2 text-center transition-all ${lvl.barClass} ${
                        selected
                          ? 'ring-2 ring-slate-900 ring-offset-2'
                          : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                      <span className="text-xs font-bold leading-tight sm:text-sm">
                        {lvl.organism}
                      </span>
                      <span className="mt-0.5 font-mono text-[11px] font-medium opacity-95 tabular-nums">
                        {formatNum(energy)} J
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-emerald-300 bg-emerald-50/70 px-1 py-3 text-center dark:border-emerald-700/70">
                <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[11px] font-semibold tracking-wide text-emerald-900 dark:text-emerald-200">
                  Ayrıştırıcılar (Mantar · Bakteri)
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span>Yukarı çıkıldıkça enerji: <strong className="text-slate-900 dark:text-slate-100">Azalır (÷10)</strong></span>
              <span>Biyolojik birikim: <strong className="text-amber-700 dark:text-amber-400">Artar</strong></span>
              <span>Biyokütle: <strong className="text-slate-900 dark:text-slate-100">Azalır</strong></span>
              <span>Isı kaybı her adımda: <strong className="text-slate-900 dark:text-slate-100">%90</strong></span>
            </div>
          </div>

          {/* Selected Level Readout */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-[#047857] tabular-nums">
                  {activeLevel.tier}. Basamak
                </span>
                <span>{activeLevel.role}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeLevel.label} ({activeLevel.organism})
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <div>
                  <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Aktarılan Enerji</p>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    {formatNum(startEnergy / activeLevel.divisor)}{' '}
                    <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">J</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    Tabana Göre Oran
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    %{formatNum(100 / activeLevel.divisor)}
                  </p>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-slate-200 border-t border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600 dark:text-slate-400">Toplam Biyokütle</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeLevel.biomass}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600 dark:text-slate-400">Birey Sayısı</dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100">{activeLevel.population}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-600 dark:text-slate-400">Zehirli Madde Birikimi</dt>
                  <dd className="font-semibold text-amber-800 dark:text-amber-300">
                    {activeLevel.accumulation}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
              {activeLevel.note}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Population Shift Simulator */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">03. Etkileşimli Simülatör</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Besin Zincirinde Popülasyon Değişimi
            </h2>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setShiftMode('azalsa')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                shiftMode === 'azalsa'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Azalırsa
            </button>
            <button
              type="button"
              onClick={() => setShiftMode('artsa')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                shiftMode === 'artsa'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Artarsa
            </button>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Zincirdeki bir canlıya tıklayarak sayısındaki ani değişimin diğer basamaklara
            etkisini gözlemle.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {CHAIN_LIST.map((org, idx) => {
              const dir = chainResult.shifts[org.id];
              const isTarget = dir === 'target';
              let cardCls = 'border-slate-200 bg-white hover:bg-slate-50';
              let statusText = 'Artar ↑';
              let statusCls = 'text-emerald-700';

              if (isTarget) {
                cardCls = 'border-slate-900 bg-slate-900 text-white';
                statusText = shiftMode === 'azalsa' ? 'Seçili: Azaldı ↓' : 'Seçili: Arttı ↑';
                statusCls = 'text-emerald-300';
              } else if (dir === 'down') {
                cardCls = 'border-amber-200 bg-amber-50/70 hover:bg-amber-50';
                statusText = 'Azalır ↓';
                statusCls = 'text-amber-800';
              } else {
                cardCls = 'border-emerald-200 bg-emerald-50/70 hover:bg-emerald-50';
              }

              return (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrg(org.id)}
                  className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${cardCls}`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isTarget ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {org.role}
                  </span>
                  <span
                    className={`mt-1 font-display text-base font-bold ${
                      isTarget ? 'text-white' : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {org.label}
                  </span>
                  <span className={`mt-2 font-mono text-xs font-semibold ${statusCls}`}>
                    {statusText}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong className="font-semibold text-emerald-900 dark:text-emerald-200">Neden–Sonuç:</strong>{' '}
            {chainResult.reason}
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Hızlı Kavram Kontrolü
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {drillAnswered}/{MATCH_DRILL.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong>
            </span>
            {drillAnswered > 0 && (
              <button
                type="button"
                onClick={() => setDrillAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {MATCH_DRILL.map((item, idx) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {String(MATCH_DRILL.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">05. Değerlendirme</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çözümlü Konu Testi (8 Soru)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {quizAnswered}/{TOPIC_QUIZ.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{quizCorrect}</strong>
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Testi Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TOPIC_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  Soru {idx + 1} / {TOPIC_QUIZ.length}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{correct ? 'Doğru!' : 'Yanlış.'}</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'compound-machines' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          5. Ünite: Bileşik Makineler
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'fen-bilimleri' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'matter-cycles' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Madde Döngüleri ve Çevre
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
