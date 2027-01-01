import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Wind,
  XCircle,
  Zap,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ElektrikEnerjisiDonusumuPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/elektrik_donusum_hero_1797846278566.jpg';

interface DeviceConversion {
  id: string;
  name: string;
  category: 'Tüketici Cihaz' | 'Enerji Üretimi' | 'Güvenlik / Depolama';
  chain: string[];
  usefulOutput: string;
  sideEffect: string;
  description: string;
  examTip: string;
}

const DEVICE_CONVERSIONS: DeviceConversion[] = [
  {
    id: 'utu',
    name: 'Ütü / Su Isıtıcısı',
    category: 'Tüketici Cihaz',
    chain: ['Elektrik Enerjisi', 'Isı Enerjisi'],
    usefulOutput: 'Isı enerjisi (yüksek dirençli telde)',
    sideEffect: 'Hafif ışık (gösterge lambası / kızarma)',
    description:
      'İçindeki direnci yüksek, ince ve uzun iletken teller (rezistans) elektrik enerjisini ısı enerjisine dönüştürür. Fırın, tost makinesi ve elektrikli soba da aynı ilkeyle çalışır.',
    examTip:
      'Bir iletkenin direnci büyüdükçe (kesit küçülür, boy uzar) üzerinden geçen akımın açığa çıkardığı ısı artar.',
  },
  {
    id: 'ampul',
    name: 'Ampul / LED Lamba',
    category: 'Tüketici Cihaz',
    chain: ['Elektrik Enerjisi', 'Işık Enerjisi (+ Isı)'],
    usefulOutput: 'Işık enerjisi',
    sideEffect: 'Isı enerjisi (akkor ampulde yüksek, LED’de düşük)',
    description:
      'Akkor flamanlı ampullerde ince tungsten tel akkor hâle gelerek ışık verirken enerjinin büyük kısmı ısı olarak kaybolur. LED ve tasarruflu ampuller aynı ışığı çok daha az elektrikle üretir.',
    examTip:
      'Enerji verimliliği sıralaması: LED ampul > Tasarruflu (floresan) ampul > Akkor flamanlı ampul.',
  },
  {
    id: 'motor',
    name: 'Vantilatör / Matkap',
    category: 'Tüketici Cihaz',
    chain: ['Elektrik Enerjisi', 'Hareket (Kinetik) Enerjisi'],
    usefulOutput: 'Hareket enerjisi (elektrik motoru ile)',
    sideEffect: 'Isı ve ses enerjisi (sürtünme kaynaklı)',
    description:
      'Elektrik motoru içeren çamaşır makinesi, mikser, elektrikli süpürge ve vantilatör gibi araçlar elektrik enerjisini dönme/hareket enerjisine çevirir.',
    examTip:
      'Elektrik motoru (elektrik → hareket), jeneratörün (hareket → elektrik) tam tersi yönünde çalışır.',
  },
  {
    id: 'hes',
    name: 'Hidroelektrik Santral (HES)',
    category: 'Enerji Üretimi',
    chain: ['Potansiyel Enerji', 'Hareket Enerjisi', 'Elektrik Enerjisi'],
    usefulOutput: 'Elektrik enerjisi (yenilenebilir)',
    sideEffect: 'Baraj gölü nedeniyle doğal yaşam alanı değişebilir',
    description:
      'Barajlarda yüksekte tutulan suyun çekim potansiyel enerjisi akışla hareket enerjisine dönüşür; türbinleri döndürerek jeneratörde elektrik enerjisi üretir.',
    examTip:
      'Jeneratör (dinamo) içeren her santralde hareket enerjisi doğrudan elektrik enerjisine dönüştürülür.',
  },
  {
    id: 'res',
    name: 'Rüzgâr Türbini (RES)',
    category: 'Enerji Üretimi',
    chain: ['Hareket (Rüzgâr) Enerjisi', 'Elektrik Enerjisi'],
    usefulOutput: 'Elektrik enerjisi (temiz ve yenilenebilir)',
    sideEffect: 'Rüzgâr hızına bağlı değişken üretim',
    description:
      'Rüzgârın hareket enerjisi dev pervaneleri döndürür; türbin miline bağlı jeneratör bu dönme hareketini atmosfere zararlı gaz salmadan elektriğe dönüştürür.',
    examTip:
      'Rüzgâr ve güneş santrallerinde fosil yakıt yanmadığı için sera gazı salımı ve asit yağmuru oluşmaz.',
  },
  {
    id: 'ges',
    name: 'Güneş Paneli (GES)',
    category: 'Enerji Üretimi',
    chain: ['Işık Enerjisi', 'Elektrik Enerjisi'],
    usefulOutput: 'Elektrik enerjisi (hareketli parça yok)',
    sideEffect: 'Gece ve yoğun bulutlu havada üretim düşer',
    description:
      'Fotovoltaik güneş panelleri (güneş pilleri), güneş ışığını doğrudan elektrik enerjisine dönüştürür. Çatılarda, sokak lambalarında ve uydularda yaygın kullanılır.',
    examTip:
      'Güneş panellerinde türbin veya jeneratör bulunmaz; ışık enerjisi doğrudan elektriğe dönüşür.',
  },
  {
    id: 'pil',
    name: 'Şarj Edilebilir Pil / Akü',
    category: 'Güvenlik / Depolama',
    chain: ['Elektrik Enerjisi', 'Kimyasal Enerji', 'Elektrik Enerjisi'],
    usefulOutput: 'Taşınabilir elektrik enerjisi depolama',
    sideEffect: 'Şarj sırasında hafif ısınma',
    description:
      'Telefon bataryası ve araç aküsü şarj edilirken elektrik enerjisini kimyasal enerji olarak depolar; kullanılırken kimyasal enerjiyi tekrar elektriğe çevirir.',
    examTip:
      'Atık piller toprağa ve suya ağır metal sızdırdığı için mutlaka ayrı atık pil kutularına atılmalıdır.',
  },
  {
    id: 'sigorta',
    name: 'Elektrik Sigortası',
    category: 'Güvenlik / Depolama',
    chain: ['Aşırı Akım', 'Devreyi Kesme (Koruma)'],
    usefulOutput: 'Yangın ve cihaz hasarını önleme',
    sideEffect: 'Tek kullanımlık telli sigortada tel erir',
    description:
      'Devreden güvenli sınırın üzerinde akım geçtiğinde devreyi açarak akımı kesen güvenlik elemanıdır. Aşırı ısınmayı ve kısa devreden kaynaklanan yangınları önler.',
    examTip:
      'Sigorta devreyi korumak için cihazın çekeceği normal akımdan biraz büyük seçilmelidir (örneğin 5 A çeken cihaza 6 A sigorta).',
  },
];

type GuideTab = 'donusum' | 'santraller' | 'tasarruf';

const GUIDE_TABS: Record<
  GuideTab,
  {
    title: string;
    subtitle: string;
    rows: { label: string; detail: string; meta: string }[];
    callout: string;
  }
> = {
  donusum: {
    title: 'Başlıca Elektrik Enerjisi Dönüşümleri',
    subtitle:
      'Elektrik enerjisi ev ve sanayi cihazlarında farklı enerji türlerine dönüşerek hayatımızı kolaylaştırır; dönüşüm sırasında enerji yok olmaz, biçim değiştirir.',
    rows: [
      {
        label: 'Elektrik → Isı',
        detail: 'Ütü, su ısıtıcısı, fırın, saç kurutma makinesi, elektrikli soba',
        meta: 'Rezistanslı (dirençli) cihazlar',
      },
      {
        label: 'Elektrik → Işık',
        detail: 'LED lamba, tasarruflu ampul, sokak aydınlatması, el feneri',
        meta: 'Akkor ampulde ısı kaybı yüksektir',
      },
      {
        label: 'Elektrik → Hareket',
        detail: 'Vantilatör, matkap, mikser, çamaşır makinesi, elektrikli araç',
        meta: 'Elektrik motoru içerir',
      },
      {
        label: 'Hareket → Elektrik',
        detail: 'Bisiklet dinamosu, hidroelektrik ve rüzgâr türbinleri',
        meta: 'Jeneratör (dinamo) içerir',
      },
      {
        label: 'Kimyasal → Elektrik',
        detail: 'Piller, aküler, taşınabilir şarj cihazları (powerbank)',
        meta: 'Şarj olurken tersine çalışır',
      },
    ],
    callout:
      'Elektrikli birçok cihazda birden fazla dönüşüm birlikte gerçekleşir. Örneğin saç kurutma makinesinde hem ısı hem hareket (ve bir miktar ses) enerjisi üretilir.',
  },
  santraller: {
    title: 'Elektrik Enerjisi Üreten Santraller',
    subtitle:
      'Şebekeye verilen elektrik enerjisi farklı kaynaklarla çalışan santrallerde üretilir. Kaynaklar yenilenebilir ve yenilenemez olarak ikiye ayrılır.',
    rows: [
      {
        label: 'Hidroelektrik Santral (HES)',
        detail: 'Barajlardaki suyun potansiyel → hareket → elektrik dönüşümü.',
        meta: 'Yenilenebilir',
      },
      {
        label: 'Rüzgâr Enerjisi Santrali (RES)',
        detail: 'Rüzgârın hareket enerjisi pervanelerle doğrudan elektriğe çevrilir.',
        meta: 'Yenilenebilir · Temiz',
      },
      {
        label: 'Güneş Enerjisi Santrali (GES)',
        detail: 'Güneş panelleri ışık enerjisini doğrudan elektrik enerjisine çevirir.',
        meta: 'Yenilenebilir · Temiz',
      },
      {
        label: 'Jeotermal Santral',
        detail: 'Yer altındaki sıcak su ve buhar türbinleri döndürerek elektrik üretir.',
        meta: 'Yenilenebilir',
      },
      {
        label: 'Termik Santral (Kömür, Petrol, Doğal Gaz)',
        detail: 'Fosil yakıtların kimyasal enerjisi → ısı → hareket → elektrik.',
        meta: 'Yenilenemez · Yüksek CO₂',
      },
      {
        label: 'Nükleer Santral',
        detail: 'Atom çekirdeklerinin parçalanmasıyla oluşan ısı suyu buharlaştırır.',
        meta: 'Yenilenemez · Atık yönetimi kritik',
      },
    ],
    callout:
      'Doğayı ve iklimi korumak için fosil yakıtlı termik santraller yerine güneş, rüzgâr ve hidroelektrik gibi yenilenebilir kaynakların payı artırılmalıdır.',
  },
  tasarruf: {
    title: 'Bilinçli Kullanım, Tasarruf ve Güvenlik',
    subtitle:
      'Hem aile bütçesini hem de çevre kaynaklarını korumak için elektrik enerjisinin verimli ve güvenli kullanılması gerekir.',
    rows: [
      {
        label: 'LED Aydınlatma Kullanımı',
        detail: 'Aynı parlaklığı akkor ampule göre yaklaşık %80–85 daha az enerjiyle verir.',
        meta: 'Yüksek verim',
      },
      {
        label: 'A Sınıfı Enerji Etiketi',
        detail: 'Buzdolabı, çamaşır ve bulaşık makinelerinde düşük tüketimli sınıfı seç.',
        meta: 'Uzun vadeli tasarruf',
      },
      {
        label: 'Bekleme Modunu Kapatma',
        detail: 'Kullanılmayan televizyon, bilgisayar ve şarj adaptörlerini fişten çek.',
        meta: 'Gereksiz tüketimi önler',
      },
      {
        label: 'Sigorta ve Topraklama',
        detail: 'Sigorta aşırı akımda devreyi keser; topraklı priz kaçak akımı toprağa iletir.',
        meta: 'Can ve mal güvenliği',
      },
      {
        label: 'Yıpranmış Kablolardan Kaçınma',
        detail: 'İzolasyonu bozuk kablolar kısa devre ve elektrik çarpması riski oluşturur.',
        meta: 'Temel güvenlik',
      },
    ],
    callout:
      'Islak elle prizlere veya elektrikli cihazlara dokunulmamalı, aynı prize çok fazla yüksek güçlü cihaz (ütü, ısıtıcı, fırın) bağlanmamalıdır.',
  },
};

const APPLIANCE_PRESETS = [
  { id: 'led', label: 'LED Ampul (10 W)', power: 10, hours: 6, count: 5 },
  { id: 'akkor', label: 'Akkor Ampul (60 W)', power: 60, hours: 6, count: 5 },
  { id: 'utu', label: 'Ütü (2000 W)', power: 2000, hours: 1, count: 1 },
  { id: 'tv', label: 'Televizyon (120 W)', power: 120, hours: 4, count: 1 },
  { id: 'isitici', label: 'Elektrikli Isıtıcı (1500 W)', power: 1500, hours: 3, count: 1 },
];

const MATCH_OPTIONS = [
  'Elektrik → Isı',
  'Elektrik → Hareket',
  'Elektrik → Işık (+ Isı)',
  'Işık → Elektrik',
  'Hareket → Elektrik',
  'Kimyasal → Isı → Hareket → Elektrik',
];

const MATCH_ITEMS = [
  {
    id: 'dm1',
    clue: 'Çay makinesi ve ekmek kızartma makinesindeki ana dönüşüm.',
    answer: 'Elektrik → Isı',
  },
  {
    id: 'dm2',
    clue: 'Çamaşır makinesi tamburu ve elektrikli matkabın çalışması.',
    answer: 'Elektrik → Hareket',
  },
  {
    id: 'dm3',
    clue: 'Güneş panellerinde (güneş pillerinde) gerçekleşen doğrudan dönüşüm.',
    answer: 'Işık → Elektrik',
  },
  {
    id: 'dm4',
    clue: 'Rüzgâr türbini ve bisiklet dinamosunda gerçekleşen dönüşüm.',
    answer: 'Hareket → Elektrik',
  },
  {
    id: 'dm5',
    clue: 'Kömür veya doğal gaz yakılan termik santrallerdeki dönüşüm zinciri.',
    answer: 'Kimyasal → Isı → Hareket → Elektrik',
  },
  {
    id: 'dm6',
    clue: 'Akkor flamanlı ampul ve LED lambada gerçekleşen ana dönüşüm.',
    answer: 'Elektrik → Işık (+ Isı)',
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
    id: 'eed-q1',
    stem: 'Aşağıdaki ev aletlerinden hangisi elektrik enerjisini ağırlıklı olarak ısı enerjisine dönüştürür?',
    options: ['Vantilatör', 'Su ısıtıcısı (kettle)', 'Mikser', 'Masa lambası (LED)'],
    correctIndex: 1,
    explanation:
      'Su ısıtıcısı, ütü ve fırın gibi cihazlar direnci yüksek rezistans telleriyle elektrik enerjisini ısıya çevirir.',
  },
  {
    id: 'eed-q2',
    stem: 'Hidroelektrik santralde (HES) elektrik üretilirken gerçekleşen doğru enerji dönüşüm sırası hangisidir?',
    options: [
      'Işık → Elektrik',
      'Kimyasal → Isı → Elektrik',
      'Çekim potansiyel → Hareket → Elektrik',
      'Hareket → Isı → Kimyasal',
    ],
    correctIndex: 2,
    explanation:
      'Barajda yüksekte tutulan suyun potansiyel enerjisi akışla hareket enerjisine, türbin ve jeneratörle de elektriğe dönüşür.',
  },
  {
    id: 'eed-q3',
    stem: 'Elektrikli bir cihazda jeneratör (dinamo) ile elektrik motoru arasındaki temel fark nedir?',
    options: [
      'Motor hareketi elektriğe, jeneratör elektriği harekete çevirir.',
      'Motor elektriği harekete, jeneratör hareketi elektriğe çevirir.',
      'İkisi de yalnızca ısı enerjisi üretir.',
      'Jeneratör sadece güneş ışığıyla çalışır.',
    ],
    correctIndex: 1,
    explanation:
      'Elektrik motoru elektrik enerjisini harekete dönüştürür; jeneratör ise hareket enerjisini elektrik enerjisine çevirir.',
  },
  {
    id: 'eed-q4',
    stem: 'Aşağıdaki elektrik santrali türlerinden hangisi yenilenemez enerji kaynağı kullanır ve yüksek sera gazı salımına yol açar?',
    options: [
      'Rüzgâr enerji santrali (RES)',
      'Güneş enerji santrali (GES)',
      'Kömürlü termik santral',
      'Hidroelektrik santral (HES)',
    ],
    correctIndex: 2,
    explanation:
      'Kömürlü termik santraller fosil yakıt kullanır; yanma sonucu atmosfere yüksek miktarda CO₂ ve kirletici gaz salar.',
  },
  {
    id: 'eed-q5',
    stem: 'Elektrik devrelerinde kullanılan sigortanın temel görevi aşağıdakilerden hangisidir?',
    options: [
      'Aydınlatma şiddetini artırmak',
      'Aşırı akım geçtiğinde devreyi keserek güvenliği sağlamak',
      'Elektrik enerjisini kimyasal enerji olarak depolamak',
      'Volt değerini yükselterek cihazı hızlandırmak',
    ],
    correctIndex: 1,
    explanation:
      'Sigorta, kısa devre veya aşırı yüklenmede güvenli sınırın üstüne çıkan akımı keserek yangın ve cihaz arızasını önler.',
  },
  {
    id: 'eed-q6',
    stem: 'Normal çalışma akımı 6 A olan bir elektrikli ısıtıcı için hangi sigorta değerini seçmek en güvenlidir?',
    options: ['4 A', '5 A', '7 A', '25 A'],
    correctIndex: 2,
    explanation:
      'Sigorta cihazın çalışma akımından (6 A) biraz büyük seçilmelidir. 4–5 A hemen atar; 25 A ise aşırı akımda devreyi zamanında koruyamaz.',
  },
  {
    id: 'eed-q7',
    stem: 'Gücü 2000 W (2 kW) olan bir ütü günde 1,5 saat çalıştırılırsa 10 günde toplam kaç kWh elektrik enerjisi tüketir?',
    options: ['15 kWh', '20 kWh', '30 kWh', '45 kWh'],
    correctIndex: 2,
    explanation:
      'Günlük tüketim: 2 kW × 1,5 saat = 3 kWh. 10 günlük tüketim: 3 × 10 = 30 kWh.',
  },
  {
    id: 'eed-q8',
    stem: 'Aydınlatmada akkor flamanlı ampul yerine aynı parlaklıkta LED ampul tercih edilmesinin temel avantajı nedir?',
    options: [
      'Daha fazla ısı üretmesi',
      'Daha az elektrik enerjisiyle daha yüksek ışık verimi sağlaması',
      'Daha kısa ömürlü olması',
      'Kısa devreyi tamamen önlemesi',
    ],
    correctIndex: 1,
    explanation:
      'LED ampuller akkor ampullere göre ısı kaybını çok azaltır ve aynı ışık miktarını çok daha düşük elektrik tüketimiyle verir.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'];

export default function ElektrikEnerjisiDonusumuPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ElektrikEnerjisiDonusumuPageProps) {
  const [heroError, setHeroError] = useState(false);

  // Interactive Conversion Lab
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('utu');

  // 3-Tab Guide
  const [guideTab, setGuideTab] = useState<GuideTab>('donusum');

  // Energy Consumption Calculator
  const [powerW, setPowerW] = useState<number>(1500);
  const [hoursPerDay, setHoursPerDay] = useState<number>(2);
  const [deviceCount, setDeviceCount] = useState<number>(1);
  const [unitPrice, setUnitPrice] = useState<number>(2.5);

  // Matching Activity
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});

  // Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-7');

  const activeDevice =
    DEVICE_CONVERSIONS.find((d) => d.id === selectedDeviceId) ?? DEVICE_CONVERSIONS[0];
  const guideInfo = GUIDE_TABS[guideTab];

  const dailyKwh = (powerW * hoursPerDay * deviceCount) / 1000;
  const monthlyKwh = dailyKwh * 30;
  const monthlyCost = monthlyKwh * unitPrice;

  const formatTr = (val: number, decimals = 2) =>
    val.toLocaleString('tr-TR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const matchAnswered = Object.keys(matchAnswers).length;
  const matchCorrect = MATCH_ITEMS.filter(
    (m) => matchAnswers[m.id] === m.answer
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Sayfa konumu"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 transition-colors dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() =>
            onNavigate({
              name: 'subject-detail',
              slug: 'fen-bilimleri',
              unitId: 'fen-7',
            })
          }
          className="hover:text-slate-900 transition-colors dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-800 dark:text-slate-200">
          Elektrik Enerjisinin Dönüşümü ve Uygulamaları
        </span>
      </nav>

      {/* Hero Split Header */}
      <header className="grid grid-cols-1 items-center gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 dark:border-slate-800">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="text-[#047857]">Fen Bilimleri · 7. Ünite · 3. Konu</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span className="tabular-nums">Tahmini 40 dk</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12] dark:text-slate-100">
            Elektrik Enerjisinin Dönüşümü ve Uygulamaları
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Elektrik enerjisinin ısı, ışık ve hareket enerjisine dönüşümünü; güç
            santrallerinin çalışma ilkelerini, sigorta güvenliğini ve aylık elektrik
            tüketim hesaplamasını etkileşimli laboratuvarda uygula.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleUnitComplete('fen-7')}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? '7. Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
            </button>

            <a
              href="#enerji-donusumu-testi"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0"
            >
              Konu Testine Geç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 aspect-[4/3] dark:border-slate-800 dark:bg-slate-800/70">
            {!heroError ? (
              <img
                src={HERO_IMG}
                alt="Elektrik motoru, ampul, ısıtıcı rezistans ve minyatür rüzgâr türbininden oluşan elektrik enerjisi dönüşüm düzeneği"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-500 dark:text-slate-400">
                <Zap className="h-10 w-10 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Enerji Dönüşümü Düzeneği
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Section 01: Interactive Conversion Explorer */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Etkileşim Laboratuvarı</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Cihaz ve Santral Enerji Dönüşüm İnceleyici
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Bir cihaz, santral veya güvenlik elemanı seçerek giriş ve çıkış enerji
            türlerini ile sınavda dikkat edilmesi gereken ayrıntıları incele.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
            {DEVICE_CONVERSIONS.map((item) => {
              const selected = item.id === activeDevice.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDeviceId(item.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-700/70 dark:text-emerald-100'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.category}
                  </span>
                  <span className="mt-1 text-sm font-bold leading-snug">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  {activeDevice.category}
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  {activeDevice.id === 'utu' && <Flame className="h-3.5 w-3.5" aria-hidden="true" />}
                  {activeDevice.id === 'ampul' && <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />}
                  {activeDevice.id === 'res' && <Wind className="h-3.5 w-3.5" aria-hidden="true" />}
                  {activeDevice.id === 'sigorta' && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                  Dönüşüm Zinciri
                </span>
              </div>

              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeDevice.name}
              </h3>

              {/* Transformation flow */}
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                {activeDevice.chain.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-emerald-200 bg-white px-3 py-1.5 text-xs font-bold text-emerald-900 sm:text-sm dark:border-emerald-800/70 dark:bg-slate-900 dark:text-emerald-200">
                      {step}
                    </span>
                    {idx < activeDevice.chain.length - 1 && (
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeDevice.description}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Amaçlanan Çıkış
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {activeDevice.usefulOutput}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Yan Etki / Kayıp
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {activeDevice.sideEffect}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100">
              <strong>Sınav İpucu:</strong> {activeDevice.examTip}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: 3-Tab Guide */}
      <section className="mt-14">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">02. Konu Özeti</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Dönüşümler, Güç Santralleri ve Güvenlik
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Elektrik enerjisi alt başlıkları"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/70"
          >
            {(
              [
                { id: 'donusum', label: 'Dönüşümler' },
                { id: 'santraller', label: 'Santraller' },
                { id: 'tasarruf', label: 'Güvenlik ve Tasarruf' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={guideTab === tab.id}
                onClick={() => setGuideTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  guideTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {guideInfo.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{guideInfo.subtitle}</p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {guideInfo.rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1.5 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <p className="text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-slate-100">
                  {row.label}
                </p>
                <p className="text-sm text-slate-700 sm:col-span-5 dark:text-slate-300">{row.detail}</p>
                <p className="text-xs font-medium text-emerald-800 sm:col-span-3 sm:text-right dark:text-emerald-300">
                  {row.meta}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-emerald-200 bg-emerald-50/60 px-6 py-3.5 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            {guideInfo.callout}
          </div>
        </div>
      </section>

      {/* Section 03: Interactive Electricity Consumption Calculator */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">03. Uygulama ve Hesaplama</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Elektrik Tüketimi ve Tasarruf Hesaplayıcı
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Bir cihaz seç veya kendi değerlerini girerek günlük–aylık enerji tüketimini
            (kWh) ve tahmini maliyeti anında hesapla.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap gap-2">
            {APPLIANCE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setPowerW(preset.power);
                  setHoursPerDay(preset.hours);
                  setDeviceCount(preset.count);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  powerW === preset.power &&
                  hoursPerDay === preset.hours &&
                  deviceCount === preset.count
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="power-w"
                className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Güç (Watt)</span>
                <span className="font-mono text-slate-900 tabular-nums dark:text-slate-100">{powerW} W</span>
              </label>
              <input
                id="power-w"
                type="range"
                min={10}
                max={3000}
                step={10}
                value={powerW}
                onChange={(e) => setPowerW(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>

            <div>
              <label
                htmlFor="hours-day"
                className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Günlük Süre</span>
                <span className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                  {hoursPerDay} saat
                </span>
              </label>
              <input
                id="hours-day"
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>

            <div>
              <label
                htmlFor="device-count"
                className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Cihaz Adedi</span>
                <span className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                  {deviceCount} adet
                </span>
              </label>
              <input
                id="device-count"
                type="range"
                min={1}
                max={10}
                step={1}
                value={deviceCount}
                onChange={(e) => setDeviceCount(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>

            <div>
              <label
                htmlFor="unit-price"
                className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Birim Fiyat</span>
                <span className="font-mono text-slate-900 tabular-nums dark:text-slate-100">
                  {formatTr(unitPrice, 2)} TL/kWh
                </span>
              </label>
              <input
                id="unit-price"
                type="range"
                min={1}
                max={6}
                step={0.25}
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Günlük Tüketim</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {formatTr(dailyKwh, 2)} <span className="text-xs font-normal">kWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Aylık Tüketim (30 Gün)</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {formatTr(monthlyKwh, 2)} <span className="text-xs font-normal">kWh</span>
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                Tahmini Aylık Maliyet
              </p>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-950 tabular-nums dark:text-emerald-100">
                {formatTr(monthlyCost, 2)} <span className="text-xs font-normal">TL</span>
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700 tabular-nums dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
            Formül: Tüketim (kWh) = [Güç (W) × Süre (saat) × Adet] ÷ 1000
          </div>
        </div>
      </section>

      {/* Section 04: Conversion Matching */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Pekiştirme Etkinliği</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Enerji Dönüşümü Eşleştirme (6 Örnek)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {matchAnswered}/{MATCH_ITEMS.length} seçildi · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{matchCorrect}</strong>
            </span>
            {matchAnswered > 0 && (
              <button
                type="button"
                onClick={() => setMatchAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {MATCH_ITEMS.map((item, idx) => {
            const picked = matchAnswers[item.id] ?? '';
            const answered = picked !== '';
            const isCorrect = picked === item.answer;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.clue}</p>
                    {answered && !isCorrect && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                        Doğru dönüşüm: <strong>{item.answer}</strong>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  <label htmlFor={`eed-match-${item.id}`} className="sr-only">
                    Örnek {idx + 1} için dönüşüm seç
                  </label>
                  <select
                    id={`eed-match-${item.id}`}
                    value={picked}
                    onChange={(e) =>
                      setMatchAnswers((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className={`h-10 w-full rounded-lg border px-3 text-xs font-medium transition-colors sm:w-64 ${
                      !answered
                        ? 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        : isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                          : 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100'
                    }`}
                  >
                    <option value="">Dönüşüm seç...</option>
                    {MATCH_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {answered &&
                    (isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                        aria-hidden="true"
                      />
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 05: 8-Question Solved Mini Quiz */}
      <section id="enerji-donusumu-testi" className="mt-14 scroll-mt-24">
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
                        cls =
                          'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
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
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                        aria-hidden="true"
                      />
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
          onClick={() => onNavigate({ name: 'charged-bodies-electroscope' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Elektrik Yüklü Cisimler ve Elektroskop
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'subject-detail',
                slug: 'fen-bilimleri',
                unitId: 'fen-7',
              })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Fen Bilimleri Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'fen-bilimleri' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Branş Denemesi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
