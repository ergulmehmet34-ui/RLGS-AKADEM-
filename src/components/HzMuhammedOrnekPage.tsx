import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface HzMuhammedOrnekPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/hz_muhammed_ornek_hero_1797842877313.jpg';

type TraitKey =
  | 'guvenilirlik'
  | 'merhamet'
  | 'istisare'
  | 'adalet'
  | 'kararlilik'
  | 'deger';

interface TraitInfo {
  label: string;
  tagline: string;
  description: string;
  examples: string[];
  hadith: string;
  tip: string;
}

const TRAITS: Record<TraitKey, TraitInfo> = {
  guvenilirlik: {
    label: 'Doğruluk ve Güvenilirlik',
    tagline: 'Muhammedü’l-Emin (Güvenilir Muhammed)',
    description:
      'Peygamberlik gelmeden önce dahi Mekke halkı onu dürüstlüğü, sözünde durması ve emanete sahip çıkmasıyla tanır; değerli eşyalarını ona emanet ederdi.',
    examples: [
      'Ticaret hayatında kusurlu malı açıkça belirtmesi ve aldatmaktan kaçınması.',
      'Mekke’den Medine’ye hicret ederken kendisinde bulunan emanetleri sahiplerine ulaştırması için Hz. Ali’yi geride bırakması.',
      'Söz verdiği saatte ve yerde bulunarak ahde vefa göstermesi.',
    ],
    hadith: '“Bizi aldatan bizden değildir.”',
    tip: 'Soruda “emanet, sözünde durma, dürüst ticaret, el-Emin” vurgulanıyorsa Doğruluk ve Güvenilirlik seçilir.',
  },
  merhamet: {
    label: 'Merhametli ve Affedici Oluşu',
    tagline: 'Âlemlere rahmet olarak gönderilen örnek',
    description:
      'Hz. Muhammed yalnızca insanlara değil, tüm canlılara şefkatle yaklaşmış; gücü elindeyken dahi intikam yerine bağışlamayı tercih etmiştir.',
    examples: [
      'Taif yolculuğunda taşlanmasına rağmen halk için beddua etmeyip hidayet dilemesi.',
      'Mekke’nin fethi sırasında kendisine yıllarca eziyet edenlere genel af ilan etmesi.',
      'Çocuklarla selamlaşması, onlara zaman ayırması ve hayvanlara merhamet gösterilmesini öğütlemesi.',
    ],
    hadith: '“Merhamet etmeyene merhamet olunmaz.”',
    tip: 'İntikam yerine affetmek, şefkat, yetim ve hayvanlara iyilik ifadeleri Merhametli ve Affedici Oluşuna işaret eder.',
  },
  istisare: {
    label: 'İstişareye Önem Vermesi',
    tagline: 'Ortak akıl ve uzman görüşüne başvurma',
    description:
      'İstişare, önemli kararlar almadan önce konunun uzmanlarına ve ilgili kişilere danışmaktır. Hz. Muhammed vahiy dışındaki konularda arkadaşlarının görüşünü alırdı.',
    examples: [
      'Bedir Savaşı’nda Hubab bin Münzir’in ordugâh yerinin değiştirilmesi önerisini kabul etmesi.',
      'Uhud Savaşı öncesinde gençlerin savunma önerisine kulak vererek ortak karar alması.',
      'Hendek Savaşı’nda Selman-ı Farisi’nin şehrin çevresine hendek kazılması teklifini uygulaması.',
    ],
    hadith: '“İş hususunda onlarla istişare et (danış).” (Âl-i İmrân, 159)',
    tip: 'LGS’de en sık sorulan özelliklerdendir: “başkalarının fikrini dinleme, ortak karar, danışma” ifadeleri doğrudan İstişare’dir.',
  },
  adalet: {
    label: 'Hakkı Gözetmesi ve Adaleti',
    tagline: 'Kişiye değil hakka göre hüküm verme',
    description:
      'Hz. Muhammed yargı ve yönetim işlerinde zengin-fakir, güçlü-zayıf ayrımı yapmamış; herkesin hakkını eşit biçimde korumuştur.',
    examples: [
      'Gençlik yıllarında Mekke’deki haksızlıkları önlemek için Hilfü’l-Fudûl (Erdemliler Topluluğu) cemiyetine katılması.',
      'Kâbe Hakemliği olayında kabileler arası çatışmayı adil bir çözümle engellemesi.',
      'Soylu bir kadının cezasının ertelenmesini isteyenlere “Suç işleyen kızım Fatıma da olsa adaletten şaşmam” uyarısında bulunması.',
    ],
    hadith: '“Adaletle hükmedenler Allah katında nurdan minberler üzerindedir.”',
    tip: 'Ayrıcalık tanımama, haksızlığa karşı durma ve eşit uygulama vurgusu Hakkı Gözetmesi ve Adaleti’ne işaret eder.',
  },
  kararlilik: {
    label: 'Cesaret ve Kararlılığı',
    tagline: 'Zorluklar karşısında ilkelerinden ödün vermeme',
    description:
      'Tebliğ görevini yürütürken tüm baskı, boykot ve tehditlere rağmen doğruluk ve inanç mücadelesinden asla geri adım atmamıştır.',
    examples: [
      'Amcası Ebu Talip aracılığıyla kendisine sunulan servet ve yöneticilik tekliflerini reddetmesi.',
      'Sevr Mağarası’nda kaygı duyan Hz. Ebu Bekir’i “Üzülme, Allah bizimle beraberdir” diyerek teselli etmesi.',
      'Uhud ve Huneyn gibi zor savaş anlarında paniğe kapılmadan dirayetli duruş sergilemesi.',
    ],
    hadith: '“Güneşi sağ elime, ayı sol elime verseler yine de bu davadan vazgeçmem.”',
    tip: 'Baskılara boyun eğmeme, ümidini kaybetmeme ve hedeften sapmama Cesaret ve Kararlılık ilkesidir.',
  },
  deger: {
    label: 'İnsanlara Değer Vermesi',
    tagline: 'Sevgi, saygı ve barış içinde birlikte yaşama',
    description:
      'Her insanı yaratılıştan onurlu kabul etmiş; kadınlara, çocuklara, yaşlılara ve farklı inançtan topluluklara saygıyla davranmıştır.',
    examples: [
      'Medine Sözleşmesi ile şehirdeki Müslüman, Yahudi ve diğer toplulukların hak ve sorumluluklarını yazılı olarak güvenceye alması.',
      'Konuşan kişiyi yüzünü ona dönerek dikkatle dinlemesi ve sözünü kesmemesi.',
      'Farklı kabile ve renklerden insanların birbirine üstünlüğünün olmadığını, üstünlüğün yalnızca takva ve güzel ahlakta olduğunu vurgulaması.',
    ],
    hadith: '“İnsanlara merhamet ve saygı gösteren, kendi onurunu da korur.”',
    tip: 'Dinleme adabı, farklı inançlara saygı ve eşit insanlık vurgusu İnsanlara Değer Vermesi özelliğidir.',
  },
};

type CaseTab = 'hilf' | 'savaslar' | 'kureys';

const CASE_TABS: Record<
  CaseTab,
  {
    label: string;
    subtitle: string;
    rows: { title: string; detail: string }[];
  }
> = {
  hilf: {
    label: 'Hilfü’l-Fudûl & Kâbe',
    subtitle: 'Peygamberlik öncesi dönemde güvenilirlik ve adalet örnekleri:',
    rows: [
      {
        title: 'Hilfü’l-Fudûl (Erdemliler Topluluğu)',
        detail: 'Mekke’de hakkı yenilen yerli ve yabancı tüccarları korumak için kuruldu. Hz. Muhammed genç yaşta bu topluluğa katıldı ve “Bugün çağrılsam yine katılırdım” diyerek haksızlığa karşı duruşunu sürdürdü.',
      },
      {
        title: 'Kâbe Hakemliği (Hacerü’l-Esved)',
        detail: 'Onarım sonrası Hacerü’l-Esved taşını kimin yerine koyacağı tartışması büyüyünce Hz. Muhammed taşı bir örtü üzerine koyup her kabile temsilcisinin bir uçtan tutmasını sağladı. Böylece kan dökülmeden adil bir uzlaşı kuruldu.',
      },
    ],
  },
  savaslar: {
    label: 'Bedir · Uhud · Hendek',
    subtitle: 'Ortak akıl (istişare) ilkesinin uygulandığı başlıca karar anları:',
    rows: [
      {
        title: 'Bedir Savaşı (624)',
        detail: 'Hubab bin Münzir’in askerî strateji açısından su kuyularına hâkim daha elverişli bir konuma geçme önerisi kabul edildi.',
      },
      {
        title: 'Uhud Savaşı (625)',
        detail: 'Şehirde savunma yapmak yerine dışarıda meydan savaşı isteyen çoğunluğun (özellikle gençlerin) görüşü doğrultusunda hareket edildi.',
      },
      {
        title: 'Hendek Savaşı (627)',
        detail: 'Selman-ı Farisi’nin Medine’nin açık kısımlarına hendek kazılması yönündeki yenilikçi savunma önerisi benimsenip birlikte uygulandı.',
      },
    ],
  },
  kureys: {
    label: 'Kureyş Suresi',
    subtitle: 'Nimetlere şükür, güven ve huzurun önemini hatırlatan sure (4 ayet):',
    rows: [
      {
        title: 'Kış ve Yaz Yolculukları',
        detail: 'Kureyş kabilesinin kışın Yemen’e, yazın Şam’a güven içinde yaptığı ticaret yolculukları Allah’ın bir lütfu olarak hatırlatılır.',
      },
      {
        title: 'Temel Mesaj',
        detail: 'İnsanların açlıktan doyurulması ve korkudan emin (güvende) kılınması büyük nimetlerdir; bu nedenle yalnızca Kâbe’nin Rabbi olan Allah’a kulluk ve şükür edilmelidir.',
      },
    ],
  },
};

interface DrillItem {
  id: string;
  clue: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const MATCH_DRILL: DrillItem[] = [
  {
    id: 'hm-d1',
    clue: 'Hendek Savaşı’nda Selman-ı Farisi’nin hendek kazma önerisinin kabul edilmesi hangi özelliği gösterir?',
    options: ['İstişareye önem vermesi', 'Merhametli oluşu', 'Kararlılığı'],
    correctIndex: 0,
    explanation: 'Başkalarının fikirlerine danışarak ortak karar almak İstişare ilkesidir.',
  },
  {
    id: 'hm-d2',
    clue: 'Hicret sırasında kendisine bırakılan emanetlerin sahiplerine iadesi için Hz. Ali’yi Mekke’de bırakması hangisiyle ilgilidir?',
    options: ['Cesaret', 'Güvenilirlik (el-Emin)', 'İstişare'],
    correctIndex: 1,
    explanation: 'Düşmanlarının dahi emanetlerini eksiksiz geri vermesi Muhammedü’l-Emin sıfatının kanıtıdır.',
  },
  {
    id: 'hm-d3',
    clue: 'Mekke’nin fethi sonrası yıllarca kendisine düşmanlık edenlerin bağışlanması hangi ahlaki tutumdur?',
    options: ['Merhamet ve affedicilik', 'İstişare', 'Sabırsızlık'],
    correctIndex: 0,
    explanation: 'Güçlüyken intikam almak yerine affetmesi merhamet ve hoşgörüsünü gösterir.',
  },
  {
    id: 'hm-d4',
    clue: 'Mekke’de hakkı yenilenleri korumak amacıyla gençlik yıllarında katıldığı cemiyet hangisidir?',
    options: ['Kureyş', 'Hilfü’l-Fudûl', 'Medine Sözleşmesi'],
    correctIndex: 1,
    explanation: 'Hilfü’l-Fudûl (Erdemliler Topluluğu) zulmü ve haksızlığı önlemek için kurulmuştur.',
  },
  {
    id: 'hm-d5',
    clue: '“Kızım Fatıma da suç işlese ona gereken cezayı veririm.” sözü hangi temel özelliği vurgular?',
    options: ['Adalet ve hakkaniyet', 'Ticarette kolaylık', 'Danışma'],
    correctIndex: 0,
    explanation: 'Kanun önünde akraba veya soylu ayrımı yapmaması adalet ilkesidir.',
  },
  {
    id: 'hm-d6',
    clue: 'Kureyş Suresi’nde insanlara bahşedilen iki büyük nimet aşağıdakilerden hangisidir?',
    options: ['Açlıktan doyurulma ve korkudan emin kılınma', 'Büyük saraylar ve altınlar', 'Uzak deniz yolculukları'],
    correctIndex: 0,
    explanation: 'Surede rızık (açlıktan doyurulma) ve güvenlik (korkudan emin kılınma) vurgulanır.',
  },
];

interface QuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: QuizItem[] = [
  {
    id: 'hm-q1',
    stem: 'Hz. Muhammed’in peygamberlikten önce dahi Mekke halkı tarafından “Muhammedü’l-Emin” lakabıyla anılmasının temel nedeni nedir?',
    options: [
      'En zengin tüccar olması',
      'Doğruluğu, sözünde durması ve emanetleri özenle koruması',
      'Yalnızca kendi kabilesiyle görüşmesi',
      'Şiir yarışmalarına katılması',
    ],
    correctIndex: 1,
    explanation: 'Emin kelimesi güvenilir demektir; dürüstlüğü ve emanete sadakati nedeniyle bu lakapla anılmıştır.',
  },
  {
    id: 'hm-q2',
    stem: 'Hz. Muhammed’in Kâbe onarımı sırasında Hacerü’l-Esved taşının yerine konulması için tüm kabilelere örtüyü birlikte tutturması hangi iki özelliğini öne çıkarır?',
    options: [
      'Kibir ve ayrımcılık',
      'Adalet ve barışçıl sorun çözme',
      'Ticaretten uzak durma',
      'Bireysel karar alma',
    ],
    correctIndex: 1,
    explanation: 'Kabileler arası olası bir çatışmayı eşit ve adil bir yöntemle önleyerek toplumsal barışı sağlamıştır.',
  },
  {
    id: 'hm-q3',
    stem: 'Aşağıdaki olaylardan hangisi Hz. Muhammed’in “istişareye verdiği öneme” doğrudan örnek olarak gösterilemez?',
    options: [
      'Bedir Savaşı’nda Hubab bin Münzir’in ordugâh önerisini kabul etmesi',
      'Hendek Savaşı’nda hendek kazılması teklifini uygulaması',
      'Uhud Savaşı öncesi arkadaşlarının görüşlerine başvurması',
      'Hicrette emanetleri Hz. Ali’ye teslim ederek iade ettirmesi',
    ],
    correctIndex: 3,
    explanation: 'Emanetlerin iadesi istişareyi değil, doğruluk ve güvenilirliği (el-Emin oluşunu) gösterir.',
  },
  {
    id: 'hm-q4',
    stem: 'Hz. Muhammed’in gençlik yıllarında haksızlığa uğrayanları savunmak için Hilfü’l-Fudûl cemiyetine katılması onun hangi yönüyle doğrudan ilgilidir?',
    options: [
      'Hakkı gözetmesi ve adaletli olması',
      'Sanat eserleri biriktirmesi',
      'Ticari ortaklık kurması',
      'Uzun yolculuklara çıkması',
    ],
    correctIndex: 0,
    explanation: 'Erdemliler Topluluğu mazlumun hakkını korumayı amaçladığından doğrudan adalet ilkesiyle bağlantılıdır.',
  },
  {
    id: 'hm-q5',
    stem: 'Müşriklerin “Bu davadan vazgeçersen seni en zenginimiz ve yöneticimiz yapalım” teklifine Hz. Muhammed’in “Güneşi sağ elime, ayı sol elime verseler yine vazgeçmem” yanıtını vermesi hangi özelliğinin kanıtıdır?',
    options: [
      'Davasındaki cesaret ve kararlılığının',
      'Merhametinin zayıfladığının',
      'İstişareden kaçındığının',
      'Ticareti bırakmak istediğinin',
    ],
    correctIndex: 0,
    explanation: 'Tüm baskı ve cazip tekliflere rağmen ilkelerinden ödün vermemesi kararlılığını gösterir.',
  },
  {
    id: 'hm-q6',
    stem: 'Medine Sözleşmesi ile şehirdeki Müslüman, Yahudi ve diğer toplulukların hak ve sorumluluklarının yazılı olarak güvence altına alınması öncelikle neyi amaçlamıştır?',
    options: [
      'Sadece vergi artırmayı',
      'Farklı kesimlerin barış, adalet ve güven içinde birlikte yaşamasını',
      'Diğer kabileleri şehirden çıkarmayı',
      'Eğitim faaliyetlerini durdurmayı',
    ],
    correctIndex: 1,
    explanation: 'Medine Sözleşmesi toplumsal barış, karşılıklı saygı ve ortak savunma esasına dayanır.',
  },
  {
    id: 'hm-q7',
    stem: 'Taif’te kendisine taş atılıp incitilmesine rağmen Hz. Muhammed’in onlar için beddua etmeyip iyilik dilemesi hangi ahlaki değerin en güçlü örneğidir?',
    options: [
      'Merhamet ve affedicilik',
      'Aşırı öfke',
      'Kendi çıkarını gözetme',
      'İntikam alma isteği',
    ],
    correctIndex: 0,
    explanation: 'Zorluk ve eziyet karşısında dahi şefkat ve bağışlayıcılıkla yaklaşması merhametini yansıtır.',
  },
  {
    id: 'hm-q8',
    stem: 'Kureyş Suresi’nde insanlara sunulan hangi iki temel nimet hatırlatılarak Allah’a kulluk ve şükür edilmesi öğütlenir?',
    options: [
      'Çok çocuk ve büyük evler',
      'Açlıktan doyurulma (rızık) ve korkudan emin kılınma (güvenlik)',
      'Savaş ganimetleri ve altın madenleri',
      'Kuvvet ve şöhret',
    ],
    correctIndex: 1,
    explanation: 'Surede rızık ve güven ortamının kıymeti vurgulanır ve şükür bilinci kazandırılır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function HzMuhammedOrnekPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: HzMuhammedOrnekPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [activeTrait, setActiveTrait] = useState<TraitKey>('guvenilirlik');
  const [caseTab, setCaseTab] = useState<CaseTab>('hilf');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('din-4');
  const trait = TRAITS[activeTrait];
  const caseInfo = CASE_TABS[caseTab];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = MATCH_DRILL.filter(
    (d) => drillAnswers[d.id] === d.correctIndex
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() =>
          onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-4' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Din Kültürü · 4. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Din Kültürü ve Ahlak Bilgisi</span>
                <span aria-hidden="true">·</span>
                <span>4. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Hz. Muhammed’in Örnekliği
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Doğruluk ve güvenilirlikten merhamete, istişareden adalet ve kararlılığa
                kadar Hz. Muhammed’in hayatındaki örnek ilkeleri, Kureyş Suresi’nin
                mesajını ve çözümlü soruları etkileşimli olarak incele.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                6 Ahlak İlkesi · Örnek Olaylar · Kureyş Suresi · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('din-4')}
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800/70 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isCompleted ? 'Ünite Tamamlandı' : 'Tamamlandı İşaretle'}
              </button>
            </div>
          </div>

          <div className="h-56 border-t border-slate-200 bg-teal-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-teal-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-teal-50/70 p-8 text-center">
                <Compass className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Hz. Muhammed’in Örnekliği
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Güvenilirlik · Adalet · İstişare
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Gün batımında tepelere bakan turkuaz çinili taş veranda masası üzerinde yanan pirinç fener, dengede terazi, hurma tabağı, zeytin dalı ve deri kaplı defter illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: 6 Exemplary Traits */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">01. Güzel Ahlak İlkeleri</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Hz. Muhammed’in Örnek Özellikleri
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-4 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {(Object.keys(TRAITS) as TraitKey[]).map((key, idx) => {
              const selected = activeTrait === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTrait(key)}
                  className={`flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors ${
                    selected ? 'bg-teal-50/70' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {TRAITS[key].label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-[#0F766E]">{trait.tagline}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {trait.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
                {trait.description}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Hayatından Örnek Uygulamalar
                </p>
                <ol className="mt-3 space-y-2.5">
                  {trait.examples.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <p className="border-t border-slate-100 pt-4 text-xs italic leading-relaxed text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-400">
                {trait.hadith}
              </p>
              <div className="rounded-lg border border-teal-200 bg-teal-50/60 px-4 py-3 text-xs leading-relaxed text-teal-950 sm:text-sm dark:border-teal-800/70 dark:bg-teal-950/30 dark:text-teal-100">
                <strong className="font-semibold text-teal-900 dark:text-teal-200">Sınav İpucu:</strong>{' '}
                {trait.tip}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Events & Kureyş Suresi */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">02. Olaylar ve Sure</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Örnek Olaylar ve Kureyş Suresi
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['hilf', 'savaslar', 'kureys'] as const).map((key) => {
            const active = caseTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCaseTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {CASE_TABS[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{caseInfo.subtitle}</p>
          <dl className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {caseInfo.rows.map((row, i) => (
              <div
                key={row.title}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="flex items-start gap-2 text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-slate-100">
                  <span className="mt-0.5 font-mono text-xs text-[#0F766E] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{row.title}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-slate-600 sm:col-span-8 dark:text-slate-400">
                  {row.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section 3: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">03. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Olay ve Özellik Eşleştirme
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {drillAnswered}/{MATCH_DRILL.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong>
            </span>
            {drillAnswered > 0 && (
              <button
                type="button"
                onClick={() => setDrillAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {MATCH_DRILL.map((item, idx) => {
            const chosen = drillAnswers[item.id];
            const answered = chosen !== undefined;
            const correct = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <p className="font-mono text-xs text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')} / {String(MATCH_DRILL.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.clue}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-400 dark:border-slate-800 dark:bg-slate-800/60';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setDrillAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">04. Değerlendirme</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Çözümlü Konu Testi (8 Soru)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {quizAnswered}/{TOPIC_QUIZ.length} yanıtlandı · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{quizCorrect}</strong>
            </span>
            {quizAnswered > 0 && (
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Testi Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TOPIC_QUIZ.map((q, idx) => {
            const chosen = quizAnswers[q.id];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  Soru {idx + 1} / {TOPIC_QUIZ.length}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
                  {q.stem}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100';
                      } else {
                        cls = 'border-slate-100 bg-slate-50/70 text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                      correct
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100'
                        : 'border-red-200 bg-red-50/70 text-red-950 dark:border-red-800/70 dark:text-red-100'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    )}
                    <span>
                      <strong>{correct ? 'Doğru!' : 'Yanlış.'}</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'religion-and-life' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          3. Ünite: Din ve Hayat
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-4' })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Din Kültürü Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'din-kulturu' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Branş Denemesi
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
