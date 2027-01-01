import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Undo2,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface SentenceBuildingPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type BuildTab = 'taktik' | 'olusturma' | 'tamamlama' | 'birlestirme' | 'test';

interface ScrambleExercise {
  id: number;
  title: string;
  parts: string[]; // shuffled order shown to user
  correctOrder: number[]; // indices in `parts` forming the logical kurallı sentence
  explanation: string;
}

const SCRAMBLE_EXERCISES: ScrambleExercise[] = [
  {
    id: 1,
    title: 'Okuma ve Düşünce Dünyası',
    parts: [
      'daha da zenginleştirir.',
      'farklı türlerde kitaplar okudukça',
      'İnsan',
      'düşünce dünyasını',
    ],
    correctOrder: [2, 1, 3, 0],
    explanation:
      'Özne (İnsan) → zarf tümleci (farklı türlerde kitaplar okudukça) → nesne (düşünce dünyasını) → yüklem (daha da zenginleştirir.)',
  },
  {
    id: 2,
    title: 'Başarının Yolu',
    parts: [
      'en sağlam yolu',
      'çalışmaktan geçer.',
      'Başarıya ulaşmanın',
      'planlı ve sabırlı',
    ],
    correctOrder: [2, 0, 3, 1],
    explanation:
      '“Başarıya ulaşmanın” ile “en sağlam yolu” isim tamlaması kurar, ardından “planlı ve sabırlı” gelir ve yüklem “çalışmaktan geçer.” ile biter.',
  },
  {
    id: 3,
    title: 'Tarihî Kent',
    parts: [
      'geçmişten izler taşıyan',
      'Bu tarihî kentte',
      'bir yapıya rastlarsınız.',
      'her sokağın başında',
    ],
    correctOrder: [1, 3, 0, 2],
    explanation:
      'Yer bildirimi (Bu tarihî kentte → her sokağın başında) + sıfat grubu (geçmişten izler taşıyan) + yüklem (bir yapıya rastlarsınız.)',
  },
  {
    id: 4,
    title: 'Ana Düşünce Taktikleri',
    parts: [
      'dikkat etmelidir.',
      'metindeki ana düşünceyi bulmak için',
      'Öğrenciler',
      'özellikle son cümleye',
    ],
    correctOrder: [2, 1, 3, 0],
    explanation:
      'Özne (Öğrenciler) → amaç (metindeki ana düşünceyi bulmak için) → vurgulanan yer (özellikle son cümleye) → yüklem (dikkat etmelidir.)',
  },
  {
    id: 5,
    title: 'Doğa ve Gelecek',
    parts: [
      'gelecek kuşakların yaşamını da',
      'Doğayı korumak',
      'güvence altına alır.',
      'yalnızca bugünü değil',
    ],
    correctOrder: [1, 3, 0, 2],
    explanation:
      '“yalnızca ... değil, ... da” kalıbı sıralamayı belirler: Doğayı korumak yalnızca bugünü değil gelecek kuşakların yaşamını da güvence altına alır.',
  },
  {
    id: 6,
    title: 'Etkili Konuşma',
    parts: [
      'yerinde kullanmalıdır.',
      'dinleyicilerle göz teması kurmalı',
      'Etkili bir konuşma yapmak isteyen kişi',
      've ses tonunu',
    ],
    correctOrder: [2, 1, 3, 0],
    explanation:
      'Özne (Etkili bir konuşma yapmak isteyen kişi) → ilk yargı (dinleyicilerle göz teması kurmalı) → bağlaç (ve ses tonunu) → yüklem (yerinde kullanmalıdır.)',
  },
];

interface CompletionItem {
  id: number;
  start: string;
  connector: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const COMPLETION_ITEMS: CompletionItem[] = [
  {
    id: 1,
    start: 'Sınava çok düzenli ve planlı hazırlandı, bu nedenle ____.',
    connector: 'bu nedenle (sonuç)',
    options: [
      'sınav sabahı oldukça geç uyandı',
      'istediği yüksek başarıya rahatlıkla ulaştı',
      'bazı konuları çalışmaktan tamamen vazgeçti',
    ],
    correctIndex: 1,
    explanation: '“Bu nedenle” olumlu sebebin olumlu sonucunu bekler.',
  },
  {
    id: 2,
    start: 'Dışarıda dondurucu bir soğuk vardı ama ____.',
    connector: 'ama (karşıtlık)',
    options: [
      'herkes kalın kabanlarını giydi',
      'sokaklardaki etkinlik iptal edildi',
      'çocuklar parkta neşeyle oynamaya devam etti',
    ],
    correctIndex: 2,
    explanation: '“Ama” bağlacı soğuğun olumsuz etkisine zıt düşen bir devam gerektirir.',
  },
  {
    id: 3,
    start: 'Hafta sonu pikniğe gidemedik çünkü ____.',
    connector: 'çünkü (sebep)',
    options: [
      'tüm hafta boyunca yağmur dinmek bilmedi',
      'parkta çok güzel oyunlar oynadık',
      'herkes bu geziyi sabırsızlıkla bekliyordu',
    ],
    correctIndex: 0,
    explanation: '“Çünkü” eylemin gerçekleşmeme nedenini açıklar.',
  },
  {
    id: 4,
    start: 'Çok yorgun olmasına rağmen ____.',
    connector: 'rağmen (zıtlık)',
    options: [
      'hemen odasına çekilip uyudu',
      'ödevlerini eksiksiz bitirmeden uyumadı',
      'hiçbir işe elini sürmek istemedi',
    ],
    correctIndex: 1,
    explanation: '“Rağmen” beklenen sonucun tersinin gerçekleştiğini bildirir.',
  },
  {
    id: 5,
    start: 'Bu kütüphanede sessiz çalışma alanları var, üstelik ____.',
    connector: 'üstelik (destekleyici ek bilgi)',
    options: [
      'ödünç kitap alma süresi oldukça kısadır',
      'her yaştan okura ücretsiz kaynak da sunuluyor',
      'akşam saatlerinde içerisi fazlasıyla kalabalıktır',
    ],
    correctIndex: 1,
    explanation: '“Üstelik” aynı yönde (olumlu) daha güçlü bir ek bilgi getirir.',
  },
  {
    id: 6,
    start: 'Bu kitabın dili çok sade ve anlaşılır, oysa ____.',
    connector: 'oysa (karşıt durum)',
    options: [
      'önceki kitabının anlatımı oldukça ağır ve karmaşıktı',
      'okurlar yeni kitabı bir solukta bitirdi',
      'yazar sade anlatımı her zaman sever',
    ],
    correctIndex: 0,
    explanation: '“Oysa” iki farklı durumu zıtlık ilişkisiyle karşılaştırır.',
  },
];

interface CombineItem {
  id: number;
  sentence1: string;
  sentence2: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const COMBINE_ITEMS: CombineItem[] = [
  {
    id: 1,
    sentence1: 'Güneş enerjisi yenilenebilir bir kaynaktır.',
    sentence2: 'Bu yüzden güneş enerjisi çevre kirliliğini azaltmada önemli rol oynar.',
    options: [
      'Yenilenebilir bir kaynak olan güneş enerjisi, çevre kirliliğini azaltmada önemli rol oynar.',
      'Güneş enerjisi yenilenebilir olduğu hâlde çevre kirliliğini artırır.',
      'Çevre kirliliğini azaltmanın tek yolu güneş enerjisi kullanmaktır.',
    ],
    correctIndex: 0,
    explanation:
      'B anlamı tersine çevirir, C ise metinde olmayan “tek yol” ifadesini ekler. A iki cümleyi eksiksiz ve doğru birleştirir.',
  },
  {
    id: 2,
    sentence1: 'Tarihî romanlar okura geçmişi sevdirir.',
    sentence2: 'Tarihî romanlar her zaman belgelerle birebir örtüşmeyebilir.',
    options: [
      'Belgelerle birebir örtüşen tarihî romanlar okura geçmişi sevdirir.',
      'Okura geçmişi sevdiren tarihî romanlar, her zaman belgelerle birebir örtüşmeyebilir.',
      'Tarihî romanlar geçmişi sevdirmediği için belgelere dayanmaz.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneği hem “sevdirme” hem de “birebir örtüşmeyebilme” bilgisini anlam kaybı olmadan birleştirir.',
  },
  {
    id: 3,
    sentence1: 'Erken uyanmak gün içinde verimliliği artırır.',
    sentence2: 'Yeterli uyku alınmadığında erken uyanmak yorgunluğa yol açar.',
    options: [
      'Erken uyanmak her koşulda yorgunluğa yol açar.',
      'Gün içinde verimliliği artıran erken uyanma alışkanlığı, yeterli uyku alınmadığında yorgunluğa yol açar.',
      'Yeterli uyku alan kişiler asla erken uyanamaz.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneği her iki yargıyı da “yeterli uyku alınmadığında” koşulunu koruyarak doğru biçimde birleştirir.',
  },
  {
    id: 4,
    sentence1: 'Müzik dinlemek dikkat dağınıklığını bazen azaltır.',
    sentence2: 'Sözlü şarkılar ise okuma hızını olumsuz etkileyebilir.',
    options: [
      'Tüm müzik türleri okuma hızını olumsuz etkiler.',
      'Dikkat dağınıklığını azaltabilen müzik dinlemenin aksine sözlü şarkılar okuma hızını olumsuz etkileyebilir.',
      'Müzik dinlemek yalnızca sözlü olduğunda faydalıdır.',
    ],
    correctIndex: 1,
    explanation:
      'A “tüm türler” genellemesi yapar, C metne aykırıdır. B iki karşıt bilgiyi korur.',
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
    stem: 'I. yeni bakış açıları\nII. okunan her kitap\nIII. kazandırarak\nIV. ufkumuzu genişletir\nNumaralanmış sözlerle anlamlı ve kurallı bir cümle oluşturulduğunda baştan ÜÇÜNCÜ hangisi olur?',
    options: ['I', 'II', 'III', 'IV'],
    correctIndex: 2,
    explanation:
      'Doğru sıralama: “Okunan her kitap (II) yeni bakış açıları (I) kazandırarak (III) ufkumuzu genişletir (IV).” Baştan üçüncü III olur.',
  },
  {
    id: 2,
    stem: 'I. ortaya koyuyor\nII. düzenli uykunun\nIII. öğrenme hızını artırdığını\nIV. bu araştırmadan elde edilen veriler\nAnlamlı ve kurallı cümle kurulduğunda sıralama nasıl olmalıdır?',
    options: [
      'IV – II – III – I',
      'II – IV – III – I',
      'IV – III – II – I',
      'III – II – IV – I',
    ],
    correctIndex: 0,
    explanation:
      '“Bu araştırmadan elde edilen veriler (IV) düzenli uykunun (II) öğrenme hızını artırdığını (III) ortaya koyuyor (I).”',
  },
  {
    id: 3,
    stem: '“Sanatçı bu sergisinde geleneksel motifleri modern çizgilerle birleştirmiş, böylece ____.” cümlesi aşağıdakilerden hangisiyle tamamlanmalıdır?',
    options: [
      'eski eserlerin tamamını sergiden kaldırmış',
      'geçmiş ile bugün arasında özgün bir köprü kurmuş',
      'izleyicilerin gelenekle bağını tamamen koparmış',
      'modern sanat anlayışını bütünüyle reddetmiş',
    ],
    correctIndex: 1,
    explanation:
      '“Geleneksel” ve “modern” kavramlarının birleşimi doğal olarak geçmişle bugün arasında köprü kurulması sonucunu doğurur.',
  },
  {
    id: 4,
    stem: '“____ ancak planlı tekrar yapılmadığında bu bilgiler kısa sürede unutulur.” cümlesinin başına hangisi getirilmelidir?',
    options: [
      'Öğrenciler derste hiçbir not tutmadı',
      'Yeni konular derste oldukça iyi kavranabilir',
      'Sınav soruları herkesi şaşırttı',
      'Ders kitabı zamanında dağıtılmadı',
    ],
    correctIndex: 1,
    explanation:
      '“Ancak” bağlacı olumsuz devamın (unutulur) önünde olumlu bir yargı gerektirir.',
  },
  {
    id: 5,
    stem: 'I. Bilim insanları iklim değişikliğini uzun yıllardır takip ediyor.\nII. Küresel sıcaklık ortalamalarında belirgin bir artış gözlemleniyor.\nBu iki cümlenin anlamca en doğru birleştirilmiş hâli hangisidir?',
    options: [
      'İklim değişikliğini uzun yıllardır takip eden bilim insanları, küresel sıcaklık ortalamalarında belirgin bir artış gözlemliyor.',
      'Bilim insanları sıcaklık artışı nedeniyle iklim araştırmalarını durdurdu.',
      'Küresel sıcaklık artışı yalnızca son bir yılda ölçülmeye başlandı.',
      'İklim değişikliği takip edildiğinde sıcaklık ortalamaları kendiliğinden düşüyor.',
    ],
    correctIndex: 0,
    explanation:
      'A seçeneği iki bilgiyi de ekleme ya da çarpıtma yapmadan doğru birleştirir.',
  },
  {
    id: 6,
    stem: '“Çalışma ortamı oldukça gürültülüydü, ____ metne odaklanmayı başardı.” boşluğuna hangi bağlaç en uygundur?',
    options: ['çünkü', 'bu yüzden', 'buna rağmen', 'örneğin'],
    correctIndex: 2,
    explanation:
      'Gürültüye zıt olarak odaklanmanın gerçekleşmesi “buna rağmen” bağlacını gerektirir.',
  },
  {
    id: 7,
    stem: 'I. doğanın sesini\nII. sessizce yürüyen gezginler\nIII. daha iyi duymak için\nIV. orman yolunda\nV. konuşmadan ilerledi\nKurallı ve anlamlı cümlede baştan DÖRDÜNCÜ hangisi olur?',
    options: ['I', 'III', 'IV', 'V'],
    correctIndex: 1,
    explanation:
      'Sıralama: “Sessizce yürüyen gezginler (II) orman yolunda (IV) doğanın sesini (I) daha iyi duymak için (III) konuşmadan ilerledi (V).” Baştan dördüncü III’tür.',
  },
  {
    id: 8,
    stem: '“Bu şehirde toplu taşıma ağı çok gelişmiştir, ____ özel araç kullanımına olan ihtiyaç azalmaktadır.” boşluğuna hangisi getirilmelidir?',
    options: ['oysa', 'dolayısıyla', 'ama', 'ne var ki'],
    correctIndex: 1,
    explanation:
      'Toplu taşımanın gelişmiş olması özel araç ihtiyacının azalmasının sebebidir; sonuç bildiren “dolayısıyla” uygundur.',
  },
  {
    id: 9,
    stem: '“____” cümlesi aşağıdakilerden hangisiyle devam ederse “koşul (şart)” anlamı kazanır?',
    options: [
      'Soruyu dikkatli okudu çünkü hata yapmak istemiyordu.',
      'Soruyu dikkatli okursan doğru yanıta kolayca ulaşırsın.',
      'Soruyu dikkatli okudu ama yine de tereddüt etti.',
      'Soruyu dikkatli okuduğu için hemen çözdü.',
    ],
    correctIndex: 1,
    explanation:
      '“-sa/-se” eki taşıyan B seçeneği doğru yanıta ulaşmayı dikkatli okuma koşuluna bağlar.',
  },
  {
    id: 10,
    stem: '“Kış mevsiminde gündüzler kısalır. Bu durum insanların günlük yürüyüş süresini azaltabilir.” cümlelerini anlamca doğru birleştiren ifade hangisidir?',
    options: [
      'İnsanlar kışın daha uzun yürüyüşler yapar.',
      'Kış mevsiminde gündüzlerin kısalması, insanların günlük yürüyüş süresini azaltabilir.',
      'Gündüzler kısaldığı için yürüyüş tamamen zararlı hâle gelir.',
      'Yürüyüş süresinin azalması gündüzleri kısaltır.',
    ],
    correctIndex: 1,
    explanation:
      'B seçeneği sebep–sonuç yönünü ve olasılık (“azaltabilir”) anlamını tam olarak korur.',
  },
];

const TABS: { id: BuildTab; label: string }[] = [
  { id: 'taktik', label: 'Çözüm Stratejisi' },
  { id: 'olusturma', label: 'Cümle Oluşturma (6)' },
  { id: 'tamamlama', label: 'Cümle Tamamlama (6)' },
  { id: 'birlestirme', label: 'Cümle Birleştirme (4)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function SentenceBuildingPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: SentenceBuildingPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-2');

  const [activeTab, setActiveTab] = useState<BuildTab>('taktik');

  // Scramble builder state: map exerciseId -> picked indices array
  const [selectedOrderMap, setSelectedOrderMap] = useState<Record<number, number[]>>({});
  const [checkedScrambleMap, setCheckedScrambleMap] = useState<Record<number, boolean>>({});

  const [completionAnswers, setCompletionAnswers] = useState<Record<number, number>>({});
  const [combineAnswers, setCombineAnswers] = useState<Record<number, number>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const testScore = useMemo(
    () =>
      MINI_TEST.reduce(
        (acc, q) => acc + (testAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [testAnswers]
  );

  const testAnsweredCount = Object.keys(testAnswers).length;

  const completionScore = useMemo(
    () =>
      COMPLETION_ITEMS.reduce(
        (acc, item) => acc + (completionAnswers[item.id] === item.correctIndex ? 1 : 0),
        0
      ),
    [completionAnswers]
  );

  const combineScore = useMemo(
    () =>
      COMBINE_ITEMS.reduce(
        (acc, item) => acc + (combineAnswers[item.id] === item.correctIndex ? 1 : 0),
        0
      ),
    [combineAnswers]
  );

  const isScrambleCorrect = (ex: ScrambleExercise) => {
    const picked = selectedOrderMap[ex.id] ?? [];
    if (picked.length !== ex.correctOrder.length) return false;
    return picked.every((val, idx) => val === ex.correctOrder[idx]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-2' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 2. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'sentence-meaning' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Cümlede Anlam
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'paragraph' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Paragraf Yorumlama
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-2')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '2. Ünite Tamamlandı' : '2. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 2. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Cümle Oluşturma ve Cümle Tamamlama
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Karışık verilen söz öbeklerinden kurallı ve anlamlı cümle kurmayı, bağlaç
          ipuçlarıyla boşluk doldurmayı ve iki cümleyi anlam kaybı olmadan birleştirmeyi
          uygulamalı alıştırmalarla öğren.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Cümle Oluşturma', sub: 'Tıklayarak sıralama kur' },
            { title: 'Bağlaç İpuçları', sub: 'ama, çünkü, üstelik, oysa' },
            { title: 'Cümle Birleştirme', sub: 'Anlam kaybı olmadan tek cümle' },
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
        aria-label="Cümle oluşturma bölümleri"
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
        {activeTab === 'taktik' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Cümle Oluşturmada 4 Adım
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {[
                  {
                    step: '1. Yüklemi belirle',
                    detail: 'Kurallı cümlelerde çekimli fiil veya ek fiil alan yargı daima sona gelir.',
                  },
                  {
                    step: '2. Özne ve zaman/yer ögelerini bul',
                    detail: 'Kim, nerede, ne zaman sorularının yanıtları genellikle cümlenin başında yer alır.',
                  },
                  {
                    step: '3. Söz öbeklerini bölme',
                    detail: 'Tamlamalar, fiilimsiler ve “yalnızca… değil… da” gibi ikili bağlaçlar birlikte tutulmalıdır.',
                  },
                  {
                    step: '4. Sesli okuyup akışı kontrol et',
                    detail: 'Ek uyumu ve vurgu doğruysa sıralama kesindir.',
                  },
                ].map((row) => (
                  <li
                    key={row.step}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{row.step}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {row.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Cümle Tamamlamada Bağlaç Kılavuzu
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  {
                    badge: 'Düşünce Yönü Değişir',
                    words: 'ama, fakat, ancak, oysa, buna rağmen, ne var ki',
                    desc: 'Önceki yargı olumluysa devamı olumsuz; olumsuzsa devamı olumlu olur.',
                    cls: 'border-rose-200 bg-rose-50/50 text-rose-900',
                  },
                  {
                    badge: 'Sebep – Sonuç',
                    words: 'çünkü, bu nedenle, bu yüzden, dolayısıyla',
                    desc: 'Bir yargının gerekçesini veya doğal sonucunu bağlar.',
                    cls: 'border-blue-200 bg-blue-50/50 text-blue-900',
                  },
                  {
                    badge: 'Destekleme / Ekleme',
                    words: 'üstelik, ayrıca, hem…hem, dahası, hatta',
                    desc: 'Aynı yöndeki yeni veya daha güçlü bir bilgi ekler.',
                    cls: 'border-emerald-200 bg-emerald-50/50 text-emerald-900',
                  },
                  {
                    badge: 'Açıklama / Özet',
                    words: 'yani, başka bir deyişle, kısacası, örneğin',
                    desc: 'Önceki düşünceyi netleştirir veya örneklendirir.',
                    cls: 'border-amber-200 bg-amber-50/50 text-amber-900',
                  },
                ].map((c) => (
                  <div key={c.badge} className={`rounded-xl border p-3.5 ${c.cls}`}>
                    <p className="text-xs font-bold uppercase tracking-wide">{c.badge}</p>
                    <p className="mt-1 text-sm font-semibold">{c.words}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-90">{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'olusturma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Etkileşimli Cümle Oluşturma Laboratuvarı
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Karışık söz öbeklerine sırayla tıklayarak kurallı ve anlamlı cümleyi oluştur,
              ardından “Kontrol Et”e bas.
            </p>

            <div className="mt-5 space-y-5">
              {SCRAMBLE_EXERCISES.map((ex) => {
                const picked = selectedOrderMap[ex.id] ?? [];
                const checked = Boolean(checkedScrambleMap[ex.id]);
                const correct = checked && isScrambleCorrect(ex);
                const full = picked.length === ex.parts.length;

                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                        {ex.id}. {ex.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={picked.length === 0}
                          onClick={() => {
                            setSelectedOrderMap((prev) => ({
                              ...prev,
                              [ex.id]: (prev[ex.id] ?? []).slice(0, -1),
                            }));
                            setCheckedScrambleMap((prev) => ({ ...prev, [ex.id]: false }));
                          }}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-700"
                        >
                          <Undo2 className="h-3 w-3" aria-hidden="true" />
                          Geri Al
                        </button>
                        <button
                          type="button"
                          disabled={picked.length === 0}
                          onClick={() => {
                            setSelectedOrderMap((prev) => ({ ...prev, [ex.id]: [] }));
                            setCheckedScrambleMap((prev) => ({ ...prev, [ex.id]: false }));
                          }}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-700"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          Sıfırla
                        </button>
                      </div>
                    </div>

                    {/* Built sentence preview */}
                    <div
                      className={`mt-3 min-h-[52px] rounded-lg border-2 border-dashed p-3 text-sm ${
                        checked
                          ? correct
                            ? 'border-emerald-400 bg-emerald-50/70'
                            : 'border-rose-400 bg-rose-50/70'
                          : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                      }`}
                    >
                      {picked.length === 0 ? (
                        <span className="text-xs text-slate-400">
                          Aşağıdaki söz öbeklerine sırayla tıkla...
                        </span>
                      ) : (
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {picked.map((idx) => ex.parts[idx]).join(' ')}
                        </span>
                      )}
                    </div>

                    {/* Chips */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {ex.parts.map((part, idx) => {
                        const orderPos = picked.indexOf(idx);
                        const used = orderPos !== -1;
                        return (
                          <button
                            key={part}
                            type="button"
                            disabled={used}
                            onClick={() => {
                              setSelectedOrderMap((prev) => ({
                                ...prev,
                                [ex.id]: [...(prev[ex.id] ?? []), idx],
                              }));
                              setCheckedScrambleMap((prev) => ({ ...prev, [ex.id]: false }));
                            }}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                              used
                                ? 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800'
                                : 'border-[#0F2D59]/25 bg-white text-[#0F2D59] hover:border-[#0F2D59] hover:bg-blue-50 dark:bg-slate-900 dark:text-amber-400'
                            }`}
                          >
                            {used && <span className="mr-1.5">{orderPos + 1}.</span>}
                            {part}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={!full}
                        onClick={() =>
                          setCheckedScrambleMap((prev) => ({ ...prev, [ex.id]: true }))
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#193d73] disabled:opacity-40"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Kontrol Et
                      </button>
                      {checked && (
                        <p
                          className={`flex items-start gap-1.5 text-xs leading-relaxed ${
                            correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                          }`}
                        >
                          {correct ? (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          ) : (
                            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          )}
                          <span>
                            <strong>
                              {correct
                                ? 'Harika, doğru sıralama! '
                                : `Önerilen sıralama: “${ex.correctOrder
                                    .map((i) => ex.parts[i])
                                    .join(' ')}” — `}
                            </strong>
                            {ex.explanation}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'tamamlama' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Cümle Tamamlama Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Bağlaç ipucuna dikkat ederek boşluğu en mantıklı ifadeyle tamamla.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {completionScore} / {COMPLETION_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setCompletionAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {COMPLETION_ITEMS.map((item) => {
                const picked = completionAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.id}. {item.start}
                      </p>
                      <span className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                        İpucu: {item.connector}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2">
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
                              setCompletionAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`block w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p
                        className={`mt-2.5 text-xs font-medium ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        <strong>{isCorrect ? 'Doğru! ' : 'Açıklama: '}</strong>
                        {item.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'birlestirme' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  İki Cümleyi Tek Cümlede Birleştirme
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Verilen iki cümleyi ekleme, çıkarma veya yorum katmadan en doğru
                  birleştiren seçeneği bul.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {combineScore} / {COMBINE_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setCombineAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              {COMBINE_ITEMS.map((item) => {
                const picked = combineAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.id}. Soru</p>
                    <div className="mt-1.5 space-y-1 rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                      <p>
                        <strong>I.</strong> {item.sentence1}
                      </p>
                      <p>
                        <strong>II.</strong> {item.sentence2}
                      </p>
                    </div>
                    <div className="mt-3 space-y-2">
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
                              setCombineAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`block w-full rounded-lg border px-3 py-2 text-left text-xs leading-relaxed font-medium transition-colors sm:text-sm ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p
                        className={`mt-2.5 text-xs font-medium ${
                          isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                        }`}
                      >
                        <strong>{isCorrect ? 'Doğru! ' : 'Açıklama: '}</strong>
                        {item.explanation}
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
                  Cümle oluşturma, tamamlama ve birleştirmeden 10 soru çöz, açıklamaları
                  anında gör.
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
                    ? 'Harika! Cümle kurma ve tamamlama sorularına çok iyi hâkimsin.'
                    : testScore >= 6
                      ? 'Güzel sonuç! Yanlışlarını inceleyerek daha da hızlanabilirsin.'
                      : 'Bağlaç kılavuzu ve sıralama laboratuvarını tekrar incele.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-2');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '2. Üniteyi Tamamlandı İşaretle'}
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
