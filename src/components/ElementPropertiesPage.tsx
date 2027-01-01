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

interface ElementPropertiesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type ElementClass = 'metal' | 'semi' | 'nonmetal' | 'noble';

interface ClassProfile {
  id: ElementClass;
  name: string;
  position: string;
  examples: string;
  accentCard: string;
  accentText: string;
  badge: string;
  properties: { label: string; value: string }[];
  exceptionNote: string;
}

const CLASS_PROFILES: ClassProfile[] = [
  {
    id: 'metal',
    name: 'Metaller',
    position: 'Tablonun sol ve orta bölümü (1A’daki H hariç)',
    examples: 'Li, Na, Mg, Al, Fe, Cu, Au, Ag, Hg',
    accentCard: 'border-blue-200 bg-blue-50/50',
    accentText: 'text-blue-900',
    badge: 'bg-blue-100 text-blue-900 border-blue-200',
    properties: [
      { label: 'Yüzey Görünümü', value: 'Parlaktır' },
      { label: 'Isı ve Elektrik İletimi', value: 'İyi iletir' },
      { label: 'Oda Sıcaklığı (25 °C)', value: 'Cıva (Hg) hariç katıdır' },
      { label: 'İşlenebilirlik', value: 'Tel ve levha hâline getirilebilir' },
      { label: 'Bileşik / İyon Eğilimi', value: 'Elektron verir (+ katyon); kendi aralarında alaşım yapar' },
      { label: 'Erime ve Kaynama Noktası', value: 'Genellikle yüksektir' },
    ],
    exceptionNote:
      'İstisna: Cıva (Hg) oda sıcaklığında sıvı hâlde bulunan tek metaldir. Ayrıca metaller kendi aralarında bileşik oluşturmaz, alaşım (çelik, pirinç, tunç) oluşturur.',
  },
  {
    id: 'semi',
    name: 'Yarı Metaller',
    position: 'Metaller ile ametaller arasındaki basamaklı sınır',
    examples: 'Bor (B), Silisyum (Si), Germanyum (Ge), Arsenik (As)',
    accentCard: 'border-amber-200 bg-amber-50/50',
    accentText: 'text-amber-900',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    properties: [
      { label: 'Yüzey Görünümü', value: 'Parlak veya mat olabilir' },
      { label: 'Isı ve Elektrik İletimi', value: 'Metallerden az, ametallerden fazla (yarı iletken)' },
      { label: 'Oda Sıcaklığı (25 °C)', value: 'Tamamı katıdır' },
      { label: 'İşlenebilirlik', value: 'Kırılgan değildir, işlenebilir' },
      { label: 'Genel Özellik', value: 'Fiziksel olarak metallere, kimyasal olarak ametallere benzer' },
      { label: 'Sıcaklık Etkisi', value: 'Sıcaklık arttıkça elektrik iletkenliği artar' },
    ],
    exceptionNote:
      'LGS İpucu: İlk 18 element içindeki iki yarı metal Bor (B, Z=5) ve Silisyum (Si, Z=14) elementleridir.',
  },
  {
    id: 'nonmetal',
    name: 'Ametaller',
    position: 'Tablonun sağ tarafı (4A–7A) ve en soldaki Hidrojen (H)',
    examples: 'H, C, N, O, F, P, S, Cl, Br, I',
    accentCard: 'border-emerald-200 bg-emerald-50/50',
    accentText: 'text-emerald-900',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    properties: [
      { label: 'Yüzey Görünümü', value: 'Mattır' },
      { label: 'Isı ve Elektrik İletimi', value: 'İyi iletmez (grafit hariç)' },
      { label: 'Oda Sıcaklığı (25 °C)', value: 'Katı (C, S, P), sıvı (Br) veya gaz (H, N, O, F, Cl)' },
      { label: 'İşlenebilirlik', value: 'Kırılgandır; tel ve levha hâline getirilemez' },
      { label: 'Bileşik / İyon Eğilimi', value: 'Elektron alır (− anyon); hem kendi aralarında hem metallerle bileşik yapar' },
      { label: 'Erime ve Kaynama Noktası', value: 'Genellikle düşüktür' },
    ],
    exceptionNote:
      'İstisnalar: Hidrojen (H) 1A’da olmasına rağmen ametaldir. Karbonun grafit formu ametal olmasına rağmen elektriği iletir.',
  },
  {
    id: 'noble',
    name: 'Soygazlar (8A)',
    position: 'Periyodik tablonun en sağındaki 8A sütunu',
    examples: 'Helyum (He), Neon (Ne), Argon (Ar), Kripton (Kr)',
    accentCard: 'border-violet-200 bg-violet-50/50',
    accentText: 'text-violet-900',
    badge: 'bg-violet-100 text-violet-900 border-violet-200',
    properties: [
      { label: 'Yüzey Görünümü', value: 'Renksiz, kokusuz gaz' },
      { label: 'Isı ve Elektrik İletimi', value: 'Normal koşullarda iyi iletmez' },
      { label: 'Oda Sıcaklığı (25 °C)', value: 'Tek atomlu gaz hâlindedir' },
      { label: 'Kimyasal Kararlılık', value: 'Son katmanları doludur; bileşik oluşturmaz' },
      { label: 'Özel Kullanım', value: 'Yüksek voltajlı tüplerde renkli ışık verir' },
      { label: 'Erime ve Kaynama Noktası', value: 'Çok düşüktür' },
    ],
    exceptionNote:
      'İstisna: Helyum (He) son katmanında 2 elektron bulundurmasına rağmen kararlı olduğu için 2A değil, 8A soygazlar grubundadır.',
  },
];

const COMPARISON_MATRIX: {
  criterion: string;
  metal: string;
  semi: string;
  nonmetal: string;
  noble: string;
}[] = [
  {
    criterion: 'Oda Sıcaklığındaki Hâli',
    metal: 'Katı (Hg sıvı)',
    semi: 'Katı',
    nonmetal: 'Katı, sıvı, gaz',
    noble: 'Tek atomlu gaz',
  },
  {
    criterion: 'Parlaklık',
    metal: 'Parlak',
    semi: 'Parlak veya mat',
    nonmetal: 'Mat',
    noble: 'Renksiz gaz',
  },
  {
    criterion: 'Isı & Elektrik İletkenliği',
    metal: 'İyi iletir',
    semi: 'Orta (yarı iletken)',
    nonmetal: 'İletmez (grafit hariç)',
    noble: 'İyi iletmez',
  },
  {
    criterion: 'Tel & Levha Olma',
    metal: 'Evet, işlenir',
    semi: 'İşlenebilir',
    nonmetal: 'Hayır, kırılgandır',
    noble: 'Gaz hâlde',
  },
  {
    criterion: 'Bileşik Oluşturma',
    metal: 'Ametallerle (kendi içinde alaşım)',
    semi: 'Sınırlı / kovalent',
    nonmetal: 'Kendi içinde ve metallerle',
    noble: 'Oluşturmaz (kararlı)',
  },
  {
    criterion: 'Elektron Alışverişi',
    metal: 'Elektron verir (+)',
    semi: 'Paylaşma / orta',
    nonmetal: 'Elektron alır (−)',
    noble: 'Alışveriş yapmaz',
  },
];

interface EverydayElement {
  symbol: string;
  name: string;
  category: ElementClass;
  state: 'Katı' | 'Sıvı' | 'Gaz';
  use: string;
}

const EVERYDAY_ELEMENTS: EverydayElement[] = [
  { symbol: 'Fe', name: 'Demir', category: 'metal', state: 'Katı', use: 'İnşaat iskeletleri, raylar ve çelik üretimi' },
  { symbol: 'Cu', name: 'Bakır', category: 'metal', state: 'Katı', use: 'Elektrik kabloları ve ısı iletken borular' },
  { symbol: 'Al', name: 'Alüminyum', category: 'metal', state: 'Katı', use: 'Uçak gövdesi, folyo ve hafif mutfak araçları' },
  { symbol: 'Au', name: 'Altın', category: 'metal', state: 'Katı', use: 'Mücevherat ve korozyonsuz devre bağlantıları' },
  { symbol: 'Hg', name: 'Cıva', category: 'metal', state: 'Sıvı', use: 'Eski tip termometreler ve barometreler' },
  { symbol: 'B', name: 'Bor', category: 'semi', state: 'Katı', use: 'Isıya dayanıklı cam (borcam), deterjan, roket yakıtı' },
  { symbol: 'Si', name: 'Silisyum', category: 'semi', state: 'Katı', use: 'Bilgisayar çipleri, güneş panelleri ve cam' },
  { symbol: 'Ge', name: 'Germanyum', category: 'semi', state: 'Katı', use: 'Fiber optik kablolar ve transistörler' },
  { symbol: 'H', name: 'Hidrojen', category: 'nonmetal', state: 'Gaz', use: 'Suyun yapısı ve roket / temiz enerji yakıtları' },
  { symbol: 'C', name: 'Karbon', category: 'nonmetal', state: 'Katı', use: 'Canlıların yapı taşı, elmas, kurşun kalem (grafit)' },
  { symbol: 'N', name: 'Azot', category: 'nonmetal', state: 'Gaz', use: 'Havanın %78’i ve tarım gübreleri' },
  { symbol: 'O', name: 'Oksijen', category: 'nonmetal', state: 'Gaz', use: 'Solunum, yanma olayları ve dalgıç tüpleri' },
  { symbol: 'Cl', name: 'Klor', category: 'nonmetal', state: 'Gaz', use: 'İçme suyu ve havuzların dezenfeksiyonu' },
  { symbol: 'Br', name: 'Brom', category: 'nonmetal', state: 'Sıvı', use: 'Oda sıcaklığında sıvı tek ametal; alev geciktiriciler' },
  { symbol: 'He', name: 'Helyum', category: 'noble', state: 'Gaz', use: 'Uçan balonlar ve MR cihazı soğutma sistemleri' },
  { symbol: 'Ne', name: 'Neon', category: 'noble', state: 'Gaz', use: 'Renkli reklam tabelaları ve göstergeler' },
  { symbol: 'Ar', name: 'Argon', category: 'noble', state: 'Gaz', use: 'Ampul içi koruyucu gaz ve kaynak işlemleri' },
];

interface DetectiveItem {
  id: string;
  clues: string;
  answer: ElementClass;
  explanation: string;
}

const DETECTIVE_DRILLS: DetectiveItem[] = [
  {
    id: 'det-1',
    clues: 'Parlak gri görünümlü, çekiçle dövülerek ince levha yapılabilen ve elektrik kablosu olarak kullanılabilen katı element.',
    answer: 'metal',
    explanation: 'Parlaklık, dövülüp şekil alma ve yüksek elektrik iletkenliği metallerin temel özellikleridir.',
  },
  {
    id: 'det-2',
    clues: 'Oda sıcaklığında sıvı hâlde bulunmasına rağmen parlak olan ve elektriği çok iyi ileten element.',
    answer: 'metal',
    explanation: 'Bu element cıvadır (Hg); oda sıcaklığında sıvı olan tek metaldir.',
  },
  {
    id: 'det-3',
    clues: 'Mat sarı renkli, kırılgan, ısı ve elektriği iletmeyen katı element.',
    answer: 'nonmetal',
    explanation: 'Matlık, kırılganlık ve yalıtkanlık ametallere (örneğin kükürt, S) aittir.',
  },
  {
    id: 'det-4',
    clues: 'Oda sıcaklığında katıdır; ısıtıldığında elektrik iletkenliği artar ve güneş panellerinin yapısında kullanılır.',
    answer: 'semi',
    explanation: 'Yarı metaller (özellikle Silisyum, Si) elektronik ve güneş panellerinde tercih edilir.',
  },
  {
    id: 'det-5',
    clues: 'Tek atomlu gaz hâlindedir, hiçbir elementle kolay kolay tepkimeye girmez ve ampullerin içinde koruyucu gaz olarak kullanılır.',
    answer: 'noble',
    explanation: 'Kararlı tek atomlu gazlar 8A grubundaki soygazlardır (ör. Argon, Ar).',
  },
  {
    id: 'det-6',
    clues: '1A grubunda yer almasına rağmen oda sıcaklığında gazdır, kırılganlık gösterir ve elektron almaya/paylaşmaya yatkındır.',
    answer: 'nonmetal',
    explanation: 'Bu istisna element Hidrojen’dir (H); 1A grubunda yer alan tek ametaldir.',
  },
];

interface ElementQuizQ {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const ELEMENT_QUIZ: ElementQuizQ[] = [
  {
    id: 'eq-1',
    stem: 'Bir öğrenci laboratuvarda incelediği X elementiyle ilgili şu gözlemleri not ediyor:\n• Oda sıcaklığında katıdır.\n• Çekiçle vurulduğunda parçalanır (kırılgandır).\n• Elektrik devresine bağlandığında ampul yanmaz.\nBuna göre X elementi aşağıdakilerden hangisi olabilir?',
    options: ['Demir (Fe)', 'Alüminyum (Al)', 'Kükürt (S)', 'Silisyum (Si)'],
    correctIndex: 2,
    explanation:
      'Katı, kırılgan ve elektriği iletmeyen element ametaldir. Verilen seçeneklerde ametal olan element kükürttür (S).',
  },
  {
    id: 'eq-2',
    stem: 'Metaller ile ilgili aşağıda verilen ifadelerden hangisi yanlıştır?',
    options: [
      'Isı ve elektriği iyi iletirler.',
      'Kendi aralarında bileşik oluşturmaz, alaşım yaparlar.',
      'Oda sıcaklığında tamamı katı hâldedir.',
      'Tel ve levha hâline getirilebilirler.',
    ],
    correctIndex: 2,
    explanation:
      'Metallerin tamamı katı değildir; cıva (Hg) oda sıcaklığında sıvı hâlde bulunan bir metaldir.',
  },
  {
    id: 'eq-3',
    stem: 'Aşağıdaki elementlerden hangisi sınıfı bakımından diğer üçünden farklıdır?',
    options: ['Hidrojen (H)', 'Oksijen (O)', 'Bor (B)', 'Azot (N)'],
    correctIndex: 2,
    explanation:
      'Hidrojen, Oksijen ve Azot ametaldir; Bor (B) ise bir yarı metaldir.',
  },
  {
    id: 'eq-4',
    stem: 'Ametal olmasına rağmen özel yapısı sayesinde elektrik akımını iletebilen element aşağıdakilerden hangisidir?',
    options: ['Karbon (Grafit)', 'Argon', 'Klor', 'Kükürt'],
    correctIndex: 0,
    explanation:
      'Karbonun grafit formu (örneğin kalem ucu) ametal olmasına karşın elektriği iletmesiyle bilinen önemli bir istisnadır.',
  },
  {
    id: 'eq-5',
    stem: 'Bilgisayar çipi, güneş paneli ve ısıya dayanıklı cam üretiminde tercih edilen elementler hangi sınıfın özelliğini taşır?',
    options: [
      'Oda sıcaklığında tek atomlu gazdırlar.',
      'Fiziksel olarak metallere, kimyasal olarak ametallere benzerler.',
      'Kendi aralarında yalnızca alaşım oluştururlar.',
      'Elektron vererek yalnızca +1 yüklü iyon olurlar.',
    ],
    correctIndex: 1,
    explanation:
      'Silisyum ve Bor yarı metaldir; fiziksel olarak metallere, kimyasal olarak ametallere benzerler ve yarı iletkendirler.',
  },
  {
    id: 'eq-6',
    stem: 'Soygazlar (8A grubu) ile ilgili aşağıdaki özelliklerden hangisi doğrudur?',
    options: [
      'Oda sıcaklığında iki atomlu moleküller hâlinde bulunurlar.',
      'Diğer elementlerle kolaylıkla bileşik oluştururlar.',
      'Kararlı yapıdadırlar ve tamamı oda sıcaklığında tek atomlu gaz hâlindedir.',
      'Periyodik tablonun en sol sütununda yer alırlar.',
    ],
    correctIndex: 2,
    explanation:
      'Soygazlar son katmanları dolu olduğu için kararlıdır, bileşik oluşturmaz ve oda sıcaklığında tek atomlu gaz hâlindedir.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ElementPropertiesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ElementPropertiesPageProps) {
  const [activeClass, setActiveClass] = useState<ElementClass>('metal');
  const [elementFilter, setElementFilter] = useState<'all' | ElementClass>('all');
  const [detectiveAnswers, setDetectiveAnswers] = useState<Record<string, ElementClass>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-4');
  const activeProfile =
    CLASS_PROFILES.find((p) => p.id === activeClass) ?? CLASS_PROFILES[0];

  const filteredElements =
    elementFilter === 'all'
      ? EVERYDAY_ELEMENTS
      : EVERYDAY_ELEMENTS.filter((el) => el.category === elementFilter);

  const detectiveAnswered = Object.keys(detectiveAnswers).length;
  const detectiveCorrect = DETECTIVE_DRILLS.filter(
    (d) => detectiveAnswers[d.id] === d.answer
  ).length;

  const quizAnswered = ELEMENT_QUIZ.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const quizCorrect = ELEMENT_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const badgeByClass: Record<ElementClass, string> = {
    metal: 'bg-blue-50 text-blue-900 border-blue-200',
    semi: 'bg-amber-50 text-amber-900 border-amber-200',
    nonmetal: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    noble: 'bg-violet-50 text-violet-900 border-violet-200',
  };

  const labelByClass: Record<ElementClass, string> = {
    metal: 'Metal',
    semi: 'Yarı Metal',
    nonmetal: 'Ametal',
    noble: 'Soygaz',
  };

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
        <span className="text-slate-900 dark:text-slate-100">Elementlerin Özellikleri</span>
      </nav>

      {/* Header */}
      <header className="mt-5 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Fen Bilimleri · 4. Ünite: Madde ve Endüstri · Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Elementlerin Özellikleri
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Metaller, yarı metaller, ametaller ve soygazların fiziksel ve kimyasal
            özelliklerini karşılaştır; günlük hayat örneklerini ve LGS’de en sık
            sorulan istisnaları uygulamalı olarak pekiştir.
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

      <MatterUnitNav active="element-properties" onNavigate={onNavigate} />

      {/* Summary Strip */}
      <div className="grid grid-cols-2 divide-y divide-slate-200 border-b border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Bölüm & Katsayı</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            Sayısal · ×4
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Element Sınıfları</p>
          <p className="mt-1 font-mono text-sm font-semibold text-emerald-800 dark:text-emerald-300">
            Metal · Yarı Metal · Ametal · Soygaz
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Kritik İstisnalar</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
            Hg · H · He · Grafit
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Konu Testi</p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            6 çözümlü soru
          </p>
        </div>
      </div>

      {/* SECTION 1: 4 Element Classes Explorer + Comparison Table */}
      <section className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              1. Dört Element Sınıfını İncele
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir sınıf seçerek özellik kartını, örnek elementleri ve kritik
              istisnaları gör.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Element sınıfları"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {CLASS_PROFILES.map((profile) => {
              const active = profile.id === activeClass;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveClass(profile.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {profile.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Class Detail Card */}
        <div className={`mt-5 rounded-xl border p-5 sm:p-6 ${activeProfile.accentCard}`}>
          <div className="flex flex-col gap-3 border-b border-slate-200/80 pb-4 sm:flex-row sm:items-start sm:justify-between dark:border-slate-700/80">
            <div>
              <h3 className={`font-display text-2xl font-bold ${activeProfile.accentText}`}>
                {activeProfile.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                Periyodik tablodaki yeri: {activeProfile.position}
              </p>
            </div>
            <span
              className={`self-start rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${activeProfile.badge}`}
            >
              Örnekler: {activeProfile.examples}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeProfile.properties.map((prop) => (
              <div
                key={prop.label}
                className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{prop.label}</p>
                <p className="mt-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  {prop.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:text-amber-100">
            <strong>Dikkat Edilmesi Gereken Nokta: </strong>
            {activeProfile.exceptionNote}
          </div>
        </div>

        {/* Side-by-side Comparison Matrix */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-slate-950">
                <th className="px-4 py-3 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Özellik
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-blue-900 dark:text-blue-200">
                  Metaller
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-amber-900 dark:text-amber-200">
                  Yarı Metaller
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Ametaller
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-violet-900">
                  Soygazlar
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.criterion} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {row.criterion}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">{row.metal}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">{row.semi}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">{row.nonmetal}</td>
                  <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">{row.noble}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 2: Everyday Elements Explorer */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              2. Günlük Hayattan Örnek Elementler
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              LGS sorularında sıkça karşılaşılan elementleri sınıfına göre filtrele.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Tümü (${EVERYDAY_ELEMENTS.length})` },
                { id: 'metal', label: 'Metaller' },
                { id: 'semi', label: 'Yarı Metaller' },
                { id: 'nonmetal', label: 'Ametaller' },
                { id: 'noble', label: 'Soygazlar' },
              ] as const
            ).map((btn) => {
              const active = elementFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setElementFilter(btn.id)}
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

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredElements.map((el) => (
            <div
              key={el.symbol}
              className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border font-mono text-base font-bold ${badgeByClass[el.category]}`}
              >
                {el.symbol}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{el.name}</p>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {labelByClass[el.category]} · {el.state}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {el.use}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Element Detective Drill */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              3. Laboratuvar Dedektifi: Hangi Sınıf?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verilen deney gözlemlerinden hareketle elementin hangi sınıfa ait olduğunu
              tahmin et.
            </p>
          </div>
          {detectiveAnswered > 0 && (
            <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {detectiveCorrect}/{DETECTIVE_DRILLS.length} doğru
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DETECTIVE_DRILLS.map((item) => {
            const chosen = detectiveAnswers[item.id];
            const answered = chosen !== undefined;
            const isCorrect = answered && chosen === item.answer;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                  {item.clues}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-1.5">
                  {(['metal', 'semi', 'nonmetal', 'noble'] as const).map((cat) => {
                    const selected = chosen === cat;
                    const correctOpt = cat === item.answer;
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
                        key={cat}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDetectiveAnswers((prev) => ({
                            ...prev,
                            [item.id]: cat,
                          }))
                        }
                        className={`h-8 rounded-md border px-2 text-[11px] font-semibold transition-colors disabled:cursor-default ${cls}`}
                      >
                        {labelByClass[cat]}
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
              4. Elementlerin Özellikleri Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Seçeneğe tıkladığında doğru yanıtı ve açıklamasını anında gör.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered}/{ELEMENT_QUIZ.length} yanıtlandı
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
          {ELEMENT_QUIZ.map((question, qIdx) => {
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
                <p className="mt-2 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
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
          onClick={() => onNavigate({ name: 'periodic-properties' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Önceki: Periyodik Sistemin Özellikleri
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'physical-chemical-changes' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki: Fiziksel ve Kimyasal Değişimler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
