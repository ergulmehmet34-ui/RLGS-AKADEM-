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

interface ElektrikYukluCisimlerPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/elektroskop_cisimler_hero_1797846098663.jpg';

type ChargeState = 'neutral' | 'positive' | 'negative';
type ActionMode = 'approach' | 'touch';
type MagnitudeMode = 'smaller' | 'equal' | 'larger';

interface SimulationResult {
  title: string;
  angleDeg: number;
  initialAngleDeg: number;
  knobSymbol: string;
  leafSymbol: string;
  knobColor: string;
  leafColor: string;
  explanation: string;
  note: string;
  tone: 'emerald' | 'amber' | 'slate';
}

const CHARGE_LABELS: Record<ChargeState, string> = {
  neutral: 'Nötr (0)',
  positive: 'Pozitif (+)',
  negative: 'Negatif (−)',
};

const CHARGE_SYMBOLS: Record<ChargeState, string> = {
  neutral: '0',
  positive: '+',
  negative: '−',
};

function getColorForSign(sign: ChargeState): string {
  if (sign === 'positive') return '#b91c1c';
  if (sign === 'negative') return '#1d4ed8';
  return '#475569';
}

function getOpposite(sign: ChargeState): ChargeState {
  if (sign === 'positive') return 'negative';
  if (sign === 'negative') return 'positive';
  return 'neutral';
}

function simulateElectroscope(
  elec: ChargeState,
  obj: ChargeState,
  action: ActionMode,
  magnitude: MagnitudeMode
): SimulationResult {
  const initialAngleDeg = elec === 'neutral' ? 0 : 22;

  // 1. Neutral electroscope
  if (elec === 'neutral') {
    if (obj === 'neutral') {
      return {
        title: 'Yapraklar Kapalı Kalır (Değişmez)',
        angleDeg: 0,
        initialAngleDeg,
        knobSymbol: '0',
        leafSymbol: '0',
        knobColor: getColorForSign('neutral'),
        leafColor: getColorForSign('neutral'),
        explanation:
          'Hem elektroskop hem de cisim nötr olduğu için yük alışverişi veya kutuplaşma gerçekleşmez.',
        note: 'Nötr bir elektroskobun yaprakları tamamen kapalıdır.',
        tone: 'slate',
      };
    }

    if (action === 'approach') {
      const knobSign = getOpposite(obj);
      return {
        title: 'Kapalı Yapraklar Açılır',
        angleDeg: 25,
        initialAngleDeg,
        knobSymbol: CHARGE_SYMBOLS[knobSign],
        leafSymbol: CHARGE_SYMBOLS[obj],
        knobColor: getColorForSign(knobSign),
        leafColor: getColorForSign(obj),
        explanation:
          obj === 'negative'
            ? 'Negatif cisim topuzdaki elektronları yapraklara iter. Topuz (+), yapraklar (−) yüklenir ve aynı cins yükler birbirini ittiği için yapraklar açılır.'
            : 'Pozitif cisim yapraklardaki bazı elektronları topuza çeker. Topuz (−), yapraklar (+) yüklenir ve yapraklar açılarak kutuplaşma gösterir.',
        note: 'Etki geçicidir: Cisim uzaklaştırıldığında elektronlar geri dağılır ve yapraklar tekrar kapanır.',
        tone: 'emerald',
      };
    }

    return {
      title: 'Kapalı Yapraklar Açılır (Kalıcı)',
      angleDeg: 26,
      initialAngleDeg,
      knobSymbol: CHARGE_SYMBOLS[obj],
      leafSymbol: CHARGE_SYMBOLS[obj],
      knobColor: getColorForSign(obj),
      leafColor: getColorForSign(obj),
      explanation:
        'Dokunma ile elektriklenmede nötr elektroskop, cisimle aynı cins yükü paylaşır. Hem topuz hem de yapraklar aynı cins yükle yüklenir ve yapraklar açılır.',
      note: 'Dokunma sonunda cisim uzaklaştırılsa bile elektroskop yüklü kalmaya devam eder.',
      tone: 'emerald',
    };
  }

  // 2. Charged electroscope + Neutral object
  if (obj === 'neutral') {
    if (action === 'approach') {
      return {
        title: 'Yapraklar Biraz Kapanır',
        angleDeg: 17,
        initialAngleDeg,
        knobSymbol: CHARGE_SYMBOLS[elec],
        leafSymbol: CHARGE_SYMBOLS[elec],
        knobColor: getColorForSign(elec),
        leafColor: getColorForSign(elec),
        explanation:
          'Yüklü elektroskoba yaklaşan nötr iletken cisim kutuplanır; cismin yakın ucundaki zıt yükler yapraklardaki yükün bir kısmını topuza çeker.',
        note: 'Bu nedenle yapraklardaki yük yoğunluğu azalır ve açıklık bir miktar daralır.',
        tone: 'amber',
      };
    }

    return {
      title: 'Yapraklar Biraz Kapanır',
      angleDeg: 13,
      initialAngleDeg,
      knobSymbol: CHARGE_SYMBOLS[elec],
      leafSymbol: CHARGE_SYMBOLS[elec],
      knobColor: getColorForSign(elec),
      leafColor: getColorForSign(elec),
      explanation:
        'Nötr cisim elektroskoba dokundurulduğunda elektroskobun yükünün bir kısmını alır. Elektroskoptaki yük azaldığı için yapraklar biraz kapanır.',
      note: 'Dokunma sonrasında her iki cisim de başlangıçtaki elektroskopla aynı cins yüke sahip olur.',
      tone: 'amber',
    };
  }

  // 3. Charged electroscope + Same sign object
  if (elec === obj) {
    if (action === 'approach') {
      return {
        title: 'Yapraklar Biraz Daha Açılır',
        angleDeg: 35,
        initialAngleDeg,
        knobSymbol: CHARGE_SYMBOLS[elec],
        leafSymbol: CHARGE_SYMBOLS[elec],
        knobColor: getColorForSign(elec),
        leafColor: getColorForSign(elec),
        explanation:
          obj === 'negative'
            ? 'Aynı cins (−) yüklü cisim topuzdaki elektronları yapraklara doğru iter. Yapraklardaki (−) yük artar ve açı büyür.'
            : 'Aynı cins (+) yüklü cisim yapraklardaki serbest elektronların bir kısmını topuza çeker. Yapraklardaki (+) yük yoğunluğu artar ve açı büyür.',
        note: 'Bir elektroskobun yaprakları biraz daha açılıyorsa yaklaştırılan cisim kesinlikle elektroskopla aynı cins yüklüdür.',
        tone: 'emerald',
      };
    }

    // Touch same sign
    if (magnitude === 'larger') {
      return {
        title: 'Yapraklar Biraz Daha Açılır',
        angleDeg: 34,
        initialAngleDeg,
        knobSymbol: CHARGE_SYMBOLS[elec],
        leafSymbol: CHARGE_SYMBOLS[elec],
        knobColor: getColorForSign(elec),
        leafColor: getColorForSign(elec),
        explanation:
          'Dokundurulan cismin yük yoğunluğu elektroskobunkinden fazla olduğu için elektroskoba yük geçer ve yaprakların açıklığı artar.',
        note: 'Dokunma sonucunda hem cismin hem elektroskobun yük cinsi değişmez.',
        tone: 'emerald',
      };
    }
    if (magnitude === 'equal') {
      return {
        title: 'Yaprakların Açıklığı Değişmez',
        angleDeg: initialAngleDeg,
        initialAngleDeg,
        knobSymbol: CHARGE_SYMBOLS[elec],
        leafSymbol: CHARGE_SYMBOLS[elec],
        knobColor: getColorForSign(elec),
        leafColor: getColorForSign(elec),
        explanation:
          'Özdeş kabul edilen cisim ve elektroskobun yük cinsleri ile potansiyelleri eşit olduğundan aralarında net yük alışverişi olmaz.',
        note: 'Sınav sorusunda “değişmez” seçeneği aynı cins ve eşit yük durumunu gösterir.',
        tone: 'slate',
      };
    }
    return {
      title: 'Yapraklar Biraz Kapanır',
      angleDeg: 14,
      initialAngleDeg,
      knobSymbol: CHARGE_SYMBOLS[elec],
      leafSymbol: CHARGE_SYMBOLS[elec],
      knobColor: getColorForSign(elec),
      leafColor: getColorForSign(elec),
      explanation:
        'Aynı cins yüklü cismin yükü elektroskoptan az olduğu için elektroskoptan cisme yük geçişi olur ve yapraklar biraz kapanır.',
      note: 'Yük tamamen bitmediği için yapraklar kapanıp yeniden açılmaz; sadece açısı küçülür.',
      tone: 'amber',
    };
  }

  // 4. Charged electroscope + Opposite sign object
  const newSign = getOpposite(elec);
  if (magnitude === 'smaller') {
    return {
      title: 'Yapraklar Biraz Kapanır',
      angleDeg: 12,
      initialAngleDeg,
      knobSymbol: CHARGE_SYMBOLS[elec],
      leafSymbol: CHARGE_SYMBOLS[elec],
      knobColor: getColorForSign(elec),
      leafColor: getColorForSign(elec),
      explanation:
        action === 'approach'
          ? 'Zıt yüklü cismin etkisi elektroskobun yapraklarındaki yükün tamamını nötrleyemez; yalnızca bir kısmını topuza çeker/iter ve yapraklar biraz kapanır.'
          : 'Zıt yüklü cismin yükü daha az olduğu için elektroskobu tamamen nötrleyemez. Elektroskobun net yükü azalır ve yapraklar biraz kapanır.',
      note: 'Yapraklar hâlâ elektroskobun ilk yük işaretini taşır.',
      tone: 'amber',
    };
  }

  if (magnitude === 'equal') {
    return {
      title: 'Yapraklar Tamamen Kapanır',
      angleDeg: 0,
      initialAngleDeg,
      knobSymbol: action === 'approach' ? CHARGE_SYMBOLS[elec] : '0',
      leafSymbol: '0',
      knobColor: getColorForSign(action === 'approach' ? elec : 'neutral'),
      leafColor: getColorForSign('neutral'),
      explanation:
        action === 'approach'
          ? 'Zıt yüklü cismin etkisiyle yapraklardaki net yük sıfırlanacak kadar denge sağlanır ve yapraklar tamamen kapanır.'
          : 'Eşit büyüklükte ve zıt yüklü cisim dokundurulduğunda toplam yük sıfır olur; elektroskop ve cisim nötrlenir, yapraklar tamamen kapanır.',
      note: 'Yaklaştırmada etki kalkarsa yapraklar yeniden açılır; dokundurmada ise kalıcı olarak kapalı kalır.',
      tone: 'slate',
    };
  }

  return {
    title: 'Yapraklar Önce Kapanır, Sonra Açılır',
    angleDeg: 29,
    initialAngleDeg,
    knobSymbol: CHARGE_SYMBOLS[action === 'approach' ? elec : newSign],
    leafSymbol: CHARGE_SYMBOLS[newSign],
    knobColor: getColorForSign(action === 'approach' ? elec : newSign),
    leafColor: getColorForSign(newSign),
    explanation:
      action === 'approach'
        ? 'Zıt yüklü cismin güçlü etkisiyle yapraklardaki yük önce sıfırlanıp kapanır; ardından fazla elektron hareketi nedeniyle yapraklar zıt cins yükle tekrar açılır.'
        : 'Dokundurulan zıt yüklü cismin yük miktarı fazla olduğu için elektroskop önce nötrlenip kapanır, sonra cismin yük işaretini alarak yeniden açılır.',
    note: 'Sınavların favori sorusu: “Önce kapanıp sonra açılma” yalnızca zıt cins ve daha güçlü yük etkileşiminde görülür.',
    tone: 'emerald',
  };
}

type InfoTab = 'cisimler' | 'yapi' | 'topraklama';

const INFO_TABS: Record<
  InfoTab,
  {
    title: string;
    subtitle: string;
    cards: { meta: string; title: string; text: string }[];
    callout: string;
  }
> = {
  cisimler: {
    title: 'Elektrik Yüklü ve Nötr Cisimler',
    subtitle:
      'Her maddenin yapısında pozitif (+) protonlar ve negatif (−) elektronlar bulunur. Bir cismin yük cinsi bu iki parçacığın sayıca karşılaştırılmasıyla belirlenir.',
    cards: [
      {
        meta: 'Proton > Elektron',
        title: 'Pozitif (+) Yüklü Cisim',
        text: 'Elektron kaybetmiş cisimdir. Pozitif yük fazlalığı vardır; asla proton kazanarak pozitif yüklenmez.',
      },
      {
        meta: 'Elektron > Proton',
        title: 'Negatif (−) Yüklü Cisim',
        text: 'Dışarıdan elektron almış cisimdir. Serbest hareket eden parçacıklar yalnızca elektronlardır.',
      },
      {
        meta: 'Proton = Elektron',
        title: 'Nötr (Yüksüz) Cisim',
        text: 'İçinde hiç yük yok demek değildir; (+) ve (−) yük sayıları birbirine eşittir. Yüklü cisimler tarafından çekilir.',
      },
    ],
    callout:
      'İletken maddeler (bakır, alüminyum, demir, tuzlu su, insan vücudu) yükleri kolayca iletir. Yalıtkan maddeler (cam, plastik, ebonit, kuru tahta, kauçuk) yük geçişine izin vermez.',
  },
  yapi: {
    title: 'Altın Yapraklı Elektroskobun Yapısı',
    subtitle:
      'Elektroskop; bir cismin elektrik yüklü olup olmadığını, yüklüyse hangi cins yükle yüklü olduğunu ve yük miktarını karşılaştırmalı olarak belirlemeye yarayan ölçüm aracıdır.',
    cards: [
      {
        meta: 'Metal Parçalar',
        title: 'İletken Topuz ve Gövde Teli',
        text: 'Cismin yaklaştırıldığı veya dokundurulduğu metal topuz, yük etkisini iletken tel üzerinden doğrudan yapraklara taşır.',
      },
      {
        meta: 'Hareketli Gösterge',
        title: 'İnce Metal (Altın) Yapraklar',
        text: 'İki ince yaprak aynı cins yükle yüklendiğinde birbirini iter ve açılır. Yapraklar arasındaki açı büyüdükçe yük miktarı artar.',
      },
      {
        meta: 'Koruyucu Bölüm',
        title: 'Yalıtkan Tıpa ve Cam Fanus',
        text: 'Yalıtkan tıpa yükün dış gövdeye kaçmasını önler. Cam fanus ise hava akımlarının yaprakları etkilemesini engeller.',
      },
    ],
    callout:
      'Tek başına nötr bir elektroskop, yaklaştırılan cismin (+) mı yoksa (−) mı olduğunu söyleyemez; sadece yüklü olduğunu gösterir. Cins tespiti için elektroskobun başlangıçta yüklü olması gerekir.',
  },
  topraklama: {
    title: 'Topraklama ve Doğadaki Elektriklenme',
    subtitle:
      'Yüklü bir cismin iletken bağlantıyla toprağa bağlanarak nötrlenmesine topraklama denir. Doğa olaylarında da büyük ölçekli elektrik boşalmaları yaşanır.',
    cards: [
      {
        meta: 'Bulut ↔ Yeryüzü',
        title: 'Yıldırım ve Şimşek Farkı',
        text: 'İki bulut arasındaki yük boşalmasına şimşek; yüklü bulut ile yeryüzü arasındaki yük boşalmasına yıldırım denir.',
      },
      {
        meta: 'Elektron Yönü',
        title: 'Topraklama Nasıl Nötrler?',
        text: 'Negatif (−) cisimden toprağa elektron akar. Pozitif (+) cisim ise topraktan elektron alır. Her iki durumda da cisim nötr olur.',
      },
      {
        meta: 'Güvenlik Önlemleri',
        title: 'Günlük Yaşam Uygulamaları',
        text: 'Paratonerler, akaryakıt tankerlerinin topraklama zinciri, ameliyathane zeminleri ve topraklı prizler kıvılcım ile çarpılma riskini önler.',
      },
    ],
    callout:
      'Etki altında topraklama: (+) yüklü çubuk nötr küreye yakınken topraklanırsa topraktan elektron gelir. Önce toprak kesilir, sonra çubuk uzaklaştırılırsa küre kalıcı olarak (−) yüklenir.',
  },
};

const SCENARIO_OPTIONS = [
  'Kapalı yapraklar açılır',
  'Biraz daha açılır',
  'Biraz kapanır',
  'Tamamen kapanır',
  'Önce kapanır sonra açılır',
  'Kapalı kalır (Değişmez)',
];

const SCENARIO_ITEMS = [
  {
    id: 's1',
    clue: 'Nötr elektroskobun topuzuna negatif (−) yüklü ebonit çubuk yaklaştırılıyor.',
    answer: 'Kapalı yapraklar açılır',
  },
  {
    id: 's2',
    clue: 'Pozitif (+) yüklü elektroskobun topuzuna pozitif (+) yüklü cam çubuk yaklaştırılıyor.',
    answer: 'Biraz daha açılır',
  },
  {
    id: 's3',
    clue: 'Negatif (−) yüklü elektroskobun topuzuna nötr bir metal küre dokunduruluyor.',
    answer: 'Biraz kapanır',
  },
  {
    id: 's4',
    clue: 'Yüklü bir elektroskobun topuzuna eşit büyüklükte ve zıt cins yüklü bir cisim dokunduruluyor.',
    answer: 'Tamamen kapanır',
  },
  {
    id: 's5',
    clue: 'Pozitif (+) yüklü elektroskoba, yükü daha fazla olan negatif (−) yüklü bir cisim dokunduruluyor.',
    answer: 'Önce kapanır sonra açılır',
  },
  {
    id: 's6',
    clue: 'Nötr elektroskobun topuzuna nötr bir plastik tarak yaklaştırılıyor.',
    answer: 'Kapalı kalır (Değişmez)',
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
    id: 'eyc-q1',
    stem: 'Nötr bir elektroskobun topuzuna yüklü bir cisim yaklaştırıldığında yaprakların açılmasının temel nedeni nedir?',
    options: [
      'Yaprakların zıt cins yükle yüklenerek birbirini çekmesi',
      'Yaprakların aynı cins yükle yüklenerek birbirini itmesi',
      'Topuz ile yapraklar arasında cam fanusun ısınması',
      'Protonların topuzdan yapraklara hızlıca akması',
    ],
    correctIndex: 1,
    explanation:
      'Yüklü cismin etkisiyle yapraklarda aynı cins yükler birikir; aynı cins yükler birbirini ittiği için yapraklar açılır.',
  },
  {
    id: 'eyc-q2',
    stem: 'Negatif (−) yüklü bir elektroskobun yük cinsini değiştirmeden yapraklarının biraz daha açılması için aşağıdakilerden hangisi yapılmalıdır?',
    options: [
      'Topuza pozitif (+) yüklü bir cisim yaklaştırmak',
      'Topuza nötr bir iletken küre dokundurmak',
      'Topuza negatif (−) yüklü bir cisim yaklaştırmak',
      'Elektroskobu topraklamak',
    ],
    correctIndex: 2,
    explanation:
      'Aynı cins (−) yüklü cisim yaklaştırıldığında topuzdaki bazı elektronlar yapraklara itilir; yapraklardaki yük artar ve açıklık büyür.',
  },
  {
    id: 'eyc-q3',
    stem: 'Yüklü bir elektroskobun topuzuna iletken bir K cismi dokundurulduğunda yapraklar önce tamamen kapanıyor, ardından yeniden açılıyor. Buna göre K cismi için hangisi kesinlikle doğrudur?',
    options: [
      'K cismi nötrdür.',
      'K cismi elektroskopla aynı cins yüklüdür.',
      'K cismi elektroskoba göre zıt yüklü ve daha fazla yük miktarına sahiptir.',
      'K cismi yalıtkandır.',
    ],
    correctIndex: 2,
    explanation:
      'Önce kapanıp sonra açılma, yalnızca zıt cins ve elektroskoptan daha fazla yüke sahip bir cismin etkileşiminde gerçekleşir.',
  },
  {
    id: 'eyc-q4',
    stem: 'Elektroskobun yapraklarının dış ortamdaki hava akımlarından etkilenmesini engelleyen parça aşağıdakilerden hangisidir?',
    options: ['Metal topuz', 'İletken gövde teli', 'Cam fanus', 'Topraklama kablosu'],
    correctIndex: 2,
    explanation:
      'Cam fanus, ince ve hafif metal yaprakları rüzgâr ve hava akımlarından koruyarak güvenilir gözlem yapılmasını sağlar.',
  },
  {
    id: 'eyc-q5',
    stem: 'Yalnızca nötr bir elektroskoba K cismi dokunduruluyor ve yaprakların açıldığı gözleniyor. Bu deneyden kesin olarak hangi sonuç çıkarılabilir?',
    options: [
      'K cismi pozitif (+) yüklüdür.',
      'K cismi negatif (−) yüklüdür.',
      'K cismi elektrikle yüklüdür.',
      'K cismi yalıtkandır.',
    ],
    correctIndex: 2,
    explanation:
      'Nötr elektroskobun yaprakları hem (+) hem (−) yüklü cisimle açılır; dolayısıyla sadece cismin yüklü olduğu kesin olarak söylenebilir.',
  },
  {
    id: 'eyc-q6',
    stem: 'Nötr ve iletken bir kürenin yanına negatif (−) yüklü bir çubuk yaklaştırılıp küre bir süreliğine topraklanıyor. Önce toprak bağlantısı kesilip sonra çubuk uzaklaştırılırsa kürenin son yükü ne olur?',
    options: ['Pozitif (+)', 'Negatif (−)', 'Nötr (0)', 'Yarım (+) yarım (−)'],
    correctIndex: 0,
    explanation:
      'Negatif çubuğun ittiği elektronlar toprak hattı üzerinden toprağa akar. Önce toprak kesilip sonra çubuk çekilince küre elektron kaybettiği için pozitif (+) kalır.',
  },
  {
    id: 'eyc-q7',
    stem: 'Yüklü bulut ile yeryüzü arasında gerçekleşen büyük elektrik yükü boşalması olayına ne ad verilir?',
    options: ['Şimşek', 'Yıldırım', 'Topraklama', 'Kutuplaşma'],
    correctIndex: 1,
    explanation:
      'İki bulut arasındaki boşalmaya şimşek, bulut ile yeryüzü arasındaki boşalmaya yıldırım denir.',
  },
  {
    id: 'eyc-q8',
    stem: 'Aşağıdaki maddelerden hangisi elektrik yüklerini üzerinden kolayca ileterek yük dağılımı yapar?',
    options: ['Kuru cam', 'Ebonit çubuk', 'Plastik tarak', 'Bakır tel'],
    correctIndex: 3,
    explanation:
      'Bakır tel iyi bir iletkendir ve serbest elektronların hareketine izin verir; cam, ebonit ve plastik ise yalıtkandır.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'];

export default function ElektrikYukluCisimlerPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ElektrikYukluCisimlerPageProps) {
  const [heroError, setHeroError] = useState(false);

  // Interactive Electroscope Lab State
  const [elecCharge, setElecCharge] = useState<ChargeState>('negative');
  const [objCharge, setObjCharge] = useState<ChargeState>('negative');
  const [actionMode, setActionMode] = useState<ActionMode>('approach');
  const [magnitude, setMagnitude] = useState<MagnitudeMode>('larger');

  // 3-Tab Concept Guide
  const [infoTab, setInfoTab] = useState<InfoTab>('cisimler');

  // Scenario Matching
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<string, string>>({});

  // Quiz
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('fen-7');

  const showMagnitudeControl =
    elecCharge !== 'neutral' &&
    objCharge !== 'neutral' &&
    (elecCharge !== objCharge || actionMode === 'touch');

  const sim = simulateElectroscope(elecCharge, objCharge, actionMode, magnitude);
  const infoContent = INFO_TABS[infoTab];

  const scenarioAnswered = Object.keys(scenarioAnswers).length;
  const scenarioCorrect = SCENARIO_ITEMS.filter(
    (s) => scenarioAnswers[s.id] === s.answer
  ).length;

  const quizAnswered = Object.keys(quizAnswers).length;
  const quizCorrect = TOPIC_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  // Compute SVG leaf endpoints from pivot (160, 128)
  const leafLength = 54;
  const rad = (sim.angleDeg * Math.PI) / 180;
  const leftLeafX = 160 - Math.sin(rad) * leafLength;
  const leftLeafY = 128 + Math.cos(rad) * leafLength;
  const rightLeafX = 160 + Math.sin(rad) * leafLength;
  const rightLeafY = 128 + Math.cos(rad) * leafLength;

  // Rod position: closer/touching knob at (160, 56)
  const rodX = actionMode === 'touch' ? 182 : 212;
  const rodY = actionMode === 'touch' ? 56 : 44;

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
          Elektrik Yüklü Cisimler ve Elektroskop
        </span>
      </nav>

      {/* Hero Split Header */}
      <header className="grid grid-cols-1 items-center gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 dark:border-slate-800">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="text-[#047857]">Fen Bilimleri · 7. Ünite · 2. Konu</span>
            <span className="text-slate-300" aria-hidden="true">
              •
            </span>
            <span className="tabular-nums">Tahmini 35 dk</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12] dark:text-slate-100">
            Elektrik Yüklü Cisimler ve Elektroskop
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Pozitif, negatif ve nötr cisimlerin davranışlarını; altın yapraklı
            elektroskobun çalışma ilkesini, yaklaştırma ve dokundurma senaryolarında
            yaprak hareketlerini ve topraklamayı etkileşimli deneyle öğren.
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
              href="#elektroskop-testi"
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
                alt="Altın yapraklı elektroskop, topraklama bağlantısı ve asılı mürver özü küreleri illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-500 dark:text-slate-400">
                <Zap className="h-10 w-10 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Elektroskop Deney Düzeneği
                </p>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Section 01: Interactive Electroscope Lab */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#047857]">01. Etkileşim Laboratuvarı</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Elektroskop Yaprak Hareketi Simülasyonu
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Elektroskobun başlangıç yükünü, cismin yükünü ve işlem türünü seçerek
            yaprakların nasıl hareket ettiğini ve yük dağılımını anında gözlemle.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Elektroskop Başlangıç Yükü
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['neutral', 'positive', 'negative'] as ChargeState[]).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setElecCharge(state)}
                    className={`rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                      elecCharge === state
                        ? state === 'positive'
                          ? 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                          : state === 'negative'
                            ? 'border-blue-300 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                            : 'border-slate-400 bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {CHARGE_LABELS[state]}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Cisim Yükü</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['neutral', 'positive', 'negative'] as ChargeState[]).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setObjCharge(state)}
                    className={`rounded-lg border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                      objCharge === state
                        ? state === 'positive'
                          ? 'border-red-300 bg-red-50 text-red-800 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-300'
                          : state === 'negative'
                            ? 'border-blue-300 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                            : 'border-slate-400 bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {CHARGE_LABELS[state]}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">İşlem Türü</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setActionMode('approach')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    actionMode === 'approach'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Yaklaştırma (Etki)
                </button>
                <button
                  type="button"
                  onClick={() => setActionMode('touch')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    actionMode === 'touch'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Dokundurma
                </button>
              </div>
            </div>

            {showMagnitudeControl && (
              <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Cismin Yük Büyüklüğü (Elektroskoba Göre)
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'smaller', label: 'Daha Az' },
                      { id: 'equal', label: 'Eşit' },
                      { id: 'larger', label: 'Daha Fazla' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMagnitude(m.id)}
                      className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                        magnitude === m.id
                          ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Live SVG Electroscope Visualizer */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-5 dark:border-slate-800 dark:bg-slate-800/60">
              <svg
                viewBox="0 0 360 220"
                className="w-full max-w-[360px]"
                role="img"
                aria-label={`Elektroskop (${CHARGE_LABELS[elecCharge]}) ve cisim (${CHARGE_LABELS[objCharge]}): ${sim.title}`}
              >
                {/* Base pedestal */}
                <rect x="108" y="198" width="104" height="10" rx="3" fill="#475569" />
                <rect x="130" y="190" width="60" height="8" rx="2" fill="#64748b" />

                {/* Glass dome */}
                <circle
                  cx="160"
                  cy="134"
                  r="58"
                  fill="#ffffff"
                  fillOpacity="0.92"
                  stroke="#047857"
                  strokeWidth="3"
                />

                {/* Insulating stopper */}
                <rect x="148" y="68" width="24" height="12" rx="2" fill="#b45309" />

                {/* Conducting stem */}
                <line x1="160" y1="62" x2="160" y2="128" stroke="#ca8a04" strokeWidth="4" />

                {/* Knob */}
                <circle
                  cx="160"
                  cy="56"
                  r="22"
                  fill="#fef3c7"
                  stroke="#b45309"
                  strokeWidth="2.5"
                />
                <text
                  x="160"
                  y="62"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="700"
                  fill={sim.knobColor}
                >
                  {sim.knobSymbol}
                </text>

                {/* Pivot ring */}
                <circle cx="160" cy="128" r="4" fill="#a16207" />

                {/* Gold leaves */}
                <line
                  x1="160"
                  y1="128"
                  x2={leftLeafX}
                  y2={leftLeafY}
                  stroke="#ca8a04"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <line
                  x1="160"
                  y1="128"
                  x2={rightLeafX}
                  y2={rightLeafY}
                  stroke="#ca8a04"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Leaf charge markers */}
                <text
                  x={leftLeafX - 10}
                  y={leftLeafY + 4}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={sim.leafColor}
                >
                  {sim.leafSymbol}
                </text>
                <text
                  x={rightLeafX + 10}
                  y={rightLeafY + 4}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={sim.leafColor}
                >
                  {sim.leafSymbol}
                </text>

                {/* Approaching / Touching Rod */}
                <rect
                  x={rodX}
                  y={rodY - 12}
                  width="92"
                  height="24"
                  rx="12"
                  fill={
                    objCharge === 'positive'
                      ? '#fee2e2'
                      : objCharge === 'negative'
                        ? '#dbeafe'
                        : '#e2e8f0'
                  }
                  stroke={getColorForSign(objCharge)}
                  strokeWidth="2.5"
                />
                <text
                  x={rodX + 46}
                  y={rodY + 5}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="700"
                  fill={getColorForSign(objCharge)}
                >
                  Cisim ({CHARGE_SYMBOLS[objCharge]})
                </text>

                {/* Labels */}
                <text x="80" y="60" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">
                  Topuz
                </text>
                <line x1="98" y1="57" x2="134" y2="57" stroke="#cbd5e1" strokeWidth="1" />
                <text x="72" y="150" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">
                  Yapraklar
                </text>
                <text
                  x="275"
                  y="196"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#475569"
                >
                  Açıklık: {sim.angleDeg}° (İlk: {sim.initialAngleDeg}°)
                </text>
              </svg>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={`font-display text-lg font-bold ${
                    sim.tone === 'emerald'
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : sim.tone === 'amber'
                        ? 'text-amber-800 dark:text-amber-300'
                        : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {sim.title}
                </p>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {actionMode === 'approach' ? 'Yaklaştırma' : 'Dokundurma'}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {sim.explanation}
              </p>
              <p className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/70 dark:text-emerald-100">
                <strong>Sınav İpucu:</strong> {sim.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: 3-Tab Concept Summary */}
      <section className="mt-14">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">02. Konu Özeti</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Yüklü Cisimler, Elektroskop ve Topraklama
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Konu alt başlıkları"
            className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-800/70"
          >
            {(
              [
                { id: 'cisimler', label: 'Yüklü Cisimler' },
                { id: 'yapi', label: 'Elektroskop Yapısı' },
                { id: 'topraklama', label: 'Topraklama' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={infoTab === tab.id}
                onClick={() => setInfoTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  infoTab === tab.id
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
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {infoTab === 'topraklama' && (
              <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            )}
            {infoContent.title}
          </h3>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {infoContent.subtitle}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {infoContent.cards.map((card) => (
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
            {infoContent.callout}
          </div>
        </div>
      </section>

      {/* Section 03: Scenario Matching */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">03. Pekiştirme Etkinliği</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Yaprak Hareketi Senaryo Eşleştirme (6 Durum)
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {scenarioAnswered}/{SCENARIO_ITEMS.length} seçildi · Doğru:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">{scenarioCorrect}</strong>
            </span>
            {scenarioAnswered > 0 && (
              <button
                type="button"
                onClick={() => setScenarioAnswers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Sıfırla
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {SCENARIO_ITEMS.map((item, idx) => {
            const picked = scenarioAnswers[item.id] ?? '';
            const answered = picked !== '';
            const isCorrect = picked === item.answer;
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
                        Doğru sonuç: <strong>{item.answer}</strong>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  <label htmlFor={`scenario-${item.id}`} className="sr-only">
                    Durum {idx + 1} için yaprak hareketini seç
                  </label>
                  <select
                    id={`scenario-${item.id}`}
                    value={picked}
                    onChange={(e) =>
                      setScenarioAnswers((prev) => ({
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
                    <option value="">Sonuç seç...</option>
                    {SCENARIO_OPTIONS.map((opt) => (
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

      {/* Section 04: 8-Question Solved Mini Quiz */}
      <section id="elektroskop-testi" className="mt-14 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#047857]">04. Değerlendirme</p>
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
          onClick={() => onNavigate({ name: 'electric-charges' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Elektrik Yükleri ve Elektriklenme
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
            onClick={() => onNavigate({ name: 'electric-energy-conversion' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Elektrik Enerjisinin Dönüşümü
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
