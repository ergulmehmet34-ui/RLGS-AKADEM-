import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Highlighter,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TopicTitleKeywordsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type TopicTab = 'kavramlar' | 'cozumleyici' | 'alistirma' | 'test';

interface AnalyzedText {
  id: number;
  label: string;
  text: string;
  keywords: string[];
  topic: string;
  bestTitle: string;
  trapTitle: string;
  trapReason: string;
  mainIdea: string;
}

const ANALYZED_TEXTS: AnalyzedText[] = [
  {
    id: 1,
    label: 'Arılar ve Doğa',
    text: 'Arılar yalnızca bal üreten canlılar değildir; çiçekten çiçeğe konarak bitkilerin tozlaşmasını sağlarlar. Bu tozlaşma sayesinde meyve ve sebzelerin büyük bölümü yetişebilir. Arı nüfusunun azalması, tarımsal üretimi ve doğadaki dengeyi doğrudan tehlikeye atar.',
    keywords: ['arılar', 'tozlaşma', 'tarımsal üretim', 'doğa dengesi'],
    topic: 'Arıların tozlaşma yoluyla tarım ve doğa dengesi üzerindeki etkisi',
    bestTitle: 'Doğa Dengesinin Gizli Kahramanları: Arılar',
    trapTitle: 'Bal Çeşitlerinin Faydaları',
    trapReason: 'Metin bal çeşitlerinden değil, arıların tozlaşma ve ekosistem rolünden söz eder.',
    mainIdea: 'Arılar, doğadaki dengenin ve tarımsal üretimin sürdürülebilirliği için vazgeçilmezdir.',
  },
  {
    id: 2,
    label: 'Çocuklarda Uyku',
    text: 'Düzenli uyku, öğrencilerin gün içinde öğrendiği bilgileri hafızada kalıcı hâle getirir. Yetersiz uyuyan çocuklarda dikkat dağınıklığı ve yorgunluk artar. Bu nedenle uzmanlar, okul çağındaki öğrencilerin her gece belirli saatlerde uyumasını öneriyor.',
    keywords: ['düzenli uyku', 'hafıza', 'dikkat', 'öğrenciler'],
    topic: 'Düzenli uykunun öğrencilerin öğrenme ve dikkati üzerindeki etkisi',
    bestTitle: 'Başarı ve Dikkat İçin Düzenli Uyku',
    trapTitle: 'Rüyaların Psikolojik Anlamı',
    trapReason: 'Metinde rüyalardan hiç söz edilmemiştir; odak uyku düzeni ve öğrenmedir.',
    mainIdea: 'Öğrencilerin dikkatli ve başarılı olabilmesi için düzenli uyuması gerekir.',
  },
  {
    id: 3,
    label: 'Geri Dönüşüm',
    text: 'Kâğıt, cam, plastik ve metal atıkların ayrıştırılarak yeniden kullanılmasına geri dönüşüm denir. Geri dönüşüm sayesinde hem doğal kaynaklar korunur hem de enerji tasarrufu sağlanır. Ayrıca çevreye yayılan atık miktarı belirgin biçimde azalır.',
    keywords: ['geri dönüşüm', 'atıklar', 'doğal kaynaklar', 'enerji tasarrufu'],
    topic: 'Geri dönüşümün tanımı ve çevreye sağladığı yararlar',
    bestTitle: 'Doğayı Korumanın Anahtarı: Geri Dönüşüm',
    trapTitle: 'Cam Şişe Üretim Aşamaları',
    trapReason: 'Cam yalnızca örneklerden biridir; metnin bütününü kapsamaz.',
    mainIdea: 'Geri dönüşüm, kaynakları koruyup çevre kirliliğini azaltmada önemli bir yöntemdir.',
  },
  {
    id: 4,
    label: 'Sözlü Tarih ve Büyükler',
    text: 'Yaşlıların anlattığı anılar, yalnızca geçmişe ait hikâyeler değildir; bir toplumun kültürünü, geleneklerini ve yaşam biçimini genç kuşaklara taşır. Bu sohbetler sayesinde çocuklar köklerini tanır ve geçmişle güçlü bir bağ kurar.',
    keywords: ['anılar', 'kültür', 'gelenekler', 'genç kuşaklar'],
    topic: 'Büyüklerin anılarının kültürel aktarımdaki rolü',
    bestTitle: 'Geçmişten Geleceğe Anı Köprüsü',
    trapTitle: 'Çocuk Oyunlarının Tarihi',
    trapReason: 'Metin belirli bir oyun türünden değil, genel kültürel aktarımdan söz etmektedir.',
    mainIdea: 'Büyüklerin anılarını dinlemek, genç kuşakların kendi kültürünü tanımasını sağlar.',
  },
];

interface PracticeItem {
  id: number;
  kind: 'En Uygun Başlık' | 'Anahtar Kelimeler';
  passage: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const PRACTICE_ITEMS: PracticeItem[] = [
  {
    id: 1,
    kind: 'En Uygun Başlık',
    passage:
      'Kütüphaneler yalnızca kitap ödünç alınan sessiz salonlar olmaktan çıktı. Günümüzde söyleşilerin, atölyelerin ve grup çalışmalarının düzenlendiği canlı öğrenme merkezlerine dönüşüyor.',
    options: [
      'Kitap Basım Teknikleri',
      'Kütüphanelerin Değişen Yüzü',
      'Eski Dönem El Yazmaları',
      'Sessiz Okuma Hızları',
    ],
    correctIndex: 1,
    explanation: 'Metin kütüphanelerin geçmişteki hâlinden yeni işlevlerine dönüşmesini anlatmaktadır.',
  },
  {
    id: 2,
    kind: 'Anahtar Kelimeler',
    passage:
      'Düzenli kitap okumak kelime dağarcığını geliştirir ve düşünceleri daha açık ifade etmeyi sağlar. Ayrıca empati yeteneğini güçlendirerek farklı hayatları anlamamıza yardımcı olur.',
    options: [
      'kitap okumak — kelime dağarcığı — empati',
      'yazarlık — şiir — kafiye',
      'kütüphane — raf — yayınevi',
      'hızlı okuma — göz kasları — süre',
    ],
    correctIndex: 0,
    explanation: 'Metnin çekirdek kavramları düzenli kitap okumak, kelime dağarcığı ve empatidir.',
  },
  {
    id: 3,
    kind: 'En Uygun Başlık',
    passage:
      'Zamanını planlı kullanamayan kişi gün sonunda işlerinin yarısını bile bitiremez. Oysa öncelik sırası belirleyip kısa molalar vererek çalışan birey hem daha verimli olur hem de daha az yorulur.',
    options: [
      'Verimli Zaman Yönetimi',
      'Tatil Planlaması',
      'Sabah Erken Uyanmanın Zararları',
      'Bilgisayar Oyunlarının Etkisi',
    ],
    correctIndex: 0,
    explanation: 'Metin önceliklendirme ve mola dengesiyle verimli zaman yönetimini vurgular.',
  },
  {
    id: 4,
    kind: 'Anahtar Kelimeler',
    passage:
      'Müzik eğitimi çocuklarda ritim duygusunun yanı sıra sabrı, disiplini ve ekip hâlinde hareket etme becerisini geliştirir.',
    options: [
      'nota kâğıdı — sahne — ışık',
      'müzik eğitimi — disiplin — ekip becerisi',
      'resim — heykel — sergi',
      'konser biletleri — salon — ses',
    ],
    correctIndex: 1,
    explanation: 'Metnin temel mesajı müzik eğitiminin kazandırdığı disiplin ve ekip becerisidir.',
  },
  {
    id: 5,
    kind: 'En Uygun Başlık',
    passage:
      'Şehirlerdeki yeşil alanların artırılması hava kalitesini iyileştirir ve yaz sıcaklarını azaltır. Bunun yanında parklar, insanların dinlenip sosyalleşebildiği sağlıklı yaşam alanları sunar.',
    options: [
      'Apartman Kat Sayıları',
      'Şehirlerde Yeşil Alanların Önemi',
      'Otomobil Motorlarının Tarihi',
      'Kış Mevsimi Sporları',
    ],
    correctIndex: 1,
    explanation: 'Metin baştan sona şehirlerdeki yeşil alanların çevresel ve sosyal faydalarını anlatır.',
  },
  {
    id: 6,
    kind: 'Anahtar Kelimeler',
    passage:
      'İyi bir dinleyici olmak için karşımızdakinin sözünü kesmeden, göz teması kurarak ve beden diline dikkat ederek onu anlamaya çalışmalıyız.',
    options: [
      'iyi dinleyici — göz teması — beden dili',
      'hızlı konuşma — tartışma — ses tonu',
      'yazılı iletişim — mektup — dilekçe',
      'topluluk — kürsü — mikrofon',
    ],
    correctIndex: 0,
    explanation: 'Etkili dinlemenin temel kavramları göz teması ve beden dilidir.',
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
    stem: 'Bir metinde “konu” ve “ana düşünce” arasındaki en temel fark aşağıdakilerden hangisidir?',
    options: [
      'Konu yalnızca başlıkta, ana düşünce ilk kelimede yer alır.',
      'Konu “ne anlatılıyor?” sorusuna yanıt verir ve yargı bildirmez; ana düşünce yazarın vermek istediği mesajdır.',
      'Konu mutlaka şiirlerde, ana düşünce yalnızca hikâyelerde bulunur.',
      'Konu anahtar kelimeden uzun olamaz.',
    ],
    correctIndex: 1,
    explanation:
      'Konu metnin üzerinde durduğu kavramdır (genellikle yargısız ifade), ana düşünce ise çıkarılacak temel mesaj/yargıdır.',
  },
  {
    id: 2,
    stem: '“Su tasarrufu yalnızca faturaları düşürmez, gelecek nesillerin temiz suya erişimini de korur. Muslukları gereksiz yere açık bırakmamak ve suyu bilinçli kullanmak herkesin görevidir.”\nBu metne verilebilecek en uygun başlık hangisidir?',
    options: [
      'Su Faturalarını Ödeme Yolları',
      'Bilinçli Su Tüketimi ve Geleceğimiz',
      'Denizlerdeki Balık Türleri',
      'Barajların Mimari Özellikleri',
    ],
    correctIndex: 1,
    explanation: 'Başlık hem su tasarrufunu hem de gelecek nesiller üzerindeki etkisini kapsamaktadır.',
  },
  {
    id: 3,
    stem: 'Aşağıdakilerden hangisi 2. sorudaki metnin anahtar kelimeleri arasında YER ALMAZ?',
    options: ['su tasarrufu', 'bilinçli kullanım', 'gelecek nesiller', 'mimari'],
    correctIndex: 3,
    explanation: 'Metinde “mimari” kavramı hiç geçmemektedir ve içerikle ilgisizdir.',
  },
  {
    id: 4,
    stem: '“Köylerden şehirlere yapılan göçler, şehirlerde nüfus yoğunluğunu artırırken kırsal bölgelerde tarımsal üretimin azalmasına yol açabiliyor.”\nBu metnin konusu aşağıdakilerden hangisidir?',
    options: [
      'Kırdan kente göçün sonuçları',
      'Tarım makinelerinin fiyatları',
      'Şehirlerdeki toplu taşıma ücretleri',
      'Yabancı dil öğrenmenin faydaları',
    ],
    correctIndex: 0,
    explanation: 'Metin göçün hem şehirler hem kırsal kesim üzerindeki etkilerini/sonuçlarını ele almaktadır.',
  },
  {
    id: 5,
    stem: 'İyi bir metin başlığında aşağıdaki özelliklerden hangisi ARANMAZ?',
    options: [
      'Metnin tamamını kapsayıcı olması',
      'Kısa, öz ve anlaşılır olması',
      'Okuyucuda merak ve ilgi uyandırması',
      'Metnin yalnızca tek bir örneğini anlatması',
    ],
    correctIndex: 3,
    explanation: 'Yalnızca tek bir örneğe odaklanan başlık dar kalır; başlık bütün metni temsil etmelidir.',
  },
  {
    id: 6,
    stem: '“Çocukların oyun oynayarak öğrenmesi, bilgilerin kalıcılığını artırır. Oyun ortamı merak duygusunu beslediği için çocuklar yeni kavramları korkmadan dener.”\nBu metnin anahtar kelimeleri hangisidir?',
    options: [
      'oyun — öğrenme — kalıcılık — merak',
      'sınav — not — diploma — rekabet',
      'spor — stadyum — antrenman — madalya',
      'masal — kahraman — şato — ejderha',
    ],
    correctIndex: 0,
    explanation: 'Metinde vurgulanan temel kavramlar oyun, öğrenme, kalıcılık ve meraktır.',
  },
  {
    id: 7,
    stem: '“Dünya genelinde plastik atıkların denizlere ulaşması deniz canlılarının yaşamını tehdit etmektedir. Bez çanta ve cam şişe kullanımı bu sorunu azaltmada etkili bir adımdır.”\nBu metin için hangi başlık EN KAPSAMLI olur?',
    options: [
      'Plastik Kirliliğine Karşı Çözümler',
      'Cam Şişe Fabrikaları',
      'Okyanusların Derinlikleri',
      'Bez Çanta Dikim Teknikleri',
    ],
    correctIndex: 0,
    explanation: 'Hem plastik kirliliği sorununu hem de çözüm önerilerini birlikte kapsayan en uygun başlık A’dır.',
  },
  {
    id: 8,
    stem: 'Aşağıdakilerden hangisi bir metnin “ana düşüncesi” değil, “konusu” olmaya daha uygundur?',
    options: [
      'İnsanlar birbirine saygı gösterdiğinde toplum güçlenir.',
      'Teknolojiyi bilinçli kullanmak sağlığımızı korur.',
      'Bilim kurgu romanlarının genç okurlar üzerindeki etkisi',
      'Emek vermeden kalıcı bir başarı elde edilemez.',
    ],
    correctIndex: 2,
    explanation: 'C seçeneği yargı bildirmeyen bir tamlamadır (konu); diğer üçü öğüt/yargı bildiren ana düşüncelerdir.',
  },
  {
    id: 9,
    stem: '“Her sabah on beş dakikalık yürüyüş yapmak kan dolaşımını düzenler ve güne daha zinde başlamayı sağlar. Kısa süreli de olsa düzenli hareket etmek zihni dinlendirir.”\nBu metnin konusu aşağıdakilerden hangisidir?',
    options: [
      'Düzenli yürüyüşün beden ve zihin üzerindeki olumlu etkileri',
      'Kışın giyilmesi gereken ayakkabı türleri',
      'Uzun mesafe koşu yarışları',
      'Şehir içi trafik kuralları',
    ],
    correctIndex: 0,
    explanation: 'Metin düzenli yürüyüşün hem fiziksel hem zihinsel faydalarını anlatmaktadır.',
  },
  {
    id: 10,
    stem: 'Bir paragrafta anahtar kelimeleri belirlerken aşağıdakilerden hangisi en doğru yöntemdir?',
    options: [
      'Metindeki tüm bağlaç ve edatları listelemek',
      'Sadece metnin en uzun sözcüğünü seçmek',
      'Metnin konusunu taşıyan, sık tekrarlanan ve vurgulanan kavramları belirlemek',
      'Metinde hiç geçmeyen ama eş anlamlı olan bir atasözü yazmak',
    ],
    correctIndex: 2,
    explanation: 'Anahtar kelimeler metnin anlam omurgasını oluşturan çekirdek ve tekrarlanan kavramlardır.',
  },
];

function highlightKeywords(text: string, keywords: string[]) {
  const escaped = keywords
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .sort((a, b) => b.length - a.length);
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    const isHit = keywords.some(
      (k) => k.toLocaleLowerCase('tr-TR') === part.toLocaleLowerCase('tr-TR')
    );
    return isHit ? (
      <mark
        key={`${part}-${idx}`}
        className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-amber-950 dark:text-amber-100"
      >
        {part}
      </mark>
    ) : (
      <span key={`${part}-${idx}`}>{part}</span>
    );
  });
}

const TABS: { id: TopicTab; label: string }[] = [
  { id: 'kavramlar', label: 'Konu · Başlık · Anahtar Kelime' },
  { id: 'cozumleyici', label: 'Metin Çözümleyici (4)' },
  { id: 'alistirma', label: 'Atölye (6 Metin)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function TopicTitleKeywordsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TopicTitleKeywordsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<TopicTab>('kavramlar');
  const [selectedTextId, setSelectedTextId] = useState<number>(ANALYZED_TEXTS[0].id);
  const [showHighlights, setShowHighlights] = useState(true);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, number>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentAnalysis =
    ANALYZED_TEXTS.find((t) => t.id === selectedTextId) ?? ANALYZED_TEXTS[0];

  const practiceScore = useMemo(
    () =>
      PRACTICE_ITEMS.reduce(
        (acc, item) => acc + (practiceAnswers[item.id] === item.correctIndex ? 1 : 0),
        0
      ),
    [practiceAnswers]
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
      {/* Top Bar */}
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
            onClick={() => onNavigate({ name: 'paragraph' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Paragraf Yorumlama
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'verbals' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Fiilimsiler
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
          Konu, Başlık ve Anahtar Kelime
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Bir metnin konusunu belirleme, bütününü kapsayan en uygun başlığı seçme ve
          çekirdek anahtar kelimeleri bulma becerilerini etkileşimli metin çözümleyici ve
          çözümlü mini testle geliştir.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { title: 'Konu', sub: '“Metinde ne anlatılıyor?” (Yargısız)' },
            { title: 'Başlık', sub: 'Kısa, kapsayıcı, ilgi çekici ad' },
            { title: 'Anahtar Kelime', sub: 'Anlamı taşıyan çekirdek kavramlar' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800"
            >
              <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Tabs */}
      <nav
        aria-label="Konu bölümleri"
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
        {activeTab === 'kavramlar' && (
          <>
            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 dark:border-blue-800/70">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Konu Nedir?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Paragrafta üzerinde durulan, sözü edilen durum veya kavramdır.{' '}
                  <strong>“Yazar neyden söz ediyor?”</strong> sorusunun cevabıdır.
                </p>
                <p className="mt-3 rounded-lg border border-white bg-white p-2.5 text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  Örnek: “Düzenli uykunun öğrenme üzerindeki etkisi” (yargı bildirmez).
                </p>
              </article>

              <article className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-800/70">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Başlık Nedir?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Metnin konusunu ve ana düşüncesini <strong>en kapsayıcı</strong> biçimde
                  özetleyen kısa, öz ve ilgi çekici ifadedir.
                </p>
                <p className="mt-3 rounded-lg border border-white bg-white p-2.5 text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  İpucu: Tek bir örneği anlatan dar başlıklar çeldiricidir.
                </p>
              </article>

              <article className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-800/70 dark:bg-amber-950/30">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Anahtar Kelime Nedir?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Metni özetleyen, anlamın etrafında döndüğü <strong>çekirdek</strong> ve
                  sıklıkla tekrarlanan kavramlardır.
                </p>
                <p className="mt-3 rounded-lg border border-white bg-white p-2.5 text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                  İpucu: Bağlaçlar (ve, ama, çünkü) anahtar kelime değildir.
                </p>
              </article>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Konu ile Ana Düşünceyi Karıştırma!
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-blue-800 dark:text-blue-300">Konu (Yargısız)</p>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    “Doğa sevgisi ve çevre bilincinin önemi”
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Ana Düşünce (Yargılı Mesaj)
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    “Geleceğimizi korumak için her birey çevre bilinci kazanmalıdır.”
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'cozumleyici' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Etkileşimli Metin Çözümleyici
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Bir metin seç, anahtar kelimeleri metin içinde vurgula ve doğru başlıkla
                  çeldirici başlığı karşılaştır.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHighlights((prev) => !prev)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                  showHighlights
                    ? 'border-amber-300 bg-amber-100 text-amber-950 dark:bg-amber-900/40 dark:text-amber-100'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Highlighter className="h-3.5 w-3.5" aria-hidden="true" />
                {showHighlights ? 'Vurguyu Gizle' : 'Anahtar Kelimeleri Vurgula'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {ANALYZED_TEXTS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTextId(t.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedTextId === t.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {t.id}. {t.label}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                {showHighlights
                  ? highlightKeywords(currentAnalysis.text, currentAnalysis.keywords)
                  : currentAnalysis.text}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Anahtar Kelimeler:</span>
                {currentAnalysis.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-950 dark:bg-amber-950/35 dark:text-amber-100"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-blue-800 dark:text-blue-300">Konu</p>
                  <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{currentAnalysis.topic}</p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4 dark:border-emerald-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">En Uygun Başlık</p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {currentAnalysis.bestTitle}
                  </p>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-800/70">
                  <p className="text-xs font-bold text-rose-800 dark:text-rose-300">
                    Yanlış / Dar Başlık Tuzağı
                  </p>
                  <p className="mt-1 text-sm font-semibold text-rose-950 line-through dark:text-rose-100">
                    {currentAnalysis.trapTitle}
                  </p>
                  <p className="mt-1 text-xs text-rose-900 dark:text-rose-200">{currentAnalysis.trapReason}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Ana Düşünce (Yargı)</p>
                  <p className="mt-1 text-sm text-slate-900 dark:text-slate-100">{currentAnalysis.mainIdea}</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Başlık ve Anahtar Kelime Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her kısa metin için en uygun başlığı veya anahtar kelime kümesini seç.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {practiceScore} / {PRACTICE_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setPracticeAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {PRACTICE_ITEMS.map((item) => {
                const picked = practiceAnswers[item.id];
                const answered = picked !== undefined;
                const isCorrect = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                        {item.id}. Metin
                      </span>
                      <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 dark:border-blue-800/70 dark:bg-blue-950/40 dark:text-blue-300">
                        {item.kind}
                      </span>
                    </div>
                    <p className="mt-2 rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      {item.passage}
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                              setPracticeAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${cls}`}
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
                  Konu, başlık ve anahtar kelimelerden 10 soru çöz, açıklamaları hemen incele.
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
                    ? 'Harika! Konu, başlık ve anahtar kelime sorularında çok güçlüsün.'
                    : testScore >= 6
                      ? 'Güzel sonuç! Yanlışlarını inceleyerek daha da hızlanabilirsin.'
                      : 'Metin çözümleyici bölümüne dönüp tekrar pratik yapabilirsin.'}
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
