import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TourismPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'olusturucu' | 'eslestirme' | 'test';

const GUIDE_CARDS = [
  {
    title: '1. Vacation Types & Attractions',
    items: [
      {
        label: 'Holiday / Vacation Types',
        desc: 'cultural holiday (kültür tatili), seaside/beach vacation (deniz tatili), winter holiday (kış tatili), countryside holiday (kırsal tatil), cruise (gemi turu).',
      },
      {
        label: 'Tourist Attractions',
        desc: 'ancient city (antik kent), museum, castle, palace, monument (anıt), square (meydan), amphitheatre, national park, waterfall (şelale).',
      },
      {
        label: 'Asking About a Trip',
        desc: '“What are some tourist attractions there?” / “What did you like most about the city?”',
      },
    ],
    tip: 'Sorularda “ruins, temples, ancient history” geçiyorsa yanıt genelde “historic / cultural holiday”dir.',
  },
  {
    title: '2. Accommodation & Weather',
    items: [
      {
        label: 'Accommodation (Konaklama)',
        desc: 'five-star hotel, all-inclusive resort (her şey dâhil tatil köyü), boutique hotel, bed and breakfast (oda + kahvaltı), guesthouse (pansiyon), hostel, campsite.',
      },
      {
        label: 'Weather & Climate',
        desc: 'warm (ılık), mild (ılıman), sunny, hot and dry, rainy, freezing, snowy, Mediterranean climate (Akdeniz iklimi).',
      },
      {
        label: 'Traditional Cuisine',
        desc: 'local dishes (yerel yemekler), delicious, spicy, tasty, street food, dessert.',
      },
    ],
    tip: '“Where did you stay?” sorusunun cevabı daima bir konaklama türüdür (hotel, hostel, guesthouse vb.).',
  },
  {
    title: '3. Describing Places (Adjectives)',
    items: [
      {
        label: 'Positive Impressions',
        desc: 'breathtaking (nefes kesici), fascinating (büyüleyici), magnificent (muhteşem), peaceful (huzurlu), authentic (özgün), unforgettable (unutulmaz), affordable (uygun fiyatlı).',
      },
      {
        label: 'History & Crowd',
        desc: 'ancient (eski çağdan kalma), historic (tarihî), modern, crowded (kalabalık), bustling (hareketli), quiet (sakin), rural (kırsal), urban (kentsel).',
      },
      {
        label: 'Common Question',
        desc: '“How was your trip?” → “It was incredible! Everything was fascinating.”',
      },
    ],
    tip: '“Expensive / cheap / affordable” fiyat bildirirken “crowded / peaceful” ortamı anlatır.',
  },
  {
    title: '4. Present Perfect & Past Simple',
    items: [
      {
        label: 'Experience: Have you ever + V₃?',
        desc: '“Have you ever visited Ephesus?” → “Yes, I have.” / “No, I have never been to Ephesus.”',
      },
      {
        label: 'Key Time Words',
        desc: 'ever (hiç), never (hiç/asla), just (henüz yeni), already (çoktan), yet (henüz — olumsuz/soru), since (-den beri), for (süre).',
      },
      {
        label: 'Past Simple vs. Present Perfect',
        desc: 'Belirli geçmiş zaman varsa Past Simple: “I went to Antalya **last summer**.” Zaman belirsizse / deneyimse Present Perfect: “I **have visited** Antalya **twice**.”',
      },
    ],
    tip: 'Soru kökünde “yesterday, last year, in 2022, two days ago” görürsen V₂ (Past Simple) seç!',
  },
];

const DESTINATIONS = [
  {
    id: 'cappadocia',
    name: 'Cappadocia',
    trDat: 'Kapadokya’ya',
    v2: 'visited Cappadocia last spring',
    v2Tr: 'geçen ilkbaharda Kapadokya’yı ziyaret ettim',
    v3: 'have visited Cappadocia twice',
    v3Tr: 'Kapadokya’yı iki kez ziyaret ettim',
    type: 'cultural holiday',
    typeTr: 'kültür tatili',
    stay: 'boutique cave hotel',
    stayTr: 'butik mağara otelde',
    climate: 'dry and mild',
    mustSee: 'fairy chimneys and hot-air balloons',
    mustSeeTr: 'peribacalarını ve sıcak hava balonlarını',
    adj: 'breathtaking',
  },
  {
    id: 'ephesus',
    name: 'Ephesus',
    trDat: 'Efes’e',
    v2: 'explored Ephesus in 2023',
    v2Tr: '2023’te Efes’i gezdim',
    v3: 'have explored Ephesus before',
    v3Tr: 'daha önce Efes’i gezdim',
    type: 'historic holiday',
    typeTr: 'tarih tatili',
    stay: 'guesthouse in Selçuk',
    stayTr: 'Selçuk’ta bir pansiyonda',
    climate: 'warm and sunny',
    mustSee: 'Library of Celsus and the ancient theatre',
    mustSeeTr: 'Celsus Kütüphanesini ve antik tiyatroyu',
    adj: 'fascinating',
  },
  {
    id: 'antalya',
    name: 'Antalya',
    trDat: 'Antalya’ya',
    v2: 'went to Antalya last July',
    v2Tr: 'geçen temmuz Antalya’ya gittim',
    v3: 'have been to Antalya many times',
    v3Tr: 'Antalya’da pek çok kez bulundum',
    type: 'seaside vacation',
    typeTr: 'deniz tatili',
    stay: 'all-inclusive resort',
    stayTr: 'her şey dâhil bir tatil köyünde',
    climate: 'hot and sunny',
    mustSee: 'Kaleiçi and Düden Waterfall',
    mustSeeTr: 'Kaleiçi’ni ve Düden Şelalesi’ni',
    adj: 'unforgettable',
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    trDat: 'İstanbul’a',
    v2: 'travelled to Istanbul last month',
    v2Tr: 'geçen ay İstanbul’a seyahat ettim',
    v3: 'have already travelled to Istanbul',
    v3Tr: 'İstanbul’a çoktan seyahat ettim',
    type: 'cultural holiday',
    typeTr: 'kültür tatili',
    stay: 'five-star hotel near the Bosphorus',
    stayTr: 'Boğaz yakınındaki beş yıldızlı bir otelde',
    climate: 'mild and breezy',
    mustSee: 'Topkapı Palace and Galata Tower',
    mustSeeTr: 'Topkapı Sarayı’nı ve Galata Kulesi’ni',
    adj: 'magnificent',
  },
  {
    id: 'rome',
    name: 'Rome',
    trDat: 'Roma’ya',
    v2: 'saw the Colosseum in Rome last summer',
    v2Tr: 'geçen yaz Roma’da Kolezyum’u gördüm',
    v3: 'have never been to Rome yet',
    v3Tr: 'henüz hiç Roma’da bulunmadım',
    type: 'historic holiday',
    typeTr: 'tarih tatili',
    stay: 'bed and breakfast',
    stayTr: 'oda–kahvaltı hizmetli bir tesiste',
    climate: 'warm Mediterranean',
    mustSee: 'the Colosseum and Trevi Fountain',
    mustSeeTr: 'Kolezyum’u ve Aşk Çeşmesi’ni',
    adj: 'historic',
  },
];

type SentenceMode = 'present-perfect' | 'past-simple' | 'recommend';

interface MatchCase {
  id: number;
  prompt: string;
  options: string[];
  correct: string;
  note: string;
}

const MATCH_CASES: MatchCase[] = [
  {
    id: 1,
    prompt: 'A hotel where breakfast, lunch, dinner, and drinks are all included in the price.',
    options: ['all-inclusive resort', 'campsite', 'bed and breakfast'],
    correct: 'all-inclusive resort',
    note: 'Her şey dâhil tatil tesisine “all-inclusive resort” denir.',
  },
  {
    id: 2,
    prompt: 'A very old city with ruins like temples and amphitheatres.',
    options: ['ancient city', 'shopping mall', 'airport'],
    correct: 'ancient city',
    note: 'Tarihî kalıntılara sahip eski yerleşim “ancient city” (antik kent)tir.',
  },
  {
    id: 3,
    prompt: 'We stayed in a small, cozy place that only offered a room and morning meal.',
    options: ['bed and breakfast', 'five-star resort', 'cruise ship'],
    correct: 'bed and breakfast',
    note: 'Sadece oda ve kahvaltı sunan konaklama türü “bed and breakfast”tır.',
  },
  {
    id: 4,
    prompt: 'Have you ____ tried traditional Turkish coffee in Istanbul?',
    options: ['ever', 'since', 'last'],
    correct: 'ever',
    note: 'Soru cümlelerinde deneyim sormak için “ever” (hiç) kullanılır.',
  },
  {
    id: 5,
    prompt: 'She has lived in London ____ 2019.',
    options: ['since', 'for', 'yet'],
    correct: 'since',
    note: 'Başlangıç yılı verildiğinde (2019) “since” (-den beri) kullanılır.',
  },
  {
    id: 6,
    prompt: 'They have travelled across Europe ____ three weeks.',
    options: ['for', 'since', 'ago'],
    correct: 'for',
    note: 'Süre uzunluğu verildiğinde (“three weeks”) “for” kullanılır.',
  },
  {
    id: 7,
    prompt: 'What does “breathtaking” mean?',
    options: ['nefes kesici / hayranlık uyandıran', 'sıkıcı / tekdüze', 'pahalı / lüks'],
    correct: 'nefes kesici / hayranlık uyandıran',
    note: 'Muhteşem manzaraları ve yerleri nitelemek için kullanılan güçlü olumlu sıfattır.',
  },
  {
    id: 8,
    prompt: 'No, I haven’t packed my suitcase ____.',
    options: ['yet', 'already', 'just'],
    correct: 'yet',
    note: 'Olumsuz Present Perfect cümlelerin sonunda “yet” (henüz) kullanılır.',
  },
  {
    id: 9,
    prompt: 'If you like quiet nature, green hills, and fresh air, you prefer a ____.',
    options: ['countryside holiday', 'crowded city tour', 'winter skiing trip'],
    correct: 'countryside holiday',
    note: 'Sakin doğa ve temiz hava içeren tatil “countryside holiday” (kırsal tatil)dir.',
  },
  {
    id: 10,
    prompt: 'Which word is a SYNONYM for “accommodation”?',
    options: ['place to stay', 'local food', 'ticket price'],
    correct: 'place to stay',
    note: '“Accommodation” kalacak yer / konaklama demektir.',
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
    stem: 'Emma: “Have you ever been to Cappadocia?” · Berk: “Yes, I ____ there last summer.”',
    options: ['have gone', 'went', 'go', 'will go'],
    correctIndex: 1,
    explanation: '“last summer” belirli bir geçmiş zaman belirttiği için Past Simple (“went”) kullanılır.',
  },
  {
    id: 2,
    stem: 'Which question asks about ACCOMMODATION?',
    options: [
      'How did you travel there?',
      'Where did you stay during your trip?',
      'What did you eat for dinner?',
      'Who did you go with?',
    ],
    correctIndex: 1,
    explanation: 'Konaklama sorusu “Where did you stay?” (Nerede kaldınız?) kalıbıdır.',
  },
  {
    id: 3,
    stem: '“I love visiting ancient ruins, museums, and castles.” Which vacation type fits best?',
    options: [
      'Winter holiday',
      'Cultural / historic holiday',
      'Seaside holiday',
      'Beach camping',
    ],
    correctIndex: 1,
    explanation: 'Müze, kale ve antik kalıntılar kültür/tarih tatilini (“cultural/historic holiday”) tanımlar.',
  },
  {
    id: 4,
    stem: 'Choose the CORRECT sentence.',
    options: [
      'I have visited Ephesus two years ago.',
      'She has never see a waterfall before.',
      'They have already booked their flight tickets.',
      'He stayed in Antalya since five days.',
    ],
    correctIndex: 2,
    explanation: 'C seçeneği doğrudur: “already” + Present Perfect (“have booked”). Diğerlerinde zaman zarfı veya fiil biçimi hatalıdır.',
  },
  {
    id: 5,
    stem: 'Selin: “What is the weather like in Antalya in July?” · Can: “It is usually ____.”',
    options: [
      'freezing and snowy',
      'hot and sunny',
      'cold and icy',
      'foggy and stormy',
    ],
    correctIndex: 1,
    explanation: 'Temmuz ayında Akdeniz iklimindeki Antalya sıcak ve güneşli (“hot and sunny”) olur.',
  },
  {
    id: 6,
    stem: '“The city was very ____; there were too many tourists and cars everywhere.”',
    options: ['peaceful', 'quiet', 'crowded', 'empty'],
    correctIndex: 2,
    explanation: 'Çok fazla turist ve araba olması şehrin kalabalık (“crowded”) olduğunu gösterir.',
  },
  {
    id: 7,
    stem: 'We haven’t decided where to go on holiday ____.',
    options: ['already', 'just', 'yet', 'ever'],
    correctIndex: 2,
    explanation: 'Olumsuz Present Perfect cümlelerin sonunda “yet” (henüz) kullanılır.',
  },
  {
    id: 8,
    stem: '“How long have you been in Rome?” — “____ Monday.”',
    options: ['Since', 'For', 'Ago', 'Last'],
    correctIndex: 0,
    explanation: 'Başlangıç noktası verildiğinde (“Monday”) “since” (-den beri) kullanılır.',
  },
];

export default function TourismPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TourismPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [destId, setDestId] = useState('cappadocia');
  const [mode, setMode] = useState<SentenceMode>('present-perfect');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('eng-6');
  const dest = DESTINATIONS.find((d) => d.id === destId) ?? DESTINATIONS[0];

  const built = useMemo(() => {
    if (mode === 'present-perfect') {
      return {
        en: `I ${dest.v3}. It is a ${dest.adj} destination!`,
        tr: `${dest.v3Tr}. Gerçekten ${dest.adj === 'breathtaking' ? 'nefes kesici' : dest.adj === 'fascinating' ? 'büyüleyici' : dest.adj === 'unforgettable' ? 'unutulmaz' : dest.adj === 'magnificent' ? 'muhteşem' : 'tarihî'} bir yer!`,
        rule: 'Present Perfect (have/has + V₃) → belirli tarih vermeden deneyim anlatır.',
      };
    }
    if (mode === 'past-simple') {
      return {
        en: `I ${dest.v2} and stayed at a ${dest.stay}.`,
        tr: `${dest.v2Tr} ve ${dest.stayTr} kaldım.`,
        rule: 'Past Simple (V₂) → “last spring / in 2023 / last month” gibi belirli zamanlarda kullanılır.',
      };
    }
    return {
      en: `You should go to ${dest.name} for a ${dest.type} and see ${dest.mustSee}.`,
      tr: `${dest.trDat} ${dest.typeTr} için gitmeli ve mutlaka ${dest.mustSeeTr} görmelisin.`,
      rule: 'Tavsiye kalıbı: You should + V₁ ...',
    };
  }, [dest, mode]);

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-6' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-violet-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İngilizce · Unit 7’ye Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6D28D9] dark:text-violet-400">
            İngilizce · Unit 7 · Travel & Culture
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Tourism
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Tatil türlerini, konaklama seçeneklerini, hava durumunu ve{' '}
            <strong>Present Perfect vs. Past Simple</strong> kullanımını rota
            kartları, eşleştirme ve çözümlü testle çalış.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('eng-6')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Unit 7 Tamamlandı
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
            { id: 'rehber', label: 'Vocabulary & Grammar', icon: BookOpen },
            { id: 'olusturucu', label: 'Trip Card Builder', icon: SlidersHorizontal },
            { id: 'eslestirme', label: 'Matching (10)', icon: Compass },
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
                  ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-violet-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Guide */}
      {activeTab === 'rehber' && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {GUIDE_CARDS.map((card) => (
            <section
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className="h-1 w-10 rounded-full bg-[#6D28D9]"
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
              <p className="mt-3 rounded-lg bg-violet-50/70 px-3 py-2 text-[11.5px] leading-relaxed text-violet-950 dark:bg-violet-950/30 dark:text-violet-200">
                <strong>LGS İpucu:</strong> {card.tip}
              </p>
            </section>
          ))}
        </div>
      )}

      {/* TAB 2: Trip Card Builder */}
      {activeTab === 'olusturucu' && (
        <div className="mt-6 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
              Rota Kartı & Zaman Kalıbı Oluşturucu
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DESTINATIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDestId(d.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    destId === d.id
                      ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {d.name}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <p className="font-bold text-slate-500 dark:text-slate-400">
                  Vacation Type
                </p>
                <p className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                  {dest.type}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <p className="font-bold text-slate-500 dark:text-slate-400">
                  Accommodation
                </p>
                <p className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                  {dest.stay}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <p className="font-bold text-slate-500 dark:text-slate-400">
                  Climate
                </p>
                <p className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                  {dest.climate}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-[#F9F8F6] p-3 text-xs dark:border-slate-700 dark:bg-slate-800/50">
                <p className="font-bold text-slate-500 dark:text-slate-400">
                  Must-See
                </p>
                <p className="mt-0.5 font-bold text-slate-900 dark:text-slate-100">
                  {dest.mustSee}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {(
                [
                  { id: 'present-perfect', label: 'Present Perfect (Deneyim)' },
                  { id: 'past-simple', label: 'Past Simple (Belirli Zaman)' },
                  { id: 'recommend', label: 'Should (Tavsiye)' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    mode === m.id
                      ? 'border-[#6D28D9] bg-violet-50 text-[#6D28D9] dark:border-violet-500 dark:bg-violet-950/40 dark:text-violet-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-violet-200 bg-[#F9F8F6] p-5 dark:border-violet-900/60 dark:bg-slate-800/60">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6D28D9] dark:text-violet-400">
                Örnek Cümle
              </p>
              <p className="mt-2 font-display text-xl font-extrabold leading-snug text-slate-900 dark:text-slate-100">
                “{built.en}”
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                <strong>Anlamı:</strong> {built.tr}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#6D28D9] dark:text-violet-300">
                Kural: {built.rule}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Matching */}
      {activeTab === 'eslestirme' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#6D28D9] dark:text-violet-400">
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
                    <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
                      Item {c.id}
                    </p>
                    <p className="mt-2 rounded-lg bg-[#F9F8F6] p-3.5 text-sm font-medium leading-relaxed text-slate-900 dark:bg-slate-800/60 dark:text-slate-100">
                      {c.prompt}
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
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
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
              <span className="font-mono tabular-nums text-[#6D28D9] dark:text-violet-400">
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
                  <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
                    Question {q.id}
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
                                  ? 'border-[#6D28D9] bg-violet-50 dark:border-violet-500 dark:bg-violet-950/30'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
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
