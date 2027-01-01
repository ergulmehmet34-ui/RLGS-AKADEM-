import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  XCircle,
  Zap,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ElektrikYukleriPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/elektrik_yukleri_hero_1797845890373.jpg';

type ChargeType = 'positive' | 'negative' | 'neutral';

const CHARGE_OPTIONS: {
  key: ChargeType;
  label: string;
  symbol: string;
  detail: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
}[] = [
  {
    key: 'positive',
    label: 'Pozitif (+)',
    symbol: '+',
    detail: 'Proton sayısı > Elektron sayısı',
    bgClass: 'bg-red-50',
    borderClass: 'border-red-300',
    textClass: 'text-red-800',
  },
  {
    key: 'negative',
    label: 'Negatif (−)',
    symbol: '−',
    detail: 'Elektron sayısı > Proton sayısı',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-300',
    textClass: 'text-blue-800',
  },
  {
    key: 'neutral',
    label: 'Nötr (0)',
    symbol: '0',
    detail: 'Proton sayısı = Elektron sayısı',
    bgClass: 'bg-slate-100',
    borderClass: 'border-slate-300',
    textClass: 'text-slate-700',
  },
];

function getInteraction(a: ChargeType, b: ChargeType): {
  title: string;
  kind: 'repel' | 'attract' | 'none';
  reason: string;
  note: string;
} {
  if (a === 'neutral' && b === 'neutral') {
    return {
      title: 'Elektriksel Etkileşim Yok',
      kind: 'none',
      reason: 'İki nötr cismin de net yükü sıfır olduğu için birbirlerine elektriksel itme veya çekme kuvveti uygulamazlar.',
      note: 'Nötr cisimlerde yük yoktur demek yanlıştır; pozitif ve negatif yük sayıları birbirine eşittir.',
    };
  }
  if (a === b) {
    return {
      title: 'Birbirini İter',
      kind: 'repel',
      reason: 'Aynı cins elektrik yükleriyle yüklü cisimler birbirine itme kuvveti uygular.',
      note: a === 'positive'
        ? 'İki pozitif (+) yüklü cisim birbirinden uzaklaşma eğilimindedir.'
        : 'İki negatif (−) yüklü cisim birbirinden uzaklaşma eğilimindedir.',
    };
  }
  if (a === 'neutral' || b === 'neutral') {
    return {
      title: 'Birbirini Çeker',
      kind: 'attract',
      reason: 'Yüklü bir cisim nötr bir cisme yaklaştırıldığında nötr cismi etkiyle kutuplar ve kendine doğru çeker.',
      note: 'Sınav ipucu: İki cisim birbirini çekiyorsa biri (+) biri (−) olabileceği gibi biri yüklü diğeri nötr de olabilir!',
    };
  }
  return {
    title: 'Birbirini Çeker',
    kind: 'attract',
    reason: 'Zıt cins elektrik yükleriyle yüklü cisimler (+ ve −) birbirine çekme kuvveti uygular.',
    note: 'Elektriklenme ve etkileşimde yalnızca negatif yükler (elektronlar) hareket eder; pozitif yükler çekirdekte sabittir.',
  };
}

type MethodTab = 'surtunme' | 'dokunma' | 'etki';

const METHOD_CONTENT: Record<
  MethodTab,
  {
    title: string;
    subtitle: string;
    cards: { title: string; meta: string; text: string }[];
    tip: string;
  }
> = {
  surtunme: {
    title: 'Sürtünme ile Elektriklenme',
    subtitle:
      'İki nötr yalıtkan cisim birbirine sürtüldüğünde birinden diğerine negatif yük (elektron) geçer. Cisimler eşit büyüklükte ve zıt cins yükle yüklenir.',
    cards: [
      {
        title: 'Ebonit Çubuk + Yün Kumaş',
        meta: 'Ebonit (−) · Yün (+)',
        text: 'Yün kumaştan ebonit (plastik) çubuğa negatif yükler geçer. Ebonit negatif (−), yün kumaş ise pozitif (+) yüklenir.',
      },
      {
        title: 'Cam Çubuk + İpek Kumaş',
        meta: 'Cam (+) · İpek (−)',
        text: 'Cam çubuktan ipek kumaşa negatif yükler geçer. Cam çubuk pozitif (+), ipek kumaş ise negatif (−) yüklenir.',
      },
      {
        title: 'Günlük Yaşam Örnekleri',
        meta: 'Tarak · Balon · Kazak',
        text: 'Yün kazağı çıkarırken çıtırtı duyulması, saçımıza sürttüğümüz balonun duvara yapışması ve plastik tarağın küçük kâğıtları çekmesi bu yöntemle oluşur.',
      },
    ],
    tip: 'Akılda kalıcı şifre: “Ebonit Eksi, Cam Artı.” Sürtünme sonunda her zaman toplam yük korunur.',
  },
  dokunma: {
    title: 'Dokunma ile Elektriklenme',
    subtitle:
      'Biri yüklü diğeri nötr ya da farklı yük miktarına sahip iki iletken cisim birbirine dokundurulduğunda toplam yükü kapasitelerine göre paylaşırlar.',
    cards: [
      {
        title: 'Aynı Cins Yük Paylaşımı',
        meta: 'Zıt Yük Olmaz',
        text: 'Dokunma sonunda iki cisim ya aynı cins yükle yüklenir (+/+ veya −/−) ya da toplam yük sıfırsa ikisi de nötr olur.',
      },
      {
        title: 'Özdeş Kürelerde Eşit Dağılım',
        meta: 'q_son = (q₁ + q₂) ÷ 2',
        text: 'Özdeş iletken iki küre dokundurulup ayrıldığında her biri toplam yükün tam yarısını alır. Yük alışverişi yük miktarları eşitlenene kadar sürer.',
      },
      {
        title: 'Farklı Büyüklükteki Küreler',
        meta: 'Yarıçapla Doğru Orantılı',
        text: 'Farklı yarıçaplı iletken cisimlerde büyük olan cisim daha fazla yük alır; ancak dokunma sonunda ikisinin de yük cinsi yine aynıdır.',
      },
    ],
    tip: 'Örnek: +6q ve −2q yüklü özdeş iki iletken küre dokundurulursa toplam yük +4q olur; ayrıldıklarında her biri +2q yük taşır.',
  },
  etki: {
    title: 'Etki (Tesir) ile Elektriklenme',
    subtitle:
      'Yüklü bir cisim nötr bir iletken cisme dokundurulmadan yaklaştırıldığında nötr cisimdeki serbest elektronlar itilir veya çekilir ve yükler geçici olarak kutuplaşır.',
    cards: [
      {
        title: 'Yakın Uç Zıt, Uzak Uç Aynı',
        meta: 'Kutuplaşma',
        text: 'Negatif (−) yüklü çubuk nötr iletkene yaklaştırıldığında yakın uçta pozitif (+), uzak uçta ise itilen negatif (−) yükler birikir.',
      },
      {
        title: 'Geçici Etki Özelliği',
        meta: 'Temassız Etkileşim',
        text: 'Etki eden cisim uzaklaştırılırsa (topraklama yapılmadıysa) yükler tekrar homojen dağılır ve cisim eski nötr hâline döner.',
      },
      {
        title: 'Topraklama ile Kalıcı Yükleme',
        meta: 'Birlikte Kullanım',
        text: 'Cisim etki altındayken topraklanıp bağlantı kesilirse ve ardından etki eden cisim uzaklaştırılırsa cisim kalıcı olarak zıt cins yükle yüklenir.',
      },
    ],
    tip: 'Etki ile elektriklenmede cismin toplam yük miktarı değişmez; yalnızca cisim içindeki yüklerin dağılımı değişir.',
  },
};

type DeviceTab = 'elektroskop' | 'topraklama';

const DEVICE_CONTENT: Record<
  DeviceTab,
  {
    title: string;
    subtitle: string;
    rows: { state: string; behavior: string; note: string }[];
    summary: string;
  }
> = {
  elektroskop: {
    title: 'Elektroskop ve Yaprak Hareketleri',
    subtitle:
      'Bir cismin elektrikle yüklü olup olmadığını, yüklüyse hangi cins yükle yüklü olduğunu belirlemeye yarayan araçtır.',
    rows: [
      {
        state: 'Nötr Elektroskop',
        behavior: 'Yapraklar tamamen kapalıdır.',
        note: 'Topuz ve yapraklarda (+) ve (−) yük sayıları eşittir.',
      },
      {
        state: 'Yüklü Elektroskop',
        behavior: 'Yapraklar açıktır.',
        note: 'Aynı cins yükle yüklenen yapraklar birbirini iter; yük arttıkça açıklık artar.',
      },
      {
        state: 'Nötre Yüklü Cisim Yaklaştırma / Dokundurma',
        behavior: 'Yapraklar açılır.',
        note: 'Cismin (+) veya (−) olması fark etmez; iki durumda da yapraklar aynı cins yükle yüklenir.',
      },
      {
        state: 'Yüklüye Aynı Cins Yük Yaklaştırma',
        behavior: 'Yapraklar biraz daha açılır.',
        note: 'Topuzdan yapraklara aynı cins etki itildiği için yapraklardaki yük yoğunluğu artar.',
      },
      {
        state: 'Yüklüye Zıt Cins Yük Yaklaştırma',
        behavior: 'Yapraklar biraz kapanır, tamamen kapanabilir ya da önce kapanıp sonra açılabilir.',
        note: 'Son durum, yaklaştırılan cismin yük miktarına bağlıdır.',
      },
    ],
    summary:
      'Altın yapraklı elektroskobun metal topuz, iletken tel ve cam fanustan oluşan yapısı, hava akımlarından etkilenmeden doğru gözlem yapılmasını sağlar.',
  },
  topraklama: {
    title: 'Topraklama ve Güvenlik Uygulamaları',
    subtitle:
      'Yüklü bir cismin iletken bir telle toprağa bağlanarak nötr hâle getirilmesi işlemidir. Fazla negatif yükler toprağa akar; pozitif cisim topraktan elektron alır.',
    rows: [
      {
        state: 'Paratoner (Yıldırımsavar)',
        behavior: 'Yıldırımın taşıdığı büyük elektrik yükünü binaya zarar vermeden toprağa iletir.',
        note: 'Yüksek binaların, camilerin ve kulelerin en üst noktasına kurulur.',
      },
      {
        state: 'Akaryakıt Tankerleri ve İstasyonlar',
        behavior: 'Hareket hâlinde sürtünmeyle biriken statik yükü zincir ve topraklama hattıyla boşaltır.',
        note: 'Kıvılcım ve patlama riskini önler.',
      },
      {
        state: 'Ameliyathaneler ve Elektronik Laboratuvarlar',
        behavior: 'Zemin ve cihazlar topraklanarak statik elektrik boşalması engellenir.',
        note: 'Hassas cihazların bozulmasını ve yanıcı gazların tutuşmasını önler.',
      },
      {
        state: 'Ev Aletleri ve Prizler',
        behavior: 'Çamaşır makinesi, buzdolabı ve fırın gövdelerindeki elektrik kaçağını toprağa aktarır.',
        note: 'İnsanları elektrik çarpmasından korur.',
      },
    ],
    summary:
      'Toprak dev bir yük deposu kabul edilir; pozitif yüklü bir cisme asla proton vermez, topraktan cisme sadece negatif yük (elektron) geçer.',
  },
};

interface MatchItem {
  id: string;
  clue: string;
  correctKey: string;
}

const MATCH_OPTIONS = [
  'Sürtünme (Ebonit–Yün)',
  'Sürtünme (Cam–İpek)',
  'Dokunma ile Elektriklenme',
  'Etki (Tesir) ile Kutuplaşma',
  'Elektroskop',
  'Topraklama',
];

const MATCH_ITEMS: MatchItem[] = [
  {
    id: 'm1',
    clue: 'Yün kumaşa sürtülen çubuğun negatif (−), kumaşın ise pozitif (+) yüklenmesi.',
    correctKey: 'Sürtünme (Ebonit–Yün)',
  },
  {
    id: 'm2',
    clue: 'İpek kumaşla sürtüldüğünde çubuğun elektron kaybederek pozitif (+) yüklenmesi.',
    correctKey: 'Sürtünme (Cam–İpek)',
  },
  {
    id: 'm3',
    clue: 'Özdeş iki iletken küre birbirine değdirildiğinde toplam yükü eşit ve aynı cins paylaşması.',
    correctKey: 'Dokunma ile Elektriklenme',
  },
  {
    id: 'm4',
    clue: 'Yüklü cismin nötr iletkene değmeden yükleri zıt ve aynı uçlara geçici olarak toplaması.',
    correctKey: 'Etki (Tesir) ile Kutuplaşma',
  },
  {
    id: 'm5',
    clue: 'Yapraklarının açıklık durumuna göre bir cismin yüklü olup olmadığını gösteren araç.',
    correctKey: 'Elektroskop',
  },
  {
    id: 'm6',
    clue: 'Akaryakıt tankerlerinin arkasına asılan zincirle veya paratonerle fazla yükün boşaltılması.',
    correctKey: 'Topraklama',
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
    id: 'ey-q1',
    stem: 'Bir atomun elektrikle yüklenmesi sırasında hangi parçacıklar hareket eder?',
    options: [
      'Yalnızca protonlar',
      'Yalnızca negatif yükler (elektronlar)',
      'Proton ve nötronlar birlikte',
      'Nötron ve elektronlar birlikte',
    ],
    correctIndex: 1,
    explanation:
      'Proton ve nötronlar atom çekirdeğinde sabittir; elektriklenmede yalnızca negatif yükler (elektronlar) yer değiştirir.',
  },
  {
    id: 'ey-q2',
    stem: 'Asılı hâldeki K ve L cisimleri birbirini çekmektedir. Buna göre aşağıdakilerden hangisi kesinlikle doğrudur?',
    options: [
      'İkisi de pozitif yüklüdür.',
      'İkisi de nötrdür.',
      'İkisi de aynı cins yükle yüklü olamaz.',
      'K pozitif, L negatiftir.',
    ],
    correctIndex: 2,
    explanation:
      'Birbirini çeken cisimler zıt yüklü olabileceği gibi biri yüklü diğeri nötr de olabilir; ancak aynı cins yüklü iki cisim birbirini her zaman iter.',
  },
  {
    id: 'ey-q3',
    stem: 'Nötr ebonit çubuk nötr yün kumaşa sürtüldüğünde oluşan yük durumları aşağıdakilerden hangisidir?',
    options: [
      'Ebonit (+), Yün (−)',
      'Ebonit (−), Yün (+)',
      'İkisi de (+)',
      'İkisi de nötr kalır',
    ],
    correctIndex: 1,
    explanation:
      'Yün kumaştan ebonit çubuğa elektron geçişi olur; böylece ebonit çubuk negatif (−), yün kumaş pozitif (+) yüklenir.',
  },
  {
    id: 'ey-q4',
    stem: '+8q yüklü X iletken küresi ile −2q yüklü özdeş Y iletken küresi birbirine dokundurulup ayrılıyor. Kürelerin son yükleri ne olur?',
    options: ['X: +6q, Y: +6q', 'X: +3q, Y: +3q', 'X: +5q, Y: −5q', 'X: +4q, Y: +2q'],
    correctIndex: 1,
    explanation:
      'Toplam yük +8q + (−2q) = +6q olur. Özdeş iki küre yükü eşit paylaşacağından her biri +3q yüke sahip olur.',
  },
  {
    id: 'ey-q5',
    stem: 'Pozitif (+) yüklü bir cam çubuk, yalıtkan ayaklı nötr bir iletken metal çubuğun sol ucuna dokundurulmadan yaklaştırılıyor. Metal çubuğun uçları nasıl yüklenir?',
    options: [
      'Sol uç (+), sağ uç (−)',
      'Sol uç (−), sağ uç (+)',
      'Her iki uç da (−)',
      'Yük dağılımı değişmez',
    ],
    correctIndex: 1,
    explanation:
      'Etki ile elektriklenmede yakın uç zıt yükle (−), uzak uç aynı cins yükle (+) kutuplanır.',
  },
  {
    id: 'ey-q6',
    stem: 'Negatif (−) yüklü bir elektroskobun topuzuna, aynı cins (−) yüklü bir cisim dokundurulmadan yaklaştırılırsa yapraklar nasıl hareket eder?',
    options: [
      'Tamamen kapanır.',
      'Biraz daha açılır.',
      'Önce açılır sonra kapanır.',
      'Hiç hareket etmez.',
    ],
    correctIndex: 1,
    explanation:
      'Aynı cins yük yaklaştırıldığında topuzdaki bazı negatif yükler yapraklara itilir; yapraklardaki yük arttığı için biraz daha açılır.',
  },
  {
    id: 'ey-q7',
    stem: 'Pozitif (+) yüklü iletken bir küre topraklandığında kürenin nötrlenmesi nasıl gerçekleşir?',
    options: [
      'Küreden toprağa proton geçer.',
      'Topraktan küreye proton geçer.',
      'Topraktan küreye negatif yük (elektron) geçer.',
      'Küreden toprağa nötron geçer.',
    ],
    correctIndex: 2,
    explanation:
      'Protonlar hareket etmez. Pozitif küreyi nötrlemek için topraktan küreye negatif yükler (elektronlar) akar.',
  },
  {
    id: 'ey-q8',
    stem: 'Aşağıdaki uygulamalardan hangisinin temel amacı topraklama ile statik elektrik tehlikesini önlemek değildir?',
    options: [
      'Yüksek binalara paratoner takılması',
      'Akaryakıt tankerlerinin arkasına zincir asılması',
      'Ameliyathane zeminlerinin iletken yapılması',
      'Kışın binalara dış cephe ısı yalıtımı yapılması',
    ],
    correctIndex: 3,
    explanation:
      'Isı yalıtımı enerji tasarrufu amaçlıdır; paratoner, tanker zinciri ve iletken ameliyathane zemini ise topraklama uygulamalarıdır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'];

export default function ElektrikYukleriPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ElektrikYukleriPageProps) {
  const [heroError, setHeroError] = useState(false);

  // Interactive Charge Interaction Lab
  const [chargeA, setChargeA] = useState<ChargeType>('positive');
  const [chargeB, setChargeB] = useState<ChargeType>('negative');

  // Electrification Methods Tab + Contact Calculator
  const [methodTab, setMethodTab] = useState<MethodTab>('surtunme');
  const [q1, setQ1] = useState<number>(6);
  const [q2, setQ2] = useState<number>(-2);

  // Electroscope & Grounding Tab
  const [deviceTab, setDeviceTab] = useState<DeviceTab>('elektroskop');

  // Concept Matching
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});

  // Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-7');
  const interaction = getInteraction(chargeA, chargeB);
  const methodInfo = METHOD_CONTENT[methodTab];
  const deviceInfo = DEVICE_CONTENT[deviceTab];

  const totalQ = q1 + q2;
  const finalQ = totalQ / 2;
  const formatQ = (val: number) =>
    val > 0 ? `+${val}q` : val < 0 ? `${val}q` : '0 (Nötr)';

  const matchAnsweredCount = Object.keys(matchAnswers).length;
  const matchCorrectCount = MATCH_ITEMS.filter(
    (item) => matchAnswers[item.id] === item.correctKey
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const chargeAMeta = CHARGE_OPTIONS.find((c) => c.key === chargeA)!;
  const chargeBMeta = CHARGE_OPTIONS.find((c) => c.key === chargeB)!;

  return (
    <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Sayfa konumu"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={() => onNavigate({ name: 'subjects' })}
          className="hover:text-slate-900 transition-colors dark:hover:text-slate-100"
        >
          Dersler
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() =>
            onNavigate({
              name: 'subject-detail',
              slug: 'fen-bilimleri',
              unitId: 'fen-7',
            })
          }
          className="hover:text-slate-900 transition-colors dark:hover:text-slate-100"
        >
          Fen Bilimleri
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-800 dark:text-slate-200">
          Elektrik Yükleri ve Elektriklenme
        </span>
      </nav>

      {/* Hero Split Header */}
      <header className="grid grid-cols-1 items-center gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 dark:border-slate-800">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="text-[#047857]">Fen Bilimleri · 7. Ünite</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span className="tabular-nums">Tahmini 40 dk</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12] dark:text-slate-100">
            Elektrik Yükleri ve Elektriklenme
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Pozitif, negatif ve nötr cisimlerin etkileşimini; sürtünme, dokunma ve
            etki ile elektriklenme yöntemlerini, elektroskop yaprak hareketlerini ve
            topraklama uygulamalarını etkileşimli deneylerle keşfet.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleUnitComplete('fen-7')}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? '7. Ünite Tamamlandı' : 'Üniteyi Tamamlandı İşaretle'}
            </button>

            <a
              href="#elektriklenme-testi"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white transition-colors hover:bg-[#193d73] whitespace-nowrap shrink-0"
            >
              Konu Testine Geç
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 aspect-[4/3] dark:border-slate-800 dark:bg-slate-800/70">
            {!heroError ? (
              <img
                src={HERO_IMG}
                alt="Elektroskop, ebonit çubuk, yün kumaş, cam çubuk ve ipek mendilden oluşan statik elektrik laboratuvar düzeneği illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-500 dark:text-slate-400">
                <Zap className="h-10 w-10 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Elektroskop ve Elektriklenme Düzeneği
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Section 01: Charge Interaction Lab */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Etkileşim Laboratuvarı</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Elektrik Yükleri ve İtme–Çekme Deneyi
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Cisim A ve Cisim B için yük cinsini seçerek aralarındaki elektriksel kuvveti
            ve sınavlarda sık sorulan kuralı anında incele.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Cisim A Yükü</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {CHARGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setChargeA(opt.key)}
                    className={`rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                      chargeA === opt.key
                        ? `${opt.borderClass} ${opt.bgClass} ${opt.textClass}`
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{chargeAMeta.detail}</p>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Cisim B Yükü</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {CHARGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setChargeB(opt.key)}
                    className={`rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                      chargeB === opt.key
                        ? `${opt.borderClass} ${opt.bgClass} ${opt.textClass}`
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{chargeBMeta.detail}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-slate-100">Temel Kural:</strong> Atomda protonlar (+)
              çekirdekte sabittir; elektriklenme yalnızca negatif yüklerin (−) alınıp
              verilmesiyle gerçekleşir.
            </div>
          </div>

          {/* Visualizer */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-7 dark:border-slate-800 dark:bg-slate-800/60">
              <svg
                viewBox="0 0 420 140"
                className="w-full max-w-[420px]"
                role="img"
                aria-label={`Cisim A (${chargeAMeta.label}) ve Cisim B (${chargeBMeta.label}): ${interaction.title}`}
              >
                {/* Ceiling rail */}
                <line x1="60" y1="12" x2="360" y2="12" stroke="#64748b" strokeWidth="3" />

                {/* Left thread & sphere */}
                <line
                  x1={interaction.kind === 'repel' ? 115 : interaction.kind === 'attract' ? 160 : 140}
                  y1="78"
                  x2="140"
                  y2="12"
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
                <circle
                  cx={interaction.kind === 'repel' ? 115 : interaction.kind === 'attract' ? 160 : 140}
                  cy="92"
                  r="28"
                  fill={chargeA === 'positive' ? '#fee2e2' : chargeA === 'negative' ? '#dbeafe' : '#e2e8f0'}
                  stroke={chargeA === 'positive' ? '#b91c1c' : chargeA === 'negative' ? '#1d4ed8' : '#475569'}
                  strokeWidth="2.5"
                />
                <text
                  x={interaction.kind === 'repel' ? 115 : interaction.kind === 'attract' ? 160 : 140}
                  y="99"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill={chargeA === 'positive' ? '#991b1b' : chargeA === 'negative' ? '#1e40af' : '#334155'}
                >
                  {chargeAMeta.symbol}
                </text>
                <text
                  x={interaction.kind === 'repel' ? 115 : interaction.kind === 'attract' ? 160 : 140}
                  y="135"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#475569"
                >
                  Cisim A
                </text>

                {/* Right thread & sphere */}
                <line
                  x1={interaction.kind === 'repel' ? 305 : interaction.kind === 'attract' ? 260 : 280}
                  y1="78"
                  x2="280"
                  y2="12"
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
                <circle
                  cx={interaction.kind === 'repel' ? 305 : interaction.kind === 'attract' ? 260 : 280}
                  cy="92"
                  r="28"
                  fill={chargeB === 'positive' ? '#fee2e2' : chargeB === 'negative' ? '#dbeafe' : '#e2e8f0'}
                  stroke={chargeB === 'positive' ? '#b91c1c' : chargeB === 'negative' ? '#1d4ed8' : '#475569'}
                  strokeWidth="2.5"
                />
                <text
                  x={interaction.kind === 'repel' ? 305 : interaction.kind === 'attract' ? 260 : 280}
                  y="99"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill={chargeB === 'positive' ? '#991b1b' : chargeB === 'negative' ? '#1e40af' : '#334155'}
                >
                  {chargeBMeta.symbol}
                </text>
                <text
                  x={interaction.kind === 'repel' ? 305 : interaction.kind === 'attract' ? 260 : 280}
                  y="135"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#475569"
                >
                  Cisim B
                </text>

                {/* Force arrows */}
                {interaction.kind === 'repel' && (
                  <>
                    <line x1="80" y1="92" x2="48" y2="92" stroke="#b45309" strokeWidth="2.5" />
                    <polygon points="48,92 56,87 56,97" fill="#b45309" />
                    <line x1="340" y1="92" x2="372" y2="92" stroke="#b45309" strokeWidth="2.5" />
                    <polygon points="372,92 364,87 364,97" fill="#b45309" />
                  </>
                )}
                {interaction.kind === 'attract' && (
                  <>
                    <line x1="194" y1="92" x2="206" y2="92" stroke="#047857" strokeWidth="2.5" />
                    <polygon points="207,92 199,87 199,97" fill="#047857" />
                    <line x1="226" y1="92" x2="214" y2="92" stroke="#047857" strokeWidth="2.5" />
                    <polygon points="213,92 221,87 221,97" fill="#047857" />
                  </>
                )}
              </svg>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`font-display text-lg font-bold ${
                    interaction.kind === 'attract'
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : interaction.kind === 'repel'
                        ? 'text-amber-800 dark:text-amber-300'
                        : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {interaction.title}
                </p>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  ({chargeAMeta.symbol}) ↔ ({chargeBMeta.symbol})
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {interaction.reason}
              </p>
              <p className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100">
                {interaction.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: 3 Electrification Methods + Contact Sharing Calculator */}
      <section className="mt-14">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">02. Konu Özeti</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Elektriklenme Çeşitleri (3 Yöntem)
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Elektriklenme yöntemleri"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/70"
          >
            {(
              [
                { id: 'surtunme', label: 'Sürtünme ile' },
                { id: 'dokunma', label: 'Dokunma ile' },
                { id: 'etki', label: 'Etki ile' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={methodTab === tab.id}
                onClick={() => setMethodTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  methodTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {methodInfo.title}
          </h3>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {methodInfo.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {methodInfo.cards.map((card) => (
              <div
                key={card.title}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">{card.meta}</p>
                <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">{card.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-[13px] dark:text-slate-300">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            <strong>Sınav Notu:</strong> {methodInfo.tip}
          </div>
        </div>

        {/* Contact Charge Sharing Calculator */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Özdeş Kürelerde Dokunma ile Yük Paylaşımı Hesaplayıcı
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                İki özdeş iletken kürenin başlangıç yüklerini ayarlayarak ayrıldıklarında
                taşıyacakları son yükü hesapla.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              q_son = (q₁ + q₂) ÷ 2
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="q1-range" className="font-semibold text-slate-700 dark:text-slate-300">
                  1. Küre Başlangıç Yükü (q₁)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatQ(q1)}
                </span>
              </div>
              <input
                id="q1-range"
                type="range"
                min={-10}
                max={10}
                step={2}
                value={q1}
                onChange={(e) => setQ1(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="q2-range" className="font-semibold text-slate-700 dark:text-slate-300">
                  2. Küre Başlangıç Yükü (q₂)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatQ(q2)}
                </span>
              </div>
              <input
                id="q2-range"
                type="range"
                min={-10}
                max={10}
                step={2}
                value={q2}
                onChange={(e) => setQ2(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#047857] dark:bg-slate-700"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Toplam Yük (Korunur)</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {formatQ(totalQ)}
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">1. Küre Son Yükü</p>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-950 tabular-nums dark:text-emerald-100">
                {formatQ(finalQ)}
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/70">
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">2. Küre Son Yükü</p>
              <p className="mt-1 font-mono text-xl font-bold text-emerald-950 tabular-nums dark:text-emerald-100">
                {formatQ(finalQ)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Electroscope & Grounding */}
      <section className="mt-14">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">03. Araçlar ve Güvenlik</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Elektroskop ve Topraklama
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Elektroskop ve topraklama"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/70"
          >
            <button
              role="tab"
              type="button"
              aria-selected={deviceTab === 'elektroskop'}
              onClick={() => setDeviceTab('elektroskop')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                deviceTab === 'elektroskop'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Elektroskop
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={deviceTab === 'topraklama'}
              onClick={() => setDeviceTab('topraklama')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                deviceTab === 'topraklama'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Topraklama
            </button>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {deviceTab === 'topraklama' && (
                <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              )}
              {deviceInfo.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{deviceInfo.subtitle}</p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {deviceInfo.rows.map((row) => (
              <div
                key={row.state}
                className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <p className="text-sm font-semibold text-slate-900 sm:col-span-4 dark:text-slate-100">
                  {row.state}
                </p>
                <p className="text-sm text-slate-700 sm:col-span-4 dark:text-slate-300">{row.behavior}</p>
                <p className="text-xs leading-relaxed text-slate-500 sm:col-span-4 dark:text-slate-400">
                  {row.note}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-emerald-200 bg-emerald-50/60 px-6 py-3.5 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-emerald-100">
            {deviceInfo.summary}
          </div>
        </div>
      </section>

      {/* Section 04: Interactive Concept Matching */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Pekiştirme Etkinliği</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Kavram Eşleştirme (6 İpucu)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {matchAnsweredCount}/{MATCH_ITEMS.length} seçildi · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{matchCorrectCount}</strong>
            </span>
            {matchAnsweredCount > 0 && (
              <button
                type="button"
                onClick={() => setMatchAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {MATCH_ITEMS.map((item, idx) => {
            const picked = matchAnswers[item.id] ?? '';
            const answered = picked !== '';
            const isCorrect = picked === item.correctKey;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{item.clue}</p>
                    {answered && !isCorrect && (
                      <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                        Doğru kavram: <strong>{item.correctKey}</strong>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  <label htmlFor={`match-${item.id}`} className="sr-only">
                    İpucu {idx + 1} için kavram seç
                  </label>
                  <select
                    id={`match-${item.id}`}
                    value={picked}
                    onChange={(e) =>
                      setMatchAnswers((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    className={`h-10 w-full rounded-lg border px-3 text-xs font-medium transition-colors sm:w-56 ${
                      !answered
                        ? 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        : isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100'
                          : 'border-red-300 bg-red-50 text-red-950 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-100'
                    }`}
                  >
                    <option value="">Kavram seç...</option>
                    {MATCH_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {answered &&
                    (isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                        aria-hidden="true"
                      />
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 05: 8-Question Solved Quiz */}
      <section id="elektriklenme-testi" className="mt-14 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">05. Değerlendirme</p>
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
                        cls =
                          'border-emerald-300 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-100';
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
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
                        aria-hidden="true"
                      />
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
          onClick={() => onNavigate({ name: 'sustainable-development' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          6. Ünite: Sürdürülebilir Kalkınma
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({
                name: 'subject-detail',
                slug: 'fen-bilimleri',
                unitId: 'fen-7',
              })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Fen Bilimleri Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'charged-bodies-electroscope' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Elektrik Yüklü Cisimler ve Elektroskop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
