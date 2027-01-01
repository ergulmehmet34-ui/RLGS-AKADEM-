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

interface ForeignPolicyPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'tablo' | 'eslestirme' | 'test';

const SUMMARY_CARDS = [
  {
    title: '1. Temel İlkeler ve Amaçlar',
    items: [
      {
        label: '“Yurtta Sulh, Cihanda Sulh”',
        desc: 'Atatürk dönemi dış politikasının temelini barışçılık ve uluslararası hukuka saygı oluşturur.',
      },
      {
        label: 'Tam Bağımsızlık ve Gerçekçilik',
        desc: 'Ülke çıkarları korunurken hayalci ve yayılmacı hedeflerden uzak durulmuş, gerçekçi adımlar atılmıştır.',
      },
      {
        label: 'Mütekabiliyet (Karşılıklılık)',
        desc: 'Devletler arası ilişkilerde eşitlik ilkesi gözetilmiş; diğer devletlerin tutumuna aynı şekilde karşılık verilmiştir.',
      },
    ],
    note: 'Türkiye, dış politika sorunlarını savaş yerine diplomasi ve uluslararası antlaşmalar yoluyla çözmeyi önceliklendirmiştir.',
  },
  {
    title: '2. Lozan Sonrası Çözülen Sorunlar',
    items: [
      {
        label: 'Yabancı Okullar (1925–1926)',
        desc: 'Tevhid-i Tedrisat Kanunu ile tüm okullar MEB’e bağlandı; konu Türkiye’nin iç meselesi sayılarak dış müdahale reddedildi.',
      },
      {
        label: 'Musul / Irak Sınırı (1926)',
        desc: 'Şeyh Said İsyanı nedeniyle askerî harekât yapılamadı. 1926 Ankara Antlaşması ile Musul Irak’a bırakıldı; petrol gelirlerinden 25 yıl %10 pay alındı.',
      },
      {
        label: 'Dış Borçlar ve Nüfus Mübadelesi',
        desc: 'Dış borçlar (1929 krizi sonrası) taksitlendirildi. Yunanistan’la yaşanan yerleşik (etabli) sorunu 1930’da çözüldü ve dostluk süreci başladı.',
      },
    ],
    note: 'Musul’un kaybedilmesi Misak-ı Millî’den verilen bir tavizdir; Yabancı Okullar ise tam bağımsızlığa uygun çözülmüştür.',
  },
  {
    title: '3. Barış İttifakları ve Montrö (1932–1937)',
    items: [
      {
        label: 'Milletler Cemiyeti’ne Üyelik (1932)',
        desc: 'İspanya’nın önerisi ve Yunanistan’ın desteğiyle Türkiye davet edilerek 18 Temmuz 1932’de üye oldu.',
      },
      {
        label: 'Balkan Antantı (1934) ve Sadabat Paktı (1937)',
        desc: 'Almanya ve İtalya’nın yayılmacı politikalarına karşı batı sınırını Balkan Antantı (TaYYaR), doğu sınırını Sadabat Paktı ile güvenceye aldı.',
      },
      {
        label: 'Montrö Boğazlar Sözleşmesi (1936)',
        desc: 'Uluslararası Boğazlar Komisyonu kaldırıldı; Boğazların tam egemenliği ve askerî denetimi Türkiye’ye geçti.',
      },
    ],
    note: 'Montrö, Lozan’da tam sağlanamayan Boğazlar egemenliğini Türkiye lehine kesinleştirmiştir.',
  },
  {
    title: '4. Hatay Sorunu ve Anavatana Katılımı',
    items: [
      {
        label: 'Atatürk’ün Kararlılığı',
        desc: '“Hatay benim şahsi meselemdir.” ve “Kırk asırlık Türk yurdu düşman elinde esir kalamaz!” sözleriyle kararlılığını vurguladı.',
      },
      {
        label: 'Bağımsız Hatay Devleti (1938)',
        desc: 'Milletler Cemiyeti’nin kararı ve Türkiye’nin diplomatik mücadelesiyle 1938’de Hatay Devleti kuruldu (Cumhurbaşkanı Tayfur Sökmen).',
      },
      {
        label: 'Anavatana Katılım (30 Haziran 1939)',
        desc: 'Hatay Millet Meclisi kararıyla Türkiye’ye katıldı. Bu gelişme Atatürk’ün vefatından sonra gerçekleşmiştir.',
      },
    ],
    note: 'Hatay’ın katılımıyla güney sınırımız Misak-ı Millî’ye uygun şekilde son biçimini almıştır.',
  },
];

const TREATY_ROWS = [
  {
    name: 'Milletler Cemiyeti',
    date: '18 Temmuz 1932',
    participants: 'Türkiye davet edilerek üye oldu (İspanya–Yunanistan)',
    goal: 'Dünya barışına katkı ve uluslararası iş birliği',
  },
  {
    name: 'Balkan Antantı',
    date: '9 Şubat 1934 (Atina)',
    participants: 'Türkiye, Yunanistan, Yugoslavya, Romanya (TaYYaR)',
    goal: 'Almanya ve İtalya tehdidine karşı batı sınırını korumak',
  },
  {
    name: 'Montrö Boğazlar Sözleşmesi',
    date: '20 Temmuz 1936 (İsviçre)',
    participants: 'Türkiye, İngiltere, Fransa, SSCB, Balkan ülkeleri',
    goal: 'Komisyonu kaldırıp Boğazlarda tam egemenlik sağlamak',
  },
  {
    name: 'Sadabat Paktı',
    date: '8 Temmuz 1937 (Tahran)',
    participants: 'Türkiye, İran, Irak, Afganistan',
    goal: 'İtalya tehdidine karşı doğu sınırını güvenceye almak',
  },
  {
    name: 'Hatay’ın Katılımı',
    date: '30 Haziran 1939',
    participants: 'Hatay Millet Meclisi kararı',
    goal: 'Misak-ı Millî doğrultusunda Hatay’ı anavatana katmak',
  },
];

const TIMELINE = [
  {
    year: '1925–26',
    title: 'Yabancı Okullar',
    desc: 'İç mesele sayılarak MEB denetimine alındı.',
  },
  {
    year: '1926',
    title: 'Ankara Antlaşması (Musul)',
    desc: 'Musul Irak’a bırakıldı; petrol gelirinden %10 pay alındı.',
  },
  {
    year: '1930',
    title: 'Nüfus Mübadelesi Çözümü',
    desc: 'Etabli anlaşmazlığı bitti; Türk–Yunan dostluğu başladı.',
  },
  {
    year: '1932',
    title: 'Milletler Cemiyeti',
    desc: 'Türkiye davet üzerine dünya barışı için üye oldu.',
  },
  {
    year: '1934',
    title: 'Balkan Antantı',
    desc: 'Batı sınırı Türkiye, Yunanistan, Yugoslavya ve Romanya ile korundu.',
  },
  {
    year: '1936–37',
    title: 'Montrö ve Sadabat Paktı',
    desc: 'Boğazlarda tam egemenlik sağlandı; doğu sınırı güvenceye alındı.',
  },
  {
    year: '1938',
    title: 'Hatay Devleti Kuruldu',
    desc: 'Tayfur Sökmen cumhurbaşkanlığında bağımsız devlet.',
  },
  {
    year: '1939',
    title: 'Hatay Türkiye’ye Katıldı',
    desc: 'Atatürk’ün vefatından sonra anavatanla birleşti.',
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
    clue: 'Türkiye, Yunanistan, Yugoslavya ve Romanya’nın batı sınırlarını korumak için imzaladığı ittifak.',
    options: ['Balkan Antantı', 'Sadabat Paktı', 'Montrö Sözleşmesi'],
    correct: 'Balkan Antantı',
    note: '9 Şubat 1934’te Atina’da imzalanmıştır (TaYYaR).',
  },
  {
    id: 2,
    clue: 'Uluslararası Boğazlar Komisyonu’nun kaldırılarak tam egemenliğin Türkiye’ye geçtiği sözleşme.',
    options: [
      'Montrö Boğazlar Sözleşmesi',
      '1926 Ankara Antlaşması',
      'Lozan Barış Antlaşması',
    ],
    correct: 'Montrö Boğazlar Sözleşmesi',
    note: '20 Temmuz 1936’da imzalanarak Lozan’daki kısıtlamayı kaldırmıştır.',
  },
  {
    id: 3,
    clue: 'İtalya’nın yayılmacı politikasına karşı Türkiye, İran, Irak ve Afganistan’ın kurduğu ittifak.',
    options: ['Sadabat Paktı', 'Balkan Antantı', 'Milletler Cemiyeti'],
    correct: 'Sadabat Paktı',
    note: '8 Temmuz 1937’de Tahran’da imzalanarak doğu sınırını güvenceye almıştır.',
  },
  {
    id: 4,
    clue: 'Fransa ve diğer devletlerin müdahale isteğine rağmen iç mesele sayılarak MEB’e bağlanan konu.',
    options: ['Yabancı Okullar Sorunu', 'Musul Sorunu', 'Dış Borçlar Sorunu'],
    correct: 'Yabancı Okullar Sorunu',
    note: 'Tevhid-i Tedrisat Kanunu çerçevesinde Türkiye’nin bağımsızlık ilkesine uygun çözülmüştür.',
  },
  {
    id: 5,
    clue: '“Kırk asırlık Türk yurdu düşman elinde esir kalamaz!” sözünün söylendiği dış politika sorunu.',
    options: ['Hatay Sorunu', 'Nüfus Mübadelesi', 'Musul Sorunu'],
    correct: 'Hatay Sorunu',
    note: 'Hatay, 1938’de bağımsız devlet olmuş ve 30 Haziran 1939’da Türkiye’ye katılmıştır.',
  },
  {
    id: 6,
    clue: 'İçerideki Şeyh Said İsyanı yüzünden Türkiye aleyhine sonuçlanan dış politika sorunu.',
    options: ['Musul Sorunu', 'Yabancı Okullar', 'Nüfus Mübadelesi'],
    correct: 'Musul Sorunu',
    note: '1926 Ankara Antlaşması’yla Musul Irak’a bırakılmıştır.',
  },
  {
    id: 7,
    clue: 'Yunanistan ile yaşanan “etabli” (yerleşik) anlaşmazlığını konu alan süreç.',
    options: ['Nüfus Mübadelesi', 'Dış Borçlar', 'Sadabat Paktı'],
    correct: 'Nüfus Mübadelesi',
    note: '1930’da çözülmüş ve iki ülke arasında uzun süreli dostluk dönemi başlamıştır.',
  },
  {
    id: 8,
    clue: 'Devletler arası ilişkilerde eşit davranma ve aynı şekilde karşılık verme ilkesi.',
    options: ['Mütekabiliyet', 'Devletçilik', 'Yayılmacılık'],
    correct: 'Mütekabiliyet',
    note: 'Türk dış politikasında karşılıklılık (mütekabiliyet) temel ilkelerden biridir.',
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
    stem: 'Atatürk döneminde Türkiye’nin Balkan Antantı ve Sadabat Paktı’nı imzalamasındaki temel ortak amaç nedir?',
    options: [
      'Yeni topraklar fethetmek',
      'II. Dünya Savaşı öncesinde sınır güvenliğini ve bölgesel barışı sağlamak',
      'Yabancı okulları tamamen kapatmak',
      'Boğazları uluslararası komisyona bırakmak',
    ],
    correctIndex: 1,
    explanation: 'Her iki ittifak da Almanya ve İtalya tehdidine karşı Türkiye’nin batı ve doğu sınırlarını güvence altına almıştır.',
  },
  {
    id: 2,
    stem: 'Montrö Boğazlar Sözleşmesi’nin (1936) Türkiye açısından en önemli sonucu aşağıdakilerden hangisidir?',
    options: [
      'Musul’un Türkiye’ye katılması',
      'Dış borçların tamamen silinmesi',
      'Uluslararası Boğazlar Komisyonu’nun kaldırılarak tam egemenliğin sağlanması',
      'Hatay’ın Fransa’ya bırakılması',
    ],
    correctIndex: 2,
    explanation: 'Montrö ile Boğazlarda askerî denetim ve tam egemenlik Türkiye’ye geçmiştir.',
  },
  {
    id: 3,
    stem: 'Türkiye’nin Yabancı Okullar sorununda dış müdahaleyi kesin olarak reddetmesi hangi ilkeyle doğrudan ilgilidir?',
    options: ['Tam bağımsızlık', 'Yayılmacılık', 'Ekonomik taviz', 'Sömürgecilik'],
    correctIndex: 0,
    explanation: 'Eğitim işleri egemen bir devletin iç meselesidir; bu nedenle dış baskı kabul edilmemiştir.',
  },
  {
    id: 4,
    stem: 'Aşağıdaki devletlerden hangisi Sadabat Paktı’nın (1937) üyelerinden biri DEĞİLDİR?',
    options: ['Türkiye', 'İran', 'Yunanistan', 'Afganistan'],
    correctIndex: 2,
    explanation: 'Sadabat Paktı üyeleri Türkiye, İran, Irak ve Afganistan’dır. Yunanistan Balkan Antantı üyesidir.',
  },
  {
    id: 5,
    stem: 'Musul sorununun 1926 Ankara Antlaşması ile Türkiye aleyhine sonuçlanmasında aşağıdaki iç gelişmelerden hangisi etkili olmuştur?',
    options: [
      'Menemen Olayı',
      'Şeyh Said İsyanı',
      'Harf İnkılabı',
      'Serbest Cumhuriyet Fırkası’nın kapanması',
    ],
    correctIndex: 1,
    explanation: 'Şeyh Said İsyanı nedeniyle Türkiye askerî gücünü bölgeye yöneltememiş, Musul kaybedilmiştir.',
  },
  {
    id: 6,
    stem: 'Türkiye’nin 1932’de Milletler Cemiyeti’ne davet edilerek üye olması aşağıdakilerden hangisinin göstergesidir?',
    options: [
      'Savaşçı bir politika izlediğinin',
      'Barışçıl dış politikasının uluslararası toplumca takdir edildiğinin',
      'Misak-ı Millî’den tamamen vazgeçtiğinin',
      'Ekonomik krizden hiç etkilenmediğinin',
    ],
    correctIndex: 1,
    explanation: 'Türkiye başvuru yapmadan, İspanya’nın önerisi ve Yunanistan’ın desteğiyle barışa katkısı nedeniyle davet edilmiştir.',
  },
  {
    id: 7,
    stem: 'Hatay’ın anavatana katılmasıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?',
    options: [
      'Lozan Antlaşması ile hemen Türkiye’ye bağlanmıştır.',
      'Atatürk’ün vefatından sonra 1939’da Türkiye’ye katılmıştır.',
      'Balkan Antantı’yla birlikte çözülmüştür.',
      'Askerî savaş sonucunda alınmıştır.',
    ],
    correctIndex: 1,
    explanation: '1938’de bağımsız Hatay Devleti kurulmuş, 30 Haziran 1939’da Meclis kararıyla Türkiye’ye katılmıştır.',
  },
  {
    id: 8,
    stem: 'Türkiye ile Yunanistan arasında 1930’da Nüfus Mübadelesi (Etabli) sorununun çözülmesi aşağıdaki gelişmelerden hangisine zemin hazırlamıştır?',
    options: [
      'İki ülke arasında savaş çıkmasına',
      'Türk–Yunan dostluğuna ve Balkan Antantı’na',
      'Boğazlar Komisyonu’nun kurulmasına',
      'Sadabat Paktı’nın dağılmasına',
    ],
    correctIndex: 1,
    explanation: 'Sorunun çözümüyle başlayan dostluk, Türkiye’nin Milletler Cemiyeti’ne girişinde ve Balkan Antantı’nda etkili olmuştur.',
  },
];

export default function ForeignPolicyPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ForeignPolicyPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('ink-6');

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
            unitId: 'ink-6',
          })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#C2410C] dark:text-slate-400 dark:hover:text-orange-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İnkılap Tarihi · 6. Üniteye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#C2410C] dark:text-orange-400">
            T.C. İnkılap Tarihi · 6. Ünite
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Atatürk Dönemi Türk Dış Politikası
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Temel ilkelerden Lozan sonrası çözümlere, Balkan Antantı–Montrö–Sadabat
            Paktı ittifaklarından Hatay’ın anavatana katılımına kadar tüm süreci
            karşılaştırmalı tablo ve testle pekiştir.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('ink-6')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              6. Ünite Tamamlandı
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
            { id: 'tablo', label: 'Antlaşmalar ve Kronoloji', icon: GitCompare },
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

      {/* TAB 2: Antlaşmalar ve Kronoloji */}
      {activeTab === 'tablo' && (
        <div className="mt-6 space-y-6">
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Barış İttifakları ve Diplomatik Başarılar
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#F9F8F6] text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Gelişme
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Tarih / Yer
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Katılanlar
                    </th>
                    <th className="border-b border-slate-200 px-5 py-3 font-bold dark:border-slate-700">
                      Temel Amaç / Sonuç
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {TREATY_ROWS.map((row) => (
                    <tr
                      key={row.name}
                      className="border-b border-slate-100 last:border-b-0 dark:border-slate-800"
                    >
                      <td className="px-5 py-3.5 font-bold text-[#C2410C] dark:text-orange-400">
                        {row.name}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-slate-800 dark:text-slate-200">
                        {row.date}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {row.participants}
                      </td>
                      <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                        {row.goal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Kronoloji (1925–1939)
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
