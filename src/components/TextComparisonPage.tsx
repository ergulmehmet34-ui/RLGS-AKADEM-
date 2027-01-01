import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Columns2,
  Feather,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TextComparisonPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'karsilastir' | 'dil-anlatim' | 'test';

const COMPARE_CRITERIA = [
  { label: '01 · Konu / Tema', desc: 'İki metin aynı olayı, kavramı ya da duyguyu mu işliyor?' },
  { label: '02 · Anlatım Biçimi', desc: 'Açıklama, tartışma, betimleme veya öyküleme hangisi baskın?' },
  { label: '03 · Anlatıcı Türü', desc: '1. kişi (ben/biz) mi, 3. kişi (o/onlar) mı anlatıyor?' },
  { label: '04 · Dil ve Üslup', desc: 'Öznel mi nesnel mi? Sade (yalın) mi sanatlı mı? Deyim var mı?' },
  { label: '05 · Düşünceyi Geliştirme', desc: 'Karşılaştırma, örneklendirme, benzetme, sayısal veri kullanılmış mı?' },
];

const STYLE_PRINCIPLES = [
  {
    name: 'Açıklık',
    desc: 'Okunduğunda herkesin aynı şeyi anlaması, anlam belirsizliği olmamasıdır.',
    example: '“Kardeşim dün aldığı kitabı bana verdi.” (Net, tek anlam)',
  },
  {
    name: 'Duruluk',
    desc: 'Anlatımda gereksiz sözcüğe ve aynı anlamlı tekrara yer verilmemesidir.',
    example: '“Geri döndü” yerine “döndü”; “alçak sesle fısıldadı” yerine “fısıldadı”.',
  },
  {
    name: 'Yalınlık',
    desc: 'Süslü sözlerden, ağır tamlamalardan ve aşırı sanattan uzak sade dildir.',
    example: '“Sabah yürüyüşü beni zinde tutuyor.”',
  },
  {
    name: 'Akıcılık',
    desc: 'Söylenmesi ve okunması kolay, pürüzsüz cümlelerin kullanılmasıdır.',
    example: 'Birbirine dolanmayan, ritmi rahat okunan cümleler.',
  },
  {
    name: 'Özlülük',
    desc: 'Az sözcükle çok derin ve yoğun anlam anlatabilmektir (atasözleri gibi).',
    example: '“Damlaya damlaya göl olur.”',
  },
  {
    name: 'Özgünlük',
    desc: 'Taklit olmayan, yazarın kendine has bakış açısını ve sesini taşıyan anlatımdır.',
    example: 'Başkasına benzemeyen benzetme ve yorumlarla yazılan metin.',
  },
];

interface ComparisonPair {
  id: number;
  title: string;
  textOneTitle: string;
  textOne: string;
  textTwoTitle: string;
  textTwo: string;
  rows: { criterion: string; one: string; two: string; common: boolean }[];
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 1,
    title: 'Deniz Kenarında İki Farklı Bakış',
    textOneTitle: '1. Metin',
    textOne:
      'Sahildeki küçük tahta iskeleye oturdum. Güneş batarken gökyüzü altın gibi parlıyor, dalgalar ayaklarıma dokunup geri çekiliyordu. O an içimi tarifsiz bir huzur kapladı.',
    textTwoTitle: '2. Metin',
    textTwo:
      'Denizler, Dünya yüzeyinin yaklaşık %71’ini kaplar. Kıyı bölgelerinde suyun geç ısınıp geç soğuması iklimin ılıman olmasını sağlar ve yağış miktarını artırır.',
    rows: [
      { criterion: 'Anlatıcı', one: '1. kişi (ben)', two: '3. kişi (o)', common: false },
      { criterion: 'Anlatım Biçimi', one: 'Betimleme / Öyküleme', two: 'Açıklama', common: false },
      { criterion: 'Dil ve Yargı', one: 'Öznel, benzetmeli (“altın gibi”)', two: 'Nesnel, sayısal veri (%71)', common: false },
      { criterion: 'Tema / Bağlam', one: 'Deniz kıyısı', two: 'Deniz ve iklim', common: true },
    ],
    question: 'Bu iki metin için aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'Her ikisinde de sayısal verilerden yararlanılmıştır.',
      'Her ikisi de aynı konu çevresinde ama farklı anlatım biçimleriyle yazılmıştır.',
      'İki metin de birinci kişi ağzıyla kaleme alınmıştır.',
      'Her iki metinde de nesnel bir dil hâkimdir.',
    ],
    correctIndex: 1,
    explanation:
      'İki metin de denizle ilgilidir; ancak ilki öznel/betimleyici ve 1. kişi, ikincisi nesnel/açıklayıcı ve 3. kişi anlatımlıdır.',
  },
  {
    id: 2,
    title: 'Okuma Alışkanlığı',
    textOneTitle: '1. Metin',
    textOne:
      'Kitap okumak kelime dağarcığını geliştirir. Öykü, roman ve deneme gibi farklı türlerle tanışan öğrenciler düşüncelerini daha açık ve düzenli ifade eder.',
    textTwoTitle: '2. Metin',
    textTwo:
      'Kimi gençler okumanın sıkıcı olduğunu söyler. Oysa her sayfa yeni bir dünyanın kapısını aralar; yeter ki insan kendine uygun kitabı seçsin.',
    rows: [
      { criterion: 'Konu', one: 'Okumanın yararları', two: 'Okumanın değeri', common: true },
      { criterion: 'Anlatım Biçimi', one: 'Açıklama', two: 'Tartışma', common: false },
      { criterion: 'Düşünceyi Geliştirme', one: 'Örneklendirme', two: 'Benzetme (“yeni bir dünya kapısı”)', common: false },
      { criterion: 'Amaç', one: 'Bilgi vermek', two: 'Ön yargıyı çürütmek', common: false },
    ],
    question: 'Bu iki metnin ortak yönü aşağıdakilerden hangisidir?',
    options: [
      'İkisinde de karşıt bir görüş eleştirilmektedir.',
      'İkisi de kitap okumanın önemini vurgulamaktadır.',
      'İkisinde de 1. kişi ağzından yaşanmış bir olay anlatılır.',
      'İkisinde de istatistiksel yüzdeler kullanılmıştır.',
    ],
    correctIndex: 1,
    explanation:
      '1. metin açıklama, 2. metin tartışma biçiminde olsa da ikisinin de ortak noktası kitap okumanın önemini savunmalarıdır.',
  },
  {
    id: 3,
    title: 'İki Farklı Öykü Kesiti',
    textOneTitle: '1. Metin',
    textOne:
      'Küçük kız yağmur damlalarını camdan izlerken birden gülümsedi. Bahçedeki sarı çiçekler serin suyla birlikte daha canlı görünüyordu.',
    textTwoTitle: '2. Metin',
    textTwo:
      'Pencereyi açtığımda içeri taze toprak kokusu doldu. Yağmurun hızlandığını görünce şemsiyemi alıp sokaktaki yavru kediyi kuytu bir yere taşıdım.',
    rows: [
      { criterion: 'Zaman / Hava', one: 'Yağmurlu bir an', two: 'Yağmurlu bir an', common: true },
      { criterion: 'Anlatım Biçimi', one: 'Öyküleme', two: 'Öyküleme', common: true },
      { criterion: 'Anlatıcı', one: '3. kişi', two: '1. kişi', common: false },
      { criterion: 'Duyu Ayrıntısı', one: 'Görme (sarı çiçekler)', two: 'Koku (toprak kokusu)', common: false },
    ],
    question: 'Aşağıdakilerden hangisi iki metinde de ortaktır?',
    options: [
      'Anlatıcı türünün aynı olması',
      'Olayların yağmurlu bir havada öyküleyici biçimde aktarılması',
      'Her ikisinde de tanık göstermeye başvurulması',
      'İkisinin de tamamen nesnel ifadelerden oluşması',
    ],
    correctIndex: 1,
    explanation:
      'Anlatıcıları farklıdır (3. kişi vs. 1. kişi), ancak her ikisi de yağmurlu bir havada öyküleyici anlatımla yazılmıştır.',
  },
  {
    id: 4,
    title: 'Zaman Yönetimi',
    textOneTitle: '1. Metin',
    textOne:
      'Günü verimli geçirmenin ilk adımı öncelikleri belirlemektir. Örneğin sınav haftasında önce eksik konulara çalışmak, ardından tekrar testleri çözmek zaman kazandırır.',
    textTwoTitle: '2. Metin',
    textTwo:
      'Zaman su gibi akıp gider; onu geri getirmek mümkün değildir. Bu nedenle her dakikayı değerli kılmak ve planlı yaşamak hepimizin elindedir.',
    rows: [
      { criterion: 'Konu', one: 'Zamanı doğru kullanma', two: 'Zamanı doğru kullanma', common: true },
      { criterion: 'Düşünceyi Geliştirme', one: 'Örneklendirme', two: 'Benzetme (“su gibi”)', common: false },
      { criterion: 'Dil Özellikleri', one: 'Yalın, sade dil', two: 'Deyim / söz sanatlı (“akıp gider”)', common: false },
    ],
    question: 'Bu iki metin karşılaştırıldığında hangisi söylenemez?',
    options: [
      'İki metin de zamanın verimli kullanılmasıyla ilgilidir.',
      '1. metinde örneklendirmeye yer verilmiştir.',
      '2. metinde benzetmeden yararlanılmıştır.',
      'İki metin de bütünüyle sayısal verilerle kanıtlanmıştır.',
    ],
    correctIndex: 3,
    explanation:
      'Metinlerin hiçbirinde yüzde, tarih veya ölçüm gibi sayısal veriler bulunmamaktadır.',
  },
];

interface StyleDrillItem {
  id: number;
  text: string;
  options: string[];
  correct: string;
  note: string;
}

const STYLE_DRILLS: StyleDrillItem[] = [
  {
    id: 1,
    text: '“Güneş doğarken kuşlar cıvıldıyordu; fakat arkadaşım bu sesin farkında değildi.” — Bu cümle gereksiz sözcük içermediği için hangi ilkeye uyar?',
    options: ['Duruluk', 'Özlülük', 'Özgünlük', 'Doğallık'],
    correct: 'Duruluk',
    note: 'Aynı anlamı veren gereksiz kelime kullanılmaması duruluk ilkesidir.',
  },
  {
    id: 2,
    text: '“Boş çuval dik durmaz.” — Az sözle çok geniş bir anlam aktardığı için hangi ilkeye örnektir?',
    options: ['Açıklık', 'Özlülük', 'Akıcılık', 'Tutarlılık'],
    correct: 'Özlülük',
    note: 'Atasözleri ve özdeyişler az sözcükle yoğun anlam taşıdığı için özlülük örneğidir.',
  },
  {
    id: 3,
    text: '“Yarın sabah okula erkenden gelip sınav kâğıtlarını kontrol ettim.” — İki cümlede zamanlar çeliştiği için hangi ilke bozulmuştur?',
    options: ['Tutarlılık', 'Yalınlık', 'Özgünlük', 'Duruluk'],
    correct: 'Tutarlılık',
    note: '“Yarın” (gelecek) ile “kontrol ettim” (geçmiş) çeliştiği için tutarlılık ilkesi bozulur.',
  },
  {
    id: 4,
    text: '“Kardeşimden aldığım kitap çok güzeldi.” (Kardeşin mi kitabın sahibi, yoksa kitabı ondan mı aldı?) — Bu ifade hangi ilkeye aykırıdır?',
    options: ['Açıklık', 'Özlülük', 'Yalınlık', 'Akıcılık'],
    correct: 'Açıklık',
    note: 'Birden fazla anlama gelebilen cümleler açıklık ilkesine aykırıdır.',
  },
  {
    id: 5,
    text: '“Hiçbir sanatçıyı taklit etmeden, yalnızca kendi gözlemlerine ve eşsiz benzetmelerine dayanarak yazıyor.” — Bu anlatım hangi özellikle öne çıkar?',
    options: ['Duruluk', 'Özgünlük', 'Açıklık', 'Nesnellik'],
    correct: 'Özgünlük',
    note: 'Taklit içermeyip kendine özgü üslup taşımak özgünlüktür.',
  },
  {
    id: 6,
    text: '“Ağır, süslü tamlamalardan kaçınarak her yaştan okurun rahatça okuyabileceği sade bir Türkçe kullandı.” — Hangi ilkeye vurgu yapılmıştır?',
    options: ['Yalınlık', 'Özlülük', 'Tutarlılık', 'Öznellik'],
    correct: 'Yalınlık',
    note: 'Süsten uzak, anlaşılır ve sade anlatım yalınlıktır.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  passage: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    passage:
      'I. Metin: “Ağaçların yaprakları sarı ve kızıl tonlara bürünmüştü. Rüzgâr esince bahçede sessiz bir yaprak yağmuru başlıyordu.”\nII. Metin: “Sonbahar mevsiminde gündüz süreleri kısalır, ortalama sıcaklıklar yaz aylarına göre düşer.”',
    stem: 'Bu iki metin için aşağıdakilerden hangisi ortaktır?',
    options: [
      'Aynı anlatım biçimini kullanmaları',
      'Aynı mevsimi konu almaları',
      'İkisinin de nesnel yargılardan oluşması',
      'İkisinde de 1. kişi anlatıcı bulunması',
    ],
    correctIndex: 1,
    explanation:
      'İki metin de sonbaharı anlatır; ilki betimleyici ve öznel, ikincisi açıklayıcı ve nesneldir.',
  },
  {
    id: 2,
    passage:
      '“Bu şehirde yaşayan herkes birbirine sevgiyle yaklaşır, o yüzden en sevdiğim yer burasıdır.”',
    stem: 'Bu cümlenin dil ve anlatım özelliği için aşağıdakilerden hangisi söylenir?',
    options: [
      'Nesnel bir yargı bildirir.',
      'Öznel bir değerlendirme içerir.',
      'Tanımlama cümlesidir.',
      'Sayısal verilerden yararlanılmıştır.',
    ],
    correctIndex: 1,
    explanation:
      '“En sevdiğim yer” kişisel beğeni bildirdiği için özneldir.',
  },
  {
    id: 3,
    passage:
      '“Yazar bu romanında gereksiz betimlemelerden ve aynı anlama gelen sözcüklerden titizlikle kaçınmıştır.”',
    stem: 'Parçada yazarın hangi anlatım ilkesine dikkat ettiği vurgulanmıştır?',
    options: ['Duruluk', 'Özlülük', 'Özgünlük', 'Tutarlılık'],
    correctIndex: 0,
    explanation:
      'Gereksiz sözcüklerden kaçınmak doğrudan duruluk ilkesidir.',
  },
  {
    id: 4,
    passage:
      '“I. Metin: Her sabah parkta yürüyüş yapıyorum. Bu küçük alışkanlık bana gün boyu enerji veriyor.\nII. Metin: Uzmanlar günde otuz dakikalık tempolu yürüyüşün kalp sağlığını koruduğunu belirtiyor.”',
    stem: 'İki metnin anlatıcıları hakkında aşağıdakilerden hangisi doğrudur?',
    options: [
      'İkisi de 1. kişi ağzıyla yazılmıştır.',
      'İkisi de 3. kişi ağzıyla yazılmıştır.',
      'I. metin 1. kişi, II. metin 3. kişi ağzıyla yazılmıştır.',
      'I. metin 3. kişi, II. metin 1. kişi ağzıyla yazılmıştır.',
    ],
    correctIndex: 2,
    explanation:
      '“Yapıyorum / bana” 1. kişidir; “uzmanlar belirtiyor” 3. kişidir.',
  },
  {
    id: 5,
    passage:
      '“Sade, süssüz ve kolay anlaşılır bir dille yazılan bu öyküler çocukların da ilgisini çekti.”',
    stem: 'Bu cümlede vurgulanan anlam hangi anlatım ilkesini ifade eder?',
    options: ['Yalınlık', 'Özlülük', 'Özgünlük', 'Tutarlılık'],
    correctIndex: 0,
    explanation: 'Süsten uzak, sade dil yalınlıktır.',
  },
  {
    id: 6,
    passage:
      '“Az söyleyip çok şey anlatabilen şairler edebiyatta kalıcı izler bırakır.”',
    stem: 'Bu yargıda öne çıkarılan anlatım özelliği hangisidir?',
    options: ['Akıcılık', 'Özlülük', 'Duruluk', 'Açıklık'],
    correctIndex: 1,
    explanation: 'Az sözcükle derin anlam ifade etmek özlülüktür.',
  },
  {
    id: 7,
    passage:
      '“Onun öykülerini okurken cümleler arasında tek bir pürüz hissetmezsiniz; satırlar adeta kendiliğinden akar.”',
    stem: 'Bu değerlendirme hangi anlatım ilkesini anlatmaktadır?',
    options: ['Tutarlılık', 'Akıcılık', 'Açıklık', 'Nesnellik'],
    correctIndex: 1,
    explanation: 'Kolay ve pürüzsüz okunma özelliği akıcılıktır.',
  },
  {
    id: 8,
    passage:
      'I. Metin: “Eski köy evinin bacasından ince bir duman yükseliyordu. Soğuk rüzgâr taş duvarlara çarpıp uğulduyordu.”\nII. Metin: “Koşarak durağa yetiştim. Otobüsün kapısı tam kapanmak üzereyken içeri atlayıp derin bir nefes aldım.”',
    stem: 'Bu iki metin karşılaştırıldığında hangisi söylenemez?',
    options: [
      'I. metinde betimleme ağır basar.',
      'II. metinde öyküleme ağır basar.',
      'I. metinde 3. kişi, II. metinde 1. kişi anlatıcı vardır.',
      'Her iki metinde de sayısal verilere yer verilmiştir.',
    ],
    correctIndex: 3,
    explanation:
      'Metinlerin hiçbirinde sayısal veri (yüzde, yıl, ölçüm) yoktur.',
  },
];

export default function TextComparisonPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TextComparisonPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [pairIdx, setPairIdx] = useState(0);
  const [pairChoice, setPairChoice] = useState<number | null>(null);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');
  const currentPair = COMPARISON_PAIRS[pairIdx];

  const drillScore = useMemo(
    () =>
      STYLE_DRILLS.reduce(
        (sum, d) => sum + (drillAnswers[d.id] === d.correct ? 1 : 0),
        0
      ),
    [drillAnswers]
  );

  const quizScore = useMemo(
    () =>
      QUIZ_ITEMS.reduce(
        (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [quizAnswers]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'turkce', unitId: 'tr-3' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#BE123C] dark:text-slate-400 dark:hover:text-rose-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Türkçe · 3. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#BE123C] dark:text-rose-400">
            Türkçe · 3. Ünite · Paragraf ve Metinde Anlam
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Metin Karşılaştırma ve Dil–Anlatım Özellikleri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İki farklı metni konu, anlatıcı, üslup ve düşünceyi geliştirme
            yönlerinden yan yana kıyasla; açıklık, duruluk, yalınlık, akıcılık
            ve özlülük ilkelerini uygulamalı öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-3')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              3. Ünite Tamamlandı
            </>
          ) : (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Üniteyi Tamamlandı İşaretle
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma bölümleri"
        className="mt-6 flex flex-wrap gap-2"
      >
        {(
          [
            { id: 'rehber', label: 'Konu Rehberi', icon: BookOpen },
            { id: 'karsilastir', label: 'Metin Karşılaştırma (4)', icon: Columns2 },
            { id: 'dil-anlatim', label: 'Dil–Anlatım İlkeleri (6)', icon: Feather },
            { id: 'test', label: 'Mini Test (8 Soru)', icon: CheckCircle2 },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#BE123C] bg-[#BE123C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-rose-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Rehberi */}
      {activeTab === 'rehber' && (
        <div className="mt-6 space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              İki Metni Karşılaştırırken Bakılacak 5 Ölçüt
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {COMPARE_CRITERIA.map((c) => (
                <div
                  key={c.label}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3.5 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    {c.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              6 Temel Dil ve Anlatım İlkesi
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {STYLE_PRINCIPLES.map((p) => (
                <article
                  key={p.name}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {p.desc}
                  </p>
                  <p className="mt-3 rounded-lg bg-[#F9F8F6] p-2.5 text-xs text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                    {p.example}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Metin Karşılaştırma */}
      {activeTab === 'karsilastir' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {COMPARISON_PAIRS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPairIdx(idx);
                  setPairChoice(null);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  idx === pairIdx
                    ? 'border-[#BE123C] bg-rose-50 text-[#BE123C] dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {p.id}. {p.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                {currentPair.textOneTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {currentPair.textOne}
              </p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-[#0F2D59] dark:text-sky-400">
                {currentPair.textTwoTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {currentPair.textTwo}
              </p>
            </article>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {currentPair.question}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {currentPair.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx];
                const answered = pairChoice !== null;
                const chosen = pairChoice === idx;
                const showRight = answered && idx === currentPair.correctIndex;
                const showWrong = answered && chosen && idx !== currentPair.correctIndex;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setPairChoice(idx)}
                    className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-left text-xs font-semibold leading-relaxed transition-colors ${
                      showRight
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : showWrong
                          ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-mono font-bold">{letter})</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {pairChoice !== null && (
              <div className="mt-5 space-y-4">
                <p className="rounded-lg bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-slate-100">
                    Açıklama:{' '}
                  </strong>
                  {currentPair.explanation}
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Ölçüt</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">1. Metin</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">2. Metin</th>
                        <th className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">Durum</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentPair.rows.map((r) => (
                        <tr key={r.criterion}>
                          <td className="border border-slate-200 px-3 py-2 font-semibold dark:border-slate-700">{r.criterion}</td>
                          <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{r.one}</td>
                          <td className="border border-slate-200 px-3 py-2 dark:border-slate-700">{r.two}</td>
                          <td className="border border-slate-200 px-3 py-2 font-bold dark:border-slate-700">
                            {r.common ? (
                              <span className="text-emerald-700 dark:text-emerald-400">Ortak</span>
                            ) : (
                              <span className="text-slate-500 dark:text-slate-400">Farklı</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: Dil–Anlatım İlkeleri */}
      {activeTab === 'dil-anlatim' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {drillScore}/{STYLE_DRILLS.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setDrillAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {STYLE_DRILLS.map((d) => {
              const userPick = drillAnswers[d.id];
              const isRight = userPick === d.correct;
              return (
                <article
                  key={d.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Alıştırma {d.id}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {d.text}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {d.options.map((opt) => {
                      const showOk = userPick && opt === d.correct;
                      const showBad = userPick === opt && !isRight;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setDrillAnswers((prev) => ({ ...prev, [d.id]: opt }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            showOk
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : showBad
                                ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-rose-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {userPick && (
                    <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {isRight ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                      )}
                      <span>{d.note}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#BE123C] dark:text-rose-400">
                {Object.keys(quizAnswers).length}/{QUIZ_ITEMS.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {quizScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Testi Sıfırla
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_ITEMS.map((q) => {
              const userAns = quizAnswers[q.id];
              const answered = userAns !== undefined;
              const isCorrect = userAns === q.correctIndex;
              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#BE123C] dark:text-rose-400">
                    Soru {q.id}
                  </p>
                  <p className="mt-2 whitespace-pre-line rounded-lg bg-[#F9F8F6] p-3.5 text-sm leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                    {q.passage}
                  </p>
                  <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {q.stem}
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D'][idx];
                      const chosen = userAns === idx;
                      const showRight = answered && idx === q.correctIndex;
                      const showWrong = answered && chosen && !isCorrect;
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                              : showWrong
                                ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                                : chosen
                                  ? 'border-[#BE123C] bg-rose-50 dark:border-rose-500 dark:bg-rose-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          <span className="font-mono font-bold">{letter})</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        Açıklama:{' '}
                      </strong>
                      {q.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
