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

interface QuranCharacteristicsPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'kavramlar' | 'siniflandirma' | 'test';

const SUMMARY_CARDS = [
  {
    title: '1. İslam’ın Temel Kaynakları ve Yapısı',
    items: [
      {
        label: 'Ana Kaynak: Kur’an-ı Kerim',
        desc: 'Yüce Allah’ın son peygamber Hz. Muhammed’e (s.a.v.) vahiy meleği Cebrail aracılığıyla Arapça olarak gönderdiği son ilahi kitaptır.',
      },
      {
        label: 'Açıklayıcı Kaynak: Sünnet',
        desc: 'Hz. Muhammed’in (s.a.v.) sözleri, uygulamaları ve onaylarıdır. Kur’an’daki ibadet ve hükümlerin nasıl uygulanacağını açıklar.',
      },
      {
        label: 'Kur’an’ın Bölümleri',
        desc: 'Ayetlerden oluşur; sureler (114 sure) ayetlerin birleşimidir. Kolay okunması için 20’şer sayfalık 30 cüze ayrılmıştır. Kitap hâline “Mushaf” denir.',
      },
    ],
    note: 'Kur’an-ı Kerim 610 yılında Ramazan ayında Kadir Gecesi’nde inmeye başlamış, 23 yılda tamamlanmıştır.',
  },
  {
    title: '2. Kur’an-ı Kerim’in Ana Konuları',
    items: [
      {
        label: 'İnanç (İtikat) ve İbadet',
        desc: 'İnanç: Allah’ın birliği (tevhit), melekler, peygamberler, kitaplar, ahiret ve kader. İbadet: Namaz, oruç, zekât, hac ve dua.',
      },
      {
        label: 'Ahlak ve Sosyal Hayat (Muamelat)',
        desc: 'Ahlak: Doğruluk, adalet, sabır, anne-babaya saygı, merhamet. Sosyal hayat: Aile ilişkileri, ticarette dürüstlük ve kul hakkı.',
      },
      {
        label: 'Kıssalar',
        desc: 'Geçmiş peygamberler ve toplulukların hayatlarından günümüz insanına ders ve öğüt veren gerçek öykülerdir.',
      },
    ],
    note: 'Bir ayette “namazı kılın, zekâtı verin” geçiyorsa İbadet; “ölçüyü tartıyı dosdoğru yapın” geçiyorsa Sosyal Hayat/Ahlak konusudur.',
  },
  {
    title: '3. Kur’an’ın Temel Özellikleri',
    items: [
      {
        label: 'İyiye ve Doğruya Yönlendirir',
        desc: 'Doğruyu yanlıştan ayırır (El-Furkan), insanlara rehberlik eder (El-Hadi), akla ve düşünmeye önem verir.',
      },
      {
        label: 'Evrensel ve Korunmuş Kitap',
        desc: 'Yalnızca belli bir topluma veya çağa değil, tüm insanlığa hitap eder. Nazil olduğu şekliyle hiç değişmeden günümüze ulaşmıştır.',
      },
      {
        label: 'Aydınlatıcı ve Şifa Verici',
        desc: 'Karanlıktan aydınlığa çıkarır (En-Nur), kalplere huzur ve manevi şifa verir (Eş-Şifa), insanı uyarır ve öğüt verir (Ez-Zikir).',
      },
    ],
    note: 'Kur’an sık sık “Düşünmez misiniz?”, “Akletmez misiniz?” sorularıyla insanın aklını kullanmasını ister.',
  },
  {
    title: '4. Bir Peygamber Tanıyorum: Hz. Nuh (a.s.)',
    items: [
      {
        label: 'Sabırlı Tebliğ ve Tevhit Çağrısı',
        desc: 'Hz. Nuh, putlara tapan kavmini uzun yıllar boyunca sabırla yalnızca Allah’a kulluk etmeye (tevhit) davet etti.',
      },
      {
        label: 'Gemi İnşası ve Tufan',
        desc: 'İnkârcıların alaylarına rağmen Allah’ın emriyle büyük bir gemi yaptı. Tufan koptuğunda Hz. Nuh ve inananlar gemiyle kurtuldu.',
      },
      {
        label: 'Verdiği Evrensel Mesajlar',
        desc: 'Zorluklar karşısında sabır, Allah’a tevekkül, doğru bildiği yoldan dönmeme ve kibirden uzak durma.',
      },
    ],
    note: 'Hz. Nuh kıssasında imanın akrabalıktan ve maldan daha üstün olduğu vurgulanır.',
  },
];

const QURAN_NAMES = [
  {
    name: 'El-Furkan',
    meaning: 'Ayırt Eden',
    desc: 'Doğru ile yanlışı, iyi ile kötüyü, hak ile batılı birbirinden açıkça ayıran kitap.',
  },
  {
    name: 'El-Hadi (Huda)',
    meaning: 'Yol Gösterici',
    desc: 'İnsanlara dünyada ve ahirette mutluluğa götüren doğru yolu gösteren rehber.',
  },
  {
    name: 'En-Nur',
    meaning: 'Işık / Aydınlatıcı',
    desc: 'İnsanları cehaletin ve yanlışların karanlığından çıkarıp aydınlığa kavuşturan.',
  },
  {
    name: 'Eş-Şifa',
    meaning: 'Şifa Veren',
    desc: 'Gönüllere huzur veren, manevi sıkıntıları ve karamsarlığı gideren.',
  },
  {
    name: 'Ez-Zikir',
    meaning: 'Öğüt / Hatırlatma',
    desc: 'İnsana sorumluluklarını hatırlatan, öğüt ve uyarı veren ilahi mesaj.',
  },
];

const STRUCTURE_ITEMS = [
  { label: 'Ayet', value: '6.000+', desc: 'Kur’an’ın her bir cümlesi/ifadesi.' },
  { label: 'Sure', value: '114', desc: 'Ayetlerden oluşan bölümler (İlk: Fatiha, Son: Nas).' },
  { label: 'Cüz', value: '30', desc: 'Yaklaşık 20’şer sayfalık okuma bölümleri.' },
  { label: 'İniş Süresi', value: '23 yıl', desc: '610–632 yılları arasında peyderpey indirilmiştir.' },
];

interface ClassifyCase {
  id: number;
  clue: string;
  options: string[];
  correct: string;
  note: string;
}

const CLASSIFY_CASES: ClassifyCase[] = [
  {
    id: 1,
    clue: '“De ki: O, Allah’tır, bir tektir.” (İhlâs Suresi, 1)',
    options: ['İnanç (İtikat)', 'İbadet', 'Sosyal Hayat'],
    correct: 'İnanç (İtikat)',
    note: 'Allah’ın birliğini (tevhit) bildirdiği için İnanç ana konusuna girer.',
  },
  {
    id: 2,
    clue: '“Namazı dosdoğru kılın, zekâtı verin.” (Bakara Suresi, 43)',
    options: ['İbadet', 'Kıssa', 'İnanç (İtikat)'],
    correct: 'İbadet',
    note: 'Namaz ve zekât emredildiği için İbadet konusundadır.',
  },
  {
    id: 3,
    clue: '“Ölçüyü ve tartıyı adaletle tam yapın.” (En’âm Suresi, 152)',
    options: ['Sosyal Hayat / Ahlak', 'İbadet', 'Kıssa'],
    correct: 'Sosyal Hayat / Ahlak',
    note: 'Ticarette dürüstlük ve kul hakkı toplumsal düzen/ahlak konusudur.',
  },
  {
    id: 4,
    clue: 'Hz. Nuh’un gemi yaparak tufandan kurtulmasının anlatılması.',
    options: ['Kıssa', 'İbadet', 'İnanç (İtikat)'],
    correct: 'Kıssa',
    note: 'Geçmiş peygamberlerin hayatlarından ibret verici bölümler “kıssa”dır.',
  },
  {
    id: 5,
    clue: '“İyiyi kötüden, hakkı batıldan ayırt eden” anlamındaki Kur’an ismi.',
    options: ['El-Furkan', 'Eş-Şifa', 'Ez-Zikir'],
    correct: 'El-Furkan',
    note: 'El-Furkan ayırt edici ölçüt anlamındadır.',
  },
  {
    id: 6,
    clue: '“Gönüllere huzur ve manevi şifa veren” anlamındaki Kur’an ismi.',
    options: ['Eş-Şifa', 'En-Nur', 'El-Furkan'],
    correct: 'Eş-Şifa',
    note: 'Kur’an’ın manevi iyileştirici ve teselli edici yönünü anlatır.',
  },
  {
    id: 7,
    clue: '“Anne ve babaya iyi davranın, onlara ‘öf’ bile demeyin.”',
    options: ['Ahlak', 'Kıssa', 'İbadet'],
    correct: 'Ahlak',
    note: 'Anne-babaya saygı ve güzel davranış Ahlak konusundadır.',
  },
  {
    id: 8,
    clue: '“Karanlıkları aydınlatan ışık” anlamındaki Kur’an ismi.',
    options: ['En-Nur', 'Ez-Zikir', 'El-Furkan'],
    correct: 'En-Nur',
    note: 'İnsanlığı cehaletten aydınlığa çıkardığını ifade eder.',
  },
  {
    id: 9,
    clue: '“İnsana sorumluluklarını hatırlatan öğüt ve uyarı” anlamındaki isim.',
    options: ['Ez-Zikir', 'El-Hadi', 'Eş-Şifa'],
    correct: 'Ez-Zikir',
    note: 'Hatırlatma ve öğüt anlamındaki Kur’an ismi “Ez-Zikir”dir.',
  },
  {
    id: 10,
    clue: '“İnsanı doğru yola ulaştıran rehber” anlamındaki Kur’an ismi.',
    options: ['El-Hadi', 'El-Furkan', 'En-Nur'],
    correct: 'El-Hadi',
    note: 'Hidayete erdiren, yol gösteren anlamında “El-Hadi / Huda” kullanılır.',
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
    stem: 'İslam dininin iki temel kaynağı aşağıdakilerin hangisinde doğru verilmiştir?',
    options: [
      'Kur’an-ı Kerim ve Sünnet',
      'Hadis ve Fıkıh',
      'Kıssa ve Tefsir',
      'Mushaf ve Cüz',
    ],
    correctIndex: 0,
    explanation: 'Ana kaynak Kur’an-ı Kerim, onun açıklayıcısı ise Hz. Muhammed’in (s.a.v.) Sünnetidir.',
  },
  {
    id: 2,
    stem: 'Kur’an-ı Kerim’in “doğru ile yanlışı, iyi ile kötüyü birbirinden ayıran” anlamına gelen ismi aşağıdakilerden hangisidir?',
    options: ['Ez-Zikir', 'Eş-Şifa', 'El-Furkan', 'El-Hadi'],
    correctIndex: 2,
    explanation: '“El-Furkan” ayırt edici ölçüt anlamına gelir.',
  },
  {
    id: 3,
    stem: '“O, Allah’tır; birdir. Doğurmamış ve doğmamıştır.” ayeti Kur’an’ın hangi ana konusuyla ilgilidir?',
    options: ['İbadet', 'İnanç', 'Sosyal Hayat', 'Kıssa'],
    correctIndex: 1,
    explanation: 'Allah’ın birliğini ve sıfatlarını konu alan ayetler İnanç (İtikat) başlığına girer.',
  },
  {
    id: 4,
    stem: 'Kur’an’ın pek çok ayetinde “Hiç düşünmez misiniz?”, “Aklınızı kullanmaz mısınız?” denilmesi öncelikle hangi özelliği gösterir?',
    options: [
      'Yalnızca geçmişe hitap ettiğini',
      'İnsanı akıl yürütmeye, araştırmaya ve bilime yönelttiğini',
      'Sadece ibadetleri anlattığını',
      'Değiştirilerek çoğaltıldığını',
    ],
    correctIndex: 1,
    explanation: 'Kur’an-ı Kerim akla ve bilimsel düşünmeye büyük önem verir.',
  },
  {
    id: 5,
    stem: 'Hz. Nuh (a.s.) kıssasından çıkarılabilecek en kapsamlı ders aşağıdakilerden hangisidir?',
    options: [
      'Zorluklar karşısında sabır, tevhide bağlılık ve Allah’a güven',
      'Ticaretle uğraşmanın gereksizliği',
      'Deniz yolculuğundan kaçınmak gerektiği',
      'Sadece zenginlerin kurtulacağı',
    ],
    correctIndex: 0,
    explanation: 'Hz. Nuh uzun yıllar alay ve inkâra rağmen sabırla tevhidi anlatmış ve Allah’a tevekkül etmiştir.',
  },
  {
    id: 6,
    stem: 'Kur’an-ı Kerim’in kolay okunabilmesi için ayrıldığı yaklaşık 20’şer sayfalık 30 bölüme ne ad verilir?',
    options: ['Ayet', 'Sure', 'Cüz', 'Hadis'],
    correctIndex: 2,
    explanation: 'Kur’an’da 30 cüz ve 114 sure bulunur.',
  },
  {
    id: 7,
    stem: 'Aşağıdakilerden hangisi Kur’an-ı Kerim’in evrensel bir kitap olduğunun göstergesidir?',
    options: [
      'Yalnızca Arap yarımadasındaki insanlara seslenmesi',
      'Her çağda ve tüm insanlığa hitap eden mesajlar taşıması',
      'Belirli bir yüzyıldan sonra geçerliliğini yitirmesi',
      'Sadece tek bir peygamberin kıssasını anlatması',
    ],
    correctIndex: 1,
    explanation: '“Ey insanlar!” hitabı ve zaman üstü ahlak ilkeleri evrenselliğinin kanıtıdır.',
  },
  {
    id: 8,
    stem: '“Birbirinizin malını haksız yollarla yemeyin.” ayeti Kur’an’ın hangi ana konusuyla doğrudan ilgilidir?',
    options: ['Kıssa', 'Sosyal Hayat ve Ahlak', 'İnanç', 'Mucize'],
    correctIndex: 1,
    explanation: 'Kul hakkı ve helal kazanç toplumsal düzen ve ahlakla ilgilidir.',
  },
];

export default function QuranCharacteristicsPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: QuranCharacteristicsPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('din-5');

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
          onNavigate({
            name: 'subject-detail',
            slug: 'din-kulturu',
            unitId: 'din-5',
          })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#A16207] dark:text-slate-400 dark:hover:text-amber-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Din Kültürü · 5. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#A16207] dark:text-amber-400">
            Din Kültürü ve Ahlak Bilgisi · 5. Ünite
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Kur’an-ı Kerim ve Özellikleri
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            İslam’ın temel kaynaklarını, Kur’an’ın ana konularını, isim ve
            özelliklerini (El-Furkan, El-Hadi, En-Nur, Eş-Şifa, Ez-Zikir) ve Hz.
            Nuh (a.s.) kıssasını özet ve testlerle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('din-5')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              5. Ünite Tamamlandı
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
            { id: 'kavramlar', label: 'İsimleri ve Yapısı', icon: Layers },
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
                  ? 'border-[#A16207] bg-[#A16207] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-amber-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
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
                className="h-1 w-10 rounded-full bg-[#A16207]"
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
              <p className="mt-3 rounded-lg bg-amber-50/80 px-3 py-2 text-[11.5px] leading-relaxed text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>LGS Notu:</strong> {card.note}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: İsimleri ve Yapısı */}
      {activeTab === 'kavramlar' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STRUCTURE_ITEMS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#A16207] dark:text-amber-400">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Kur’an-ı Kerim’in Temel İsimleri ve Anlamları
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#F9F8F6] text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      İsim
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Anlamı
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Açıklama
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {QURAN_NAMES.map((n) => (
                    <tr
                      key={n.name}
                      className="border-b border-slate-100 last:border-b-0 dark:border-slate-800"
                    >
                      <td className="px-5 py-3.5 font-bold text-[#A16207] dark:text-amber-400">
                        {n.name}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-slate-100">
                        {n.meaning}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {n.desc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Sınıflandırma */}
      {activeTab === 'siniflandirma' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#A16207] dark:text-amber-400">
                {Object.keys(classifyAnswers).length}/{CLASSIFY_CASES.length}
              </span>{' '}
              · Doğru:{' '}
              <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                {classifyScore}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setClassifyAnswers({})}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Sıfırla
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CLASSIFY_CASES.map((c) => {
              const userAns = classifyAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="text-xs font-bold text-[#A16207] dark:text-amber-400">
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
                              setClassifyAnswers((prev) => ({
                                ...prev,
                                [c.id]: opt,
                              }))
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              showGood
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : showBad
                                  ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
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
              <span className="font-mono tabular-nums text-[#A16207] dark:text-amber-400">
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
                  <p className="text-xs font-bold text-[#A16207] dark:text-amber-400">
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
                                  ? 'border-[#A16207] bg-amber-50 dark:border-amber-500 dark:bg-amber-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-amber-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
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
