import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface MainIdeaEmotionPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type IdeaTab = 'rehber' | 'anadusunce' | 'anaduygu' | 'test';

interface IdeaAnalysisItem {
  id: number;
  label: string;
  lead: string;
  pivot: string;
  tail: string;
  signalWord: string;
  mainIdea: string;
  supporting: string[];
  distractor: string;
}

const IDEA_ANALYSES: IdeaAnalysisItem[] = [
  {
    id: 1,
    label: 'Hata ve Öğrenme',
    lead: 'Bir konuda uzmanlaşan insanlar bile ilk denemelerinde pek çok hata yapmıştır. Önemli olan düşmekten korkmak değil, her yanlışı yeni bir ipucu olarak görmektir. ',
    pivot: 'Kısacası, kalıcı başarı hatalardan ders çıkarabilenlerin olur.',
    tail: '',
    signalWord: 'Kısacası',
    mainIdea: 'Hatalar korkulacak bir son değil, kalıcı başarıya götüren bir öğrenme aracıdır.',
    supporting: [
      'Uzmanlar da başlangıçta hata yapar.',
      'Yanlışlar yeni ipuçları sunar.',
    ],
    distractor: '“Hata yapmamak için hiç denememek gerekir.” (Metinle çelişir.)',
  },
  {
    id: 2,
    label: 'Okuma ve Empati',
    lead: 'Romanlar okuru yalnızca farklı mekânlara götürmez; başka insanların sevinçlerini, korkularını ve umutlarını da hissettirir. Farklı hayatlara tanık olan bir okur, çevresindekilere daha anlayışlı yaklaşır. ',
    pivot: 'Bu yüzden kitap okumak, insanların birbirini anlama gücünü artıran en etkili yoldur.',
    tail: '',
    signalWord: 'Bu yüzden',
    mainIdea: 'Kitap okumak, insanlarda empati ve anlayış duygusunu güçlendirir.',
    supporting: [
      'Romanlar başka hayatların duygularını tanıtır.',
      'Okurlar çevrelerine daha hoşgörülü yaklaşır.',
    ],
    distractor: '“Romanlar yalnızca eğlence amaçlı yazılır.” (Metinde yok.)',
  },
  {
    id: 3,
    label: 'Zaman ve Plan',
    lead: 'Büyük hedefler çoğu zaman bir gecede gerçekleşmez. Her gün küçük ama düzenli adımlar atmak, biriktirilen çabayı dev bir sonuca dönüştürür. ',
    pivot: 'Asıl belirleyici olan, kısa süreli hız değil sürdürülebilir disiplindir.',
    tail: '',
    signalWord: 'Asıl belirleyici olan',
    mainIdea: 'Büyük başarılara anlık çabayla değil, düzenli ve sürdürülebilir çalışmayla ulaşılır.',
    supporting: [
      'Hedefler bir gecede gerçekleşmez.',
      'Küçük günlük adımlar zamanla büyük sonuç verir.',
    ],
    distractor: '“Çok hızlı çalışmak tek başına yeterlidir.” (Metin aksini savunur.)',
  },
  {
    id: 4,
    label: 'Teknoloji Dengesi',
    lead: 'İnternet ve dijital araçlar bilgiye ulaşmayı hiç olmadığı kadar kolaylaştırdı. Ancak ekran başında geçirilen kontrolsüz saatler yüz yüze iletişimi ve uykuyu olumsuz etkileyebilir. ',
    pivot: 'Sonuç olarak teknoloji, ancak ölçülü ve bilinçli kullanıldığında hayatımızı kolaylaştırır.',
    tail: '',
    signalWord: 'Sonuç olarak',
    mainIdea: 'Teknolojiden yararlanmak için onu bilinçli ve ölçülü kullanmalıyız.',
    supporting: [
      'Dijital araçlar bilgiye erişimi hızlandırır.',
      'Aşırı ekran süresi uyku ve iletişimi bozabilir.',
    ],
    distractor: '“Dijital araçlar tamamen bırakılmalıdır.” (Metin dengeyi önerir.)',
  },
];

interface PoemItem {
  id: number;
  lines: string;
  answer: string;
  options: string[];
  clue: string;
}

const POEM_DRILLS: PoemItem[] = [
  {
    id: 1,
    lines:
      'Yine bahar geldi, çiçekler açtı,\nKuşların neşesi dağlara taştı.\nGüneşle uyanmak ne güzel duygu,\nİçimde yaşamak coşkusu coştu.',
    answer: 'Yaşama Sevinci',
    options: ['Yaşama Sevinci', 'Yalnızlık', 'Özlem', 'Pişmanlık'],
    clue: '“Neşesi”, “ne güzel duygu”, “yaşamak coşkusu” yaşama sevincini yansıtır.',
  },
  {
    id: 2,
    lines:
      'Uzak kaldı köyümün serin pınarı,\nBurnumda tütüyor çınar ağaçları.\nYıllar geçti aradan, dönemedim hiç,\nHâlâ rüyamda o eski taş duvarları.',
    answer: 'Özlem',
    options: ['Umut', 'Özlem', 'Öfke', 'Gurur'],
    clue: '“Uzak kaldı”, “burnumda tütüyor”, “dönemedim” ifadeleri özlem duygusunu verir.',
  },
  {
    id: 3,
    lines:
      'Karanlık geceler sonsuza dek sürmez,\nElbet yeni sabahın ışığı doğar.\nYorulsa da gönlüm, inancım bitmez,\nHer kışın ardından bir bahar doğar.',
    answer: 'Umut',
    options: ['Karamsarlık', 'Yalnızlık', 'Umut', 'Hüzün'],
    clue: '“Işığı doğar”, “inancım bitmez”, “bir bahar doğar” güçlü bir umut taşır.',
  },
  {
    id: 4,
    lines:
      'Sessiz odalarda saatin sesi,\nDuvarda uzayan tek bir gölge var.\nNe kapıyı çalan ne bir selam var,\nİçimde eksilmez derin bir keder.',
    answer: 'Yalnızlık',
    options: ['Yalnızlık', 'Doğa Sevgisi', 'Sevinç', 'Merak'],
    clue: '“Sessiz odalarda”, “tek bir gölge”, “ne kapıyı çalan” yalnızlığı anlatır.',
  },
  {
    id: 5,
    lines:
      'Her taşında tarih, her dalında renk,\nAl bayrağın gölgesi göğsümde ahenk.\nUğruna can verdi atalarımız,\nSensin en kıymetli yuvamız, vatan!',
    answer: 'Vatan Sevgisi',
    options: ['Korku', 'Vatan Sevgisi', 'Hayıflanma', 'Pişmanlık'],
    clue: '“Al bayrak”, “atalarımız”, “en kıymetli yuvamız, vatan” memleket sevgisini vurgular.',
  },
  {
    id: 6,
    lines:
      'Masmavi gökyüzü, yemyeşil orman,\nRüzgârın şarkısı yaprakta saklı.\nToprağın kokusu sarar dört yanı,\nHer canlının izi doğada saklı.',
    answer: 'Doğa Sevgisi',
    options: ['Pişmanlık', 'Yalnızlık', 'Doğa Sevgisi', 'Sitem'],
    clue: '“Gökyüzü, orman, yaprak, toprağın kokusu” doğaya duyulan hayranlığı ve sevgiyi gösterir.',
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
    stem: '“Bir sanatçı yalnızca gördüğünü kopyalarsa taklitçi olur. Asıl yaratıcılık, gördüklerine kendi duygu ve yorumunu katabilmekte gizlidir.”\nBu metnin ana düşüncesi aşağıdakilerden hangisidir?',
    options: [
      'Sanatçılar gördükleri her şeyi birebir çizmelidir.',
      'Gerçek sanatçılık, gözleme kendi özgün yorumunu katmayı gerektirir.',
      'Duygular sanat eserlerinde hiçbir zaman yer almamalıdır.',
      'Taklit etmek sanatta en zor yöntemdir.',
    ],
    correctIndex: 1,
    explanation: '“Asıl yaratıcılık” vurgusu doğrudan B seçeneğindeki ana düşünceyi verir.',
  },
  {
    id: 2,
    stem: '“Uçsuz bucaksız ovada yalnız bir ağaç,\nYapraklarını dökmüş bekler sessizce.\nNe bir kuş uğrar ne bir rüzgâr eser,\nKendi gölgesiyle konuşur gece.”\nBu dörtlüğün ana duygusu hangisidir?',
    options: ['Yaşama sevinci', 'Yalnızlık', 'Öfke', 'Gurur'],
    correctIndex: 1,
    explanation: '“Yalnız bir ağaç”, “ne bir kuş uğrar”, “kendi gölgesiyle konuşur” dizeleri yalnızlık duygusunu taşır.',
  },
  {
    id: 3,
    stem: 'Aşağıdaki geçiş ifadelerinden hangisinden sonra metnin “ana düşüncesinin” gelme olasılığı en yüksektir?',
    options: ['Örneğin', 'İlk olarak', 'Kısacası', 'Buna ek olarak'],
    correctIndex: 2,
    explanation: '“Kısacası, özetle, sonuç olarak” gibi özetleyici ifadeler genellikle ana düşünceyi işaret eder.',
  },
  {
    id: 4,
    stem: '“Çok bilen değil, bildiğini hayatında doğru kullanabilen insan gerçekten bilgedir. Raflarda duran kitaplar okunmadıkça kimseye yarar sağlamaz.”\nBu metinde asıl vurgulanmak istenen nedir?',
    options: [
      'En kalın kitaplar en değerli olanlardır.',
      'Bilginin gerçek değeri, uygulanıp işe yaramasındadır.',
      'Kitapları raflara alfabetik dizmek gerekir.',
      'Herkes yazar olmalıdır.',
    ],
    correctIndex: 1,
    explanation: 'Metin, bilginin ancak okunup yaşamda kullanıldığında değer kazandığını vurgular.',
  },
  {
    id: 5,
    stem: '“Yarın elbet bugünden daha güzel olacak,\nKırılan dallar yeniden çiçek açacak.\nYeter ki yüreğimizdeki ışık sönmesin,\nEn uzun geceler bile sabahı bulacak.”\nŞiirin ana duygusu aşağıdakilerden hangisidir?',
    options: ['Umut', 'Özlem', 'Korku', 'Pişmanlık'],
    correctIndex: 0,
    explanation: 'Geleceğe dair olumlu inanç (“daha güzel olacak”, “yeniden çiçek açacak”) umut duygusudur.',
  },
  {
    id: 6,
    stem: 'Bir metinde ana düşünceyi destekleyen, açıklayan veya örneklendiren yan yargılara ne ad verilir?',
    options: ['Başlık', 'Ana duygu', 'Yardımcı düşünce', 'Anahtar kelime'],
    correctIndex: 2,
    explanation: 'Ana düşünceyi güçlendiren diğer düşünceler yardımcı düşünce olarak adlandırılır.',
  },
  {
    id: 7,
    stem: '“İnsanlar birlikte çalıştığında tek başına aşamayacakları engelleri kolayca geride bırakır. Bu yüzden büyük başarıların arkasında çoğu zaman güçlü bir ekip ruhu vardır.”\nBu metnin ana düşüncesi hangisidir?',
    options: [
      'Bireysel çalışma her zaman daha hızlı sonuç verir.',
      'Dayanışma ve ekip ruhu büyük başarıların anahtarıdır.',
      'Zorluklar karşısında hemen pes edilmelidir.',
      'Küçük hedefler için iş birliği zararlıdır.',
    ],
    correctIndex: 1,
    explanation: '“Bu yüzden” sonrası verilen yargı, ekip ruhunun büyük başarıyı getirdiğini açıklar.',
  },
  {
    id: 8,
    stem: 'Aşağıdakilerden hangisi bir şiirin “ana duygusu” olmaya en uygundur?',
    options: ['Denizlerin tuzluluk oranı', 'Memleket özlemi', 'Üçgenin iç açıları', 'Trafik ışıkları'],
    correctIndex: 1,
    explanation: 'Ana duygu bir his/duygu adıdır; “memleket özlemi” şiirde en sık işlenen ana duygulardandır.',
  },
  {
    id: 9,
    stem: '“Başarıya giden yolda sabır göstermek, yetenekli olmak kadar önemlidir. Çabuk vazgeçen biri en yetenekli kişi olsa da hedefe ulaşamaz.”\nBu metinden çıkarılabilecek en kapsamlı yargı hangisidir?',
    options: [
      'Yetenekli insanlar hiç çalışmadan başarır.',
      'Sabır olmadan yalnızca yetenek başarı için yeterli değildir.',
      'Hedefleri küçük tutmak sabır gerektirmez.',
      'Yetenek tamamen önemsizdir.',
    ],
    correctIndex: 1,
    explanation: 'Metin yetenek ile sabrın birlikte gerekli olduğunu, sabırsız yeteneğin yetmeyeceğini anlatır.',
  },
  {
    id: 10,
    stem: '“Ana düşünce” ve “konu” karşılaştırıldığında aşağıdakilerden hangisi ana düşünce cümlesidir?',
    options: [
      'Spor yapmanın insan sağlığı üzerindeki etkileri',
      'Gençler arasında kitap okuma alışkanlığı',
      'Düzenli spor yapmak hem bedeni hem zihni güçlendirir.',
      'Modern şehirlerde yeşil alanların durumu',
    ],
    correctIndex: 2,
    explanation: 'C seçeneği tam bir yargı ve mesaj bildirir (ana düşünce); diğerleri yargısız konu ifadeleridir.',
  },
];

const TABS: { id: IdeaTab; label: string }[] = [
  { id: 'rehber', label: 'Konu Rehberi' },
  { id: 'anadusunce', label: 'Ana Düşünce Çözümleyici (4)' },
  { id: 'anaduygu', label: 'Şiirde Ana Duygu (6)' },
  { id: 'test', label: 'Mini Test (10 Soru)' },
];

export default function MainIdeaEmotionPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: MainIdeaEmotionPageProps) {
  const isCompleted = progress.completedUnitIds.includes('tr-3');

  const [activeTab, setActiveTab] = useState<IdeaTab>('rehber');
  const [selectedIdeaId, setSelectedIdeaId] = useState(IDEA_ANALYSES[0].id);
  const [showPivotHint, setShowPivotHint] = useState(true);
  const [poemAnswers, setPoemAnswers] = useState<Record<number, string>>({});
  const [testAnswers, setTestAnswers] = useState<Record<number, number>>({});
  const [confirmedSummary, setConfirmedSummary] = useState(false);

  const currentIdea =
    IDEA_ANALYSES.find((item) => item.id === selectedIdeaId) ?? IDEA_ANALYSES[0];

  const poemScore = useMemo(
    () =>
      POEM_DRILLS.reduce(
        (acc, p) => acc + (poemAnswers[p.id] === p.answer ? 1 : 0),
        0
      ),
    [poemAnswers]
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
            onClick={() => onNavigate({ name: 'topic-title-keywords' })}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-[#0F2D59]/30 hover:text-[#0F2D59] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-amber-300"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Konu & Başlık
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
          Ana Düşünce ve Ana Duygu
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          Düz yazıda yazarın okura vermek istediği temel mesajı (ana düşünce) ve şiirde
          hâkim olan baskın hissi (ana duygu) hızlıca yakalama yöntemlerini uygulamalı
          çözümleyiciler ve çözümlü mini testle öğren.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { title: 'Ana Düşünce', sub: 'Düz yazıda asıl mesaj (yargı)' },
            { title: 'Ana Duygu', sub: 'Şiirde hâkim olan temel his' },
            { title: 'Yardımcı Düşünce', sub: 'Ana fikri destekleyen yan yargılar' },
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
        aria-label="Ana düşünce ve ana duygu bölümleri"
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
          <>
            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <article className="rounded-2xl border border-blue-200 bg-blue-50/40 p-5 dark:border-blue-800/70">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Ana Düşünce (Ana Fikir)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Yazarın metni yazma amacıdır; okurun metinden çıkaracağı{' '}
                  <strong>en kapsayıcı mesajdır</strong>. Genellikle tam bir yargı cümlesi
                  olarak ifade edilir.
                </p>
              </article>

              <article className="rounded-2xl border border-purple-200 bg-purple-50/40 p-5">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Ana Duygu
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Şiirde okuyucuya sezdirilen en güçlü histir: <strong>özlem, umut,
                  yaşama sevinci, yalnızlık, doğa sevgisi, vatan sevgisi, hüzün</strong>.
                </p>
              </article>

              <article className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-800/70">
                <h2 className="font-display text-base font-bold text-[#0F2D59] dark:text-amber-400">
                  Yardımcı Düşünce
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Ana düşünceyi açıklayan, örneklendiren veya kanıtlayan yan yargılardır.
                  “Değinilmemiştir / çıkarılamaz” sorularının temelini oluşturur.
                </p>
              </article>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-amber-950 dark:text-amber-100">
                  LGS İpucu: Ana Düşünceyi İşaret Eden Sözcükler
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-amber-950 dark:text-amber-100">
                Metinlerde genellikle şu bağlaç ve geçiş ifadelerinden sonraki cümle ana
                düşünceyi doğrudan verir:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'kısacası',
                  'özetle',
                  'sonuç olarak',
                  'demek ki',
                  'bu yüzden',
                  'dolayısıyla',
                  'asıl önemli olan',
                  'bence',
                  'önemli olan',
                ].map((cue) => (
                  <span
                    key={cue}
                    className="rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-950 dark:bg-slate-900 dark:text-amber-100"
                  >
                    {cue}
                  </span>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'anadusunce' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Ana Düşünce Çözümleyici
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Bir paragraf seç ve ana düşünceyi ele veren kilit cümleyi vurgula.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPivotHint((prev) => !prev)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {showPivotHint ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {showPivotHint ? 'Kilit Cümle Vurgusunu Gizle' : 'Kilit Cümleyi Vurgula'}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {IDEA_ANALYSES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdeaId(item.id)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    selectedIdeaId === item.id
                      ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {item.id}. {item.label}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/60">
              <p className="text-base leading-relaxed text-slate-900 dark:text-slate-100">
                {currentIdea.lead}
                {showPivotHint ? (
                  <mark className="rounded bg-amber-200/80 px-1 py-0.5 font-semibold text-amber-950 dark:text-amber-100">
                    {currentIdea.pivot}
                  </mark>
                ) : (
                  <span>{currentIdea.pivot}</span>
                )}
                {currentIdea.tail}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-blue-800 dark:text-blue-300">
                    Ana Düşünce ({currentIdea.signalWord})
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {currentIdea.mainIdea}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4 dark:border-emerald-800/70 dark:bg-slate-900">
                  <p className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Yardımcı Düşünceler</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {currentIdea.supporting.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 dark:border-rose-800/70">
                  <p className="text-xs font-bold text-rose-800 dark:text-rose-300">Çeldirici Yargı</p>
                  <p className="mt-1 text-xs leading-relaxed text-rose-950 dark:text-rose-100">
                    {currentIdea.distractor}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'anaduygu' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F2D59] dark:text-amber-400">
                  Şiirde Ana Duygu Atölyesi
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Her dörtlükte ağır basan duyguyu seç ve ipucu dizelerini incele.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Doğru: {poemScore} / {POEM_DRILLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setPoemAnswers({})}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Sıfırla
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {POEM_DRILLS.map((poem) => {
                const picked = poemAnswers[poem.id];
                const isCorrect = picked === poem.answer;
                return (
                  <div
                    key={poem.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <p className="text-xs font-bold text-[#0F2D59] dark:text-amber-400">
                      {poem.id}. Dörtlük
                    </p>
                    <blockquote className="mt-2 whitespace-pre-line rounded-lg border border-slate-200 bg-white p-3 text-sm leading-relaxed text-slate-900 italic dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      {poem.lines}
                    </blockquote>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {poem.options.map((opt) => {
                        let cls =
                          'border-slate-200 bg-white text-slate-700 hover:border-[#0F2D59]/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300';
                        if (picked) {
                          if (opt === poem.answer) {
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
                              setPoemAnswers((prev) => ({ ...prev, [poem.id]: opt }))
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
                          <strong>{isCorrect ? 'Doğru! ' : `${poem.answer}. `}</strong>
                          {poem.clue}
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
                  Ana düşünce ve ana duygu konusundan 10 soru çöz, açıklamaları hemen gör.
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
                    ? 'Harika! Ana düşünce ve ana duyguyu eksiksiz yakalıyorsun.'
                    : testScore >= 6
                      ? 'Çok iyi gidiyorsun! Yanlış yaptığın soruların açıklamalarını gözden geçir.'
                      : 'Çözümleyici ve şiir atölyesi bölümlerini tekrar inceleyebilirsin.'}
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
