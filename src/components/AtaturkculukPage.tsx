import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Landmark,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface AtaturkculukPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/ataturkculuk_hero_1797842480527.jpg';

type PrincipleKey =
  | 'cumhuriyetcilik'
  | 'milliyetcilik'
  | 'halkcilik'
  | 'devletcilik'
  | 'laiklik'
  | 'inkilapcilik';

interface PrincipleInfo {
  label: string;
  tagline: string;
  definition: string;
  keywords: string[];
  reforms: string[];
  tip: string;
}

const PRINCIPLES: Record<PrincipleKey, PrincipleInfo> = {
  cumhuriyetcilik: {
    label: 'Cumhuriyetçilik',
    tagline: 'Egemenlik kayıtsız şartsız milletindir.',
    definition:
      'Devlet yönetiminde millî egemenliği, demokrasiyi, seçme-seçilme hakkını ve hukukun üstünlüğünü esas alan temel Atatürk ilkesidir.',
    keywords: ['Millî egemenlik', 'Demokrasi', 'Seçim ve oy', 'Meclis', 'Çok partili hayat'],
    reforms: [
      'TBMM’nin açılması (23 Nisan 1920)',
      'Saltanatın kaldırılması (1 Kasım 1922)',
      'Cumhuriyetin ilanı (29 Ekim 1923)',
      'Halifeliğin kaldırılması (3 Mart 1924)',
      'Kadınlara siyasi hakların verilmesi (1930–1934)',
      '1921 ve 1924 anayasalarının kabulü',
    ],
    tip: 'Soruda “ulus iradesi, meclis, seçim, anayasa, yönetim biçimi” vurgulanıyorsa doğrudan Cumhuriyetçilik ilkesi aranmalıdır.',
  },
  milliyetcilik: {
    label: 'Milliyetçilik',
    tagline: 'Ortak tarih, dil ve kültür bilinciyle tam bağımsızlık.',
    definition:
      'Irkçılığı reddeden, aynı vatanı paylaşan ve kendini Türk hisseden herkesi kucaklayan, millî birlik ve bağımsızlığı esas alan ilkedir.',
    keywords: ['Millî birlik', 'Bağımsızlık', 'Dil ve tarih bilinci', 'Kültürel değerler', 'Ortak amaç'],
    reforms: [
      'İstiklal Marşı’nın kabulü ve Misak-ı Millî',
      'Kabotaj Kanunu (1926 — denizlerde millî haklar)',
      'Türk Tarih Kurumu (1931) ve Türk Dil Kurumu (1932)',
      'Yeni Türk Harflerinin kabulü (1928)',
      'İzmir İktisat Kongresi ve millî ekonomi hedefi',
    ],
    tip: '“Millî, yerli, bağımsızlık, Türk dili, Türk tarihi” ifadeleri genellikle Milliyetçilik ilkesiyle eşleşir.',
  },
  halkcilik: {
    label: 'Halkçılık',
    tagline: 'Ayrıcalıksız, eşit ve dayanışma içinde bir toplum.',
    definition:
      'Tüm vatandaşların kanun önünde eşit olmasını, sınıf ve zümre ayrıcalıklarının kaldırılmasını ve sosyal devlet anlayışını savunan ilkedir.',
    keywords: ['Eşitlik', 'Sosyal devlet', 'Ayrıcalıkların kalkması', 'Halk yararı', 'Adalet'],
    reforms: [
      'Aşar vergisinin kaldırılması (1925 — çiftçinin rahatlaması)',
      'Türk Medeni Kanunu (1926 — kadın-erkek toplumsal eşitliği)',
      'Soyadı Kanunu ve unvanların kaldırılması (1934)',
      'Kılık-kıyafet düzenlemesi ve Millet Mektepleri',
      'Halkevlerinin açılması ve ücretsiz eğitim-sağlık hizmetleri',
    ],
    tip: 'Cumhuriyetçilik ve Milliyetçilik ilkelerinin doğal sonucu olarak kabul edilir; anahtar kelimesi “eşitlik”tir.',
  },
  devletcilik: {
    label: 'Devletçilik',
    tagline: 'Özel sektörün yetersiz kaldığı alanda devlet yatırımı.',
    definition:
      'Özellikle 1929 Dünya Ekonomik Bunalımı sonrasında, büyük sanayi ve altyapı yatırımlarının devlet eliyle planlı olarak yürütülmesini öngören ekonomi ilkesidir.',
    keywords: ['Ekonomi', 'Sanayileşme', 'Kalkınma planı', 'Devlet yatırımı', 'Altyapı'],
    reforms: [
      'I. Beş Yıllık Sanayi Planı (1934)',
      'Sümerbank, Etibank ve Maden Tetkik Arama (MTA)',
      'Demir yollarının ve fabrikaların kurulması',
      'Teşvik-i Sanayi Kanunu (özel girişimi destekleme çabası)',
    ],
    tip: 'Özel mülkiyeti yasaklamaz; aksine halkın refahı için devletle özel sektörün iş birliğini esas alır.',
  },
  laiklik: {
    label: 'Laiklik',
    tagline: 'Akıl, bilim ve inanç özgürlüğü güvencesi.',
    definition:
      'Din ve devlet işlerinin birbirinden ayrılmasını, devlet düzeninin akıl ve bilime dayandırılmasını ve herkesin din-vicdan özgürlüğünün korunmasını sağlar.',
    keywords: ['Akıl ve bilim', 'Din-vicdan özgürlüğü', 'Çağdaş hukuk', 'Hukuk birliği', 'İnanç saygısı'],
    reforms: [
      'Saltanatın (1922) ve Halifeliğin (1924) kaldırılması',
      'Şeriye ve Evkaf Vekâleti’nin kaldırılması (1924)',
      'Tevhid-i Tedrisat Kanunu (1924 — eğitimde birlik)',
      'Tekke, zaviye ve türbelerin kapatılması (1925)',
      'Türk Medeni Kanunu (1926 — laik aile hukuku)',
      'Anayasadan “devletin dini İslam’dır” hükmünün çıkarılması (1928)',
    ],
    tip: 'Soruda “akıl, bilim, çağdaş hukuk, inanç özgürlüğü, din işlerinin ayrılması” varsa yanıt Laikliktir.',
  },
  inkilapcilik: {
    label: 'İnkılapçılık',
    tagline: 'Çağın gereklerine göre sürekli yenilenme.',
    definition:
      'Türk toplumunu çağdaş uygarlık düzeyinin üstüne çıkarmak için eskiyen kurumları kaldırıp yerlerine modern kurumlar kurmayı ve sürekli gelişmeyi ifade eder.',
    keywords: ['Yenilik', 'Çağdaşlaşma', 'Dinamizm', 'Sürekli gelişim', 'Modernleşme'],
    reforms: [
      'Harf İnkılabı (1928)',
      'Takvim, saat, hafta tatili ve ölçü birimlerinde değişiklik (1925–1931)',
      'Kılık-Kıyafet Kanunu',
      'Yapılan tüm inkılapların durağan değil dinamik kalması',
    ],
    tip: 'Atatürk ilkeleri arasında en dinamik olanıdır; “çağdaşlaşma, yenilik, Batı’yla uyum” anahtar ifadeleridir.',
  },
};

type ReformDomain = 'siyasi' | 'hukuk' | 'egitim' | 'toplumsal' | 'ekonomi';

const REFORMS_BY_DOMAIN: Record<
  ReformDomain,
  {
    label: string;
    desc: string;
    items: { year: string; title: string; principle: string; impact: string }[];
  }
> = {
  siyasi: {
    label: 'Siyasi Alan',
    desc: 'Millî egemenliği kurumsallaştıran ve yönetim biçimini belirleyen temel adımlar.',
    items: [
      {
        year: '1922',
        title: 'Saltanatın Kaldırılması',
        principle: 'Cumhuriyetçilik · Laiklik',
        impact: 'Devletteki ikili yönetim sona erdi; Osmanlı Devleti resmen tarihe karıştı.',
      },
      {
        year: '1923',
        title: 'Ankara’nın Başkent İlanı',
        principle: 'Milliyetçilik · Cumhuriyetçilik',
        impact: 'Millî Mücadele’nin merkezi olan Ankara yeni devletin siyasi kalbi oldu.',
      },
      {
        year: '1923',
        title: 'Cumhuriyetin İlanı',
        principle: 'Cumhuriyetçilik',
        impact: 'Devlet rejimi ve başkanı belirlendi; kabine sistemine geçildi.',
      },
      {
        year: '1924',
        title: 'Halifeliğin Kaldırılması',
        principle: 'Laiklik · Cumhuriyetçilik',
        impact: 'İnkılapların önündeki en büyük engel kalktı; çağdaşlaşma hızlandı.',
      },
    ],
  },
  hukuk: {
    label: 'Hukuk Alanı',
    desc: 'Hukuk birliğini sağlayan, kadın-erkek eşitliğini ve laik adalet düzenini kuran düzenlemeler.',
    items: [
      {
        year: '1924',
        title: '1924 Anayasası',
        principle: 'Cumhuriyetçilik',
        impact: 'Uzun yıllar yürürlükte kalan temel anayasa; güçler ayrılığına doğru adım atıldı.',
      },
      {
        year: '1926',
        title: 'Türk Medeni Kanunu',
        principle: 'Laiklik · Halkçılık',
        impact: 'Resmî nikâh, tek eşlilik, mirasta ve boşanmada eşitlik ile kadınlara meslek seçme özgürlüğü getirildi. (Siyasi haklar bu kanunda yoktur!)',
      },
      {
        year: '1930–1934',
        title: 'Kadınlara Siyasi Haklar',
        principle: 'Cumhuriyetçilik · Halkçılık',
        impact: 'Sırasıyla Belediye (1930), Muhtarlık (1933) ve Milletvekilliği (1934) seçme-seçilme hakları tanındı (“BMW” kodlaması).',
      },
    ],
  },
  egitim: {
    label: 'Eğitim ve Kültür',
    desc: 'Eğitimde birliği, akılcılığı ve okuryazarlık seferberliğini başlatan yenilikler.',
    items: [
      {
        year: '1924',
        title: 'Tevhid-i Tedrisat Kanunu',
        principle: 'Laiklik · Milliyetçilik',
        impact: 'Tüm okullar Millî Eğitim Bakanlığı’na bağlandı; eğitim-öğretim birleştirildi.',
      },
      {
        year: '1928',
        title: 'Harf İnkılabı ve Millet Mektepleri',
        principle: 'İnkılapçılık · Halkçılık',
        impact: 'Okuma yazma öğrenimini kolaylaştıran yeni Türk harfleri kabul edildi; halka okuma yazma öğretildi.',
      },
      {
        year: '1931–1932',
        title: 'Türk Tarih ve Türk Dil Kurumları',
        principle: 'Milliyetçilik',
        impact: 'Millî tarih bilinci güçlendirildi; Türkçenin yabancı kelimelerden arındırılarak geliştirilmesi hedeflendi.',
      },
      {
        year: '1933',
        title: 'Üniversite Reformu',
        principle: 'İnkılapçılık · Laiklik',
        impact: 'Darülfünun yerine çağdaş bilimsel ölçütlere dayalı İstanbul Üniversitesi kuruldu.',
      },
    ],
  },
  toplumsal: {
    label: 'Toplumsal Alan',
    desc: 'Günlük yaşamı çağdaşlaştıran ve ayrıcalıkları ortadan kaldıran inkılaplar.',
    items: [
      {
        year: '1925',
        title: 'Şapka Kanunu ve Tekke-Zaviyeler',
        principle: 'Laiklik · İnkılapçılık',
        impact: 'Toplumsal görünümde çağdaşlaşma ve dinî unvanların ayrıcalık olarak kullanımının önlenmesi sağlandı.',
      },
      {
        year: '1925–1931',
        title: 'Takvim, Saat ve Ölçülerde Değişiklik',
        principle: 'İnkılapçılık',
        impact: 'Miladi takvim, uluslararası saat, metre ve kilogram kabul edilerek uluslararası ticari ilişkiler kolaylaştı.',
      },
      {
        year: '1934',
        title: 'Soyadı Kanunu',
        principle: 'Halkçılık · Milliyetçilik',
        impact: 'Resmî işlerde karışıklık önlendi; ağa, paşa, bey gibi ayrıcalık belirten unvanlar kaldırıldı. TBMM, Mustafa Kemal’e “Atatürk” soyadını verdi.',
      },
    ],
  },
  ekonomi: {
    label: 'Ekonomi Alanı',
    desc: 'Tam bağımsızlığın temeli olan millî ve üretken ekonomiyi kurma hamleleri.',
    items: [
      {
        year: '1923',
        title: 'İzmir İktisat Kongresi',
        principle: 'Milliyetçilik',
        impact: 'Misak-ı İktisadi kararlarıyla yerli üretim ve ekonomik bağımsızlık ilkesi benimsendi.',
      },
      {
        year: '1925',
        title: 'Aşar Vergisinin Kaldırılması',
        principle: 'Halkçılık',
        impact: 'Çiftçi üzerindeki ağır ürün vergisi kaldırılarak tarımsal üretim desteklendi.',
      },
      {
        year: '1926',
        title: 'Kabotaj Kanunu',
        principle: 'Milliyetçilik',
        impact: 'Türk karasularında yolcu ve yük taşıma hakkı yalnızca Türk denizcilerine verildi.',
      },
      {
        year: '1934',
        title: 'I. Beş Yıllık Sanayi Planı',
        principle: 'Devletçilik',
        impact: 'Dokuma, cam, kâğıt ve demir-çelik gibi temel fabrikalar devlet öncülüğünde planlanıp kuruldu.',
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
    id: 'at-d1',
    clue: 'Türk karasularında deniz taşımacılığı hakkının Türk vatandaşlarına verilmesi (Kabotaj Kanunu) hangi ilkeyle ilgilidir?',
    options: ['Milliyetçilik', 'Laiklik', 'Devletçilik'],
    correctIndex: 0,
    explanation: 'Kabotaj Kanunu millî denizlerde ekonomik bağımsızlığı sağladığı için doğrudan Milliyetçilik ilkesidir.',
  },
  {
    id: 'at-d2',
    clue: 'Soyadı Kanunu ile ayrıcalık belirten unvanların kaldırılması öncelikle hangi ilkeyi yansıtır?',
    options: ['Devletçilik', 'Halkçılık', 'Cumhuriyetçilik'],
    correctIndex: 1,
    explanation: 'Sınıf ve unvan ayrıcalıklarını kaldırıp toplumsal eşitliği sağlaması Halkçılık ilkesidir.',
  },
  {
    id: 'at-d3',
    clue: '1934’te I. Beş Yıllık Sanayi Planı’nın hazırlanıp Sümerbank fabrikalarının kurulması hangi ilkenin uygulamasıdır?',
    options: ['Laiklik', 'Milliyetçilik', 'Devletçilik'],
    correctIndex: 2,
    explanation: 'Büyük sanayi yatırımlarının planlı biçimde devlet tarafından yapılması Devletçilik ilkesidir.',
  },
  {
    id: 'at-d4',
    clue: 'Tüm eğitim kurumlarının Millî Eğitim Bakanlığı’na bağlandığı Tevhid-i Tedrisat Kanunu hangi yılda kabul edildi?',
    options: ['1924', '1928', '1934'],
    correctIndex: 0,
    explanation: 'Tevhid-i Tedrisat Kanunu 3 Mart 1924’te Halifeliğin kaldırıldığı gün kabul edilmiştir.',
  },
  {
    id: 'at-d5',
    clue: 'Türk Medeni Kanunu’nda kadınlara aşağıdaki haklardan hangisi TANINMAMIŞTIR?',
    options: ['Mirasta eşit pay', 'Milletvekili seçilme', 'Meslek seçme özgürlüğü'],
    correctIndex: 1,
    explanation: 'Türk Medeni Kanunu toplumsal ve ekonomik eşitlik sağladı; siyasi haklar (1930–1934) ayrıca verildi.',
  },
  {
    id: 'at-d6',
    clue: 'Ölçü ve tartı birimlerinde metre ve kilogramın kabulü uluslararası ticareti kolaylaştırdı. Bu yenilik en çok hangi ilkeyle ilişkilidir?',
    options: ['İnkılapçılık', 'Cumhuriyetçilik', 'Devletçilik'],
    correctIndex: 0,
    explanation: 'Çağdaş ve uluslararası standartlara uyum sağlamak İnkılapçılık ilkesiyle doğrudan örtüşür.',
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
    id: 'at-q1',
    stem: 'Saltanatın kaldırılması (1922) ve Cumhuriyetin ilanı (1923) aşağıdakilerden hangisini doğrudan gerçekleştirmiştir?',
    options: [
      'Ağır sanayi hamlesinin tamamlanmasını',
      'Egemenliğin kişi veya aileden alınıp millete verilmesini',
      'Uluslararası ölçü birimlerinin kabulünü',
      'Dil çalışmalarının başlatılmasını',
    ],
    correctIndex: 1,
    explanation:
      'Saltanatın kaldırılması ve Cumhuriyetin ilanı millî egemenlik (Cumhuriyetçilik) anlayışının temel adımlarıdır.',
  },
  {
    id: 'at-q2',
    stem: 'Aşağıdaki inkılaplardan hangisi doğrudan eğitim-öğretim birliğini sağlamaya yöneliktir?',
    options: [
      'Kabotaj Kanunu',
      'Soyadı Kanunu',
      'Tevhid-i Tedrisat Kanunu',
      'Aşar vergisinin kaldırılması',
    ],
    correctIndex: 2,
    explanation:
      'Tevhid-i Tedrisat Kanunu (1924) medrese ve okul ikiliğini kaldırarak tüm okulları tek çatı altında topladı.',
  },
  {
    id: 'at-q3',
    stem: 'Türk Medeni Kanunu (1926) ile resmî nikâh zorunlu hâle getirilmiş, kadınlara mirasta eşitlik ve meslek seçme hakkı tanınmıştır. Bu durum kadınların aşağıdaki alanlardan hangisinde eşitlik kazanmadığını gösterir?',
    options: ['Siyasi', 'Hukuki', 'Toplumsal', 'Ekonomik'],
    correctIndex: 0,
    explanation:
      'Sınavların klasik sorusudur: Medeni Kanun’da siyasi haklar yoktur; kadınlara seçme-seçilme hakkı 1930–1934 yıllarında verildi.',
  },
  {
    id: 'at-q4',
    stem: '1929 Dünya Ekonomik Bunalımı sonrasında özel sektörün yeterli sermaye birikimine sahip olmaması hangi Atatürk ilkesinin uygulanmasını zorunlu kılmıştır?',
    options: ['Laiklik', 'Devletçilik', 'Cumhuriyetçilik', 'İnkılapçılık'],
    correctIndex: 1,
    explanation:
      'Ekonomik kriz ve sermaye yetersizliği nedeniyle devlet eliyle planlı kalkınmayı öngören Devletçilik ilkesi uygulandı.',
  },
  {
    id: 'at-q5',
    stem: '“Türkiye Cumhuriyeti halkını ayrı ayrı sınıflardan oluşmuş değil, iş bölümü yapmış bir toplum olarak kabul ederiz.” Bu söz en doğrudan hangi Atatürk ilkesini vurgular?',
    options: ['Halkçılık', 'Devletçilik', 'Laiklik', 'İnkılapçılık'],
    correctIndex: 0,
    explanation:
      'Sınıf ve ayrıcalıkların reddedilmesi, eşitlik ve dayanışma vurgusu Halkçılık ilkesinin temelidir.',
  },
  {
    id: 'at-q6',
    stem: 'Harf İnkılabı sonrasında açılan Millet Mektepleri’nin temel amacı aşağıdakilerden hangisidir?',
    options: [
      'Deniz ticaretini millîleştirmek',
      'Halka yeni Türk harfleriyle okuma yazma öğretmek',
      'Yabancı bankaları kapatmak',
      'Çok partili hayata geçmek',
    ],
    correctIndex: 1,
    explanation:
      'Millet Mektepleri, okuryazarlık oranını artırmak ve yeni Türk harflerini yaygınlaştırmak için açılmıştır.',
  },
  {
    id: 'at-q7',
    stem: 'Türk Tarih Kurumu ve Türk Dil Kurumu’nun kurulması öncelikle hangi ilkeyle ilgilidir?',
    options: ['Devletçilik', 'Laiklik', 'Milliyetçilik', 'Cumhuriyetçilik'],
    correctIndex: 2,
    explanation:
      'Millî tarih ve dil bilincini korumak ve geliştirmek doğrudan Milliyetçilik ilkesiyle örtüşür.',
  },
  {
    id: 'at-q8',
    stem: 'Atatürkçülüğün durağan olmayıp çağın gereklerine göre kendini sürekli yenilemesini sağlayan ilke hangisidir?',
    options: ['İnkılapçılık', 'Halkçılık', 'Devletçilik', 'Milliyetçilik'],
    correctIndex: 0,
    explanation:
      'İnkılapçılık ilkesi dinamizmi, çağdaşlaşmayı ve sürekli gelişimi ifade eder.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function AtaturkculukPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AtaturkculukPageProps) {
  const [heroError, setHeroError] = useState(false);
  const [activePrinciple, setActivePrinciple] =
    useState<PrincipleKey>('cumhuriyetcilik');
  const [activeDomain, setActiveDomain] = useState<ReformDomain>('siyasi');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('ink-4');
  const principle = PRINCIPLES[activePrinciple];
  const domain = REFORMS_BY_DOMAIN[activeDomain];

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
          onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-4' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İnkılap Tarihi · 4. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>T.C. İnkılap Tarihi ve Atatürkçülük</span>
                <span aria-hidden="true">·</span>
                <span>4. Ünite</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 45 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Atatürkçülük ve Çağdaşlaşan Türkiye
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Altı temel Atatürk ilkesini, siyasi, hukuki, eğitimsel, toplumsal ve
                ekonomik alanlarda yapılan inkılaplarla ilişkilendirerek öğren; eşleştirme
                alıştırması ve çözümlü testle bilgini pekiştir.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                6 İlke · 5 İnkılap Alanı · 6 Eşleştirme · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('ink-4')}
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

          <div className="h-56 border-t border-slate-200 bg-amber-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-amber-950/35">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-amber-50/70 p-8 text-center">
                <Landmark className="h-8 w-8 text-[#B45309]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Atatürkçülük
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  6 Temel İlke · Çağdaş İnkılaplar
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Güneş alan neoklasik taş çalışma odası, yüksek kemerli pencereler, pirinç küre, mikroskop, mimari planlar ve ciltli kitaplar illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Six Principles */}
      <section className="mt-12">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">01. Temel İlkeler</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Altı Atatürk İlkesi
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-4 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {(Object.keys(PRINCIPLES) as PrincipleKey[]).map((key, idx) => {
              const selected = activePrinciple === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePrinciple(key)}
                  className={`flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors ${
                    selected ? 'bg-amber-50/70' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold ${
                        selected ? 'text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {PRINCIPLES[key].label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-xs font-medium text-[#B45309]">{principle.tagline}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {principle.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
                {principle.definition}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Sorularda Anahtar İfadeler
                </p>
                <p className="mt-1.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {principle.keywords.join(' · ')}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Doğrudan İlgili Başlıca İnkılaplar
                </p>
                <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {principle.reforms.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-950 sm:text-sm dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-100">
              <strong className="font-semibold text-amber-900 dark:text-amber-200">Sınav İpucu:</strong>{' '}
              {principle.tip}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Reforms by Domain */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#B45309]">02. Çağdaşlaşma Hamleleri</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Alanlarına Göre Temel İnkılaplar
          </h2>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-slate-200/70 p-1.5 dark:bg-slate-800">
          {(['siyasi', 'hukuk', 'egitim', 'toplumsal', 'ekonomi'] as const).map((key) => {
            const active = activeDomain === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveDomain(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {REFORMS_BY_DOMAIN[key].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{domain.desc}</p>

          <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {domain.items.map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                    {item.year}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.principle}</p>
                </div>
                <div className="sm:col-span-6">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Matching Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#B45309]">03. Kavram Alıştırması</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              İlke ve İnkılap Eşleştirme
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
            <p className="text-xs font-medium text-[#B45309]">04. Değerlendirme</p>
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
          onClick={() => onNavigate({ name: 'national-epic' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          3. Ünite: Millî Bir Destan
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              onNavigate({ name: 'subject-detail', slug: 'inkilap-tarihi', unitId: 'ink-4' })
            }
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            İnkılap Tarihi Üniteleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'inkilap-tarihi' })}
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
