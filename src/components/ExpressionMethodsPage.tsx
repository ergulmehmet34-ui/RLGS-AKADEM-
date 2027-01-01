import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ExpressionMethodsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'anlatim' | 'gelistirme' | 'siniflandirma' | 'test';

const NARRATIVE_MODES = [
  {
    name: 'Açıklama',
    purpose: 'Okuyucuya bilgi vermek, bir kavramı öğretmek.',
    clues: 'Nesnel dil, sade anlatım, tanım ve neden–sonuç cümleleri.',
    example:
      'Fotosentez, yeşil bitkilerin Güneş ışığını kullanarak karbondioksit ve sudan besin ile oksijen üretmesi olayıdır. Bu süreç canlı yaşamı için temel enerji kaynağıdır.',
    tip: 'Duygu veya kişisel yargı katılmadan yalnızca bilgi aktarılır.',
  },
  {
    name: 'Tartışma',
    purpose: 'Bir düşünceyi çürütüp kendi görüşünü benimsetmek.',
    clues: '“Bence, oysa, kanımca, öyle değil mi?” gibi ifadeler ve soru cümleleri.',
    example:
      'Bazıları sadece kalın kitapların değerli olduğunu savunur. Oysa önemli olan sayfa sayısı değil, eserin okura bıraktığı derinliktir. Kısa bir öykü bile insanın bakış açısını değiştirebilir.',
    tip: 'Okurla sohbet ediyormuş gibi bir üslup ve karşıt iki görüş görülür.',
  },
  {
    name: 'Betimleme',
    purpose: 'Bir varlığı ya da mekânı kelimelerle zihinde canlandırmak.',
    clues: 'Bol sıfat, renk ve duyu ayrıntıları; durağan bir fotoğraf karesi etkisi.',
    example:
      'Eski ahşap evin geniş verandasında solmuş mor salkımlar aşağı sarkıyordu. Tahta merdivenler serin gölgede uzanıyor, bahçeden taze nane kokusu geliyordu.',
    tip: 'Olay ve zaman akışı yoktur; durgun bir sahne resmedilir.',
  },
  {
    name: 'Öyküleme',
    purpose: 'Bir olayı kişi, yer ve zaman içinde hareketli biçimde anlatmak.',
    clues: 'Sıralı eylemler, zaman akışı, kahramanlar; hareketli bir film şeridi etkisi.',
    example:
      'Sabah erkenden çantasını sırtladı ve istasyona doğru hızla yürüdü. Tren gelmeden biletini aldı, pencere kenarındaki boş koltuğa yerleşip defterini çıkardı.',
    tip: 'Birbiri ardına gerçekleşen olaylar ve hareketlilik belirgindir.',
  },
];

const DEVELOPMENT_WAYS = [
  {
    name: 'Tanımlama',
    question: '“Bu nedir? / Kimdir?”',
    desc: 'Bir kavramın temel özelliklerini açıklayarak sınırlarını çizer.',
    example: '“Empati, kişinin kendini karşısındakinin yerine koyarak onu anlamaya çalışmasıdır.”',
  },
  {
    name: 'Karşılaştırma',
    question: '“Benzerlik / Farklılık ne?”',
    desc: 'En az iki kavramı benzer ya da farklı yönleriyle kıyaslar (“en, daha, oysa, göre”).',
    example: '“Öykü romana göre daha kısa ve yoğun bir olay örgüsüne sahiptir.”',
  },
  {
    name: 'Örneklendirme',
    question: '“Buna hangi örnek verilebilir?”',
    desc: 'Soyut bir düşünceyi somutlaştırmak için somut örnekler sıralar.',
    example: '“Türk edebiyatında önemli hikâyeciler vardır: Ömer Seyfettin, Sait Faik ve Memduh Şevket.”',
  },
  {
    name: 'Tanık Gösterme',
    question: '“Uzman kişi bu konuda ne dedi?”',
    desc: 'Güvenilir bir kişinin adı ile birlikte doğrudan sözünü tırnak içinde veya alıntıyla aktarır.',
    example: '“Hz. Mevlâna, ‘Nice insanlar gördüm, üzerinde elbise yok.’ diyerek iç güzelliğe dikkat çeker.”',
  },
  {
    name: 'Benzetme',
    question: '“Neye benzetildi?”',
    desc: 'Aralarında ilgi bulunan iki varlıktan zayıf olanı güçlü olana benzetir (“gibi, kadar”).',
    example: '“Çocuklar, kar yağışını pamuk tarlasına benzeyen sokakta sevinçle izliyordu.”',
  },
  {
    name: 'Sayısal Verilerden Yararlanma',
    question: '“Hangi ölçüm veya istatistik var?”',
    desc: 'Düşünceyi yüzde, oran, yıl veya ölçüm sonuçlarıyla kanıtlar.',
    example: '“Araştırmaya göre öğrencilerin %74’ü günde en az yarım saat kitap okuyor.”',
  },
];

interface ClassifyCase {
  id: number;
  group: 'anlatim' | 'gelistirme';
  text: string;
  options: string[];
  correct: string;
  note: string;
}

const CLASSIFY_CASES: ClassifyCase[] = [
  {
    id: 1,
    group: 'anlatim',
    text: 'Köyün girişinde kırmızı kiremitli, geniş avlulu taş bir okul vardı. Bahçesindeki iki yaşlı kavak rüzgârla usulca salınıyor, mavi pencereler güneş ışığını yansıtıyordu.',
    options: ['Açıklama', 'Tartışma', 'Betimleme', 'Öyküleme'],
    correct: 'Betimleme',
    note: 'Sıfatlar, renkler ve durağan bir sahne sunulduğu için betimlemedir.',
  },
  {
    id: 2,
    group: 'anlatim',
    text: 'Mimar Sinan, Osmanlı döneminin en ünlü mimarlarındandır. Selimiye Camii’ni Edirne’de inşa etmiş ve eseri ustalığının zirvesi olarak nitelendirmiştir.',
    options: ['Açıklama', 'Tartışma', 'Betimleme', 'Öyküleme'],
    correct: 'Açıklama',
    note: 'Kişisel görüş katmadan nesnel bilgi aktardığı için açıklamadır.',
  },
  {
    id: 3,
    group: 'anlatim',
    text: 'Kimi insanlar başarının yalnızca şansa bağlı olduğunu söyler. Oysa düzenli emek vermeden kalıcı bir başarı yakalamak mümkün müdür? Elbette değildir.',
    options: ['Açıklama', 'Tartışma', 'Betimleme', 'Öyküleme'],
    correct: 'Tartışma',
    note: 'Karşıt bir görüşü çürütüp soru sorarak kendi fikrini savunduğu için tartışmadır.',
  },
  {
    id: 4,
    group: 'anlatim',
    text: 'Kapı çalındığında Ece elindeki kitabı masaya bıraktı. Koridora koşup kapıyı açtı; karşısında elinde çiçekle gülümseyen dedesini görünce boynuna sarıldı.',
    options: ['Açıklama', 'Tartışma', 'Betimleme', 'Öyküleme'],
    correct: 'Öyküleme',
    note: 'Kişi, yer ve birbiri ardına gelen hareketli eylemler bulunduğu için öykülemedir.',
  },
  {
    id: 5,
    group: 'gelistirme',
    text: 'Anı, kişinin yaşadığı veya tanık olduğu olayları üzerinden zaman geçtikten sonra anlattığı yazı türüdür.',
    options: ['Tanımlama', 'Örneklendirme', 'Tanık Gösterme', 'Benzetme'],
    correct: 'Tanımlama',
    note: '“Anı nedir?” sorusuna doğrudan yanıt verdiği için tanımlamadır.',
  },
  {
    id: 6,
    group: 'gelistirme',
    text: 'Düzenli uyku kadar dengeli beslenme de önemlidir. Ülkemizde yapılan son ankette gençlerin %68’i sabah kahvaltısını aksatmadığını belirtmiştir.',
    options: ['Tanımlama', 'Sayısal Veriler', 'Tanık Gösterme', 'Benzetme'],
    correct: 'Sayısal Veriler',
    note: '“%68” istatistiğiyle düşünce kanıtlandığı için sayısal verilerden yararlanmadır.',
  },
  {
    id: 7,
    group: 'gelistirme',
    text: 'Ünlü yazar Peyami Safa da çalışkanlığın önemini şu sözlerle vurgular: “Yalnızca yeteneğe güvenenler yarı yolda kalır; asıl zafer sabırla çalışanlarındır.”',
    options: ['Örneklendirme', 'Karşılaştırma', 'Tanık Gösterme', 'Tanımlama'],
    correct: 'Tanık Gösterme',
    note: 'Uzman bir kişinin adı ve doğrudan sözü tırnak içinde verildiğinden tanık göstermedir.',
  },
  {
    id: 8,
    group: 'gelistirme',
    text: 'Kışın giyilen yün kazaklar, pamuklu tişörtlere kıyasla vücut ısısını çok daha uzun süre korur.',
    options: ['Karşılaştırma', 'Tanık Gösterme', 'Benzetme', 'Sayısal Veriler'],
    correct: 'Karşılaştırma',
    note: 'Yün kazak ile pamuklu tişört “ısıyı koruma” yönüyle kıyaslanmıştır.',
  },
  {
    id: 9,
    group: 'gelistirme',
    text: 'Okul bahçesindeki taze çiçekler rengârenk bir halı gibi tüm alanı kaplamıştı.',
    options: ['Tanımlama', 'Benzetme', 'Karşılaştırma', 'Örneklendirme'],
    correct: 'Benzetme',
    note: '“Halı gibi” ifadesiyle çiçekler halıya benzetilmiştir.',
  },
  {
    id: 10,
    group: 'gelistirme',
    text: 'Türkiye’nin her bölgesinde farklı doğal güzellikler bulunur: Kapadokya’daki peribacaları, Pamukkale travertenleri ve Uzungöl bunlardan yalnızca birkaçıdır.',
    options: ['Örneklendirme', 'Tanık Gösterme', 'Tanımlama', 'Sayısal Veriler'],
    correct: 'Örneklendirme',
    note: 'Birinin sözü alınmamış, yalnızca düşünceyi somutlaştıran örnekler sıralanmıştır.',
  },
];

interface QuizItem {
  id: number;
  passage: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    passage:
      'İklim değişikliğinin etkileri günümüzde her zamankinden daha görünür hâle geldi. Uzmanlar son 50 yılda ortalama sıcaklıkların yaklaşık 1,1 °C arttığını ortaya koyuyor.',
    stem: 'Bu parçada hangi düşünceyi geliştirme yolundan yararlanılmıştır?',
    options: [
      'Tanık gösterme',
      'Sayısal verilerden yararlanma',
      'Benzetme',
      'Tanımlama',
    ],
    correctIndex: 1,
    explanation: '“50 yıl” ve “1,1 °C” ölçümleri sayısal veridir.',
  },
  {
    id: 2,
    passage:
      'Bazıları sadece uzun çalışmanın başarı getireceğini düşünür. Oysa önemli olan masada geçen süre değil, odaklanma kalitesidir. Verimli bir saat, dağınık dört saatten çok daha etkilidir.',
    stem: 'Bu parçanın anlatım biçimi aşağıdakilerden hangisidir?',
    options: ['Öyküleme', 'Betimleme', 'Tartışma', 'Açıklama'],
    correctIndex: 2,
    explanation:
      'Yaygın bir görüşe (“uzun çalışma”) karşı çıkıp kendi fikrini (“odaklanma kalitesi”) savunuyor.',
  },
  {
    id: 3,
    passage:
      'Sabah serinliğinde sahile indik. Balıkçı tekneleri kıyıda usulca sallanıyordu. Yaşlı balıkçı ağlarını toplarken yanına yaklaşıp selam verdik ve kısa bir sohbet ettik.',
    stem: 'Parçada ağır basan anlatım biçimi aşağıdakilerden hangisidir?',
    options: ['Öyküleme', 'Açıklama', 'Tartışma', 'Tanımlama'],
    correctIndex: 0,
    explanation:
      'Olay, kişi ve zaman akışı içinde peş peşe gerçekleşen eylemler aktarılmıştır.',
  },
  {
    id: 4,
    passage:
      'Mizahta ustalaşmış sanatçılarımız vardır. Aziz Nesin, Rıfat Ilgaz ve Muzaffer İzgü bu alanda akla gelen ilk isimlerdir.',
    stem: 'Bu parçada aşağıdakilerden hangisi kullanılmıştır?',
    options: [
      'Tanık gösterme',
      'Örneklendirme',
      'Benzetme',
      'Sayısal veriler',
    ],
    correctIndex: 1,
    explanation:
      'Yazarların sözü alınmamış, sadece isimleri örnek olarak sıralanmıştır.',
  },
  {
    id: 5,
    passage:
      'Mustafa Kemal Atatürk, “Hayatta en hakiki mürşit ilimdir.” sözüyle bilimin yol göstericiliğini en veciz biçimde dile getirmiştir.',
    stem: 'Bu cümlede kullanılan düşünceyi geliştirme yolu nedir?',
    options: [
      'Örneklendirme',
      'Karşılaştırma',
      'Tanık gösterme',
      'Benzetme',
    ],
    correctIndex: 2,
    explanation:
      'Atatürk’ün adı ve doğrudan sözü tırnak içinde verildiği için tanık göstermedir.',
  },
  {
    id: 6,
    passage:
      'Buz gibi rüzgâr yüzümüze çarpıyordu. Geniş meydanın ortasında karla örtülü bronz heykel duruyor, çevredeki sarı lambalar karanlığa yumuşak bir ışık yayıyordu.',
    stem: 'Bu parçanın anlatım biçimi hangisidir?',
    options: ['Betimleme', 'Tartışma', 'Açıklama', 'Karşılaştırma'],
    correctIndex: 0,
    explanation:
      'Olay akışından çok duyulara hitap eden durağan bir çevre tasviri vardır.',
  },
  {
    id: 7,
    passage:
      'Fabl, kahramanları genellikle hayvanlardan seçilen ve sonunda ders vermeyi amaçlayan kısa hikâyelerdir. Bu yönüyle fabl, masaldan daha belirgin bir öğüt amacı taşır.',
    stem: 'Bu parçada hangi iki düşünceyi geliştirme yolundan yararlanılmıştır?',
    options: [
      'Benzetme ve sayısal veriler',
      'Tanımlama ve karşılaştırma',
      'Tanık gösterme ve örneklendirme',
      'Benzetme ve tanık gösterme',
    ],
    correctIndex: 1,
    explanation:
      'İlk cümlede “Fabl nedir?” tanımlanmış, ikinci cümlede masalla karşılaştırılmıştır.',
  },
  {
    id: 8,
    passage:
      'Bilim, gözlem ve deneye dayanarak evrendeki olayları açıklamaya çalışan sistemli bilgi bütünüdür. Teknolojik ilerlemelerin tamamı bilimsel araştırmalar sayesinde ortaya çıkar.',
    stem: 'Bu parçada hangi anlatım biçimi kullanılmıştır?',
    options: ['Öyküleme', 'Betimleme', 'Tartışma', 'Açıklama'],
    correctIndex: 3,
    explanation:
      'Bir kavram nesnel ve öğretici bir üslupla tanıtıldığı için açıklamadır.',
  },
];

export default function ExpressionMethodsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ExpressionMethodsPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('anlatim');
  const [classifyFilter, setClassifyFilter] = useState<'all' | 'anlatim' | 'gelistirme'>('all');
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('tr-3');

  const visibleCases = useMemo(() => {
    if (classifyFilter === 'all') return CLASSIFY_CASES;
    return CLASSIFY_CASES.filter((c) => c.group === classifyFilter);
  }, [classifyFilter]);

  const classifyScore = useMemo(
    () =>
      CLASSIFY_CASES.reduce(
        (sum, c) => sum + (classifyAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [classifyAnswers]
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
            Anlatım Biçimleri ve Düşünceyi Geliştirme Yolları
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Açıklama, tartışma, betimleme ve öyküleme farklarını; tanımlamadan
            tanık göstermeye 6 düşünceyi geliştirme yolunu örneklerle ayırt et.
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
            { id: 'anlatim', label: 'Anlatım Biçimleri (4)', icon: BookOpen },
            { id: 'gelistirme', label: 'Düşünceyi Geliştirme (6)', icon: Layers },
            { id: 'siniflandirma', label: 'Sınıflandırma (10)', icon: Compass },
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

      {/* TAB 1: Anlatım Biçimleri */}
      {activeTab === 'anlatim' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {NARRATIVE_MODES.map((m) => (
              <article
                key={m.name}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-1 w-10 rounded-full bg-[#BE123C]" aria-hidden="true" />
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  {m.name}
                </h2>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <strong>Amaç:</strong> {m.purpose}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  <strong>İpuçları:</strong> {m.clues}
                </p>
                <blockquote className="mt-3 rounded-lg border border-slate-200 bg-[#F9F8F6] p-3.5 text-xs leading-relaxed text-slate-800 italic dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                  “{m.example}”
                </blockquote>
                <p className="mt-2.5 text-xs font-medium text-[#BE123C] dark:text-rose-400">
                  {m.tip}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-5 text-sm dark:border-rose-900/50 dark:bg-rose-950/20">
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100">
                Betimleme mi, Öyküleme mi?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong>Betimleme</strong> durağan bir fotoğraf karesi gibidir;
                kişi veya mekânın özellikleri anlatılır. <strong>Öyküleme</strong>{' '}
                ise hareketli bir film gibidir; birbiri ardına yaşanan olaylar
                ve zaman akışı bulunur.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5 text-sm dark:border-amber-900/50 dark:bg-amber-950/20">
              <h3 className="font-display font-bold text-slate-900 dark:text-slate-100">
                Açıklama mı, Tartışma mı?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong>Açıklama</strong> tarafsız biçimde öğretir ve bilgi
                verir. <strong>Tartışma</strong> ise karşıt bir fikri eleştirip
                okuru yazarın kendi düşüncesine ikna etmeye çalışır.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Düşünceyi Geliştirme Yolları */}
      {activeTab === 'gelistirme' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DEVELOPMENT_WAYS.map((w) => (
              <article
                key={w.name}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-[11px] font-bold text-[#BE123C] dark:text-rose-400">
                  {w.question}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {w.name}
                </h2>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {w.desc}
                </p>
                <p className="mt-3 rounded-lg bg-[#F9F8F6] p-3 text-xs leading-relaxed text-slate-800 italic dark:bg-slate-800/60 dark:text-slate-200">
                  {w.example}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 text-sm dark:border-amber-900/50 dark:bg-amber-950/25">
            <h3 className="font-display font-bold text-slate-900 dark:text-slate-100">
              En Sık Karıştırılan İkili: Örneklendirme vs. Tanık Gösterme
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Metinde yalnızca uzman veya ünlü bir kişinin <strong>adı</strong>{' '}
              sayılıyorsa <strong>Örneklendirme</strong>dir. Kişinin adıyla
              birlikte <strong>doğrudan sözü</strong> (genellikle tırnak
              içinde) veriliyorsa <strong>Tanık Gösterme</strong>dir.
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: Sınıflandırma Atölyesi */}
      {activeTab === 'siniflandirma' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
              {(
                [
                  { id: 'all', label: 'Tümü (10)' },
                  { id: 'anlatim', label: 'Anlatım Biçimleri (4)' },
                  { id: 'gelistirme', label: 'Düşünceyi Geliştirme (6)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setClassifyFilter(f.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    classifyFilter === f.id
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>
                Doğru:{' '}
                <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                  {classifyScore}/{CLASSIFY_CASES.length}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setClassifyAnswers({})}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-300 px-2.5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" />
                Sıfırla
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleCases.map((item) => {
              const userPick = classifyAnswers[item.id];
              const isRight = userPick === item.correct;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-[11px] font-bold text-[#BE123C] dark:text-rose-400">
                    Örnek {item.id} ·{' '}
                    {item.group === 'anlatim'
                      ? 'Anlatım Biçimi'
                      : 'Düşünceyi Geliştirme Yolu'}
                  </p>
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-xs leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                    {item.text}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.options.map((opt) => {
                      const picked = userPick === opt;
                      const showOk = userPick && opt === item.correct;
                      const showBad = picked && !isRight;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setClassifyAnswers((prev) => ({
                              ...prev,
                              [item.id]: opt,
                            }))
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
                      <span>{item.note}</span>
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
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
                  <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm leading-relaxed text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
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
