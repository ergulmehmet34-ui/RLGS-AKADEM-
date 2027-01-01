import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface DinVeHayatPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/din_ve_hayat_hero_1797842707227.jpg';

type RoleTab = 'birey' | 'toplum';

const ROLE_DATA: Record<
  RoleTab,
  {
    label: string;
    subtitle: string;
    items: { title: string; detail: string }[];
  }
> = {
  birey: {
    label: 'Birey Açısından Din',
    subtitle: 'İnsanın doğuştan getirdiği inanma ihtiyacı (fıtrat) ve iç huzuruna katkıları:',
    items: [
      {
        title: 'Hayata Anlam Kazandırır',
        detail: '“Ben kimim, neden yaratıldım, nereye gidiyorum?” gibi temel sorulara tatmin edici cevaplar sunarak insanı umutsuzluktan korur.',
      },
      {
        title: 'Fıtrat İhtiyacını Karşılar',
        detail: 'İnsan doğuştan yüce bir yaratıcıya inanma ve sığınma eğilimine (fıtrata) sahiptir; din bu manevi boşluğu doldurur.',
      },
      {
        title: 'Güven, Sabır ve Huzur Verir',
        detail: 'Hastalık, kayıp ve zorluklar karşısında insana direnç kazandırır; dua ve ibadetle ruhsal dengeyi destekler.',
      },
      {
        title: 'Ahlaki Sorumluluk Bilinci Oluşturur',
        detail: 'Kimsenin görmediği yerde dahi dürüst, merhametli ve ölçülü davranmaya yöneltir.',
      },
    ],
  },
  toplum: {
    label: 'Toplum Açısından Din',
    subtitle: 'Birlikte yaşama kültürünü, barışı ve sosyal adaleti güçlendiren ilkeler:',
    items: [
      {
        title: 'Birlik, Beraberlik ve Kardeşlik',
        detail: 'Farklı kültür ve kesimlerden insanları ortak değerler ve sevgi-saygı etrafında buluşturur.',
      },
      {
        title: 'Yardımlaşma ve Dayanışma',
        detail: 'Zekât, sadaka, infak ve komşuluk hakları yoluyla toplumsal eşitsizlikleri azaltır.',
      },
      {
        title: 'Adalet ve Güven Ortamı',
        detail: 'Yalan, iftira, hırsızlık ve kul hakkını yasaklayarak insanların birbirine güven duyduğu bir düzen kurar.',
      },
      {
        title: 'Kültür ve Sanatın Gelişimi',
        detail: 'Mimari, edebiyat, musiki ve vakıf geleneği gibi kalıcı medeniyet eserlerine ilham verir.',
      },
    ],
  },
};

type PillarKey = 'can' | 'akil' | 'mal' | 'nesil' | 'din';

interface PillarInfo {
  label: string;
  tagline: string;
  description: string;
  practices: string[];
  warning: string;
  verseNote: string;
}

const PILLARS: Record<PillarKey, PillarInfo> = {
  can: {
    label: 'Canın Korunması',
    tagline: 'Yaşama hakkı kutsaldır ve güvence altındadır.',
    description:
      'İslam dini her insanın can güvenliğini, sağlığını ve yaşam hakkını dokunulmaz kabul eder. Bireyin hem kendi canını hem de başkalarının hayatını koruması temel sorumluluktur.',
    practices: [
      'Trafik kurallarına uymak ve emniyet kemeri takmak',
      'İş güvenliği önlemlerini eksiksiz almak',
      'Sağlıklı beslenmek, temizliğe ve tedaviye önem vermek',
      'Şiddetten, kavgadan ve çevreyi kirletmekten kaçınmak',
    ],
    warning: '“Kim bir insanı haksız yere öldürürse bütün insanları öldürmüş gibi olur; kim de bir canı kurtarırsa bütün insanları kurtarmış gibi olur.” (Maide, 32)',
    verseNote: 'Can güvenliği, sağlık ve iş emniyeti vurgusu olan sorular doğrudan bu ilkeyle ilişkilidir.',
  },
  akil: {
    label: 'Aklın Korunması',
    tagline: 'Sorumluluk ve bilginin temeli sağlıklı akıldır.',
    description:
      'İnsan diğer canlılardan akıl ve düşünme yetisiyle ayrılır. Bu nedenle İslam; eğitim, bilim ve sağlıklı muhakemeyi teşvik ederken akıl sağlığını bozan her türlü alışkanlığı yasaklar.',
    practices: [
      'Eğitim görmek, kitap okumak ve eleştirel düşünmek',
      'Bilim, araştırma ve teknolojiyle topluma fayda sağlamak',
      'Zihin ve iradeyi zayıflatan alkol, uyuşturucu gibi maddelerden uzak durmak',
      'Doğru bilgiyi hurafe ve önyargılardan ayırmak',
    ],
    warning: 'Aklın sağlıklı çalışmadığı durumlarda insan dinî ve hukuki sorumluluklarını gereği gibi yerine getiremez.',
    verseNote: 'Soruda eğitim hakkı, zararlı alışkanlıkların yasaklanması veya “Hiç bilenlerle bilmeyenler bir olur mu?” vurgusu varsa yanıt Aklın Korunmasıdır.',
  },
  mal: {
    label: 'Malın Korunması',
    tagline: 'Helal kazanç, mülkiyet hakkı ve adil paylaşım.',
    description:
      'İslam insanların alın teriyle elde ettiği helal kazanca ve özel mülkiyet hakkına saygı gösterir; haksız kazanç, israf ve kul hakkı ihlalini kesin olarak yasaklar.',
    practices: [
      'Helal yoldan çalışıp üretmek ve ticarette dürüst olmak',
      'Hırsızlık, gasp, faiz, rüşvet ve ölçü-tartıda hileden kaçınmak',
      'Kaynakları dengeli kullanmak ve israftan uzak durmak',
      'Zekât ve sadaka ile paylaşma bilincini canlı tutmak',
    ],
    warning: '“Birbirinizin mallarını haksız yollarla yemeyin.” (Bakara, 188)',
    verseNote: 'Ticarette dürüstlük, tasarruf, telif hakkı ve haksız kazancın önlenmesi doğrudan Malın Korunması kapsamındadır.',
  },
  nesil: {
    label: 'Neslin Korunması',
    tagline: 'Sağlıklı aile kurumu ve geleceğe güvenli nesiller.',
    description:
      'Toplumun çekirdeği ailedir. İslam; sevgi, saygı ve sorumluluk temelli bir aile yapısının korunmasını, çocukların bedenen ve ruhen sağlıklı yetiştirilmesini esas alır.',
    practices: [
      'Evlilik kurumunu meşru ve sağlam temeller üzerine kurmak',
      'Anne-babaya saygı, eşler arasında sevgi ve merhameti gözetmek',
      'Çocuklara nitelikli eğitim ve güvenli bir büyüme ortamı sağlamak',
      'Akrabalık bağlarını (sıla-i rahim) sürdürmek',
    ],
    warning: 'Ailenin huzuru, gelecek nesillerin ahlaki ve sosyal gelişiminin en güçlü güvencesidir.',
    verseNote: 'Aile bütünlüğü, çocuk bakımı, anne-baba hakları ve sağlıklı toplum vurgusu Neslin Korunmasına işaret eder.',
  },
  din: {
    label: 'Dinin Korunması',
    tagline: 'İnanç özgürlüğü ve doğru dinî bilgi.',
    description:
      'İslam dini, bireyin inanç ve ibadet özgürlüğünü teminat altına alır. Aynı zamanda dinin temel kaynaklarından doğru biçimde öğrenilmesini ve batıl inanışlardan arındırılmasını öğütler.',
    practices: [
      'Kur’an ve sünnet ışığında sahih dinî bilgi edinmek',
      'Dinde zorlama olmayacağı ilkesine ve farklı inançlara saygı duymak',
      'Hurafe, batıl inanç ve istismarlara karşı bilinçli olmak',
      'İbadetleri samimiyetle (ihlasla) yerine getirmek',
    ],
    warning: '“Dinde zorlama yoktur.” (Bakara, 256)',
    verseNote: 'İnanç özgürlüğü, hurafelerden kaçınma ve doğru dinî kaynak vurgusu Dinin Korunması ilkesidir.',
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
    id: 'dh-d1',
    clue: 'Fabrikalarda iş güvenliği ekipmanı kullanılması ve trafikte emniyet kemeri takılması hangi temel değerle ilgilidir?',
    options: ['Canın korunması', 'Malın korunması', 'Dinin korunması'],
    correctIndex: 0,
    explanation: 'Yaşam hakkını ve insan sağlığını korumaya yönelik tüm tedbirler Canın Korunması ilkesidir.',
  },
  {
    id: 'dh-d2',
    clue: 'Alkol, uyuşturucu ve benzeri bağımlılık yapan maddelerin yasaklanması öncelikle hangisinin korunmasına yöneliktir?',
    options: ['Neslin korunması', 'Aklın korunması', 'Malın korunması'],
    correctIndex: 1,
    explanation: 'Düşünme, muhakeme ve sağlıklı iradeyi korumak Aklın Korunması ilkesidir.',
  },
  {
    id: 'dh-d3',
    clue: 'Alışverişte ölçü ve tartıda hile yapılmaması, faiz ve rüşvetin yasaklanması hangi değer kapsamındadır?',
    options: ['Malın korunması', 'Canın korunması', 'Aklın korunması'],
    correctIndex: 0,
    explanation: 'Helal kazanç ve mülkiyet hakkının güvence altına alınması Malın Korunması ilkesidir.',
  },
  {
    id: 'dh-d4',
    clue: 'Aile kurumunun güçlendirilmesi ve çocuklara sevgi dolu, güvenli bir ortam sağlanması hangisini ifade eder?',
    options: ['Dinin korunması', 'Neslin korunması', 'Malın korunması'],
    correctIndex: 1,
    explanation: 'Sağlıklı aile ve gelecek nesillerin yetiştirilmesi Neslin Korunması ilkesidir.',
  },
  {
    id: 'dh-d5',
    clue: 'Hurafelerden uzak durup dinin Kur’an ve güvenilir kaynaklardan öğrenilmesi hangi temel değeri korur?',
    options: ['Canın korunması', 'Dinin korunması', 'Malın korunması'],
    correctIndex: 1,
    explanation: 'İnanç özgürlüğü ve sahih dinî bilginin muhafazası Dinin Korunması ilkesidir.',
  },
  {
    id: 'dh-d6',
    clue: 'Asr Suresi’nde ziyandan kurtulmak için sayılan dört özellikten biri aşağıdakilerden hangisidir?',
    options: ['Çok mal biriktirmek', 'Hakkı ve sabrı tavsiye etmek', 'Yalnız başına yaşamak'],
    correctIndex: 1,
    explanation: 'Asr Suresi iman, salih amel, hakkı tavsiye ve sabrı tavsiye olmak üzere dört şart belirtir.',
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
    id: 'dh-q1',
    stem: 'İnsanın doğuştan yüce bir yaratıcıya inanma, bağlanma ve sığınma eğilimine sahip olmasına ne ad verilir?',
    options: ['Fıtrat', 'İsraf', 'Kıssa', 'Öşür'],
    correctIndex: 0,
    explanation: 'Fıtrat, insanın yaratılışından getirdiği inanma ve iyiye yönelme eğilimidir.',
  },
  {
    id: 'dh-q2',
    stem: '“Kim bir insanı haksız yere öldürürse bütün insanları öldürmüş gibi olur; kim de bir canı kurtarırsa bütün insanları kurtarmış gibi olur.” (Maide, 32) ayeti beş temel değerden hangisini vurgular?',
    options: [
      'Malın korunması',
      'Canın korunması',
      'Dinin korunması',
      'Aklın korunması',
    ],
    correctIndex: 1,
    explanation: 'Bu ayet insan hayatının dokunulmazlığını ve Canın Korunması ilkesini açıkça ortaya koyar.',
  },
  {
    id: 'dh-q3',
    stem: 'Bir belediyenin okuma yazma kursları açması ve gençleri zararlı alışkanlıklardan koruyan seminerler düzenlemesi Zarurat-ı Hamse’den öncelikle hangisine katkı sağlar?',
    options: [
      'Aklın korunması',
      'Malın korunması',
      'Dinin korunması',
      'Sadece ekonomik büyüme',
    ],
    correctIndex: 0,
    explanation: 'Eğitim ve zararlı maddelerden uzak durma bilinci doğrudan Aklın Korunması ilkesine hizmet eder.',
  },
  {
    id: 'dh-q4',
    stem: 'İslam’ın “israftan kaçınılmasını, hırsızlık ve haksız kazancın yasaklanmasını” emretmesi aşağıdaki temel değerlerden hangisiyle doğrudan ilgilidir?',
    options: [
      'Canın korunması',
      'Neslin korunması',
      'Malın korunması',
      'Dinin korunması',
    ],
    correctIndex: 2,
    explanation: 'Kaynakları koruma, helal emek ve kul hakkına riayet Malın Korunması ilkesidir.',
  },
  {
    id: 'dh-q5',
    stem: '“Dinde zorlama yoktur.” (Bakara, 256) ilkesi öncelikle hangi özgürlük ve değerin güvencesidir?',
    options: [
      'İnanç özgürlüğü ve dinin korunması',
      'Yalnızca ticaret serbestisi',
      'Eşyaların paylaşımı',
      'Trafik kurallarına uyma',
    ],
    correctIndex: 0,
    explanation: 'Herkesin özgür iradesiyle inanıp ibadet edebilmesi Dinin Korunması ve inanç özgürlüğünün temelidir.',
  },
  {
    id: 'dh-q6',
    stem: 'Hz. Yusuf (a.s.)’ın kendisine kötülük yapan kardeşlerini yıllar sonra affetmesi onun hangi ahlaki özelliğini öne çıkarır?',
    options: ['Kıskançlık', 'Affedicilik ve olgunluk', 'Sabırsızlık', 'Gösteriş'],
    correctIndex: 1,
    explanation: 'Hz. Yusuf (a.s.), kardeşlerinin pişmanlığı üzerine onları bağışlayarak yüksek bir merhamet ve affedicilik örneği göstermiştir.',
  },
  {
    id: 'dh-q7',
    stem: 'Hz. Yusuf (a.s.)’ın Mısır’da bolluk yıllarında buğdayları depolayıp kıtlık döneminde adaletle dağıtması hangi becerisine örnektir?',
    options: [
      'Planlı yönetim, öngörü ve güvenilirlik',
      'Hızlı harcama ve israf',
      'Yardımdan kaçınma',
      'Sadece bireysel çıkarı gözetme',
    ],
    correctIndex: 0,
    explanation: 'Zor günler için önceden tedbir alıp kaynakları adil yönetmesi sorumluluk ve güvenilirlik örneğidir.',
  },
  {
    id: 'dh-q8',
    stem: 'Asr Suresi’ne göre aşağıdakilerden hangisi insanın ziyandan (kayba uğramaktan) kurtulmasının şartları arasında yer ALMAZ?',
    options: [
      'İman etmek',
      'Salih amel (güzel işler) yapmak',
      'Hakkı ve sabrı tavsiye etmek',
      'Başkalarının kusurlarını araştırmak',
    ],
    correctIndex: 3,
    explanation: 'Asr Suresi iman, salih amel, hakkı ve sabrı tavsiye etmeyi emreder; kusur araştırmayı değil.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function DinVeHayatPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: DinVeHayatPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [roleTab, setRoleTab] = useState<RoleTab>('birey');
  const [activePillar, setActivePillar] = useState<PillarKey>('can');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('din-3');
  const role = ROLE_DATA[roleTab];
  const pillar = PILLARS[activePillar];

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
          onNavigate({ name: 'subject-detail', slug: 'din-kulturu', unitId: 'din-3' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Din Kültürü · 3. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Din Kültürü ve Ahlak Bilgisi</span>
                <span aria-hidden="true">·</span>
                <span>3. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Din ve Hayat
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Dinin birey ve toplum hayatındaki yerini, İslam’ın korunmasını esas aldığı
                beş temel değeri (Zarurat-ı Hamse), Hz. Yusuf (a.s.)’ın örnekliğini ve Asr
                Suresi’nin evrensel mesajını etkileşimli olarak incele.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Birey ve Toplum · 5 Temel Değer · Hz. Yusuf &amp; Asr · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('din-3')}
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
                <BookOpen className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Din ve Hayat
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Can · Akıl · Mal · Nesil · Din
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Zeytin dalları ve turkuaz çinilerle çevrili taş avluda açık defter, kitaplar, cam sürahi, incir kasesi, fener ve çay fincanları illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Religion, Individual & Society */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">01. Anlam ve Dayanışma</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Din, Birey ve Toplum
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['birey', 'toplum'] as const).map((key) => {
            const active = roleTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setRoleTab(key)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {ROLE_DATA[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{role.subtitle}</p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {role.items.map((item, i) => (
              <div key={item.title} className="border-t border-slate-200 pt-4 dark:border-slate-800">
                <span className="font-mono text-xs text-[#0F766E] tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Zarurat-ı Hamse */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">02. Zarurat-ı Hamse</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            İslam’ın Korunmasını Esas Aldığı Beş Temel Değer
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-4 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {(['can', 'akil', 'mal', 'nesil', 'din'] as const).map((key, idx) => {
              const selected = activePillar === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePillar(key)}
                  className={`flex w-full items-center gap-3 px-5 py-4 text-left transition-colors ${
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
                    {PILLARS[key].label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-[#0F766E]">{pillar.tagline}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {pillar.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
                {pillar.description}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Günlük Hayattan Örnek Uygulamalar
                </p>
                <ol className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {pillar.practices.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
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
                {pillar.warning}
              </p>
              <div className="rounded-lg border border-teal-200 bg-teal-50/60 px-4 py-3 text-xs leading-relaxed text-teal-950 sm:text-sm dark:border-teal-800/70 dark:bg-teal-950/30 dark:text-teal-100">
                <strong className="font-semibold text-teal-900 dark:text-teal-200">Sınav İpucu:</strong>{' '}
                {pillar.verseNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Hz. Yusuf & Asr Suresi */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#0F766E]">03. Örnek Kıssa ve Sure</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Hz. Yusuf (a.s.) ve Asr Suresi
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-medium text-[#0F766E]">
              Peygamber Kıssası · “Ahsenü’l-Kasas”
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Hz. Yusuf (a.s.)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Kardeşlerinin kıskançlığı sonucu kuyuya atılmasına, köle olarak satılmasına
              ve haksız yere hapsedilmesine rağmen sabrından, iffetinden ve Allah’a olan
              güveninden vazgeçmedi.
            </p>
            <ol className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {[
                'İffet ve doğruluk: Haksızlıklara karşı ahlaki duruşunu korudu.',
                'Öngörü ve adalet: Bolluk yıllarında tahıl depolayıp kıtlık döneminde halkı korudu.',
                'Affedicilik: Pişman olan kardeşlerini yıllar sonra gönülden bağışladı.',
              ].map((pt, i) => (
                <li key={pt} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="font-mono text-xs font-medium text-[#0F766E]">
              Sure Tanıtımı · 3 Ayet
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Asr Suresi ve Dört Kurtuluş Şartı
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              “Asr” zaman ve çağ demektir. Zamanın değerine dikkat çeken sure, insanın
              zarara uğramaktan kurtulması için dört temel şartı birlikte sıralar:
            </p>
            <ol className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2 dark:border-slate-800">
              {[
                { title: 'İman Etmek', desc: 'Sağlam ve bilinçli bir inanca sahip olmak.' },
                { title: 'Salih Amel', desc: 'İnsana ve topluma yararlı güzel işler üretmek.' },
                { title: 'Hakkı Tavsiye', desc: 'Doğruluğu, adaleti ve hakikati paylaşmak.' },
                { title: 'Sabrı Tavsiye', desc: 'Zorluklarda dirençli olmayı birbirine öğütlemek.' },
              ].map((item, i) => (
                <li key={item.title} className="border-t border-slate-100 pt-2.5 sm:border-t-0 sm:pt-0 dark:border-slate-800">
                  <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 4: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">04. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Beş Temel Değer Eşleştirme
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

      {/* Section 5: 8-Question Solved Mini Quiz */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">05. Değerlendirme</p>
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
          onClick={() => onNavigate({ name: 'zakat-and-charity' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          2. Ünite: Zekât ve Sadaka
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'din-kulturu' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'prophet-example' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            4. Ünite: Hz. Muhammed’in Örnekliği
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
