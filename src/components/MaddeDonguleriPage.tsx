import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Droplets,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface MaddeDonguleriPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/madde_donguleri_hero_1797844623063.jpg';

type CycleKey = 'su' | 'oksijen' | 'karbon' | 'azot';

const CYCLES_DATA: Record<
  CycleKey,
  {
    label: string;
    formula: string;
    summary: string;
    steps: { title: string; detail: string }[];
    tip: string;
  }
> = {
  su: {
    label: 'Su Döngüsü',
    formula: 'H₂O · Buharlaşma → Yağış',
    summary:
      'Su; yeryüzü, yer altı ve atmosfer arasında sıvı, gaz ve katı hâllerde kesintisiz dolaşarak canlıların yaşamını sürdürür.',
    steps: [
      {
        title: 'Buharlaşma ve Terleme',
        detail: 'Güneş ısısıyla deniz, göl ve akarsulardaki sular buharlaşır; bitkiler ve hayvanlar ise solunum ile terleme yoluyla atmosfere su buharı verir.',
      },
      {
        title: 'Yoğuşma (Bulut Oluşumu)',
        detail: 'Yükselen su buharı soğuk hava katmanlarıyla karşılaştığında yoğuşarak minik su damlacıkları hâlinde bulutları oluşturur.',
      },
      {
        title: 'Yağış (Yeryüzüne Dönüş)',
        detail: 'Ağırlaşan damlacıklar sıcaklık durumuna göre yağmur, kar veya dolu şeklinde tekrar yeryüzüne iner.',
      },
      {
        title: 'Yüzey Akışı ve Sızma',
        detail: 'Yağışın bir kısmı akarsu ve göllere karışır, bir kısmı da toprağa sızarak yer altı sularını ve kaynakları besler.',
      },
    ],
    tip: 'Solunum ve terleme olmasaydı da su buharlaşarak döngüye katılmaya devam ederdi; ancak canlılar döngüyü destekler.',
  },
  oksijen: {
    label: 'Oksijen Döngüsü',
    formula: 'O₂ · Fotosentez ⇄ Solunum',
    summary:
      'Atmosferdeki oksijen oranı (%21) fotosentez ve solunum olaylarının dengesi sayesinde sabit kalır.',
    steps: [
      {
        title: 'Oksijen Üretimi (Fotosentez)',
        detail: 'Yeşil bitkiler, algler ve siyanobakteriler gün ışığında karbondioksit ve suyu kullanarak besin üretirken atmosfere O₂ gazı verir.',
      },
      {
        title: 'Oksijen Tüketimi (Solunum)',
        detail: 'İnsan, hayvan, bitki ve mikroorganizmalar hücresel solunumla enerji elde etmek için O₂ tüketir.',
      },
      {
        title: 'Yanma Tepkimeleri',
        detail: 'Fosil yakıtların yanması, orman yangınları ve metallerin paslanması da ortamdaki O₂ miktarını azaltır.',
      },
      {
        title: 'Dengenin Korunması',
        detail: 'Oksijen döngüsü karbon döngüsüyle paralel yürür; ormanların korunması atmosfer dengesi için kritik önemdedir.',
      },
    ],
    tip: 'Bitkiler yalnızca gündüz fotosentez yapar; ancak gece ve gündüz kesintisiz solunum yaparak oksijen tüketirler.',
  },
  karbon: {
    label: 'Karbon Döngüsü',
    formula: 'CO₂ · Üretim ve Tüketim Dengesi',
    summary:
      'Karbon; atmosferde karbondioksit (CO₂), canlılarda organik besin ve yer altında fosil yakıtlar şeklinde dolaşır.',
    steps: [
      {
        title: 'Atmosferden Alınma (Fotosentez)',
        detail: 'Üretici canlılar atmosferdeki CO₂’yi alarak glikoz gibi organik besinlerin yapısına katar.',
      },
      {
        title: 'Besin Zinciriyle Aktarım',
        detail: 'Otçul ve etçil canlılar birbirini yediğinde karbon bileşikleri üst basamaklara taşınır.',
      },
      {
        title: 'Solunum ve Ayrıştırma',
        detail: 'Canlıların solunumu ve ayrıştırıcıların ölü atıkları parçalaması sonucunda CO₂ yeniden atmosfere döner.',
      },
      {
        title: 'Fosil Yakıtların Yanması',
        detail: 'Milyonlarca yılda oluşan kömür, petrol ve doğal gazın yakılması atmosfere hızla yüksek miktarda CO₂ salarak sera etkisini artırır.',
      },
    ],
    tip: 'Karbondioksiti atmosferden azaltan temel biyolojik olay fotosentezdir; artıranlar ise solunum, ayrışma ve yanmadır.',
  },
  azot: {
    label: 'Azot Döngüsü',
    formula: 'N₂ · Toprak ⇄ Atmosfer',
    summary:
      'Havanın yaklaşık %78’i azot gazıdır; ancak canlılar bu gazı doğrudan soluyarak kullanamaz, toprağa bağlanması gerekir.',
    steps: [
      {
        title: 'Yıldırım ve Şimşek Olayları',
        detail: 'Yüksek enerji sayesinde havadaki azot gazı oksijenle birleşip yağmurla toprağa azotlu bileşik olarak iner.',
      },
      {
        title: 'Azot Bağlayıcı Bakteriler',
        detail: 'Baklagillerin (fasulye, nohut, mercimek, yonca) köklerinde yaşayan bakteriler havadaki azotu bitkilerin alabileceği forma dönüştürür.',
      },
      {
        title: 'Besin Zinciri ve Ayrıştırma',
        detail: 'Bitkiler azotlu bileşiklerle protein üretir; canlılar ölünce ayrıştırıcılar bu azotu tekrar toprağa kazandırır.',
      },
      {
        title: 'Azot Verici Bakteriler',
        detail: 'Topraktaki bazı bakteriler azotlu bileşikleri parçalayarak azot gazı (N₂) hâlinde yeniden atmosfere salar.',
      },
    ],
    tip: 'LGS favorisi: Azot döngüsünde canlılar atmosferdeki serbest azotu doğrudan kullanamaz; yıldırım/şimşek ve baklagil kök bakterileri kilit rol oynar.',
  },
};

type IssueKey = 'sera' | 'ozon' | 'asit' | 'kirlilik';

const ENV_ISSUES: Record<
  IssueKey,
  {
    label: string;
    subtitle: string;
    cause: string;
    impact: string;
    solutions: string[];
  }
> = {
  sera: {
    label: 'Sera Etkisi ve Küresel İklim Değişikliği',
    subtitle: 'Atmosferdeki sera gazlarının artması sonucu Dünya’nın ortalama sıcaklığının yükselmesi.',
    cause:
      'Fosil yakıtların (kömür, petrol, doğal gaz) aşırı yakılması, ormansızlaşma ve sanayi bacalarından salınan CO₂, CH₄ (metan) gibi gazların güneş ısısını yeryüzünde tutması.',
    impact:
      'Buzulların erimesi, deniz seviyesinin yükselmesi, kuraklık, sel ve aşırı hava olaylarının sıklaşması, tarım veriminin düşmesi.',
    solutions: [
      'Güneş, rüzgâr ve jeotermal gibi yenilenebilir enerji kaynaklarına geçmek.',
      'Toplu taşımayı, bisikleti ve enerji tasarruflu cihazları tercih etmek.',
      'Ormanları korumak ve ağaçlandırma çalışmalarını yaygınlaştırmak.',
    ],
  },
  ozon: {
    label: 'Ozon Tabakasının İncelmesi',
    subtitle: 'Zararlı ultraviyole (UV) ışınlarını süzen koruyucu tabakanın (O₃) hasar görmesi.',
    cause:
      'Eski tip buzdolabı, klima ve spreylerde kullanılan kloroflorokarbon (CFC) gazlarının atmosfere salınarak ozon moleküllerini parçalaması.',
    impact:
      'Güneş’in zararlı morötesi ışınlarının yeryüzüne daha fazla ulaşması; cilt hastalıkları, katarakt ve deniz ekosisteminde zarar.',
    solutions: [
      'Ozon dostu (CFC içermeyen) soğutucu ve sprey ürünleri kullanmak.',
      'Klima ve soğutucuların bakımını düzenli yaptırmak ve geri dönüşüme vermek.',
      'Uluslararası anlaşmalara (Montreal Protokolü) uyum sağlamak.',
    ],
  },
  asit: {
    label: 'Asit Yağmurları',
    subtitle: 'Sanayi ve taşıt gazlarının yağmur suyuyla tepkimeye girerek asidik hâlde yağması.',
    cause:
      'Kükürt dioksit (SO₂) ve azot dioksit (NO₂) gazlarının havadaki su buharıyla birleşip sülfürik ve nitrik asit oluşturması.',
    impact:
      'Ormanların ve tarım ürünlerinin zarar görmesi, göl yaşamının bozulması, tarihî mermer yapıların ve araç yüzeylerinin aşınması.',
    solutions: [
      'Fabrika bacalarına arıtma filtresi takmak.',
      'Kalitesiz kömür yerine doğal gaz ve temiz enerji kullanmak.',
      'Araçların egzoz bakımını düzenli yaptırmak.',
    ],
  },
  kirlilik: {
    label: 'Kirlilik ve Biyoçeşitlilik Kaybı',
    subtitle: 'Hava, su ve toprak kirliliğinin doğal yaşam alanlarını daraltması.',
    cause:
      'Plastik ve evsel atıkların doğaya bırakılması, arıtılmamış atık sular, aşırı tarım ilacı kullanımı ve bilinçsiz avlanma.',
    impact:
      'İçme suyu kaynaklarının azalması, toprak verimsizleşmesi, bazı canlı türlerinin neslinin tükenme tehlikesiyle karşılaşması.',
    solutions: [
      'Atıkları kâğıt, cam, metal, plastik ve pil olarak kaynağında ayrıştırmak.',
      'Sürdürülebilir kalkınma ve sıfır atık ilkelerini günlük hayata taşımak.',
      'Geri dönüşüm ve yeniden kullanım alışkanlığını geliştirmek.',
    ],
  },
};

const ECO_HABITS = [
  { id: 'h1', label: 'Atıkları kâğıt, cam, plastik ve pil olarak ayrı biriktiriyorum.' },
  { id: 'h2', label: 'Kullanmadığım odalardaki ışıkları ve bekleme modundaki cihazları kapatıyorum.' },
  { id: 'h3', label: 'Kısa mesafelerde yürüyüşü veya toplu taşımayı tercih ediyorum.' },
  { id: 'h4', label: 'Diş fırçalarken ve el yıkarken musluğu kapalı tutuyorum.' },
  { id: 'h5', label: 'Tek kullanımlık poşet yerine bez çanta ve yeniden kullanılabilir matara kullanıyorum.' },
  { id: 'h6', label: 'Defter ve kâğıtları her iki yüzünü de kullanarak israfı azaltıyorum.' },
] as const;

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILL: DrillItem[] = [
  {
    id: 'mdg-d1',
    clue: 'Yıldırım ve şimşek olayları ile baklagil köklerindeki bakteriler hangi madde döngüsünde doğrudan görev alır?',
    options: ['Su döngüsü', 'Azot döngüsü', 'Oksijen döngüsü'],
    correctIndex: 1,
    explanation: 'Havadaki serbest azotun toprağa bağlanmasını yıldırım/şimşek ve azot bağlayıcı bakteriler sağlar.',
  },
  {
    id: 'mdg-d2',
    clue: 'Atmosferdeki CO₂ miktarını doğal yoldan azaltan temel biyolojik olay hangisidir?',
    options: ['Fotosentez', 'Solunum', 'Fosil yakıt yakma'],
    correctIndex: 0,
    explanation: 'Üretici canlılar fotosentez sırasında atmosferdeki CO₂’yi tüketerek oksijen üretirler.',
  },
  {
    id: 'mdg-d3',
    clue: 'Klima ve spreylerde kullanılan CFC gazları öncelikle hangi çevre sorununa yol açar?',
    options: ['Asit yağmurları', 'Ozon tabakasının incelmesi', 'Azot birikimi'],
    correctIndex: 1,
    explanation: 'CFC gazları atmosferdeki ozon (O₃) moleküllerini parçalayarak koruyucu tabakayı inceltir.',
  },
  {
    id: 'mdg-d4',
    clue: 'Kömür ve petrolün yanmasıyla atmosfere yayılan SO₂ ve NO₂ gazları su buharıyla birleştiğinde ne oluşur?',
    options: ['Su döngüsü', 'Asit yağmurları', 'Buharlaşma'],
    correctIndex: 1,
    explanation: 'Asit yağmurları kükürt ve azot oksitlerin su buharıyla birleşmesi sonucu oluşur.',
  },
  {
    id: 'mdg-d5',
    clue: 'Doğanın kaynaklarını gelecek nesillerin ihtiyacını gözeterek verimli kullanma yaklaşımına ne denir?',
    options: ['Sera etkisi', 'Sürdürülebilir kalkınma', 'Ormansızlaşma'],
    correctIndex: 1,
    explanation: 'Sürdürülebilir kalkınma ekonomik gelişim ile çevre koruma arasında denge kurmayı amaçlar.',
  },
  {
    id: 'mdg-d6',
    clue: 'Buharlaşan suyun yükseklerde soğuyarak bulutları oluşturması hangi hâl değişimidir?',
    options: ['Yoğuşma', 'Erime', 'Süblimleşme'],
    correctIndex: 0,
    explanation: 'Gaz hâlindeki su buharının sıvı damlacıklara dönüşmesi yoğuşmadır.',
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
    id: 'mdg-q1',
    stem: 'Atmosferin yaklaşık %78’i azot gazından (N₂) oluşmasına rağmen insanlar ve hayvanlar bu gazı soluyarak doğrudan kullanamaz. Azotun bitkilerce alınabilir hâle gelmesinde aşağıdakilerden hangisi etkilidir?',
    options: [
      'Yıldırım–şimşek olayları ve baklagil köklerindeki bakteriler',
      'Suyun buharlaşması',
      'Kloroflorokarbon gazları',
      'Sadece rüzgâr erozyonu',
    ],
    correctIndex: 0,
    explanation: 'Azot bağlayıcı bakteriler ve yıldırım/şimşek olayları azotu toprağa bağlayarak döngüyü başlatır.',
  },
  {
    id: 'mdg-q2',
    stem: 'Aşağıdaki olaylardan hangisi atmosferdeki karbondioksit (CO₂) oranının AZALMASINI sağlar?',
    options: [
      'Orman yangınlarının artması',
      'Yeşil bitkilerin gün ışığında fotosentez yapması',
      'Fosil yakıt tüketen araç sayısının artması',
      'Canlıların solunum yapması',
    ],
    correctIndex: 1,
    explanation: 'Fotosentez CO₂ tüketip O₂ üretir; diğer üç olay ise CO₂ miktarını artırır.',
  },
  {
    id: 'mdg-q3',
    stem: 'Bir bölgede fosil yakıtların aşırı tüketimi ve orman alanlarının azalması öncelikle hangi çevre sorununu hızlandırır?',
    options: [
      'Sera etkisinin artması ve küresel iklim değişikliği',
      'Ozon tabakasının kalınlaşması',
      'Yer altı sularının aniden donması',
      'Azotun havadan tamamen kaybolması',
    ],
    correctIndex: 0,
    explanation: 'Fosil yakıt tüketimi CO₂ salımını artırır; ormanların azalması ise CO₂ emilimini düşürerek sera etkisini güçlendirir.',
  },
  {
    id: 'mdg-q4',
    stem: 'Ozon tabakasının incelmesi sonucunda yeryüzüne ulaşan hangi ışın miktarı artarak canlı sağlığını tehdit eder?',
    options: [
      'Ses dalgaları',
      'Zararlı ultraviyole (UV) ışınları',
      'Radyo dalgaları',
      'Sadece görünür yeşil ışık',
    ],
    correctIndex: 1,
    explanation: 'Ozon tabakası Güneş’ten gelen zararlı morötesi (UV) ışınlarını süzen doğal kalkanımızdır.',
  },
  {
    id: 'mdg-q5',
    stem: 'Su döngüsü sırasında bitkilerin ve hayvanların atmosfere su buharı katkısında bulunduğu olay çifti hangisidir?',
    options: [
      'Fotosentez ve donma',
      'Terleme ve solunum',
      'Sızma ve erime',
      'Kırağılaşma ve yanma',
    ],
    correctIndex: 1,
    explanation: 'Canlılar solunum ve terleme yoluyla atmosfere su buharı kazandırarak döngüyü destekler.',
  },
  {
    id: 'mdg-q6',
    stem: 'Tarihî mermer heykellerin aşınması ve göl sularının pH değerinin düşmesi hangi çevre sorununun tipik sonuçlarıdır?',
    options: [
      'Asit yağmurları',
      'Sadece toprak erozyonu',
      'Ses kirliliği',
      'Işık kirliliği',
    ],
    correctIndex: 0,
    explanation: 'Asit yağmurları mermer ve metal yüzeyleri aşındırır, su ve toprak pH dengesini bozar.',
  },
  {
    id: 'mdg-q7',
    stem: 'Ekolojik ayak izimizi küçültmek için aşağıdaki uygulamalardan hangisi EN UYGUN davranıştır?',
    options: [
      'Her alışverişte yeni plastik poşet almak',
      'Gereksiz yanan lambaları söndürmek ve atıkları geri dönüşüme vermek',
      'Kısa mesafelerde tek başına otomobil kullanmak',
      'Musluğu sürekli açık bırakmak',
    ],
    correctIndex: 1,
    explanation: 'Enerji tasarrufu ve geri dönüşüm doğal kaynak tüketimini ve atık yükünü azaltır.',
  },
  {
    id: 'mdg-q8',
    stem: 'Atıkların kâğıt, cam, plastik ve metal olarak kaynağında ayrıştırılarak tekrar ekonomiye kazandırılmasının en temel yararı nedir?',
    options: [
      'Ham madde ve enerji tasarrufu sağlanması',
      'Sera gazlarının iki katına çıkması',
      'Biyoçeşitliliğin azalması',
      'Çöp depolama alanlarının hızla dolması',
    ],
    correctIndex: 0,
    explanation: 'Geri dönüşüm ham madde tüketimini, enerji harcamasını ve çevre kirliliğini önemli ölçüde azaltır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function MaddeDonguleriPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: MaddeDonguleriPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [cycleTab, setCycleTab] = useState<CycleKey>('su');
  const [issueTab, setIssueTab] = useState<IssueKey>('sera');
  const [checkedHabits, setCheckedHabits] = useState<string[]>(['h2', 'h4']);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-6');
  const activeCycle = CYCLES_DATA[cycleTab];
  const activeIssue = ENV_ISSUES[issueTab];

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILL.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const habitCount = checkedHabits.length;
  const habitMessage =
    habitCount >= 5
      ? 'Harika bir çevre duyarlılığı! Ekolojik ayak izinizi belirgin şekilde küçültüyorsunuz.'
      : habitCount >= 3
      ? 'İyi bir başlangıç. Bir–iki küçük alışkanlık daha ekleyerek etkini artırabilirsin.'
      : 'Günlük yaşamda küçük tasarruf ve geri dönüşüm adımlarıyla büyük fark oluşturabilirsin.';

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
                <span>6. Ünite · 2. Konu</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 35 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Madde Döngüleri ve Çevre Sorunları
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Su, oksijen, karbon ve azot döngülerinin doğadaki dengesini; sera etkisi,
                ozon tabakası ve asit yağmurlarının nedenlerini; sürdürülebilir kalkınma ve
                çözümlü testleri etkileşimli olarak keşfet.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                4 Madde Döngüsü · Çevre Sorunları · Eko Kontrol · 8 Çözümlü Soru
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
                <Droplets className="h-8 w-8 text-[#047857]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Madde Döngüleri
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Su · Oksijen · Karbon · Azot
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Karlı dağlardan göle akan nehir, yağmur bulutları, çam ormanları ve yer altı su katmanlarını gösteren bilimsel doğa kesiti illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Matter Cycles */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Doğanın Dengesi</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Su, Oksijen, Karbon ve Azot Döngüleri
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['su', 'oksijen', 'karbon', 'azot'] as const).map((key) => {
            const active = cycleTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCycleTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {CYCLES_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeCycle.label}
            </h3>
            <span className="font-mono text-xs font-medium text-[#047857]">
              {activeCycle.formula}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {activeCycle.summary}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {activeCycle.steps.map((step, i) => (
              <div key={step.title} className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs font-semibold text-[#047857] tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong className="font-semibold text-emerald-900 dark:text-emerald-200">Sınav İpucu:</strong>{' '}
            {activeCycle.tip}
          </div>
        </div>
      </section>

      {/* Section 2: Environmental Issues */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">02. Küresel Sorunlar ve Çözümler</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Çevre Sorunları ve Korunma Yolları
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-4 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {(['sera', 'ozon', 'asit', 'kirlilik'] as const).map((key, idx) => {
              const selected = issueTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setIssueTab(key)}
                  className={`flex w-full items-start gap-3 px-5 py-4 text-left transition-colors ${
                    selected ? 'bg-emerald-50/70' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-sm font-semibold leading-snug ${
                      selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {ENV_ISSUES[key].label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeIssue.label}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {activeIssue.subtitle}
              </p>

              <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-semibold text-slate-900 sm:col-span-3 dark:text-slate-100">
                    Nasıl Oluşur?
                  </dt>
                  <dd className="leading-relaxed text-slate-600 sm:col-span-9 dark:text-slate-400">
                    {activeIssue.cause}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4">
                  <dt className="font-semibold text-slate-900 sm:col-span-3 dark:text-slate-100">
                    Sonuçları
                  </dt>
                  <dd className="leading-relaxed text-slate-600 sm:col-span-9 dark:text-slate-400">
                    {activeIssue.impact}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Çözüm ve Önleme Adımları
                </p>
                <ol className="mt-3 space-y-2">
                  {activeIssue.solutions.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#047857] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Sustainable Living Self-Check */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">03. Sürdürülebilir Yaşam</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Ekolojik Ayak İzi Alışkanlık Kontrolü
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Uygulanan: <strong className="font-mono text-slate-900 dark:text-slate-100">{habitCount}/{ECO_HABITS.length}</strong>
            </span>
            {habitCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedHabits([])}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ECO_HABITS.map((habit) => {
              const checked = checkedHabits.includes(habit.id);
              return (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() => toggleHabit(habit.id)}
                  className={`flex items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-colors ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700/70 dark:text-emerald-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  </span>
                  <span className="leading-snug">{habit.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong className="font-semibold text-emerald-900 dark:text-emerald-200">Değerlendirme:</strong>{' '}
            {habitMessage}
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Döngü ve Kavram Eşleştirme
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
          onClick={() => onNavigate({ name: 'food-chain' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Besin Zinciri ve Enerji Akışı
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
            onClick={() => onNavigate({ name: 'sustainable-development' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Sürdürülebilir Kalkınma
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
