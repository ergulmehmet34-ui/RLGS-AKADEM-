import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  GitCompare,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface AtaturkDeathAftermathPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'tablo' | 'eslestirme' | 'test';

const SUMMARY_CARDS = [
  {
    title: '1. 10 Kasım 1938 ve Anıtkabir',
    items: [
      {
        label: 'Atatürk’ün Vefatı (10 Kasım 1938)',
        desc: 'Türkiye Cumhuriyeti’nin kurucusu Mustafa Kemal Atatürk, 10 Kasım 1938 saat 09.05’te İstanbul Dolmabahçe Sarayı’nda hayatını kaybetti.',
      },
      {
        label: 'Etnografya Müzesi’nden Anıtkabir’e',
        desc: 'Naaşı 21 Kasım 1938’de geçici olarak Ankara Etnografya Müzesi’ne konuldu; 10 Kasım 1953’te mimarları Emin Onat ve Orhan Arda olan Anıtkabir’e nakledildi.',
      },
      {
        label: 'Yeni Cumhurbaşkanı',
        desc: '11 Kasım 1938’de TBMM tarafından İsmet İnönü Cumhurbaşkanı seçildi.',
      },
    ],
    note: 'Atatürk’ün vefatı tüm yurtta ve dünyada derin üzüntü yaratmış; 1981 yılı UNESCO tarafından “Atatürk Yılı” ilan edilmiştir.',
  },
  {
    title: '2. Eserleri ve Fikir Mirası',
    items: [
      {
        label: 'Nutuk (1927)',
        desc: '19 Mayıs 1919’da Samsun’a çıkıştan 1927’ye kadar Millî Mücadele ve Cumhuriyet’in kuruluş sürecini belgelerle anlatan başyapıtıdır.',
      },
      {
        label: 'Geometri ve Vatandaş İçin Medeni Bilgiler',
        desc: 'Geometri kitabında “üçgen, açı, kenar, teğet” gibi Türkçe terimleri türetmiştir. Medeni Bilgiler’de vatandaşlık hak ve sorumluluklarını ele almıştır.',
      },
      {
        label: 'Evrensel Yankısı',
        desc: 'Bağımsızlık mücadelesi mazlum milletlere örnek olmuş, dünya liderleri barışçıl ve çağdaş kişiliğini saygıyla anmıştır.',
      },
    ],
    note: 'Atatürk’ün eserleri yalnızca askerî başarılarını değil; bilime, Türkçeye ve eğitime verdiği önemi de gösterir.',
  },
  {
    title: '3. II. Dünya Savaşı ve Türkiye (1939–1945)',
    items: [
      {
        label: 'Savaşın Başlaması ve Bloklar',
        desc: '1 Eylül 1939’da Almanya’nın Polonya’ya saldırmasıyla başladı. Mihver (Almanya, İtalya, Japonya) ve Müttefik (İngiltere, Fransa, SSCB, ABD) blokları savaştı.',
      },
      {
        label: 'Aktif Tarafsızlık / Denge Politikası',
        desc: 'İsmet İnönü yönetimindeki Türkiye, hem toprak bütünlüğünü korumak hem savaşın yıkımından uzak kalmak için denge politikası izledi.',
      },
      {
        label: 'Birleşmiş Milletler (BM) Kurucu Üyeliği',
        desc: 'Türkiye 23 Şubat 1945’te Almanya ve Japonya’ya sembolik savaş ilan ederek BM’nin kurucu üyeleri arasında yer aldı.',
      },
    ],
    note: 'Türkiye savaşa fiilen girmemiş ancak sınır güvenliği için seferberlik ve savunma harcamaları yapmak zorunda kalmıştır.',
  },
  {
    title: '4. Savaş Sonrası ve Çok Partili Hayat',
    items: [
      {
        label: 'Millî Kalkınma Partisi (1945)',
        desc: 'Nuri Demirağ tarafından kuruldu; Atatürk döneminden sonra kurulan ilk muhalefet partisidir.',
      },
      {
        label: 'Demokrat Parti (7 Ocak 1946)',
        desc: 'Dörtlü Takrir’i veren Celal Bayar, Adnan Menderes, Fuat Köprülü ve Refik Koraltan tarafından kuruldu.',
      },
      {
        label: '1946 ve 1950 Seçimleri',
        desc: '1946’da ilk çok partili seçim yapıldı. 14 Mayıs 1950’de “gizli oy, açık sayım” ilkesiyle yapılan seçimde Demokrat Parti iktidara geldi.',
      },
    ],
    note: '1950’de iktidarın seçimle el değiştirmesi Türk demokrasisinin olgunlaşmasında önemli bir dönüm noktasıdır.',
  },
];

const MEASURES = [
  {
    category: 'Ekonomik Önlemler',
    items:
      'Millî Korunma Kanunu (1940), Varlık Vergisi (1942), Toprak Mahsulleri Vergisi (1943), temel gıdada karne (ekmek karnesi) uygulaması.',
  },
  {
    category: 'Güvenlik ve Toplumsal Önlemler',
    items:
      'Kısmi seferberlik ilanı, şehirlerde gece karartması (hava saldırılarına karşı), tahliye ve sığınak hazırlıkları.',
  },
  {
    category: 'Diplomatik Önlemler',
    items:
      'Mihver ve Müttefik devletlerle denge politikası, Adana ve Kahire görüşmeleri, 23 Şubat 1945’te BM kurucu üyeliği için savaş ilanı.',
  },
];

const TIMELINE = [
  {
    year: '10 Kasım 1938',
    title: 'Atatürk’ün Vefatı',
    desc: 'Dolmabahçe Sarayı’nda saat 09.05’te hayata gözlerini yumdu.',
  },
  {
    year: '1939',
    title: 'II. Dünya Savaşı Başladı',
    desc: 'Almanya Polonya’ya saldırdı; Türkiye tarafsızlık/denge politikası benimsedi.',
  },
  {
    year: '1940–43',
    title: 'Savaş Dönemi Önlemleri',
    desc: 'Millî Korunma Kanunu, ekmek karnesi, karartma ve ek vergiler.',
  },
  {
    year: 'Şubat 1945',
    title: 'BM Kurucu Üyeliği Adımı',
    desc: 'Almanya ve Japonya’ya sembolik savaş ilanı (23 Şubat 1945).',
  },
  {
    year: '1945–46',
    title: 'Çok Partili Hayata Geçiş',
    desc: 'Millî Kalkınma Partisi (1945) ve Demokrat Parti (1946) kuruldu.',
  },
  {
    year: '14 Mayıs 1950',
    title: 'Demokratik İktidar Değişimi',
    desc: 'Gizli oy, açık sayım ilkesiyle DP iktidara geldi.',
  },
  {
    year: '10 Kasım 1953',
    title: 'Anıtkabir’e Nakil',
    desc: 'Atatürk’ün naaşı Etnografya Müzesi’nden Anıtkabir’e taşındı.',
  },
];

interface MatchCase {
  id: number;
  clue: string;
  options: string[];
  correct: string;
  note: string;
}

const MATCH_CASES: MatchCase[] = [
  {
    id: 1,
    clue: '1919–1927 yılları arasındaki Millî Mücadele ve Cumhuriyet’in kuruluş sürecini anlatan temel eser.',
    options: ['Nutuk', 'Geometri', 'Medeni Bilgiler'],
    correct: 'Nutuk',
    note: 'Atatürk, Nutuk’u 15–20 Ekim 1927’de CHP İkinci Büyük Kurultayında okumuştur.',
  },
  {
    id: 2,
    clue: 'Anıtkabir’in mimarları.',
    options: [
      'Emin Onat ve Orhan Arda',
      'Mimar Sinan ve Vedat Tek',
      'Kemalettin Bey ve Sedad Hakkı Eldem',
    ],
    correct: 'Emin Onat ve Orhan Arda',
    note: 'Anıtkabir 1944–1953 yıllarında inşa edilmiş, 10 Kasım 1953’te Atatürk’ün naaşı buraya nakledilmiştir.',
  },
  {
    id: 3,
    clue: 'II. Dünya Savaşı’nda Almanya, İtalya ve Japonya’nın oluşturduğu blok.',
    options: ['Mihver Devletleri', 'Müttefik Devletler', 'İtilaf Devletleri'],
    correct: 'Mihver Devletleri',
    note: 'Karşılarında İngiltere, Fransa, SSCB ve ABD’nin yer aldığı Müttefik Devletler bulunuyordu.',
  },
  {
    id: 4,
    clue: 'II. Dünya Savaşı sırasında temel ihtiyaçların adil dağıtımı ve piyasa denetimi için çıkarılan yasa (1940).',
    options: [
      'Millî Korunma Kanunu',
      'Takrir-i Sükûn Kanunu',
      'Tevhid-i Tedrisat Kanunu',
    ],
    correct: 'Millî Korunma Kanunu',
    note: 'Devlete ekonomik kaynakları planlama ve fiyatları denetleme yetkisi vermiştir.',
  },
  {
    id: 5,
    clue: 'Savaşta gece hava saldırılarını zorlaştırmak için şehirlerde uygulanan tedbir.',
    options: ['Karartma', 'Mübadele', 'İstiklal Mahkemesi'],
    correct: 'Karartma',
    note: 'Pencereler kalın perdelerle kapatılmış, sokak ışıkları azaltılmıştır.',
  },
  {
    id: 6,
    clue: 'Türkiye’nin Birleşmiş Milletler’in kurucu üyeleri arasında yer almak için attığı diplomatik adım.',
    options: [
      '23 Şubat 1945’te Almanya ve Japonya’ya savaş ilanı',
      'Balkan Antantı’ndan ayrılmak',
      'Sadabat Paktı’nı feshetmek',
    ],
    correct: '23 Şubat 1945’te Almanya ve Japonya’ya savaş ilanı',
    note: 'Savaşın sonu yaklaştığında sembolik olarak savaş ilan edilerek San Francisco Konferansı’na katılındı.',
  },
  {
    id: 7,
    clue: '1945 yılında Nuri Demirağ tarafından kurulan Atatürk sonrası ilk muhalefet partisi.',
    options: [
      'Millî Kalkınma Partisi',
      'Demokrat Parti',
      'Serbest Cumhuriyet Fırkası',
    ],
    correct: 'Millî Kalkınma Partisi',
    note: 'Demokrat Parti ise 7 Ocak 1946’da kurulmuştur.',
  },
  {
    id: 8,
    clue: 'UNESCO’nun Atatürk’ün doğumunun 100. yılı dolayısıyla “Atatürk Yılı” ilan ettiği yıl.',
    options: ['1981', '1953', '1973'],
    correct: '1981',
    note: 'Atatürk, 1881 doğumlu olduğu için 100. yılı olan 1981 tüm dünyada anılmıştır.',
  },
];

interface QuizItem {
  id: number;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const QUIZ_ITEMS: QuizItem[] = [
  {
    id: 1,
    stem: 'Atatürk’ün 10 Kasım 1938’de Dolmabahçe Sarayı’nda vefatının ardından naaşı ilk olarak geçici biçimde nereye konulmuştur?',
    options: [
      'Anıtkabir',
      'Ankara Etnografya Müzesi',
      'Topkapı Sarayı',
      'TBMM Birinci Binası',
    ],
    correctIndex: 1,
    explanation: '21 Kasım 1938’de Ankara Etnografya Müzesi’ne konulmuş, 10 Kasım 1953’te Anıtkabir’e nakledilmiştir.',
  },
  {
    id: 2,
    stem: 'Atatürk’ün “üçgen, açı, kenar, teğet” gibi Türkçe matematik terimlerini türettiği eseri aşağıdakilerden hangisidir?',
    options: [
      'Nutuk',
      'Geometri',
      'Zabit ve Kumandan ile Hasbıhâl',
      'Medeni Bilgiler',
    ],
    correctIndex: 1,
    explanation: 'Atatürk 1936–1937 kışında yazdığı Geometri kitabıyla eğitimde Türkçeleşmeye öncülük etmiştir.',
  },
  {
    id: 3,
    stem: 'II. Dünya Savaşı sırasında Türkiye’nin izlediği temel dış politika aşağıdakilerden hangisidir?',
    options: [
      'Mihver Devletleri yanında savaşa girmek',
      'Aktif tarafsızlık ve denge politikası izlemek',
      'Sömürgeci yayılmacılık yürütmek',
      'Bütün uluslararası antlaşmalardan çekilmek',
    ],
    correctIndex: 1,
    explanation: 'Türkiye, İsmet İnönü yönetiminde ülkeyi savaşın yıkımından uzak tutmaya çalışmıştır.',
  },
  {
    id: 4,
    stem: 'II. Dünya Savaşı döneminde Türkiye’nin fiilen savaşa girmemesine rağmen ekonomik sıkıntılar yaşamasının temel nedeni nedir?',
    options: [
      'Yabancı okulların kapanması',
      'Seferberlik nedeniyle üretimin azalması ve savunma harcamalarının artması',
      'Tarım ürünlerinin tamamen yasaklanması',
      'Lozan Antlaşması’nın geçersiz olması',
    ],
    correctIndex: 1,
    explanation: 'Genç nüfusun silah altına alınması iş gücünü azaltmış, savunma bütçesi ekonomiyi zorlamıştır.',
  },
  {
    id: 5,
    stem: 'Türkiye’nin 23 Şubat 1945’te Almanya ve Japonya’ya savaş ilan etmesinin temel amacı nedir?',
    options: [
      'Avrupa’da toprak kazanmak',
      'Birleşmiş Milletler’in kurucu üyeleri arasında yer almak',
      'Varlık Vergisi’ni kaldırmak',
      'Boğazları kapatmak',
    ],
    correctIndex: 1,
    explanation: 'Yalta Konferansı kararları gereği BM kurucuları arasına katılmak için bu sembolik karar alınmıştır.',
  },
  {
    id: 6,
    stem: 'Aşağıdakilerden hangisi 7 Ocak 1946’da Demokrat Parti’yi kuran “Dörtlü Takrir” grubunda yer ALMAZ?',
    options: [
      'Celal Bayar',
      'Adnan Menderes',
      'Fuat Köprülü',
      'İsmet İnönü',
    ],
    correctIndex: 3,
    explanation: 'Dörtlü Takrir: Celal Bayar, Adnan Menderes, Fuat Köprülü ve Refik Koraltan. İsmet İnönü CHP genel başkanı ve Cumhurbaşkanıydı.',
  },
  {
    id: 7,
    stem: '14 Mayıs 1950 seçimlerini Türk demokrasi tarihinde öne çıkaran en önemli özellik nedir?',
    options: [
      'Tek partinin katılması',
      '“Gizli oy, açık sayım” ilkesiyle yapılması ve iktidarın seçimle barışçıl biçimde el değiştirmesi',
      'Seçimlerin dış gözlemcilerle iptal edilmesi',
      'Kadınların ilk kez oy kullanması',
    ],
    correctIndex: 1,
    explanation: '1950 seçimleri demokratik yarışın ve iktidar değişiminin barışçıl ilk örneğidir.',
  },
  {
    id: 8,
    stem: 'UNESCO’nun 1981 yılını “Atatürk Yılı” ilan etmesi aşağıdakilerden hangisinin göstergesidir?',
    options: [
      'Atatürk’ün evrensel barış ve çağdaşlaşma değerlerinin dünyada kabul gördüğünün',
      'Türkiye’nin savaşa girdiğinin',
      'Sadece askerî yönünün önemsendiğinin',
      'Eğitim kurumlarının kapatıldığının',
    ],
    correctIndex: 0,
    explanation: 'UNESCO, Atatürk’ün barışçıl, akılcı ve insanlık yararına olan ilkelerini evrensel miras olarak anmıştır.',
  },
];

export default function AtaturkDeathAftermathPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AtaturkDeathAftermathPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('ink-7');

  const matchScore = useMemo(
    () =>
      MATCH_CASES.reduce(
        (sum, c) => sum + (matchAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [matchAnswers]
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
          onNavigate({
            name: 'subject-detail',
            slug: 'inkilap-tarihi',
            unitId: 'ink-7',
          })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#C2410C] dark:text-slate-400 dark:hover:text-orange-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İnkılap Tarihi · 7. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#C2410C] dark:text-orange-400">
            T.C. İnkılap Tarihi · 7. Ünite
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Atatürk’ün Ölümü ve Sonrası
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            10 Kasım 1938’den Anıtkabir’e, Atatürk’ün eserlerinden II. Dünya
            Savaşı’ndaki denge politikasına ve 1945–1950 demokratikleşme
            sürecine kadar tüm konuları özet ve testlerle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('ink-7')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              7. Ünite Tamamlandı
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
            { id: 'rehber', label: 'Konu Özeti (4)', icon: BookOpen },
            { id: 'tablo', label: 'Savaş Dönemi ve Kronoloji', icon: GitCompare },
            { id: 'eslestirme', label: 'Eşleştirme (8)', icon: Compass },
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
                  ? 'border-[#C2410C] bg-[#C2410C] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-orange-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Konu Özeti */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SUMMARY_CARDS.map((card) => (
            <section
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className="h-1 w-10 rounded-full bg-[#C2410C]"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
              <div className="mt-3 space-y-2.5">
                {card.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs leading-relaxed dark:border-slate-700 dark:bg-slate-800/50"
                  >
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-amber-50/70 px-3 py-2 text-[11.5px] leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>LGS Notu:</strong> {card.note}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: Savaş Dönemi ve Kronoloji */}
      {activeTab === 'tablo' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                II. Dünya Savaşı · Blok 1
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Mihver Devletleri
              </h2>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                Almanya · İtalya · Japonya
              </p>
            </section>
            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                II. Dünya Savaşı · Blok 2
              </p>
              <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Müttefik Devletler
              </h2>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                İngiltere · Fransa · SSCB · ABD
              </p>
            </section>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Türkiye’nin Savaş Döneminde Aldığı Önlemler
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {MEASURES.map((m) => (
                <div
                  key={m.category}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                    {m.category}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {m.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Kronoloji (1938–1953)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {TIMELINE.map((ev) => (
                <div
                  key={ev.year}
                  className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-4 dark:border-slate-700 dark:bg-slate-800/50"
                >
                  <p className="font-mono text-sm font-extrabold text-[#C2410C] dark:text-orange-400">
                    {ev.year}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                    {ev.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {ev.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Eşleştirme */}
      {activeTab === 'eslestirme' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#C2410C] dark:text-orange-400">
                {Object.keys(matchAnswers).length}/{MATCH_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {matchScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setMatchAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MATCH_CASES.map((c) => {
              const userAns = matchAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                      Kart {c.id}
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      {c.clue}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2">
                      {c.options.map((opt) => {
                        const chosen = userAns === opt;
                        const showGood = answered && opt === c.correct;
                        const showBad = answered && chosen && !isRight;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setMatchAnswers((prev) => ({
                                ...prev,
                                [c.id]: opt,
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              showGood
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : showBad
                                  ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-orange-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {showGood && (
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {showBad && (
                              <XCircle
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                        {c.note}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Mini Test */}
      {activeTab === 'test' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Çözülen:{' '}
              <span className="font-mono tabular-nums text-[#C2410C] dark:text-orange-400">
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
                  <p className="text-xs font-bold text-[#C2410C] dark:text-orange-400">
                    Soru {q.id}
                  </p>
                  <h3 className="mt-2 text-sm font-bold leading-relaxed text-slate-900 dark:text-slate-100">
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
                                  ? 'border-[#C2410C] bg-orange-50 dark:border-orange-500 dark:bg-orange-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-orange-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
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
