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

interface RealFictionalElementsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type RFETab = 'rehber' | 'inceleyici' | 'ayirtet' | 'test';

interface AnalyzedPassage {
  id: number;
  title: string;
  tag: 'Karışık' | 'Tamamen Gerçek' | 'Kurgusal Ağırlıklı';
  text: string;
  realItems: string[];
  fictionalItems: string[];
  summaryNote: string;
}

const ANALYZED_PASSAGES: AnalyzedPassage[] = [
  {
    id: 1,
    title: 'Galata’daki Konuşan Saat',
    tag: 'Karışık',
    text: 'Ekim ayının yağmurlu bir gününde Emre, İstanbul’daki Galata Kulesi’nin çevresinde yürüyordu. Eski bir antikacının vitrininde gördüğü altın cep saatine dokundu. Bir anda saat göz kırptı ve “Beni elli yıl geriye götürmeye hazır mısın?” diye fısıldadı. Emre şaşkınlıkla saati avucuna aldı.',
    realItems: [
      'İstanbul’daki Galata Kulesi’nin bulunması',
      'Yağmurlu bir ekim gününde sokakta yürümek',
      'Bir antikacının vitrininde eski cep saati görmek',
    ],
    fictionalItems: [
      'Cep saatinin göz kırpması ve konuşması',
      'Zamanı elli yıl geriye götürebilmesi',
    ],
    summaryNote:
      'Mekân ve başlangıç olayları gerçek olsa da saatin konuşması ve zaman yolculuğu bu metni kurgusal unsurlar taşıyan bir anlatı yapar.',
  },
  {
    id: 2,
    title: 'Köyde Sonbahar Sabahı',
    tag: 'Tamamen Gerçek',
    text: 'Sabahın ilk ışıklarıyla birlikte köydeki fırından taze ekmek kokusu yayıldı. Öğrenciler çantalarını takıp okul yoluna koyuldu. Muhtar, pazar yerindeki esnafla selamlaşarak günlük işlerini kontrol etti. Öğleye doğru çıkan hafif rüzgâr, sararmış yaprakları kaldırımlara savurdu.',
    realItems: [
      'Fırından taze ekmek kokusunun yayılması',
      'Öğrencilerin çantalarıyla okula gitmesi',
      'Muhtarın esnafla selamlaşması',
      'Rüzgârın sararmış yaprakları savurması',
    ],
    fictionalItems: [],
    summaryNote:
      'Metindeki tüm olaylar, kişiler ve doğa durumları günlük yaşamda her zaman karşılaşılabilecek gerçek unsurlardır.',
  },
  {
    id: 3,
    title: 'Bulutların Üstündeki Kütüphane',
    tag: 'Kurgusal Ağırlıklı',
    text: 'Kocaman bir bulutun üzerine kurulmuş şeffaf kütüphanede kitaplar kendi kendine havalanıp raflara diziliyordu. Elindeki kâğıt fenerle kapıyı açan küçük tilki, okuma gözlüğünü taktı ve masadaki yıldız tozlarını silkeledi. O gece gökyüzündeki her yıldız, birer hikâye fısıldayarak sayfaları aydınlattı.',
    realItems: [
      'Kütüphane, kitap, raf, gözlük gibi nesnelerin varlığı',
      'Gecenin yaşanması ve gökyüzünde yıldızların olması',
    ],
    fictionalItems: [
      'Bulutun üzerine şeffaf kütüphane kurulması',
      'Kitapların kendi kendine havalanıp dizilmesi',
      'Tilkinin kâğıt fener taşıması ve gözlük takması',
      'Yıldızların hikâye fısıldayıp sayfaları aydınlatması',
    ],
    summaryNote:
      'Nesneler tanıdık gelse de olayların tamamı doğa yasalarına aykırıdır; metin hayal gücüne dayalı kurgusal bir dünyayı anlatır.',
  },
];

interface SentenceDrill {
  id: number;
  text: string;
  answer: 'gercek' | 'kurgusal';
  explanation: string;
}

const SENTENCE_DRILLS: SentenceDrill[] = [
  {
    id: 1,
    text: 'Şiddetli yağmur nedeniyle mahalledeki bazı sokaklar kısa sürede su altında kaldı.',
    answer: 'gercek',
    explanation:
      'Yağış sonrası su birikmesi günlük hayatta sıkça yaşanan gerçek bir durumdur.',
  },
  {
    id: 2,
    text: 'Sincap, cevizlerini paylaşmayan kargaya küsüp üç gün boyunca hiç konuşmadı.',
    answer: 'kurgusal',
    explanation:
      'Hayvanların insanlar gibi küsmesi ve konuşması hayalî (kurgusal) bir özelliktir.',
  },
  {
    id: 3,
    text: 'Arkeologlar, kazı sırasında yaklaşık iki bin yıllık seramik bir vazo ortaya çıkardı.',
    answer: 'gercek',
    explanation:
      'Kazı çalışmalarında tarihî eser bulunması tamamen gerçek ve olağan bir olaydır.',
  },
  {
    id: 4,
    text: 'Sihirli fırçasıyla duvara bir kapı çizdi ve kapıyı açıp başka bir ülkeye geçti.',
    answer: 'kurgusal',
    explanation:
      'Çizilen bir kapıdan başka bir ülkeye geçmek gerçek hayatta mümkün değildir.',
  },
  {
    id: 5,
    text: 'Okul bahçesindeki çam ağaçlarının altında düzenlenen sergide yüzlerce resim vardı.',
    answer: 'gercek',
    explanation:
      'Okul bahçesinde resim sergisi açılması gerçek yaşamda gerçekleşebilecek bir etkinliktir.',
  },
  {
    id: 6,
    text: 'Güneş battıktan sonra ay dede yeryüzüne inip çocuklarla saklambaç oynadı.',
    answer: 'kurgusal',
    explanation:
      'Ayın yeryüzüne inip oyun oynaması doğa yasalarına aykırı, kurgusal bir olaydır.',
  },
  {
    id: 7,
    text: 'Kışın göçmen kuşların bir bölümü daha sıcak bölgelere doğru uzun yolculuklar yapar.',
    answer: 'gercek',
    explanation:
      'Kuşların mevsimsel göçü bilimsel olarak bilinen gerçek bir doğa olayıdır.',
  },
  {
    id: 8,
    text: 'Eski sandıktan çıkan uçan halı, Ali’yi bir çırpıda bulutların arasına çıkardı.',
    answer: 'kurgusal',
    explanation:
      'Uçan halıyla bulutlara yükselmek masalsı ve kurgusal bir unsurdur.',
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
    stem: 'Aşağıdaki cümlelerin hangisinde KURGUSAL bir unsur vardır?',
    options: [
      'Kütüphaneci raflardaki eski dergileri türlerine göre ayırdı.',
      'Tren istasyonunda yolcular valizlerini alıp perona doğru yürüdü.',
      'Minik karınca, buğday tanesini taşırken bulutlardan yardım istedi.',
      'Tatil dönüşü çektiğimiz fotoğrafları bilgisayarda düzenledik.',
    ],
    correctIndex: 2,
    explanation:
      'Karıncanın bulutlardan yardım istemesi insan gibi davranma ve olağanüstülük içerdiği için kurgusal bir unsurdur.',
  },
  {
    id: 2,
    stem: 'Aşağıdaki cümlelerin hangisi tamamen GERÇEK unsurlardan oluşmuştur?',
    options: [
      'Zaman makinesine binen iki kardeş geleceğe doğru yola çıktı.',
      'Bahçedeki yaşlı çınar, rüzgârla birlikte eski anılarını anlattı.',
      'Belediye ekipleri, bozulan park lambalarını akşam olmadan onardı.',
      'Dilek taşına dokunan çocuk bir anda görünmez oldu.',
    ],
    correctIndex: 2,
    explanation:
      'Belediye ekiplerinin park lambalarını onarması günlük yaşamda gerçekleşen olağan bir olaydır.',
  },
  {
    id: 3,
    stem: '“İzmir’in serin bir kasım sabahında denize bakan pencereyi açtım. Karşıdaki martı bana dönüp ‘Bugün vapurlar biraz gecikecek.’ dedi.”\nBu metinle ilgili aşağıdakilerden hangisi doğrudur?',
    options: [
      'Tamamen kurgusal unsurlardan oluşmuştur.',
      'Tamamen gerçek unsurlardan oluşmuştur.',
      'Gerçek bir mekân ve zaman içinde kurgusal bir olay yer almaktadır.',
      'Yalnızca bilimsel veriler içermektedir.',
    ],
    correctIndex: 2,
    explanation:
      '“İzmir, kasım sabahı, pencere açmak” gerçektir; martının konuşması ise kurgusal bir unsurdur.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki metin türlerinden hangisinde kurgusal unsurlara yer verilmesi BEKLENMEZ?',
    options: ['Masal', 'Fabl', 'Haber yazısı', 'Bilim kurgu öyküsü'],
    correctIndex: 2,
    explanation:
      'Haber yazıları gerçek, yaşanmış ve doğrulanabilir olayları aktarır; kurgusal ögelere yer verilmez.',
  },
  {
    id: 5,
    stem: '“Odalardaki tüm oyuncaklar, çocuklar uyuyunca toplanıp yarışma düzenledi.”\nBu cümledeki kurgusal durum aşağıdakilerden hangisidir?',
    options: [
      'Çocukların gece uyuması',
      'Evde odaların ve oyuncakların bulunması',
      'Oyuncakların canlanıp yarışma düzenlemesi',
      'Oyuncakların odada durması',
    ],
    correctIndex: 2,
    explanation:
      'Cansız varlıkların canlanıp etkinlik düzenlemesi hayalî (kurgusal) bir durumdur.',
  },
  {
    id: 6,
    stem: 'Aşağıdakilerden hangisi bir metinde “gerçek unsur” kabul EDİLİR?',
    options: [
      'Gözleriyle taşları altına çeviren dev',
      'Günde bir saat kitap okuyarak hızla gelişen öğrenci',
      'İnsan gibi konuşup şarkı söyleyen tavşan',
      'Gökyüzünde yüzen camdan şehir',
    ],
    correctIndex: 1,
    explanation:
      'Düzenli kitap okuyarak gelişmek günlük hayatta gerçekleşebilen tamamen gerçek bir durumdur.',
  },
  {
    id: 7,
    stem: '“Kış mevsiminde kar yağışı artınca yüksek kesimlerde ulaşım aksadı. Kar küreme araçları yolları açmak için gece boyunca çalıştı.”\nBu parçayla ilgili hangisi söylenebilir?',
    options: [
      'Hayal ürünlerine dayanmaktadır.',
      'Kişileştirme ve olağanüstülük ağır basmaktadır.',
      'Yalnızca gerçek unsurlar kullanılmıştır.',
      'Masal türünün bütün özelliklerini taşımaktadır.',
    ],
    correctIndex: 2,
    explanation:
      'Kar yağışı, ulaşımın aksaması ve kar küreme araçlarının çalışması tamamen gerçek unsurlardır.',
  },
  {
    id: 8,
    stem: 'Bir paragrafta sadece tek bir cümlede bile gerçekleşmesi imkânsız olağanüstü bir olay varsa o metin hakkında ne söylenebilir?',
    options: [
      'Metinde kurgusal unsur vardır.',
      'Metin bilimsel bir makaledir.',
      'Metinde hiç gerçek unsur yoktur.',
      'Metin nesnel bir haberdir.',
    ],
    correctIndex: 0,
    explanation:
      'Gerçek bir atmosferde geçse dahi tek bir olağanüstü ayrıntı metinde kurgusal unsur bulunduğunu gösterir.',
  },
  {
    id: 9,
    stem: 'Aşağıdaki cümlelerden hangisi diğerlerinden FARKLI bir unsur ağırlığı taşır?',
    options: [
      'Gemi kaptanı haritayı inceleyerek rotayı belirledi.',
      'Mimar yeni köprünün maketini masaya yerleştirdi.',
      'Pencereden süzülen rüzgâr, nota defterine şarkılar yazdı.',
      'Öğrenciler fen laboratuvarında mikroskopla hücre inceledi.',
    ],
    correctIndex: 2,
    explanation:
      'A, B ve D tamamen gerçek durumları anlatır. C seçeneğinde ise rüzgârın nota defterine şarkı yazması kurgusal bir unsurdur.',
  },
  {
    id: 10,
    stem: 'Gerçek ve kurgusal unsurlar arasındaki en temel fark aşağıdakilerden hangisidir?',
    options: [
      'Gerçek unsurlar uzun, kurgusal unsurlar kısa cümlelerle yazılır.',
      'Gerçek unsurlar yaşanabilirken kurgusal unsurlar hayal ürünüdür.',
      'Gerçek unsurlar sadece şehirlerde, kurgusal unsurlar köylerde geçer.',
      'Kurgusal unsurlarda zaman ve yer kavramı hiç kullanılmaz.',
    ],
    correctIndex: 1,
    explanation:
      'Gerçek unsurlar akıl ve doğa yasalarına uygun olarak yaşanabilecek durumlardır; kurgusal unsurlar yazarın hayal gücünün ürünüdür.',
  },
];

const TABS: { id: RFETab; label: string }[] = [
  { id: 'rehber', label: 'Konu Rehberi' },
  { id: 'inceleyici', label: 'Metin İnceleyici (3 Metin)' },
  { id: 'ayirtet', label: 'Gerçek mi, Kurgusal mı? (8)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function RealFictionalElementsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: RealFictionalElementsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<RFETab>('rehber');
  const [selectedPassageId, setSelectedPassageId] = useState(ANALYZED_PASSAGES[0].id);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, 'gercek' | 'kurgusal'>>(
    {}
  );
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentPassage =
    ANALYZED_PASSAGES.find((p) => p.id === selectedPassageId) ?? ANALYZED_PASSAGES[0];

  const drillScore = useMemo(
    () =>
      SENTENCE_DRILLS.reduce(
        (acc, item) => acc + (drillAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [drillAnswers]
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
            onClick={() => onNavigate({ name: 'story-elements' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Hikâye Unsurları
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'questions-in-text' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Metinde Soru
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
          Gerçek ve Kurgusal Unsurlar
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Günlük yaşamda gerçekleşebilen olaylarla hayal gücüne dayalı olağanüstü
          anlatımları ayırt etmeyi, aynı metin içinde gerçek ve kurgusal ayrıntıları
          birbirinden ayırmayı öğren.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Gerçek Unsurlar', sub: 'Akıl ve doğa yasalarına uygun' },
            { title: 'Kurgusal (Hayalî)', sub: 'Olağanüstü ve hayal ürünü' },
            { title: 'Karışık Metinler', sub: 'Gerçek mekân + kurgusal olay' },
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
        aria-label="Gerçek ve kurgusal unsurlar bölümleri"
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
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 dark:border-emerald-800/70">
                <h2 className="font-display text-lg font-bold text-emerald-950 dark:text-emerald-100">
                  Gerçek Unsurlar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Günlük yaşamda karşılaşılan, yaşanmış ya da yaşanması mümkün olan; akıl
                  ve doğa yasalarına uygun olay, kişi, yer ve zaman bilgileridir.
                </p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:text-emerald-100">
                  <li>• <strong>Metin türleri:</strong> Haber yazısı, anı, gezi yazısı, biyografi, makale</li>
                  <li>• <strong>Örnek:</strong> “Öğrenciler sabah erken saatlerde okul bahçesinde toplandı.”</li>
                  <li>• <strong>Örnek:</strong> “Rüzgâr şiddetlenince balıkçı tekneleri limana döndü.”</li>
                </ul>
              </section>

              <section className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6 dark:border-indigo-800/70">
                <h2 className="font-display text-lg font-bold text-indigo-950 dark:text-indigo-100">
                  Kurgusal (Hayalî) Unsurlar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Gerçek hayatta rastlanmayan, tamamen yazarın hayal gücüne dayalı;
                  olağanüstü özellikler ve imkânsız olaylar barındıran anlatımlardır.
                </p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-indigo-950 sm:text-sm dark:text-indigo-100">
                  <li>• <strong>Metin türleri:</strong> Masal, fabl, efsane, fantastik / bilim kurgu öyküsü</li>
                  <li>• <strong>Örnek:</strong> “Eski saat göz kırpıp elli yıl geriye gitti.”</li>
                  <li>• <strong>Örnek:</strong> “Tilki gözlüğünü takıp haritayı inceledi.”</li>
                </ul>
              </section>
            </div>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-amber-950 dark:text-amber-100">
                  LGS İpucu: Gerçek Mekânda Kurgusal Olay
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                Bir metinde <strong>İstanbul, okul bahçesi, sonbahar</strong> gibi gerçek
                yer ve zamanlar geçse bile, tek bir olağanüstü ayrıntı (konuşan hayvan,
                canlanan eşya, zaman yolculuğu, görünmezlik) bulunuyorsa o metinde{' '}
                <strong>kurgusal unsur</strong> mutlaka vardır.
              </p>
            </section>
          </div>
        )}

        {activeTab === 'inceleyici' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Metin İnceleyici: Gerçek ve Kurgusal Ayrımı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Bir metin seç ve içindeki gerçek ile kurgusal ayrıntıları yan yana gör.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {ANALYZED_PASSAGES.map((passage) => (
                <button
                  key={passage.id}
                  type="button"
                  onClick={() => setSelectedPassageId(passage.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedPassageId === passage.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {passage.id}. {passage.title}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                  {currentPassage.title}
                </h3>
                <span className="text-xs font-semibold text-blue-800 dark:text-blue-300">
                  Tür: {currentPassage.tag}
                </span>
              </div>
              <p className="mt-2.5 text-base leading-relaxed text-slate-900 dark:text-slate-100">
                {currentPassage.text}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-white p-4 dark:border-emerald-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Gerçek Unsurlar ({currentPassage.realItems.length})
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    {currentPassage.realItems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-indigo-200 bg-white p-4 dark:border-indigo-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    Kurgusal (Hayalî) Unsurlar ({currentPassage.fictionalItems.length})
                  </p>
                  {currentPassage.fictionalItems.length > 0 ? (
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                      {currentPassage.fictionalItems.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
                      Bu metinde kurgusal (hayalî) bir unsur yoktur.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-800 sm:text-sm dark:border-blue-800/70 dark:bg-blue-950/30 dark:text-slate-200">
                <strong>Değerlendirme: </strong>
                {currentPassage.summaryNote}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'ayirtet' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Gerçek mi, Kurgusal mı? Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her cümlenin gerçek mi yoksa kurgusal (hayalî) bir unsur mu taşıdığını
                  seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {drillScore} / {SENTENCE_DRILLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDrillAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {SENTENCE_DRILLS.map((item) => {
                const picked = drillAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.id}. Cümle
                    </p>
                    <p className="mt-1.5 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      “{item.text}”
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'gercek', label: 'Gerçek Unsur' },
                          { id: 'kurgusal', label: 'Kurgusal (Hayalî) Unsur' },
                        ] as const
                      ).map((opt) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (answered) {
                          if (opt.id === item.answer) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (opt.id === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={answered}
                            onClick={() =>
                              setDrillAnswers((prev) => ({ ...prev, [item.id]: opt.id }))
                            }
                            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${cls}`}
                          >
                            {opt.label}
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
                  Gerçek ve kurgusal unsurlar konusundan 10 soru çöz, açıklamaları hemen
                  gör.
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
                    ? 'Harika! Gerçek ve kurgusal unsurları kusursuz ayırt ediyorsun.'
                    : testScore >= 6
                      ? 'Çok iyi sonuç! Açıklamaları gözden geçirip yeniden deneyebilirsin.'
                      : 'Konu rehberi ve metin inceleyici bölümünü tekrar gözden geçirmeni öneririz.'}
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
