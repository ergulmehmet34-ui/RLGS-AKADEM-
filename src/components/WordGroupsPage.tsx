import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface WordGroupsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type GroupTab = 'deyim' | 'atasozu' | 'ikileme' | 'kalip' | 'alistirma' | 'test';

const IDIOM_LIST: { phrase: string; meaning: string; example: string }[] = [
  {
    phrase: 'etekleri zil çalmak',
    meaning: 'Çok sevinmek, sevinçten içi içine sığmamak',
    example: 'Yarışma sonucunu öğrenince etekleri zil çaldı.',
  },
  {
    phrase: 'ince eleyip sık dokumak',
    meaning: 'Bir işi en küçük ayrıntısına kadar titizlikle araştırıp yapmak',
    example: 'Başvuruları değerlendirirken ince eleyip sık dokudular.',
  },
  {
    phrase: 'kılı kırk yarmak',
    meaning: 'Aşırı titizlik ve dikkat göstermek',
    example: 'Tasarım detaylarında kılı kırk yararak çalıştı.',
  },
  {
    phrase: 'gözden düşmek',
    meaning: 'Eski sevgi, güven veya değeri yitirmek',
    example: 'Verdiği sözleri tutmayınca arkadaşlarının gözünden düştü.',
  },
  {
    phrase: 'ağzında bakla ıslanmamak',
    meaning: 'Sır saklayamamak, duyduğunu hemen söylemek',
    example: 'Sürprizi ona anlatmayalım; ağzında bakla ıslanmaz.',
  },
  {
    phrase: 'saman altından su yürütmek',
    meaning: 'Kimseye sezdirmeden gizlice iş çevirmek',
    example: 'Sessiz görünüyordu ama saman altından su yürütüyordu.',
  },
  {
    phrase: 'küplere binmek',
    meaning: 'Çok öfkelenmek, aşırı sinirlenmek',
    example: 'Defterinin yırtıldığını görünce adeta küplere bindi.',
  },
  {
    phrase: 'kulak kesilmek',
    meaning: 'Büyük bir dikkatle dinlemek',
    example: 'Öğretmen hikâyeyi anlatmaya başlayınca herkes kulak kesildi.',
  },
  {
    phrase: 'ipucu yakalamak',
    meaning: 'Sonuca ulaştıracak küçük bir işaret bulmak',
    example: 'Metnin son cümlesinden önemli bir ipucu yakaladık.',
  },
  {
    phrase: 'iğneyle kuyu kazmak',
    meaning: 'Yetersiz araçlarla çok zor ve uzun sürecek bir işi başarmaya çalışmak',
    example: 'Bilgisayarsız binlerce veriyi elle düzenlemek iğneyle kuyu kazmak gibidir.',
  },
  {
    phrase: 'dilinde tüy bitmek',
    meaning: 'Aynı şeyi tekrar tekrar söylemekten usanmak',
    example: 'Kuralları hatırlatmaktan dilimde tüy bitti.',
  },
  {
    phrase: 'çorbada tuzu bulunmak',
    meaning: 'Bir işte az da olsa emeği, katkısı olmak',
    example: 'Okul gazetesinde benim de çorbada tuzum bulunsun istedim.',
  },
];

const PROVERB_COMPARISONS: {
  title: string;
  items: { proverb: string; meaning: string }[];
  relation: 'Aynı / Yakın Anlamlı' | 'Zıt Anlamlı';
}[] = [
  {
    title: 'Emek ve Birikim',
    relation: 'Aynı / Yakın Anlamlı',
    items: [
      {
        proverb: 'Damlaya damlaya göl olur.',
        meaning: 'Küçük birikimler zamanla büyük bir varlığa dönüşür.',
      },
      {
        proverb: 'Sakla samanı, gelir zamanı.',
        meaning: 'Gereksiz gibi görünen küçük şeyler bile günü geldiğinde işe yarar.',
      },
    ],
  },
  {
    title: 'Süreklilik vs. Geçici Çözüm',
    relation: 'Zıt Anlamlı',
    items: [
      {
        proverb: 'Damlaya damlaya göl olur.',
        meaning: 'Küçük ve düzenli birikimlerle büyük sonuç elde edilir.',
      },
      {
        proverb: 'Taşıma su ile değirmen dönmez.',
        meaning: 'Küçük ve geçici katkılarla büyük bir iş sürekli yürütülemez.',
      },
    ],
  },
  {
    title: 'İyilik Yapmak',
    relation: 'Zıt Anlamlı',
    items: [
      {
        proverb: 'İyilik eden iyilik bulur.',
        meaning: 'Başkalarına iyi davranan, aynı karşılığı görür.',
      },
      {
        proverb: 'İyilikten maraz doğar.',
        meaning: 'Bazen iyi niyetle yapılan bir davranış ters sonuç verebilir.',
      },
    ],
  },
  {
    title: 'Ölçülülük vs. Bolluk',
    relation: 'Zıt Anlamlı',
    items: [
      {
        proverb: 'Fazla mal göz çıkarmaz.',
        meaning: 'İhtiyaçtan fazlası zarar vermez, ileride işe yarayabilir.',
      },
      {
        proverb: 'Azı karar, çoğu zarar.',
        meaning: 'Her şeyde ölçülü olmak gerekir; aşırılık zararlıdır.',
      },
    ],
  },
  {
    title: 'Dayanışma ve İş Birliği',
    relation: 'Aynı / Yakın Anlamlı',
    items: [
      {
        proverb: 'Bir elin nesi var, iki elin sesi var.',
        meaning: 'İnsanlar birlik olursa büyük başarılar elde eder.',
      },
      {
        proverb: 'Yalnız taş duvar olmaz.',
        meaning: 'Tek başına büyük ve kalıcı bir iş başarılamaz.',
      },
    ],
  },
];

const FAMOUS_QUOTES: { quote: string; author: string; theme: string }[] = [
  {
    quote: 'Hayatta en hakiki mürşit ilimdir.',
    author: 'Mustafa Kemal Atatürk',
    theme: 'Bilim ve akıl',
  },
  {
    quote: 'Bana bir harf öğretenin kırk yıl kölesi olurum.',
    author: 'Hz. Ali',
    theme: 'Öğretmene saygı',
  },
  {
    quote: 'Bilgi güçtür.',
    author: 'Francis Bacon',
    theme: 'Eğitim ve bilgi',
  },
  {
    quote: 'Ne kadar okursan oku, bilgine yakışır şekilde davranmazsan cahilsin.',
    author: 'Sadi Şirazi',
    theme: 'Ahlak ve uygulama',
  },
];

const REDUPLICATIONS: {
  rule: string;
  examples: string;
  sentence: string;
}[] = [
  {
    rule: 'Aynı sözcüğün tekrarıyla',
    examples: 'yavaş yavaş, ağır ağır, koşa koşa, renk renk',
    sentence: 'Sonbahar yaprakları yavaş yavaş kaldırıma döküldü.',
  },
  {
    rule: 'Eş anlamlı sözcüklerle',
    examples: 'sağlıklı sıhhatli, ses seda, doğru dürüst, güçlü kuvvetli',
    sentence: 'Uzun süredir köydeki akrabalardan ses seda çıkmadı.',
  },
  {
    rule: 'Yakın anlamlı sözcüklerle',
    examples: 'eş dost, akıl fikir, yalan yanlış, delik deşik',
    sentence: 'Akşamki yemeğe mahalleden bütün eş dost katıldı.',
  },
  {
    rule: 'Zıt anlamlı sözcüklerle',
    examples: 'iyi kötü, er geç, aşağı yukarı, ileri geri',
    sentence: 'Bu konuda aşağı yukarı yirmi sayfa not hazırlamış.',
  },
  {
    rule: 'Biri anlamlı, biri anlamsız',
    examples: 'eğri büğrü, eski püskü, yarım yamalak, çoluk çocuk',
    sentence: 'Eski püskü sandığın içinden sararmış mektuplar çıktı.',
  },
  {
    rule: 'İkisi de anlamsız',
    examples: 'abur cubur, eciş bücüş, ıvır zıvır, mırın kırın',
    sentence: 'Çantasındaki ıvır zıvırı çıkarıp masayı düzenledi.',
  },
  {
    rule: 'Yansıma sözcüklerle',
    examples: 'şırıl şırıl, tıkır tıkır, fokur fokur, çatır çatır',
    sentence: 'Bütün işler planladığımız gibi tıkır tıkır ilerliyor.',
  },
];

const PHRASE_INTERPRETATIONS: {
  phrase: string;
  sentence: string;
  meaning: string;
  tip: string;
}[] = [
  {
    phrase: 'kendi kabuğuna çekilmek',
    sentence: 'Son sınavdan sonra kimseyle konuşmayıp kendi kabuğuna çekildi.',
    meaning: 'İnsanlardan uzaklaşıp yalnızlığı tercih etmek, içine kapanmak',
    tip: 'Kaplumbağanın kabuğuna saklanması benzetmesinden hareketle “içe kapanma” anlamını yakala.',
  },
  {
    phrase: 'zamanın ruhunu yakalamak',
    sentence: 'Genç yönetmen, ilk filminde zamanın ruhunu yakalamayı başardı.',
    meaning: 'İçinde bulunulan dönemin duygu, düşünce ve beklentilerine uygun eser vermek',
    tip: '“Ruh” sözcüğü burada çağın temel özelliğini ve beklentisini temsil eder.',
  },
  {
    phrase: 'kaleminden bal damlamak',
    sentence: 'Bu yazarın her denemesinde adeta kaleminden bal damlıyor.',
    meaning: 'Çok akıcı, etkileyici, güzel ve sevilerek okunan yazılar yazmak',
    tip: 'Balın tatlılığı üzerinden anlatımın çekici ve keyifli olduğu vurgulanır.',
  },
  {
    phrase: 'taşları yerinden oynatmak',
    sentence: 'Bilim insanlarının bu keşfi eğitim dünyasında taşları yerinden oynattı.',
    meaning: 'Alışılmış düzeni kökten değiştirmek, büyük etki ve değişim yaratmak',
    tip: 'Sabit duran düzenin sarsılması ve yenilenmesi anlamı vardır.',
  },
  {
    phrase: 'aynı pencereden bakmak',
    sentence: 'Farklı şehirlerde büyüseler de hayata aynı pencereden bakıyorlardı.',
    meaning: 'Olayları ve yaşamı benzer görüş açısıyla değerlendirmek',
    tip: '“Pencere” bakış açısını ve düşünce çerçevesini simgeler.',
  },
  {
    phrase: 'küllerinden yeniden doğmak',
    sentence: 'Zorlu bir sakatlık döneminin ardından sporcu küllerinden yeniden doğdu.',
    meaning: 'Büyük bir çöküş veya başarısızlıktan sonra daha güçlü biçimde yeniden yükselmek',
    tip: 'Efsanevi Anka kuşuna gönderme yapan mecazlı bir söz grubudur.',
  },
];

interface ClassifyItem {
  id: number;
  text: string;
  answer: 'Deyim' | 'Atasözü' | 'Özdeyiş' | 'İkileme';
  explanation: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 1,
    text: '“Göz açıp kapayıncaya kadar”',
    answer: 'Deyim',
    explanation: 'Çok kısa sürede olma durumunu anlatan kalıplaşmış bir deyimdir; öğüt vermez.',
  },
  {
    id: 2,
    text: '“Sakla samanı, gelir zamanı.”',
    answer: 'Atasözü',
    explanation: 'Söyleyeni belli olmayan, genel bir yargı ve öğüt veren atasözüdür.',
  },
  {
    id: 3,
    text: '“Hayatta en hakiki mürşit ilimdir.” (M. K. Atatürk)',
    answer: 'Özdeyiş',
    explanation: 'Söyleyeni belli olan özlü ve yol gösterici söze özdeyiş (vecize) denir.',
  },
  {
    id: 4,
    text: '“aşağı yukarı”',
    answer: 'İkileme',
    explanation: 'Zıt anlamlı iki sözcüğün bir araya gelip “yaklaşık” anlamı kattığı ikilemedir.',
  },
  {
    id: 5,
    text: '“Ağaç yaşken eğilir.”',
    answer: 'Atasözü',
    explanation: 'Eğitimin küçük yaşta verilmesinin önemini anlatan anonim bir atasözüdür.',
  },
  {
    id: 6,
    text: '“Ağız birliği etmek”',
    answer: 'Deyim',
    explanation: 'Bir konuda aynı şeyi söylemek için anlaşmak durumunu bildiren deyimdir.',
  },
  {
    id: 7,
    text: '“yarım yamalak”',
    answer: 'İkileme',
    explanation: 'Biri anlamlı biri anlamsız sözcüklerle kurulan bir ikilemedir.',
  },
  {
    id: 8,
    text: '“Kısa cümleler kurmak, uzun düşünmeyi gerektirir.” (Blaise Pascal)',
    answer: 'Özdeyiş',
    explanation: 'Yazarı belli olan, az sözle derin anlam ifade eden bir özdeyiştir.',
  },
  {
    id: 9,
    text: '“Burnunun dikine gitmek”',
    answer: 'Deyim',
    explanation: 'Kimsenin öğüdünü dinlemeyip bildiğini yapmak durumunu anlatan deyimdir.',
  },
  {
    id: 10,
    text: '“Ak akçe kara gün içindir.”',
    answer: 'Atasözü',
    explanation: 'Tasarrufun zor günler için gerekli olduğunu öğütleyen bir atasözüdür.',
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
    stem: '“Bu deneme yazısında genç sanatçı ‘zamanın ruhunu yakalamayı’ başarmış.” cümlesinde tırnak içindeki söz grubunun cümleye kattığı anlam aşağıdakilerden hangisidir?',
    options: [
      'Geçmişteki sanat akımlarını birebir taklit etmek',
      'İçinde bulunulan çağın beklenti ve özelliklerini yansıtmak',
      'Yalnızca hayal gücüne dayalı olaylar anlatmak',
      'Eserini çok kısa bir süre içinde tamamlamak',
    ],
    correctIndex: 1,
    explanation:
      '“Zamanın ruhunu yakalamak”, yaşanılan dönemin duygu, düşünce ve beklentilerini doğru anlayıp yansıtmak demektir.',
  },
  {
    id: 2,
    stem: 'Aşağıdakilerden hangisi anlamca bir “atasözü” DEĞİLDİR?',
    options: [
      'Damlaya damlaya göl olur.',
      'Komşu komşunun külüne muhtaçtır.',
      'Pire için yorgan yakmak.',
      'İşleyen demir ışıldar.',
    ],
    correctIndex: 2,
    explanation:
      '“Pire için yorgan yakmak” bir durumu abartılı tepkiyle karşılamayı anlatan deyimdir; genel kural veya öğüt bildirmez.',
  },
  {
    id: 3,
    stem: 'Aşağıdaki atasözlerinden hangisi “Damlaya damlaya göl olur.” atasözüyle anlamca çelişir?',
    options: [
      'Azı karar, çoğu zarar.',
      'Taşıma su ile değirmen dönmez.',
      'Ak akçe kara gün içindir.',
      'Bir elin nesi var, iki elin sesi var.',
    ],
    correctIndex: 1,
    explanation:
      '“Damlaya damlaya göl olur.” küçük birikimlerin büyüyeceğini söyler; “Taşıma su ile değirmen dönmez.” ise küçük ve geçici katkılarla iş yürümeyeceğini savunur.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki cümlelerin hangisinde ikilemenin yazımı YANLIŞTIR?',
    options: [
      'Dışarıda usul usul yağan karı pencereden izledik.',
      'Olayları abartmadan doğru dürüst anlatmalısın.',
      'Öğrenciler bahçeye ağır, ağır çıkıp sıraya girdiler.',
      'Dolabın içindeki ıvır zıvır eşyaları kutuya topladı.',
    ],
    correctIndex: 2,
    explanation:
      'İkilemeler ayrı yazılır ve aralarına herhangi bir noktalama işareti (virgül dahil) konulmaz. “Ağır ağır” şeklinde yazılmalıdır.',
  },
  {
    id: 5,
    stem: 'Aşağıdaki ikilemelerden hangisi “biri anlamlı, biri anlamsız” sözcüklerle kurulmuştur?',
    options: ['yavaş yavaş', 'eğri büğrü', 'iyi kötü', 'ses seda'],
    correctIndex: 1,
    explanation:
      '“Eğri” anlamlı, “büğrü” tek başına anlamsızdır. Diğerleri sırasıyla aynı, zıt ve eş anlamlı sözcüklerle kurulmuştur.',
  },
  {
    id: 6,
    stem: '“Söyleyeni belli olan, özlü ve yol gösterici sözlere” ne ad verilir?',
    options: ['Deyim', 'Atasözü', 'Özdeyiş (Vecize)', 'İkileme'],
    correctIndex: 2,
    explanation:
      'Atasözleri anonimdir; söyleyeni bilinen özlü sözler ise özdeyiş (vecize) olarak adlandırılır.',
  },
  {
    id: 7,
    stem: '“Aşırı titiz ve ayrıntıcı davranmak” anlamına gelen deyim aşağıdakilerin hangisidir?',
    options: [
      'Ağzında bakla ıslanmamak',
      'İnce eleyip sık dokumak',
      'Küplere binmek',
      'Saman altından su yürütmek',
    ],
    correctIndex: 1,
    explanation:
      '“İnce eleyip sık dokumak” bir işi en küçük ayrıntısına kadar dikkatle ve titizlikle yapmak anlamına gelir.',
  },
  {
    id: 8,
    stem: 'Aşağıdaki cümlelerin hangisinde “kendi kabuğuna çekilmek” söz grubuyla aynı anlamı karşılayan bir ifade vardır?',
    options: [
      'Arkadaşlarından uzaklaşıp tamamen içine kapandı.',
      'Kısa sürede sınıfın en sosyal öğrencisi oldu.',
      'Fikirlerini toplantıda cesurca dile getirdi.',
      'Bütün sorumlulukları ekibiyle eşit paylaştı.',
    ],
    correctIndex: 0,
    explanation:
      '“Kendi kabuğuna çekilmek”, çevresinden kopup içine kapanmak ve yalnızlığı tercih etmek anlamındadır.',
  },
  {
    id: 9,
    stem: 'Aşağıdaki atasözlerinden hangisi “dayanışma ve iş birliği” temasını vurgulamaz?',
    options: [
      'Bir elin nesi var, iki elin sesi var.',
      'Yalnız taş duvar olmaz.',
      'Baş başa vermeyince taş yerinden kalkmaz.',
      'Sakla samanı, gelir zamanı.',
    ],
    correctIndex: 3,
    explanation:
      '“Sakla samanı, gelir zamanı.” tutumlu olma ve birikim yapma üzerinedir; diğer üçü birlik ve dayanışma vurgular.',
  },
  {
    id: 10,
    stem: '“Bütün sınıf, konuğun anlattıklarına büyük bir dikkatle kulak kesildi.” cümlesindeki deyimin anlamı nedir?',
    options: [
      'Anlatılanlara inanmamak',
      'Çok dikkatli biçimde dinlemek',
      'Konuşmayı yarıda kesmek',
      'Söylenenleri önemsememek',
    ],
    correctIndex: 1,
    explanation:
      '“Kulak kesilmek” tüm dikkatini toplayarak pürdikkat dinlemek anlamına gelir.',
  },
];

const TABS: { id: GroupTab; label: string }[] = [
  { id: 'deyim', label: 'Deyimler' },
  { id: 'atasozu', label: 'Atasözü & Özdeyiş' },
  { id: 'ikileme', label: 'İkilemeler' },
  { id: 'kalip', label: 'Söz Öbeği Yorumlama' },
  { id: 'alistirma', label: 'Sınıflandırma' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function WordGroupsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: WordGroupsPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-1');

  const [activeTab, setActiveTab] = useState<GroupTab>('deyim');
  const [idiomSearch, setIdiomSearch] = useState('');
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const filteredIdioms = useMemo(() => {
    const q = idiomSearch.trim().toLocaleLowerCase('tr-TR');
    if (!q) return IDIOM_LIST;
    return IDIOM_LIST.filter(
      (item) =>
        item.phrase.toLocaleLowerCase('tr-TR').includes(q) ||
        item.meaning.toLocaleLowerCase('tr-TR').includes(q) ||
        item.example.toLocaleLowerCase('tr-TR').includes(q)
    );
  }, [idiomSearch]);

  const classifyScore = useMemo(
    () =>
      CLASSIFY_ITEMS.reduce(
        (acc, item) => acc + (classifyAnswers[item.id] === item.answer ? 1 : 0),
        0
      ),
    [classifyAnswers]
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
            onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-1' })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F2D59] dark:text-slate-400 dark:hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Türkçe · 1. Üniteye Dön
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'word-meaning' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Sözcükte Anlam
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'polysemy' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            Çok Anlamlılık
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onToggleUnitComplete('tr-1')}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? '1. Ünite Tamamlandı' : '1. Üniteyi Tamamla'}
          </button>
        </div>
      </div>

      {/* Hero */}
      <header className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          Türkçe · 1. Ünite · Etkileşimli Konu Sayfası
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F2D59] sm:text-3xl dark:text-amber-400">
          Söz Gruplarında Anlam
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Deyimler, atasözleri, özdeyişler, ikilemeler ve cümle içindeki mecazlı söz
          öbeklerini incele. Altı çizili söz grubunun metne kattığı anlamı bulma
          stratejilerini öğren ve çözümlü mini testle kendini dene.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { title: 'Deyimler', sub: 'Durum anlatır, öğüt vermez' },
            { title: 'Atasözü / Özdeyiş', sub: 'Genel yargı ve öğüt' },
            { title: 'İkilemeler', sub: '7 kuruluş yolu & yazım' },
            { title: 'Söz Öbeği Yorumlama', sub: 'LGS altı çizili soru tipi' },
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
        aria-label="Söz grupları bölümleri"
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
        {activeTab === 'deyim' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                    Sık Çıkan Deyimler Sözlüğü
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Deyimler en az iki sözcükten oluşan, kalıplaşmış ve çoğunlukla mecazlı
                    söz gruplarıdır. Bir <strong>durumu</strong> anlatır; öğüt vermez.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={idiomSearch}
                    onChange={(e) => setIdiomSearch(e.target.value)}
                    placeholder="Deyim veya anlam ara..."
                    className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2D59] focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {filteredIdioms.map((item) => (
                  <div
                    key={item.phrase}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{item.phrase}</p>
                    <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {item.meaning}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      “{item.example}”
                    </p>
                  </div>
                ))}
                {filteredIdioms.length === 0 && (
                  <p className="col-span-full rounded-xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    “{idiomSearch}” ile eşleşen deyim bulunamadı.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  Deyim mi, Atasözü mü? (Hızlı Ayrım Tablosu)
                </h3>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-xl border border-amber-200 bg-white text-left text-sm dark:border-amber-800/70 dark:bg-slate-900">
                  <thead>
                    <tr className="border-b border-amber-200 bg-amber-50 text-xs font-semibold text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
                      <th className="px-4 py-2.5">Özellik</th>
                      <th className="px-4 py-2.5">Deyimler</th>
                      <th className="px-4 py-2.5">Atasözleri</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-100 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#0F2D59] dark:text-amber-400">Amaç</td>
                      <td className="px-4 py-2.5">Bir durumu veya olayı etkileyici anlatır</td>
                      <td className="px-4 py-2.5">Genel kural bildirir, öğüt verir</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#0F2D59] dark:text-amber-400">Biçim</td>
                      <td className="px-4 py-2.5">Çoğunlukla mastar (-mak/-mek) veya söz öbeğidir</td>
                      <td className="px-4 py-2.5">Tam yargı bildiren cümle hâlindedir</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#0F2D59] dark:text-amber-400">Söyleyen</td>
                      <td className="px-4 py-2.5">Anonim (halkın ortak malı)</td>
                      <td className="px-4 py-2.5">Anonim (halkın ortak malı)</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-semibold text-[#0F2D59] dark:text-amber-400">Kalıplaşma</td>
                      <td className="px-4 py-2.5">Sözcüklerin yeri ve eş anlamlısı değiştirilemez</td>
                      <td className="px-4 py-2.5">Sözcüklerin yeri ve eş anlamlısı değiştirilemez</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeTab === 'atasozu' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                Atasözlerinde Anlam İlişkileri
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Bazı atasözleri aynı düşünceyi desteklerken bazıları birbirine tamamen zıt
                yaklaşımlar sunar.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {PROVERB_COMPARISONS.map((group) => (
                  <div
                    key={group.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">{group.title}</p>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                          group.relation === 'Zıt Anlamlı'
                            ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-300'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                        }`}
                      >
                        {group.relation}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {group.items.map((p) => (
                        <div
                          key={p.proverb}
                          className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            “{p.proverb}”
                          </p>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{p.meaning}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                Özdeyişler (Vecizeler)
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Atasözlerinden en temel farkı <strong>söyleyeninin belli olmasıdır</strong>.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FAMOUS_QUOTES.map((q) => (
                  <div
                    key={q.quote}
                    className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-800/70"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">“{q.quote}”</p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F2D59] dark:text-amber-400">{q.author}</span>
                      <span className="text-blue-700 dark:text-blue-400">{q.theme}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'ikileme' && (
          <>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                İkilemelerin 7 Kuruluş Yolu
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Anlatımı güçlendirmek ve pekiştirmek için iki sözcüğün yan yana getirilmesiyle
                oluşan söz gruplarıdır.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {REDUPLICATIONS.map((item, idx) => (
                  <div
                    key={item.rule}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <p className="text-xs font-bold text-blue-700 dark:text-blue-400">
                      {idx + 1}. {item.rule}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0F2D59] dark:text-amber-400">
                      {item.examples}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">“{item.sentence}”</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                LGS Yazım Kuralı Uyarısı
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-amber-950 dark:text-amber-100">
                <li>
                  • İkilemeler daima <strong>ayrı yazılır</strong> ve aralarına virgül ya da
                  başka bir noktalama işareti <strong>konulmaz</strong>.
                </li>
                <li>
                  • Doğru: <strong>yavaş yavaş, ağır ağır, el ele, yan yana</strong> | Yanlış:{' '}
                  <span className="line-through">yavaş, yavaş · el-ele · yanyana</span>
                </li>
                <li>
                  • Kalıplaşmış istisnalar bitişik yazılır: <strong>altüst, gitgide,
                  birdenbire, karmakarışık</strong>.
                </li>
              </ul>
            </section>
          </>
        )}

        {activeTab === 'kalip' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
              Altı Çizili Söz Öbeği Yorumlama (LGS Stratejisi)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Cümledeki mecazlı söz grubunun anlamını bulurken önce <strong>bağlamı</strong>{' '}
              oku, ardından bulduğun anlamı söz grubunun yerine koyarak kontrol et.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {PHRASE_INTERPRETATIONS.map((item) => (
                <div
                  key={item.phrase}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <p className="text-sm font-bold text-[#0F2D59] dark:text-amber-400">“{item.phrase}”</p>
                  <p className="mt-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    {item.sentence}
                  </p>
                  <p className="mt-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Anlamı: {item.meaning}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    İpucu: {item.tip}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'alistirma' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Deyim · Atasözü · Özdeyiş · İkileme Sınıflandırması
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Verilen söz grubunun türünü seçerek anında kontrol et.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {classifyScore} / {CLASSIFY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setClassifyAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {CLASSIFY_ITEMS.map((item) => {
                const picked = classifyAnswers[item.id];
                const isCorrect = picked === item.answer;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.id}. {item.text}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(['Deyim', 'Atasözü', 'Özdeyiş', 'İkileme'] as const).map((opt) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (picked) {
                          if (opt === item.answer) {
                            cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                          } else if (opt === picked) {
                            cls = 'border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                          } else {
                            cls = 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800';
                          }
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(picked)}
                            onClick={() =>
                              setClassifyAnswers((prev) => ({ ...prev, [item.id]: opt }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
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
                          <strong>{isCorrect ? 'Doğru! ' : `${item.answer}. `}</strong>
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
                  Söz gruplarında anlam konusundan 10 soru çöz, açıklamaları hemen incele.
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
                    <p className="text-sm leading-relaxed font-semibold text-slate-900 dark:text-slate-100">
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
                    ? 'Söz gruplarında anlam konusunu çok iyi kavramışsın!'
                    : testScore >= 6
                      ? 'İyi gidiyorsun! Yanlış yaptığın soruların çözümlerine göz atabilirsin.'
                      : 'Deyim, atasözü ve ikileme sekmelerini tekrar inceleyip yeniden çöz.'}
                </p>
                {!confirmedSummary && (
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedSummary(true);
                      if (!isCompleted) onToggleUnitComplete('tr-1');
                    }}
                    className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#193d73]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {isCompleted ? 'Sonucu Onayla' : '1. Üniteyi Tamamlandı İşaretle'}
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
