import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ParagraphPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

interface AnalyzedSentence {
  text: string;
  role: string;
  hint: string;
  isMainIdea?: boolean;
}

interface ParagraphSample {
  id: string;
  title: string;
  topic: string;
  mainIdea: string;
  sentences: AnalyzedSentence[];
}

const ANALYZER_SAMPLES: ParagraphSample[] = [
  {
    id: 'ps-1',
    title: 'Ana Düşünce Çözümlemesi',
    topic: 'Düzenli çalışmanın başarıya etkisi',
    mainIdea: 'Büyük başarılar ani çabalarla değil, küçük ve sürekli tekrarlarla elde edilir.',
    sentences: [
      {
        text: 'Birçok öğrenci sınava son haftalarda yoğun biçimde çalışarak başarılı olacağını düşünür.',
        role: 'Giriş (Yaygın Kanı)',
        hint: 'Paragraf genelde yazarın eleştireceği veya açıklayacağı bir durumla başlar.',
      },
      {
        text: 'Oysa bilgi zihinde tek gecede değil, zamana yayılan düzenli tekrarlarla kalıcı hâle gelir.',
        role: 'Karşıt Görüş (Dönüm Noktası)',
        hint: '“Oysa, ancak, fakat, ne var ki” gibi bağlaçlardan hemen sonra yazarın asıl fikri gelir.',
      },
      {
        text: 'Her gün otuz dakika dikkatle çözülen sorular, hafta sonu yapılan beş saatlik yorucu çalışmadan daha etkilidir.',
        role: 'Karşılaştırma / Destek',
        hint: 'İki farklı çalışma yöntemi karşılaştırılarak yazarın savunduğu fikir somutlaştırılmıştır.',
      },
      {
        text: 'Kısacası kalıcı başarıyı belirleyen çalışma süresi değil, düzenlilik ve sürekliliktir.',
        role: 'Sonuç (Ana Düşünce)',
        hint: '“Kısacası, özetle, dolayısıyla” gibi ifadeler ana düşünceyi doğrudan işaret eder.',
        isMainIdea: true,
      },
    ],
  },
  {
    id: 'ps-2',
    title: 'Düşünceyi Geliştirme Analizi',
    topic: 'Okumanın düşünme becerisine katkısı',
    mainIdea: 'Kitap okumak, insanın kelime hazinesini ve düşünce ufkunu genişletir.',
    sentences: [
      {
        text: 'Kitap, insanın kendi sınırlarını aşarak başka dünyaları tanımasını sağlayan en güvenilir araçtır.',
        role: 'Tanımlama',
        hint: '“Kitap nedir?” sorusuna yanıt verdiği için tanımlama yapılmıştır.',
      },
      {
        text: 'Düzenli okuma alışkanlığı edinen bireyler, olaylara tek açıdan değil farklı bakış açılarıyla yaklaşabilir.',
        role: 'Gelişme (Açıklama)',
        hint: 'İlk cümlede verilen yargı gerekçe ve sonuçlarıyla genişletilmektedir.',
      },
      {
        text: 'Nitekim ünlü deneme yazarı Montaigne, “Okumadığım bir günü boşa geçmiş sayarım.” diyerek bu gerçeği vurgulamıştır.',
        role: 'Tanık Gösterme',
        hint: 'Hem yazarın adı (Montaigne) hem de doğrudan sözü birlikte verilmiştir.',
        isMainIdea: true,
      },
      {
        text: 'Bu yüzden her yaşta nitelikli eserlerle bağ kurmak kişisel gelişimin temel taşıdır.',
        role: 'Sonuç (Öneri)',
        hint: 'Metin okuyucuya yönelik kapsayıcı bir sonuç yargısıyla tamamlanmıştır.',
      },
    ],
  },
  {
    id: 'ps-3',
    title: 'Bilgilendirici Paragraf Yapısı',
    topic: 'Güneş enerjisinin önemi',
    mainIdea: 'Yenilenebilir enerji kaynakları arasında güneş enerjisi çevreyi kirletmeyen sürdürülebilir bir seçenektir.',
    sentences: [
      {
        text: 'Günümüzde enerji ihtiyacının büyük bölümü hâlâ fosil yakıtlardan karşılanmaktadır.',
        role: 'Giriş (Mevcut Durum)',
        hint: 'Konu olan enerji sorunu genel bir gözlemle tanıtılıyor.',
      },
      {
        text: 'Ancak kömür ve petrol gibi kaynakların yakılması atmosferdeki sera gazlarını artırmaktadır.',
        role: 'Problem / Gerekçe',
        hint: 'Mevcut durumun olumsuz sonucu gerekçelendirilerek çözüme zemin hazırlanıyor.',
      },
      {
        text: 'Türkiye’nin güney illerinde yıllık güneşlenme süresi 3.000 saati aşabilmektedir.',
        role: 'Sayısal Veri Kullanımı',
        hint: 'Somut ölçüm verisiyle anlatım inandırıcı ve nesnel hâle getirilmiştir.',
      },
      {
        text: 'Bu potansiyelin güneş panelleriyle değerlendirilmesi hem ekonomik hem de çevre dostu bir çözüm sunar.',
        role: 'Sonuç (Ana Düşünce)',
        hint: 'Önceki cümlelerdeki sorun ve veri tek bir ana yargıda birleştirilmiştir.',
        isMainIdea: true,
      },
    ],
  },
];

interface MethodCard {
  name: string;
  clue: string;
  description: string;
  example: string;
}

const EXPRESSION_MODES: MethodCard[] = [
  {
    name: 'Açıklama',
    clue: 'Nesnel bilgi · Ders kitabı dili',
    description: 'Okuyucuya bilgi vermek, bir kavramı öğretmek amacıyla kullanılan yalın anlatımdır.',
    example: '“Fotosentez, yeşil bitkilerin güneş ışığı yardımıyla besin ve oksijen üretme sürecidir.”',
  },
  {
    name: 'Tartışma',
    clue: '“Oysa, bence, bana göre” · Soru sorma',
    description: 'Yazarın bir düşünceyi çürütüp kendi görüşünü okuyucuya kabul ettirmeye çalışmasıdır.',
    example: '“Teknolojinin insanları yalnızlaştırdığı söylenir. Oysa doğru kullanıldığında iletişimi güçlendirir.”',
  },
  {
    name: 'Öyküleme',
    clue: 'Olay · Kişi · Zaman · Hareket',
    description: 'Bir olayın yer, zaman ve kişi unsurlarıyla hareket içinde anlatılmasıdır.',
    example: '“Sabah kapıyı açtığında sokakta kimse yoktu. Çantasını omzuna alıp durağa doğru hızlıca yürüdü.”',
  },
  {
    name: 'Betimleme',
    clue: 'Gözlem · Sıfatlar · Resim çizme',
    description: 'Bir varlığın ya da mekânın ayırt edici özelliklerini göz önünde canlandırarak anlatmadır.',
    example: '“Taş evin ahşap pencereleri sarmaşıklarla kaplıydı; dar bahçeden taze toprak kokusu geliyordu.”',
  },
];

const DEVELOPMENT_TECHNIQUES: MethodCard[] = [
  {
    name: 'Tanımlama',
    clue: '“Bu nedir?” sorusuna yanıt verir',
    description: 'Bir kavramın temel özelliklerini belirterek ne olduğunu açıkça ortaya koyar.',
    example: '“Tiyatro, yaşamı sahne üzerinde canlı olarak canlandırma sanatıdır.”',
  },
  {
    name: 'Örneklendirme',
    clue: '“Örneğin, mesela, söz gelimi”',
    description: 'Soyut bir düşünceyi somut ve anlaşılır kılmak için somut örnekler sıralanır.',
    example: '“Türk edebiyatında önemli romancılar yetişmiştir: Yaşar Kemal, Kemal Tahir, Orhan Kemal...”',
  },
  {
    name: 'Tanık Gösterme',
    clue: 'Kişi adı + Tırnak içi alıntı söz',
    description: 'Düşünceyi güçlendirmek için alanında tanınmış bir kişinin sözü doğrudan aktarılır.',
    example: '“Atatürk’ün ‘Hayatta en hakiki mürşit ilimdir.’ sözü bilimin yol göstericiliğini özetler.”',
  },
  {
    name: 'Karşılaştırma',
    clue: '“Daha, en, göre, oysa, ise”',
    description: 'İki varlık, kavram veya durumun benzer ya da farklı yönleri kıyaslanır.',
    example: '“Öykü romana göre daha kısa soluklu ve tek olay üzerine kurulu bir türdür.”',
  },
  {
    name: 'Benzetme',
    clue: '“Gibi, sanki, andırır”',
    description: 'Aralarında ilgi bulunan iki unsurdan zayıf olanı güçlü olanın özelliğiyle anlatmadır.',
    example: '“Çocuk, rüzgâr gibi koşarak bitiş çizgisine ulaştı.”',
  },
  {
    name: 'Sayısal Veriler',
    clue: 'İstatistik · Yüzde · Yıl / Miktar',
    description: 'Anlatılanları kanıtlamak ve nesnel kılmak için araştırma sayılarına başvurulur.',
    example: '“Ankete katılan öğrencilerin %74’ü düzenli tekrar yaptığında netlerinin arttığını belirtti.”',
  },
];

interface FlowBreakerItem {
  id: string;
  sentences: string[];
  wrongIndex: number; // 0-based
  reason: string;
}

const FLOW_BREAKERS: FlowBreakerItem[] = [
  {
    id: 'fb-1',
    sentences: [
      'Sağlıklı bir uyku, öğrencinin gün boyu dikkatini toplaması için büyük önem taşır.',
      'Uyku sırasında beyin gün içinde öğrenilen bilgileri düzenler ve hafızaya kaydeder.',
      'İlk çağlardan beri insanlar gökyüzündeki yıldızları yön bulmak amacıyla izlemiştir.',
      'Bu nedenle sınav öncesinde geç saatlere kadar uykusuz kalmak verimi düşürür.',
    ],
    wrongIndex: 2,
    reason:
      'Metin uykunun öğrenme ve dikkat üzerindeki etkisini anlatırken 3. cümlede tamamen farklı bir konuya (yıldızlarla yön bulma) geçilmiştir.',
  },
  {
    id: 'fb-2',
    sentences: [
      'Kütüphaneler yalnızca kitap ödünç alınan sessiz salonlar değildir.',
      'Aynı zamanda araştırma, ortak çalışma ve kültür paylaşım alanlarıdır.',
      'Şehir içi toplu taşıma ücretleri geçtiğimiz ay yeniden düzenlendi.',
      'Bu yönüyle kütüphaneler toplumun bilgi düzeyini doğrudan yükseltir.',
    ],
    wrongIndex: 2,
    reason:
      '1, 2 ve 4. cümleler kütüphanelerin toplumsal işlevini anlatırken 3. cümle toplu taşıma ücretlerinden söz ederek akışı bozmaktadır.',
  },
  {
    id: 'fb-3',
    sentences: [
      'Su tasarrufu geleceğimiz için hepimizin üstlenmesi gereken bir sorumluluktur.',
      'Matematikte asal sayılar yalnızca 1’e ve kendisine bölünebilen sayılardır.',
      'Diş fırçalarken musluğu kapatmak bile yılda binlerce litre su kazandırır.',
      'Evlerde alınacak küçük önlemler toplam tüketimi ciddi biçimde azaltır.',
    ],
    wrongIndex: 1,
    reason:
      'Paragrafın konusu su tasarrufudur; 2. cümlede asal sayılar tanımına geçildiği için anlam akışı bozulmuştur.',
  },
];

interface ParagraphQuestion {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const PARAGRAPH_QUIZ: ParagraphQuestion[] = [
  {
    id: 'pq-1',
    stem: '“Bir ressamın başarısı yalnızca fırçayı iyi tutmasında değil, herkesin baktığı manzarada başkalarının göremediği ayrıntıyı fark etmesindedir. Yazar da herkesin yaşadığı olaylardan özgün anlamlar çıkarabildiği ölçüde kalıcı olur.” Bu parçanın ana düşüncesi aşağıdakilerden hangisidir?',
    options: [
      'Resim sanatı edebiyattan daha zor bir uğraştır.',
      'Sanatta kalıcılık ve başarı, olaylara özgün bir gözle bakabilmeye bağlıdır.',
      'Tüm sanatçılar benzer konulardan beslenmelidir.',
      'Teknik beceri sanatçı için hiç önemli değildir.',
    ],
    correctIndex: 1,
    explanation:
      'Metin hem ressamda hem yazarda ortak olan başarı ölçütünü “başkalarının göremediği ayrıntıyı fark edip özgün anlam çıkarabilmek” olarak vurgular.',
  },
  {
    id: 'pq-2',
    stem: '“Kış mevsiminde bazı kuş türleri sıcak bölgelere göç eder. Bu yolculuk sırasında sürü hâlinde uçarak enerji tasarrufu sağlarlar. Böylece binlerce kilometrelik mesafeyi daha az yorularak tamamlarlar.” Bu parçada aşağıdaki anlatım biçimlerinden hangisi kullanılmıştır?',
    options: ['Açıklama', 'Öyküleme', 'Betimleme', 'Tartışma'],
    correctIndex: 0,
    explanation:
      'Kuşların göç davranışı hakkında nesnel ve öğretici bilgi verildiği için açıklama anlatım biçimi kullanılmıştır.',
  },
  {
    id: 'pq-3',
    stem: '“Büyük şehirlerin gürültüsü zamanla insanları doğal ortamlara yöneltiyor. Hafta sonları doğa yürüyüşlerine katılanların sayısı son beş yılda %40 arttı.” Bu parçada hangi düşünceyi geliştirme yolundan yararlanılmıştır?',
    options: [
      'Tanımlama',
      'Tanık gösterme',
      'Sayısal verilerden yararlanma',
      'Benzetme',
    ],
    correctIndex: 2,
    explanation:
      '“%40 arttı” ifadesiyle somut bir istatistik verisi kullanılmıştır.',
  },
  {
    id: 'pq-4',
    stem: '“Hata yapmaktan korkan kişi yeni bir şey deneyemez. Her deneme bir sonuç doğurur; beklenen başarı gelmese bile nasıl yapılmaması gerektiğini öğretir. _______” Bu parça düşüncenin akışına göre aşağıdakilerden hangisiyle tamamlanabilir?',
    options: [
      'Bu yüzden sadece kolay işlere yönelmek en doğrusudur.',
      'Dolayısıyla yanlışlar da öğrenme yolculuğunun değerli bir parçasıdır.',
      'İnsanların geçmiş deneyimleri hiçbir işe yaramaz.',
      'Başarıya ulaşan kişiler hiç hata yapmayanlardır.',
    ],
    correctIndex: 1,
    explanation:
      'Paragrafın önceki cümlelerinde hataların öğretici yönü vurgulandığı için sonuç cümlesi de yanlışların öğrenmenin parçası olduğunu söylemelidir.',
  },
  {
    id: 'pq-5',
    stem: '“Sabahın erken saatlerinde rıhtımda ince bir sis tabakası asılıydı. Mavi boyalı küçük tekneler hafif dalgalarla sallanıyor, martılar ıslak taşların üzerinde dolaşıyordu.” Bu parçada ağır basan anlatım biçimi hangisidir?',
    options: ['Betimleme', 'Tartışma', 'Açıklama', 'Kanıtlama'],
    correctIndex: 0,
    explanation:
      'Mekânın ve varlıkların özellikleri (ince sis, mavi boyalı küçük tekneler, ıslak taşlar) göz önünde canlandırıldığı için betimleme yapılmıştır.',
  },
  {
    id: 'pq-6',
    stem: 'Bir metinde ‘Başarı tek bir büyük sıçrayışla değil, sabırla atılan küçük adımlarla kazanılır.’ yargısı vurgulanıyorsa bu metinden aşağıdakilerin hangisi çıkarılamaz?',
    options: [
      'Süreklilik başarıda önemli bir etkendir.',
      'Sabırlı çalışma sonuç almada belirleyicidir.',
      'Küçük çabalar zamanla birleşerek hedefe ulaştırır.',
      'Yalnızca yetenekli kişiler kısa sürede başarılı olur.',
    ],
    correctIndex: 3,
    explanation:
      'Metin yetenekten veya kısa sürede başarıdan hiç söz etmez; aksine sabır ve küçük adımları öne çıkarır.',
  },
];

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ParagraphPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ParagraphPageProps) {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(0);
  const [showAllHints, setShowAllHints] = useState(false);
  const [methodTab, setMethodTab] = useState<'modes' | 'techniques'>('modes');
  const [flowAnswers, setFlowAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeSample = ANALYZER_SAMPLES[sampleIdx];
  const activeSentence =
    activeSample.sentences[activeSentenceIdx] ?? activeSample.sentences[0];

  const isUnitDone = progress.completedUnitIds.includes('tr-3');
  const flowAnswered = Object.keys(flowAnswers).length;
  const flowCorrect = FLOW_BREAKERS.filter(
    (fb) => flowAnswers[fb.id] === fb.wrongIndex
  ).length;
  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = PARAGRAPH_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subject-detail', slug: 'turkce' })}
          className="hover:text-slate-900 dark:hover:text-slate-100"
        >
          Türkçe
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100">Paragraf Yorumlama</span>
      </div>

      {/* Header */}
      <div className="mt-4 flex flex-col gap-5 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            8. Sınıf Türkçe · 3. Ünite Etkileşimli Çalışma Sayfası
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Paragraf Yorumlama
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Cümle bazlı paragraf çözümleyiciyle ana düşünce ve yapı ipuçlarını keşfet;
            anlatım biçimlerini, akışı bozan cümleleri ve LGS tarzı soruları uygulamalı
            olarak çöz.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('tr-3')}
          className={`inline-flex h-10 items-center gap-2 self-start rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 md:self-auto ${
            isUnitDone
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {isUnitDone ? 'Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
        </button>
      </div>

      {/* SECTION 1: INTERACTIVE PARAGRAPH ANALYZER */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Paragraf Yapı ve İpucu Çözümleyici
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Görevini görmek için metindeki herhangi bir cümleye tıkla.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllHints((prev) => !prev)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {showAllHints ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Etiketleri Gizle
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Tüm Rolleri Göster
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {ANALYZER_SAMPLES.map((sample, idx) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setSampleIdx(idx);
                  setActiveSentenceIdx(0);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  sampleIdx === idx
                    ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {sample.title}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-2.5">
            {activeSample.sentences.map((s, idx) => {
              const isSelected = activeSentenceIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSentenceIdx(idx)}
                  className={`w-full rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0F2D59] bg-blue-50/50 text-slate-950'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      {(showAllHints || isSelected) && (
                        <p
                          className={`mb-1 text-xs font-semibold ${
                            s.isMainIdea ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
                          }`}
                        >
                          {s.role}
                        </p>
                      )}
                      <p className="text-sm leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Seçili Cümle Analizi</p>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {activeSentence.role}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeSentence.hint}
            </p>

            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Paragrafın Konusu</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {activeSample.topic}
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/30">
                <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Ana Düşünce</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-emerald-950 dark:text-emerald-100">
                  {activeSample.mainIdea}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <strong>Hızlı Fark:</strong> Konu “Bu metin <strong>ne hakkında</strong>?”
            sorusuna, ana düşünce ise “Yazar <strong>hangi mesajı</strong> vermek istiyor?”
            sorusuna yanıt verir.
          </p>
        </aside>
      </section>

      {/* SECTION 2: EXPRESSION MODES & DEVELOPMENT TECHNIQUES */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-blue-700 dark:text-blue-400">Anlatım Rehberi</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Anlatım Biçimleri ve Düşünceyi Geliştirme Yolları
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Anlatım rehberi sekmesi"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            <button
              type="button"
              role="tab"
              aria-selected={methodTab === 'modes'}
              onClick={() => setMethodTab('modes')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                methodTab === 'modes'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Anlatım Biçimleri (4)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={methodTab === 'techniques'}
              onClick={() => setMethodTab('techniques')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                methodTab === 'techniques'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Düşünceyi Geliştirme (6)
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {(methodTab === 'modes' ? EXPRESSION_MODES : DEVELOPMENT_TECHNIQUES).map(
            (card) => (
              <div
                key={card.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.clue}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {card.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {card.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-200/70 pt-3 text-xs italic leading-relaxed text-slate-600 dark:border-slate-700/70 dark:text-slate-400">
                  {card.example}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* SECTION 3: FIND THE FLOW-BREAKING SENTENCE */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Akışı Bozan Cümleyi Bul
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {flowAnswered} / {FLOW_BREAKERS.length} yanıtlandı
              {flowAnswered > 0 ? ` · ${flowCorrect} doğru` : ''}
            </p>
          </div>
          {flowAnswered > 0 && (
            <button
              type="button"
              onClick={() => setFlowAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {FLOW_BREAKERS.map((fb, pIdx) => {
            const chosen = flowAnswers[fb.id];
            const isAnswered = chosen !== undefined;
            const isRight = chosen === fb.wrongIndex;

            return (
              <div
                key={fb.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Metin {pIdx + 1} · Akışı bozan cümlenin üzerine tıkla
                </p>
                <div className="mt-3 space-y-2">
                  {fb.sentences.map((sent, sIdx) => {
                    const selected = chosen === sIdx;
                    const isWrongSentence = sIdx === fb.wrongIndex;
                    let cls =
                      'border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600';
                    if (isAnswered) {
                      if (isWrongSentence) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={sIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setFlowAnswers((prev) => ({ ...prev, [fb.id]: sIdx }))
                        }
                        className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold tabular-nums opacity-75">
                          ({sIdx + 1})
                        </span>
                        <span className="flex-1">{sent}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isRight ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isRight
                        ? 'Doğru. '
                        : `Yanlış (Akışı bozan: ${fb.wrongIndex + 1}. cümle). `}
                    </strong>
                    {fb.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: EXAM STRATEGY */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            01. Önce Soru Kökünü Oku
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Paragrafa başlamadan önce senden ne istendiğini bilirsen metni tek okuyuşta
            hedef odaklı tararsın ve zaman kazanırsın.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            02. Olumsuz Köklere Dikkat Et
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            “Değinilmemiştir, çıkarılamaz, söylenemez” ifadelerinde dört seçeneğin üçünü
            metinle eşleştirerek eleme yöntemini uygula.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            03. Kendi Yorumunu Katma
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Soruları kişisel bilgilerinle değil, yalnızca paragrafta verilen sınırlar
            içinde değerlendirerek yanıtla.
          </p>
        </div>
      </section>

      {/* SECTION 5: MINI LGS QUIZ */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Paragraf Yorumlama Testi
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums dark:text-slate-400">
              {quizAnswered} / {PARAGRAPH_QUIZ.length} yanıtlandı
              {quizAnswered > 0 ? ` · ${quizCorrect} doğru` : ''}
            </p>
          </div>
          {quizAnswered > 0 && (
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              Testi Sıfırla
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {PARAGRAPH_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  Soru {idx + 1} · Türkçe (Paragrafta Anlam)
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    const correctOpt = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                    if (isAnswered) {
                      if (correctOpt) {
                        styleClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (selected) {
                        styleClass = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        styleClass = 'border-slate-200 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="font-mono text-xs font-semibold opacity-80">
                            {OPTION_LETTERS[optIdx]})
                          </span>
                          <span>{opt}</span>
                        </span>
                        {isAnswered && correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Doğru
                          </span>
                        )}
                        {isAnswered && selected && !correctOpt && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0 dark:text-red-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            Yanlış
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>
                      {isCorrect
                        ? 'Doğru. '
                        : `Yanlış (Doğru: ${OPTION_LETTERS[q.correctIndex]}). `}
                    </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Unit Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'sentence-meaning' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Cümlede Anlam
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ name: 'verbals' })}
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-sm font-medium text-white hover:bg-[#193d73]"
        >
          Sonraki Ünite: Fiilimsiler
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
