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

interface AdventuresPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'olusturucu' | 'eslestirme' | 'test';

const GUIDE_CARDS = [
  {
    title: '1. Extreme Sports (Air · Water · Land)',
    items: [
      {
        label: 'Air (Hava Sporları)',
        desc: 'skydiving (paraşütle atlama), paragliding (yamaç paraşütü), hang-gliding (yelkenkanat), bungee jumping (halatla atlama).',
      },
      {
        label: 'Water (Su Sporları)',
        desc: 'rafting, scuba diving (tüplü dalış), kayaking (kano), windsurfing (rüzgâr sörfü), underwater hockey.',
      },
      {
        label: 'Land (Kara Sporları)',
        desc: 'caving (mağaracılık), rock climbing (kaya tırmanışı), mountain biking (dağ bisikleti), motor-racing, skateboarding.',
      },
    ],
    tip: 'Soru kökünde “underwater”, “in the sky”, “in a cave” gibi yer ipuçlarına dikkat et.',
  },
  {
    title: '2. Describing Adjectives (Sıfatlar)',
    items: [
      {
        label: 'Olumlu / Heyecan Verici',
        desc: 'exciting (heyecanlı), thrilling (nefes kesici), challenging (zorlayıcı), fascinating (büyüleyici), amusing (eğlenceli), adventurous (maceracı).',
      },
      {
        label: 'Olumsuz / Riskli',
        desc: 'dangerous (tehlikeli), risky (riskli), frightening (korkutucu), scary (ürkütücü), exhausting (yorucu), boring (sıkıcı), disappointing (hayal kırıklığı yaratan).',
      },
      {
        label: 'Kısa Kalıp',
        desc: '“What do you think about rafting?” → “I think it’s thrilling, but a bit risky.”',
      },
    ],
    tip: '“Adrenaline seeker” macera ve heyecan arayan kişi demektir; genelde “exciting / challenging” sıfatlarını kullanır.',
  },
  {
    title: '3. Safety Equipment (Ekipmanlar)',
    items: [
      {
        label: 'Tırmanış ve Mağaracılık',
        desc: 'helmet (kask), rope (ip), harness (emniyet kemeri), torch / flashlight (el feneri), gloves (eldiven).',
      },
      {
        label: 'Su Sporları',
        desc: 'life jacket (can yeleği), paddle (kürek), wetsuit (dalış giysisi), goggles (dalış/yüzme gözlüğü), fins (palet).',
      },
      {
        label: 'Hava ve Tekerlekli Sporlar',
        desc: 'parachute (paraşüt), knee pads (dizlik), elbow pads (dirseklik), wrist guards (bileklik).',
      },
    ],
    tip: 'Ekipman eşleştirme sorularında “keep you safe in the water → life jacket” gibi işlev cümlelerini yakala.',
  },
  {
    title: '4. Prefer · Would Rather · Comparatives',
    items: [
      {
        label: 'prefer + V-ing / Noun + TO + V-ing / Noun',
        desc: '“I prefer rafting to caving.” / “She prefers going scuba diving to doing bungee jumping.”',
      },
      {
        label: 'would rather + V₁ + THAN + V₁',
        desc: '“I would rather try skydiving than go caving.” (Fiil daima yalın kullanılır!)',
      },
      {
        label: 'Comparatives (Karşılaştırma)',
        desc: 'Kısa sıfat + -er than (“safer than, harder than”); uzun sıfat → more/less + sıfat + than (“more exciting than, less dangerous than”).',
      },
    ],
    tip: 'En klasik LGS tuzağı: prefer → “to” + V-ing; would rather → “than” + yalın fiil (V₁)!',
  },
];

const SPORTS = [
  {
    id: 'rafting',
    noun: 'rafting',
    verbPhrase: 'go rafting',
    acc: 'rafting yapmayı',
    dat: 'rafting yapmaya',
    abl: 'rafting yapmaktansa',
  },
  {
    id: 'skydiving',
    noun: 'skydiving',
    verbPhrase: 'try skydiving',
    acc: 'paraşütle atlamayı',
    dat: 'paraşütle atlamaya',
    abl: 'paraşütle atlamaktansa',
  },
  {
    id: 'caving',
    noun: 'caving',
    verbPhrase: 'go caving',
    acc: 'mağaracılık yapmayı',
    dat: 'mağaracılık yapmaya',
    abl: 'mağaracılık yapmaktansa',
  },
  {
    id: 'scuba',
    noun: 'scuba diving',
    verbPhrase: 'do scuba diving',
    acc: 'tüplü dalış yapmayı',
    dat: 'tüplü dalış yapmaya',
    abl: 'tüplü dalış yapmaktansa',
  },
  {
    id: 'climbing',
    noun: 'rock climbing',
    verbPhrase: 'do rock climbing',
    acc: 'kaya tırmanışı yapmayı',
    dat: 'kaya tırmanışı yapmaya',
    abl: 'kaya tırmanışı yapmaktansa',
  },
  {
    id: 'paragliding',
    noun: 'paragliding',
    verbPhrase: 'try paragliding',
    acc: 'yamaç paraşütü yapmayı',
    dat: 'yamaç paraşütü yapmaya',
    abl: 'yamaç paraşütü yapmaktansa',
  },
];

const REASONS = [
  { id: 'exciting', en: 'exciting', comp: 'more exciting', tr: 'daha heyecanlı' },
  { id: 'challenging', en: 'challenging', comp: 'more challenging', tr: 'daha zorlayıcı' },
  { id: 'fascinating', en: 'fascinating', comp: 'more fascinating', tr: 'daha büyüleyici' },
  { id: 'safe', en: 'safe', comp: 'safer', tr: 'daha güvenli' },
  { id: 'entertaining', en: 'entertaining', comp: 'more entertaining', tr: 'daha eğlenceli' },
  { id: 'less_risky', en: 'less risky', comp: 'less risky', tr: 'daha az riskli' },
];

type BuilderMode = 'prefer' | 'rather' | 'compare';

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
    prompt: 'You jump out of a plane and open a large cloth canopy before landing.',
    options: ['skydiving', 'rafting', 'caving'],
    correct: 'skydiving',
    note: 'Uçaktan paraşütle atlama sporu “skydiving”dir.',
  },
  {
    id: 2,
    prompt: 'You need a life jacket and a paddle to move down a fast river.',
    options: ['rafting', 'rock climbing', 'hang-gliding'],
    correct: 'rafting',
    note: '“Life jacket” (can yeleği) ve “paddle” (kürek) rafting ekipmanlarıdır.',
  },
  {
    id: 3,
    prompt: 'A torch (flashlight) and a helmet are essential for exploring dark underground tunnels.',
    options: ['caving', 'windsurfing', 'bungee jumping'],
    correct: 'caving',
    note: 'Karanlık yer altı mağaralarını keşfetme sporu “caving”dir.',
  },
  {
    id: 4,
    prompt: 'You wear a wetsuit, goggles, and fins to explore coral reefs underwater.',
    options: ['scuba diving', 'mountain biking', 'paragliding'],
    correct: 'scuba diving',
    note: 'Su altında dalış ekipmanları “scuba diving” (tüplü dalış) için kullanılır.',
  },
  {
    id: 5,
    prompt: 'What does “challenging” mean?',
    options: ['zorlayıcı', 'sıkıcı', 'güvenli'],
    correct: 'zorlayıcı',
    note: '“Challenging”, beceri ve çaba gerektiren “zorlayıcı” anlamına gelir.',
  },
  {
    id: 6,
    prompt: 'What do you wear to protect your head in almost every extreme sport?',
    options: ['helmet', 'paddle', 'flippers'],
    correct: 'helmet',
    note: 'Başı korumak için takılan koruyucu ekipman “helmet” (kask)tır.',
  },
  {
    id: 7,
    prompt: 'I prefer kayaking ____ bungee jumping.',
    options: ['to', 'than', 'for'],
    correct: 'to',
    note: '“prefer” kalıbında karşılaştırma edatı her zaman “to”dur.',
  },
  {
    id: 8,
    prompt: 'She would rather try paragliding ____ stay at home.',
    options: ['than', 'to', 'of'],
    correct: 'than',
    note: '“would rather” kalıbında karşılaştırma edatı “than”dir.',
  },
  {
    id: 9,
    prompt: 'What does “adrenaline seeker” mean?',
    options: ['macera ve heyecan arayan kişi', 'evde dinlenmeyi seven kişi', 'yüksekten korkan kişi'],
    correct: 'macera ve heyecan arayan kişi',
    note: 'Ekstrem sporlardan hoşlanan cesur kişiler için kullanılır.',
  },
  {
    id: 10,
    prompt: 'Which sport is a WATER sport?',
    options: ['windsurfing', 'rock climbing', 'hang-gliding'],
    correct: 'windsurfing',
    note: '“Windsurfing” (rüzgâr sörfü) su sporudur; diğerleri kara ve hava sporudur.',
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
    stem: 'Which sentence is grammatically CORRECT?',
    options: [
      'I prefer skydiving than caving.',
      'I would rather to go rafting than stay home.',
      'I prefer going rafting to exploring caves.',
      'I would rather going caving than do scuba diving.',
    ],
    correctIndex: 2,
    explanation: 'Doğru kalıp: “prefer + V-ing + to + V-ing”dir. “would rather” ise “V₁ + than + V₁” ister.',
  },
  {
    id: 2,
    stem: 'Ali: “What do you think about bungee jumping?” · Ece: “____. I’m afraid of heights.”',
    options: [
      'It’s my favourite sport',
      'I think it’s too scary and risky',
      'I’d love to try it this weekend',
      'It is very safe and amusing',
    ],
    correctIndex: 1,
    explanation: '“I’m afraid of heights” (yükseklikten korkarım) ifadesi korkutucu ve riskli (“scary and risky”) görüşüyle uyuşur.',
  },
  {
    id: 3,
    stem: 'To go scuba diving safely, you definitely need a ____ and ____.',
    options: [
      'parachute / rope',
      'paddle / skateboard',
      'wetsuit / goggles',
      'torch / helmet',
    ],
    correctIndex: 2,
    explanation: 'Tüplü dalış için dalış giysisi (“wetsuit”) ve gözlük (“goggles”) gereklidir.',
  },
  {
    id: 4,
    stem: '“Mountain biking is ____ than watching TV at home.” Choose the best comparative.',
    options: [
      'more exciting',
      'excitinger',
      'most exciting',
      'as exciting',
    ],
    correctIndex: 0,
    explanation: '“exciting” uzun bir sıfattır ve “than” ile karşılaştırmada “more exciting” kullanılır.',
  },
  {
    id: 5,
    stem: 'Which of the following is an AIR sport?',
    options: ['kayaking', 'caving', 'paragliding', 'mountain biking'],
    correctIndex: 2,
    explanation: '“Paragliding” (yamaç paraşütü) bir hava sporudur.',
  },
  {
    id: 6,
    stem: 'Deniz: “Why do you prefer rafting to swimming?” · Mert: “Because rafting is ____.”',
    options: [
      'more boring',
      'more challenging and thrilling',
      'too disappointing',
      'very exhausting and bad',
    ],
    correctIndex: 1,
    explanation: 'Bir sporu diğerine tercih etme sebebi olumlu bir özellik olmalıdır: daha zorlayıcı ve heyecan verici.',
  },
  {
    id: 7,
    stem: '“I would rather ____ rock climbing than ____ golf.”',
    options: [
      'doing / playing',
      'to do / to play',
      'do / play',
      'did / played',
    ],
    correctIndex: 2,
    explanation: '“would rather” kalıbından ve “than”den sonra fiiller daima yalın (V₁) kullanılır.',
  },
  {
    id: 8,
    stem: 'Read the note: “Don’t forget your helmet, harness, and rope!” Which sport is this group doing?',
    options: ['Rock climbing', 'Windsurfing', 'Scuba diving', 'Underwater hockey'],
    correctIndex: 0,
    explanation: 'Kask (“helmet”), emniyet kemeri (“harness”) ve ip (“rope”) kaya tırmanışı ekipmanlarıdır.',
  },
];

export default function AdventuresPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: AdventuresPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [mode, setMode] = useState<BuilderMode>('prefer');
  const [sportAId, setSportAId] = useState('rafting');
  const [sportBId, setSportBId] = useState('caving');
  const [reasonId, setReasonId] = useState('exciting');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('eng-5');

  const sportA = SPORTS.find((s) => s.id === sportAId) ?? SPORTS[0];
  const sportB = SPORTS.find((s) => s.id === sportBId) ?? SPORTS[2];
  const reason = REASONS.find((r) => r.id === reasonId) ?? REASONS[0];

  const builtSentence = useMemo(() => {
    if (mode === 'prefer') {
      return {
        en: `I prefer ${sportA.noun} to ${sportB.noun} because it is ${reason.comp}.`,
        tr: `${sportB.dat} göre ${sportA.acc} tercih ederim çünkü ${reason.tr}.`,
        rule: 'prefer + isim / V-ing + to + isim / V-ing',
      };
    }
    if (mode === 'rather') {
      return {
        en: `I would rather ${sportA.verbPhrase} than ${sportB.verbPhrase} because it is ${reason.comp}.`,
        tr: `${sportB.abl} ${sportA.acc} tercih ederim çünkü ${reason.tr}.`,
        rule: 'would rather + V₁ + than + V₁ (yalın fiil)',
      };
    }
    const capSport =
      sportA.noun.charAt(0).toUpperCase() + sportA.noun.slice(1);
    return {
      en: `${capSport} is ${reason.comp} than ${sportB.noun}.`,
      tr: `${capSport}, ${sportB.noun} sporundan ${reason.tr}.`,
      rule: 'Comparative: kısa sıfat + -er than / more (less) + uzun sıfat + than',
    };
  }, [mode, sportA, sportB, reason]);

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-5' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-violet-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İngilizce · Unit 6’ya Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6D28D9] dark:text-violet-400">
            İngilizce · Unit 6 · Extreme Sports
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Adventures
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Ekstrem sporları, güvenlik ekipmanlarını, betimleme sıfatlarını ve{' '}
            <strong>prefer / would rather / comparative</strong> kalıplarını
            canlı cümle kurucu ve testle çalış.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('eng-5')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Unit 6 Tamamlandı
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
            { id: 'olusturucu', label: 'Sentence Builder', icon: SlidersHorizontal },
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

      {/* TAB 2: Sentence Builder */}
      {activeTab === 'olusturucu' && (
        <div className="mt-6 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
              Canlı Cümle Kurucu
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Prefer · Would Rather · Comparative Oluştur
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  1. Kalıp
                </p>
                <div className="flex flex-col gap-1.5">
                  {(
                    [
                      { id: 'prefer', label: 'prefer ... to ...' },
                      { id: 'rather', label: 'would rather ... than ...' },
                      { id: 'compare', label: 'Comparative (... than)' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        mode === m.id
                          ? 'border-[#6D28D9] bg-violet-50 text-[#6D28D9] dark:border-violet-500 dark:bg-violet-950/40 dark:text-violet-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sport-a"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  2. Tercih Edilen Spor
                </label>
                <select
                  id="sport-a"
                  value={sportAId}
                  onChange={(e) => setSportAId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {SPORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.noun}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sport-b"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  3. Karşılaştırılan Spor
                </label>
                <select
                  id="sport-b"
                  value={sportBId}
                  onChange={(e) => setSportBId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {SPORTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.noun}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="reason-select"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  4. Sebep / Sıfat
                </label>
                <select
                  id="reason-select"
                  value={reasonId}
                  onChange={(e) => setReasonId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {REASONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.en} ({r.tr})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-violet-200 bg-[#F9F8F6] p-5 dark:border-violet-900/60 dark:bg-slate-800/60">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6D28D9] dark:text-violet-400">
                Oluşturulan Cümle
              </p>
              <p className="mt-2 font-display text-xl font-extrabold leading-snug text-slate-900 dark:text-slate-100">
                “{builtSentence.en}”
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                <strong>Anlamı:</strong> {builtSentence.tr}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#6D28D9] dark:text-violet-300">
                Kural: {builtSentence.rule}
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
