import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TransitionExpressionsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type TransitionTab = 'rehber' | 'laboratuvar' | 'bosluk' | 'test';

interface ConnectorLabOption {
  word: string;
  valid: boolean;
  note: string;
}

interface ConnectorLabCase {
  id: number;
  title: string;
  firstClause: string;
  secondClause: string;
  options: ConnectorLabOption[];
}

const LAB_CASES: ConnectorLabCase[] = [
  {
    id: 1,
    title: 'Zıt Yönlü İki Yargı',
    firstClause: 'Spor yapmayı çok seviyor',
    secondClause: 'yoğun iş temposu yüzünden yürüyüşe vakit ayıramıyor.',
    options: [
      {
        word: 'ancak',
        valid: true,
        note: 'Uyumlu! Düşüncenin yönünü olumludan (seviyor) olumsuza (vakit ayıramıyor) çevirir.',
      },
      {
        word: 'buna rağmen',
        valid: true,
        note: 'Uyumlu! Beklenen durumun aksine gerçekleşen zıt sonucu bağlar.',
      },
      {
        word: 'üstelik',
        valid: false,
        note: 'Uyumsuz. “Üstelik” aynı yöndeki yargıyı destekler; burada iki cümle zıttır.',
      },
      {
        word: 'kısacası',
        valid: false,
        note: 'Uyumsuz. “Kısacası” özetleme yapar; zıtlık ilişkisini kurmaz.',
      },
    ],
  },
  {
    id: 2,
    title: 'Aynı Yönlü Destekleme',
    firstClause: 'Düzenli uyku dikkati artırır',
    secondClause: 'bağışıklık sistemini de güçlendirir.',
    options: [
      {
        word: 'üstelik',
        valid: true,
        note: 'Uyumlu! İlk olumlu bilgiye aynı yönde yeni ve güçlü bir yarar ekler.',
      },
      {
        word: 'ayrıca',
        valid: true,
        note: 'Uyumlu! Ek bilgi ve destekleme ilişkisi kurar.',
      },
      {
        word: 'ama',
        valid: false,
        note: 'Uyumsuz. İki yargı da olumludur; yön değişimi olmadığı için “ama” kullanılamaz.',
      },
      {
        word: 'oysa',
        valid: false,
        note: 'Uyumsuz. “Oysa” karşıtlık bildirir ve cümlenin anlam akışını bozar.',
      },
    ],
  },
  {
    id: 3,
    title: 'Özet ve Sonuç',
    firstClause: 'Tarihî yerler bilgi kazandırır, sanat eserleri zevkimizi inceltir',
    secondClause: 'kültür gezileri bizi her yönden besler.',
    options: [
      {
        word: 'kısacası',
        valid: true,
        note: 'Uyumlu! Önceki iki açıklamayı tek ve kapsayıcı bir cümlede özetler.',
      },
      {
        word: 'sonuç olarak',
        valid: true,
        note: 'Uyumlu! Sıralanan örneklerden genel bir sonuca ulaşır.',
      },
      {
        word: 'fakat',
        valid: false,
        note: 'Uyumsuz. İki bölüm arasında çelişki ya da yön değişimi yoktur.',
      },
      {
        word: 'örneğin',
        valid: false,
        note: 'Uyumsuz. Son cümle özel bir örnek değil, genel bir özet yargıdır.',
      },
    ],
  },
];

interface GapItem {
  id: number;
  before: string;
  after: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const GAP_DRILLS: GapItem[] = [
  {
    id: 1,
    before: 'Hava tahminleri güneşli gösteriyordu;',
    after: 'öğleden sonra aniden sağanak yağış başladı.',
    options: ['üstelik', 'ne var ki', 'kısacası', 'örneğin'],
    correctIndex: 1,
    explanation:
      'Güneşli beklentiyle sağanak yağış arasında zıtlık vardır; “ne var ki” düşüncenin yönünü değiştirir.',
  },
  {
    id: 2,
    before: 'Çok düzenli not tutuyor;',
    after: 'her akşam beş dakika tekrar yaparak bilgilerini pekiştiriyor.',
    options: ['oysa', 'buna karşın', 'ayrıca', 'halbuki'],
    correctIndex: 2,
    explanation:
      'İki cümle de öğrencinin olumlu çalışma alışkanlığını desteklediği için “ayrıca” uygundur.',
  },
  {
    id: 3,
    before: 'Bu romanda olaylar çok ağır ilerliyor;',
    after: 'okurken sıkılmamak elde değil.',
    options: ['sonuç olarak', 'ama', 'halbuki', 'ne var ki'],
    correctIndex: 0,
    explanation:
      'İlk yargının doğal sonucunu aktardığı için “sonuç olarak” ifadesi doğru bağlantıyı kurar.',
  },
  {
    id: 4,
    before: 'Kardeşim erken yattı',
    after: 'sabah okul servisini yine de kaçırdı.',
    options: ['yani', 'özellikle', 'buna rağmen', 'örneğin'],
    correctIndex: 2,
    explanation:
      'Erken yatmasına karşın servisi kaçırması beklenmeyen bir durumdur; “buna rağmen” uygundur.',
  },
  {
    id: 5,
    before: 'Taze meyveler pek çok vitamin içerir;',
    after: 'portakal ve kivi C vitamini bakımından oldukça zengindir.',
    options: ['oysaki', 'örneğin', 'fakat', 'ancak'],
    correctIndex: 1,
    explanation:
      'Portakal ve kivi, genel yargıyı somutlaştıran örnekler olduğu için “örneğin” getirilmelidir.',
  },
  {
    id: 6,
    before: 'Kitapları çok seviyor',
    after: 'şiir kitaplarına ayrı bir ilgi duyuyor.',
    options: ['oysa', 'özellikle', 'buna karşın', 'yine de'],
    correctIndex: 1,
    explanation:
      'Genel sevgi içinde şiir kitaplarını öne çıkarıp vurguladığı için “özellikle” uygundur.',
  },
];

interface MiniQuestion {
  id: number;
  stem: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const MINI_TEST: MiniQuestion[] = [
  {
    id: 1,
    stem: 'Aşağıdaki cümlelerin hangisinde düşüncenin yönünü değiştiren bir ifade KULLANILMIŞTIR?',
    options: [
      'Güneşli bir gündü, ayrıca rüzgâr da hafifçe esiyordu.',
      'Projeye çok emek verdi; ne var ki sunum günü hastalandı.',
      'Kısacası hepimiz bu etkinlikten çok memnun ayrıldık.',
      'Özellikle fen bilimleri deneylerini büyük ilgiyle izledi.',
    ],
    correctIndex: 1,
    explanation:
      '“Ne var ki” ifadesi cümleyi olumlu bir çabadan (emek verdi) olumsuz bir duruma (hastalandı) çevirmiştir.',
  },
  {
    id: 2,
    stem: '“Eski mahallemize taşınalı bir yıl oldu; ---- çocukluk arkadaşlarımla hâlâ her hafta görüşüyorum.”\nBoş bırakılan yere aşağıdakilerden hangisi getirilirse anlam en uygun olur?',
    options: ['buna rağmen', 'örneğin', 'kısacası', 'açıkçası'],
    correctIndex: 0,
    explanation:
      'Taşınmış olmanın getirebileceği ayrılığa karşın görüşmenin sürmesi zıtlık taşır; “buna rağmen” doğru bağlaçtır.',
  },
  {
    id: 3,
    stem: '“Başka bir deyişle” ifadesi bir metinde hangi amaçla kullanılır?',
    options: [
      'Düşüncenin yönünü tam tersine çevirmek için',
      'Söylenen bir yargıyı farklı kelimelerle açıklamak için',
      'Metnin sonunda zaman bilgisi vermek için',
      'İki kişinin konuşmasını birbirinden ayırmak için',
    ],
    correctIndex: 1,
    explanation:
      '“Başka bir deyişle / yani” ifadeleri önceki düşünceyi daha anlaşılır biçimde yeniden açıklar.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki ifadelerden hangisi “özetleyen ve sonuç bildiren” bir bağlantı ifadesidir?',
    options: ['Oysaki', 'Üstelik', 'Özetle', 'Fakat'],
    correctIndex: 2,
    explanation:
      '“Özetle” (kısacası, sonuç olarak) anlatılanları derleyip sonuca bağlar.',
  },
  {
    id: 5,
    stem: '“Sınav sorularını çözerken önce kolayları bitirdim ---- zamanı çok verimli kullandım.”\nBu cümledeki boşluğa hangi ifade getirilmelidir?',
    options: ['ama', 'böylece', 'oysa', 'halbuki'],
    correctIndex: 1,
    explanation:
      'Kolay soruları önce çözmenin doğal sonucu zamanı verimli kullanmaktır; “böylece” sonucu bağlar.',
  },
  {
    id: 6,
    stem: '“Bahçeyi baştan sona temizledik; ---- kırık bankları onarıp yeni fidanlar diktik.”\nBu cümlede boş bırakılan yere aşağıdakilerden hangisi getirilemez?',
    options: ['üstelik', 'ayrıca', 'bununla birlikte', 'ne var ki'],
    correctIndex: 3,
    explanation:
      'İki cümle de aynı yönde (yapılan güzel işler) ilerlediği için zıtlık bildiren “ne var ki” kullanılamaz.',
  },
  {
    id: 7,
    stem: '“Çok susamıştı; ---- masadaki sürahiden bir yudum bile almadı.”\nBoşluğa aşağıdaki ifadelerden hangisinin getirilmesi anlamca EN UYGUNDUR?',
    options: ['yani', 'halbuki', 'kısacası', 'sonuç olarak'],
    correctIndex: 1,
    explanation:
      'Çok susamış olmasına rağmen su içmemesi çelişkili bir durumdur; “halbuki” (ama / ne var ki) uygundur.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki cümlelerin hangisinde “ama” sözcüğünün yerine “özellikle” getirilemez, ancak “lakin” getirilebilir?',
    options: [
      'Sabah erkenden kalkıp yürüyüş yaptık, ardından kahvaltı ettik.',
      'Toplantıya yetişmek istedi ama trafik çok yoğundu.',
      'Özetle bu film herkesin izleyebileceği bir yapım.',
      'Örneğin yürüyüş ve yüzme kalp sağlığını destekler.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneğindeki “ama” tam bir zıtlık kurar; yerine eş görevli “lakin / fakat” getirilebilir, “özellikle” getirilemez.',
  },
  {
    id: 9,
    stem: '“Sabah yürüyüşü yapmak enerjimizi yükseltir. ---- gün içinde kendimizi daha zinde ve odaklanmış hissederiz.”\nBoş bırakılan yere aşağıdakilerden hangisi getirilirse destekleyici bir bağ kurulur?',
    options: ['Oysa', 'Hatta', 'Fakat', 'Buna karşın'],
    correctIndex: 1,
    explanation:
      '“Hatta” ilk olumlu yargıyı daha güçlü bir ifadeyle pekiştirir; diğer seçenekler yön değiştiricidir.',
  },
  {
    id: 10,
    stem: 'Aşağıdaki eşleştirmelerden hangisi YANLIŞTIR?',
    options: [
      'Düşüncenin yönünü değiştirme → ama, oysa, ne var ki',
      'Destekleyici / açıklayıcı → üstelik, ayrıca, başka bir deyişle',
      'Özetleyen / sonuç bildiren → kısacası, özetle, sonuç olarak',
      'Düşüncenin yönünü değiştirme → kısacası, özellikle, örneğin',
    ],
    correctIndex: 3,
    explanation:
      '“Kısacası” özetleme, “özellikle” ve “örneğin” destekleme–örnekleme ifadeleridir; düşüncenin yönünü değiştirmezler.',
  },
];

const TABS: { id: TransitionTab; label: string }[] = [
  { id: 'rehber', label: 'Konu Rehberi' },
  { id: 'laboratuvar', label: 'Bağlaç Değiştirici (3)' },
  { id: 'bosluk', label: 'Boşluk Doldurma (6)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function TransitionExpressionsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TransitionExpressionsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<TransitionTab>('rehber');
  const [selectedCaseId, setSelectedCaseId] = useState(LAB_CASES[0].id);
  const [selectedWord, setSelectedWord] = useState<string>(LAB_CASES[0].options[0].word);
  const [gapAnswers, setGapAnswers] = useState<Record<number, number>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentCase =
    LAB_CASES.find((c) => c.id === selectedCaseId) ?? LAB_CASES[0];
  const currentLabOption =
    currentCase.options.find((o) => o.word === selectedWord) ?? currentCase.options[0];

  const gapScore = useMemo(
    () =>
      GAP_DRILLS.reduce(
        (acc, item) => acc + (gapAnswers[item.id] === item.correctIndex ? 1 : 0),
        0
      ),
    [gapAnswers]
  );

  const testScore = useMemo(
    () =>
      MINI_TEST.reduce(
        (acc, q) => acc + (testAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [testAnswers]
  );

  const testAnsweredCount = Object.keys(testAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 3. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'real-fictional-elements' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Gerçek & Kurgusal
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'story-elements' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Hikâye Unsurları
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-3')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '3. Ünite Tamamlandı' : '3. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 3. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Geçiş ve Bağlantı İfadeleri
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Metinde düşünceler arasındaki bağı kuran yön değiştirici, destekleyici–açıklayıcı
          ve özetleyici ifadeleri tanıyarak boşluk doldurma ve anlam akışı sorularını
          kolayca çöz.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Yön Değiştiren', sub: 'ama, fakat, oysa, ne var ki' },
            { title: 'Destekleyen', sub: 'üstelik, hatta, ayrıca, örneğin' },
            { title: 'Özet / Sonuç', sub: 'kısacası, özetle, sonuç olarak' },
            { title: 'Mini Test', sub: '10 çözümlü LGS sorusu' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Geçiş ve bağlantı ifadeleri bölümleri"
        className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === tab.id
                ? 'bg-[#0F2D59] text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="mt-6 space-y-6">
        {activeTab === 'rehber' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <section className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-800/70">
                <h2 className="font-display text-base font-bold text-rose-950 dark:text-rose-100">
                  1. Düşüncenin Yönünü Değiştirenler
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  Olumludan olumsuza ya da olumsuzdan olumluya geçiş sağlar; zıtlık ve
                  beklenmeyen durum bildirir.
                </p>
                <p className="mt-3 rounded-lg border border-rose-200 bg-white p-3 text-xs leading-relaxed font-medium text-rose-900 dark:border-rose-800/70 dark:bg-slate-900 dark:text-rose-200">
                  ama, fakat, lakin, ancak, oysa, oysaki, halbuki, ne var ki, buna
                  rağmen, buna karşın, yine de
                </p>
              </section>

              <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-800/70">
                <h2 className="font-display text-base font-bold text-emerald-950 dark:text-emerald-100">
                  2. Destekleyici ve Açıklayıcılar
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  Önceki yargıyla aynı yönde ilerler; ek bilgi verir, vurgu yapar veya
                  örneklendirir.
                </p>
                <p className="mt-3 rounded-lg border border-emerald-200 bg-white p-3 text-xs leading-relaxed font-medium text-emerald-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-emerald-200">
                  özellikle, hatta, üstelik, ayrıca, bununla birlikte, yani, açıkçası,
                  başka bir deyişle, örneğin, mesela
                </p>
              </section>

              <section className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 dark:border-blue-800/70">
                <h2 className="font-display text-base font-bold text-blue-950 dark:text-blue-100">
                  3. Özetleyen ve Sonuç Bildirenler
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  Anlatılanları toparlar, genel bir yargıya veya doğal bir sonuca bağlar.
                </p>
                <p className="mt-3 rounded-lg border border-blue-200 bg-white p-3 text-xs leading-relaxed font-medium text-blue-900 dark:border-blue-800/70 dark:bg-slate-900 dark:text-blue-200">
                  kısacası, özetle, sonuç olarak, böylece, o hâlde, son olarak, görülüyor
                  ki
                </p>
              </section>
            </div>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-100">
                  Hızlı Çözüm Tekniği: (+) ve (–) İşaret Yöntemi
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                Boşluğun önündeki ve sonrasındaki cümleye <strong>(+) olumlu</strong> ya
                da <strong>(–) olumsuz</strong> işareti koy. İşaretler{' '}
                <strong>farklıysa</strong> yön değiştirici (<em>ama, oysa, buna rağmen</em>
                ), <strong>aynıysa</strong> destekleyici (<em>üstelik, ayrıca, hatta</em>)
                ifade seç.
              </p>
            </section>
          </div>
        )}

        {activeTab === 'laboratuvar' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Canlı Bağlaç Değiştirici
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Örnek bir cümle çifti seç, farklı bağlantı ifadelerini dene ve anlamın nasıl
              değiştiğini anında gör.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {LAB_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedCaseId(c.id);
                    setSelectedWord(c.options[0].word);
                  }}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedCaseId === c.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {c.id}. {c.title}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                “{currentCase.firstClause};{' '}
                <span
                  className={`rounded-md px-2 py-0.5 font-bold ${
                    currentLabOption.valid
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200'
                      : 'bg-rose-100 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {currentLabOption.word}
                </span>{' '}
                {currentCase.secondClause}”
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {currentCase.options.map((opt) => (
                  <button
                    key={opt.word}
                    type="button"
                    onClick={() => setSelectedWord(opt.word)}
                    className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      selectedWord === opt.word
                        ? opt.valid
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-rose-600 bg-rose-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {opt.word}
                  </button>
                ))}
              </div>

              <div
                className={`mt-4 flex items-start gap-2 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                  currentLabOption.valid
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                {currentLabOption.valid ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{currentLabOption.note}</span>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'bosluk' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Boşluk Doldurma Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Cümlenin anlam akışına en uygun geçiş ve bağlantı ifadesini seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {gapScore} / {GAP_DRILLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setGapAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {GAP_DRILLS.map((item) => {
                const picked = gapAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.id}. Cümle
                    </p>
                    <p className="mt-1.5 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      “{item.before}{' '}
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 font-bold text-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
                        {answered ? item.options[picked] : '----'}
                      </span>{' '}
                      {item.after}”
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {item.options.map((opt, idx) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === item.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setGapAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors sm:text-sm ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p
                        className={`mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>
                          <strong>{isCorrect ? 'Doğru! ' : 'Açıklama: '}</strong>
                          {item.explanation}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'test' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Çözümlü LGS Tarzı Mini Test
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Geçiş ve bağlantı ifadeleri konusundan 10 soru çöz, açıklamaları hemen
                  incele.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Cevaplanan: {testAnsweredCount} / {MINI_TEST.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTestAnswers({});
                    setConfirmedSummary(false);
                  }}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Yeniden Çöz
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {MINI_TEST.map((q) => {
                const pickedIdx = testAnswers[q.id];
                const answered = pickedIdx !== undefined;
                const isCorrect = pickedIdx === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 dark:border-slate-800"
                  >
                    <p className="whitespace-pre-line text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
                      {q.id}. {q.stem}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, idx) => {
                        const letter = ['A', 'B', 'C', 'D'][idx];
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (idx === q.correctIndex) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (idx === pickedIdx) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={letter}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setTestAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            <span className="font-bold">{letter})</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200'
                        }`}
                      >
                        <strong>
                          {isCorrect
                            ? 'Doğru cevap! '
                            : `Yanlış. Doğru yanıt: ${['A', 'B', 'C', 'D'][q.correctIndex]}. `}
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {testAnsweredCount === MINI_TEST.length && (
              <div className="mt-6 rounded-xl border border-[#0F2D59]/20 bg-blue-50/70 p-5 text-center">
                <p className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Mini Test Sonucu: {testScore} / {MINI_TEST.length} Doğru
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  {testScore >= 9
                    ? 'Harika! Geçiş ve bağlantı ifadelerini çok iyi kavramışsın.'
                    : testScore >= 6
                      ? 'Çok iyi sonuç! Açıklamaları gözden geçirip yeniden deneyebilirsin.'
                      : 'Konu rehberi ve canlı bağlaç değiştiriciyi tekrar incelemeni öneririz.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-3');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '3. Üniteyi Tamamlandı İşaretle'}
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
