import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Headphones,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface TeenLifePageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const HERO_IMG = '/src/assets/images/teen_life_hero_1797759481844.jpg';

interface VocabEntry {
  term: string;
  meaning: string;
  example: string;
}

const VOCAB_SETS: Record<
  'genres' | 'routines' | 'opinions',
  { label: string; desc: string; items: VocabEntry[] }
> = {
  genres: {
    label: 'Music & Books',
    desc: 'LGS sorularında sıkça karşılaştırılan müzik, kitap ve film türleri.',
    items: [
      { term: 'classical / jazz', meaning: 'klasik / caz müzik', example: 'I find classical music relaxing.' },
      { term: 'rock / heavy metal', meaning: 'rock / heavy metal', example: 'He thinks heavy metal is too loud.' },
      { term: 'folk / pop / rap', meaning: 'halk / pop / rap müzik', example: 'Teens usually listen to pop and rap.' },
      { term: 'detective book', meaning: 'polisiye kitap', example: 'She is fond of reading detective novels.' },
      { term: 'sci-fi (science fiction)', meaning: 'bilim kurgu', example: 'Sci-fi books are really fascinating.' },
      { term: 'biography', meaning: 'biyografi', example: 'Reading biographies helps me learn history.' },
      { term: 'fantasy / gothic', meaning: 'fantastik / gotik', example: 'My brother enjoys fantasy stories.' },
      { term: 'travel / realistic', meaning: 'gezi / gerçekçi kitap', example: 'I prefer realistic books to fantasy.' },
    ],
  },
  routines: {
    label: 'Daily Routines & Activities',
    desc: 'Gençlerin günlük alışkanlıkları ve hafta sonu etkinlikleri.',
    items: [
      { term: 'surf the Internet', meaning: 'internette gezinmek', example: 'I surf the Net after homework.' },
      { term: 'hang out with friends', meaning: 'arkadaşlarla takılmak', example: 'We hang out at the park on Sundays.' },
      { term: 'follow fashion', meaning: 'modayı takip etmek', example: 'She loves reading magazines and following fashion.' },
      { term: 'go camping / trekking', meaning: 'kampa / doğa yürüyüşüne gitmek', example: 'My family goes camping twice a year.' },
      { term: 'pitch a tent', meaning: 'çadır kurmak', example: 'First, we need to pitch the tent near the lake.' },
      { term: 'take up a hobby', meaning: 'bir hobiye başlamak', example: 'I want to take up playing the guitar.' },
      { term: 'attend after-school club', meaning: 'okul sonrası kulübe katılmak', example: 'He attends the chess club on Tuesdays.' },
      { term: 'get dressed / wake up', meaning: 'giyinmek / uyanmak', example: 'I wake up at 7:00 a.m. on weekdays.' },
    ],
  },
  opinions: {
    label: 'Opinion Adjectives',
    desc: 'Duygu ve beğeni bildiren olumlu ve olumsuz sıfatlar.',
    items: [
      { term: 'terrific / impressive', meaning: 'harika / etkileyici (+)', example: 'The concert was terrific!' },
      { term: 'fascinating / exciting', meaning: 'büyüleyici / heyecan verici (+)', example: 'Trekking in the forest is exciting.' },
      { term: 'harmonic / trendy', meaning: 'uyumlu / modaya uygun (+)', example: 'I love harmonic melodies.' },
      { term: 'relaxing / enjoyable', meaning: 'rahatlatıcı / eğlenceli (+)', example: 'Jazz is relaxing after a tiring day.' },
      { term: 'unbearable', meaning: 'katlanılmaz (−)', example: 'I can’t stand loud music; it’s unbearable.' },
      { term: 'ridiculous / absurd', meaning: 'saçma, gülünç (−)', example: 'He thinks pop lyrics are ridiculous.' },
      { term: 'boring / tiring', meaning: 'sıkıcı / yorucu (−)', example: 'Waiting in a queue is boring.' },
      { term: 'serious / ordinary', meaning: 'ciddi / sıradan', example: 'Some teens find classical music too serious.' },
    ],
  },
};

const PREFER_MODES = {
  verb: {
    label: 'V-ing Form (Fiil)',
    rule: 'prefer + V-ing + to + V-ing',
    options: [
      { id: 'jazz', en: 'listening to jazz', tr: 'caz dinlemeyi' },
      { id: 'camping', en: 'going camping', tr: 'kampa gitmeyi' },
      { id: 'reading', en: 'reading sci-fi books', tr: 'bilim kurgu okumayı' },
      { id: 'cycling', en: 'riding a bike', tr: 'bisiklet sürmeyi' },
      { id: 'metal', en: 'listening to heavy metal', tr: 'heavy metal dinlemeyi' },
      { id: 'net', en: 'surfing the Internet', tr: 'internette gezinmeyi' },
    ],
  },
  noun: {
    label: 'Noun Form (İsim)',
    rule: 'prefer + noun + to + noun',
    options: [
      { id: 'pop', en: 'pop music', tr: 'pop müziği' },
      { id: 'rock', en: 'rock concerts', tr: 'rock konserlerini' },
      { id: 'chess', en: 'board games', tr: 'masa oyunlarını' },
      { id: 'tennis', en: 'outdoor sports', tr: 'açık hava sporlarını' },
      { id: 'novel', en: 'detective novels', tr: 'polisiye romanları' },
      { id: 'comic', en: 'comic books', tr: 'çizgi romanları' },
    ],
  },
} as const;

interface FrequencyItem {
  id: string;
  word: string;
  tr: string;
  percent: number;
  example: string;
  rule: string;
}

const FREQUENCY_ADVERBS: FrequencyItem[] = [
  {
    id: 'always',
    word: 'always',
    tr: 'her zaman, daima',
    percent: 100,
    example: 'I always brush my teeth after breakfast.',
    rule: 'Esas fiilden önce, “am / is / are” yardımcı fiilinden sonra gelir.',
  },
  {
    id: 'usually',
    word: 'usually',
    tr: 'genellikle',
    percent: 80,
    example: 'She usually listens to pop music on the bus.',
    rule: 'Alışkanlığa dönüşmüş düzenli eylemleri anlatır.',
  },
  {
    id: 'often',
    word: 'often',
    tr: 'sık sık',
    percent: 60,
    example: 'We often play basketball after school.',
    rule: 'Sınavlarda “three or four times a week” ifadesiyle eşleşebilir.',
  },
  {
    id: 'sometimes',
    word: 'sometimes',
    tr: 'bazen, ara sıra',
    percent: 40,
    example: 'Sometimes I stay at home and watch a film.',
    rule: 'Cümle başında, fiilden önce veya cümle sonunda kullanılabilir.',
  },
  {
    id: 'rarely',
    word: 'rarely / seldom',
    tr: 'nadiren',
    percent: 15,
    example: 'He rarely wakes up late on weekdays.',
    rule: 'Anlamca olumsuza yakındır; cümlede “don’t/doesn’t” ile birlikte kullanılmaz.',
  },
  {
    id: 'never',
    word: 'never',
    tr: 'asla, hiç',
    percent: 0,
    example: 'I never tell lies to my close friends.',
    rule: 'Cümleye olumsuz anlam katar; olumlu fiil yapısıyla kullanılır.',
  },
];

interface DrillItem {
  id: string;
  sentence: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

const DRILL_ITEMS: DrillItem[] = [
  {
    id: 'tl-d1',
    sentence: '“I prefer watching sci-fi movies _______ reading detective books.”',
    options: ['to', 'than', 'with'],
    correctIndex: 0,
    explanation: '“prefer” yapısında iki seçeneği karşılaştırırken her zaman “to” edatı kullanılır.',
  },
  {
    id: 'tl-d2',
    sentence: '“He is really fond _______ playing acoustic guitar in his free time.”',
    options: ['on', 'of', 'at'],
    correctIndex: 1,
    explanation: 'Doğru edat kalıbı “fond of” şeklindedir (“keen on”, “interested in”, “good at”).',
  },
  {
    id: 'tl-d3',
    sentence: '“She thinks rap music is unbearable.” Bu cümle ne ifade eder?',
    options: ['Strong Like', 'Dislike', 'Frequency'],
    correctIndex: 1,
    explanation: '“unbearable” (katlanılmaz) olumsuz bir sıfat olup beğenmeme (dislike) bildirir.',
  },
  {
    id: 'tl-d4',
    sentence: '“My cousin _______ goes camping; he hates insects and sleeping in a tent.”',
    options: ['always', 'often', 'never'],
    correctIndex: 2,
    explanation: 'Kamp yapmaktan ve çadırda uyumaktan nefret ettiği için “never” (asla) uygundur.',
  },
  {
    id: 'tl-d5',
    sentence: '“We attend the science club _______ a week — only on Mondays and Thursdays.”',
    options: ['once', 'twice', 'three times'],
    correctIndex: 1,
    explanation: 'Pazartesi ve perşembe haftada iki gün olduğundan “twice a week” seçilir.',
  },
  {
    id: 'tl-d6',
    sentence: '“Mert is keen _______ learning new computer programs.”',
    options: ['in', 'of', 'on'],
    correctIndex: 2,
    explanation: 'Doğru kalıp “be keen on + V-ing / noun” şeklindedir (meraklı / düşkün olmak).',
  },
];

interface TopicQuizItem {
  id: string;
  stem: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

const TOPIC_QUIZ: TopicQuizItem[] = [
  {
    id: 'tl-q1',
    stem: '“I can’t stand listening to heavy metal music because it sounds _______.”',
    options: ['relaxing', 'terrific', 'unbearable', 'fascinating'],
    correctIndex: 2,
    explanation: '“can’t stand” (dayanamamak) olumsuz bir ifade olduğu için “unbearable” (katlanılmaz) uygundur.',
  },
  {
    id: 'tl-q2',
    stem: 'A: “_______ do you go trekking in the mountains?”\nB: “Twice a month.”',
    options: ['What time', 'How often', 'Where', 'Who'],
    correctIndex: 1,
    explanation: 'Yanıtta sıklık (“twice a month”) verildiği için soru “How often...?” (Ne sıklıkla?) olmalıdır.',
  },
  {
    id: 'tl-q3',
    stem: '“Deniz prefers _______ to _______ on Saturday mornings.”',
    options: [
      'swim / run',
      'swimming / running',
      'to swim / running',
      'swims / runs',
    ],
    correctIndex: 1,
    explanation: '“prefer + V-ing + to + V-ing” kuralı gereği iki fiil de -ing eki alır.',
  },
  {
    id: 'tl-q4',
    stem: 'Which sentence has the SAME meaning as “Ece is crazy about classical music”?',
    options: [
      'Ece hates classical music.',
      'Ece thinks classical music is unbearable.',
      'Ece loves classical music very much.',
      'Ece never listens to classical music.',
    ],
    correctIndex: 2,
    explanation: '“be crazy about” bir şeye çok düşkün olmak, çok sevmek anlamına gelir.',
  },
  {
    id: 'tl-q5',
    stem: '“Kerem _______ gets up early at weekends because he loves sleeping late.”',
    options: ['always', 'usually', 'often', 'rarely'],
    correctIndex: 3,
    explanation: 'Geç uyumayı sevdiğine göre hafta sonları nadiren (“rarely”) erken kalkar.',
  },
  {
    id: 'tl-q6',
    stem: 'Which adjective is POSITIVE?',
    options: ['ridiculous', 'boring', 'impressive', 'unbearable'],
    correctIndex: 2,
    explanation: '“impressive” (etkileyici) olumlu; diğerleri (saçma, sıkıcı, katlanılmaz) olumsuz sıfatlardır.',
  },
  {
    id: 'tl-q7',
    stem: '“My sister _______ shopping on weekdays, but she loves going to the mall on Sundays.”',
    options: ['don’t go', 'doesn’t go', 'aren’t going', 'isn’t go'],
    correctIndex: 1,
    explanation: 'Geniş zamanda tekil özne (“My sister”) ile olumsuz cümle “doesn’t + V1” olarak kurulur.',
  },
  {
    id: 'tl-q8',
    stem: 'Choose the correct phrase to complete: “First, pack your sleeping bag and compass before you _______.”',
    options: ['follow fashion', 'pitch a tent', 'surf the Net', 'attend a concert'],
    correctIndex: 1,
    explanation: 'Uyku tulumu ve pusula hazırlamak kamp kurmakla (“pitch a tent”) ilgilidir.',
  },
];

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function TeenLifePage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: TeenLifePageProps) {
  const [heroError, setHeroError] = useState(false);
  const [vocabTab, setVocabTab] = useState<'genres' | 'routines' | 'opinions'>('genres');
  const [preferMode, setPreferMode] = useState<'verb' | 'noun'>('verb');
  const [choiceAIdx, setChoiceAIdx] = useState(0);
  const [choiceBIdx, setChoiceBIdx] = useState(4);
  const [activeFreqId, setActiveFreqId] = useState('always');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const isCompleted = progress.completedUnitIds.includes('eng-2');
  const activeVocab = VOCAB_SETS[vocabTab];
  const currentPreferSet = PREFER_MODES[preferMode];
  const safeA = currentPreferSet.options[choiceAIdx] ?? currentPreferSet.options[0];
  const safeB =
    currentPreferSet.options[choiceBIdx === choiceAIdx ? (choiceAIdx + 1) % currentPreferSet.options.length : choiceBIdx] ??
    currentPreferSet.options[1];

  const activeFreq =
    FREQUENCY_ADVERBS.find((f) => f.id === activeFreqId) ?? FREQUENCY_ADVERBS[0];

  const drillAnswered = Object.keys(drillAnswers).length;
  const drillCorrect = DRILL_ITEMS.filter(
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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-2' })
        }
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        İngilizce · 2. Ünite
      </button>

      {/* Hero Split Header */}
      <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>İngilizce</span>
                <span aria-hidden="true">·</span>
                <span>Unit 2</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Tahmini 30 dk</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-slate-100">
                Unit 2 — Teen Life
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                Gençlerin günlük rutinleri, müzik ve kitap tercihleri,{' '}
                <strong>prefer ... to ...</strong> yapısı, beğeni–beğenmeme kalıpları ve
                sıklık zarflarını etkileşimli araçlarla ve çözümlü sorularla öğren.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                Tercih Oluşturucu · Sıklık Ölçeği · 8 Çözümlü Soru
              </div>

              <button
                type="button"
                onClick={() => onToggleUnitComplete('eng-2')}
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

          <div className="h-56 border-t border-slate-200 bg-indigo-50 lg:col-span-5 lg:h-auto lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-indigo-950/40">
            {heroError ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-indigo-50/70 p-8 text-center">
                <Headphones className="h-8 w-8 text-[#4338CA]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Unit 2 — Teen Life
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Routines · Preferences · Frequency
                </p>
              </div>
            ) : (
              <img
                src={HERO_IMG}
                alt="Güneşli genç çalışma masası, akustik gitar, kulaklık, haftalık planlayıcı ve kitaplar illüstrasyonu"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* Section 1: Vocabulary */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">01. Vocabulary</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Türler, Rutinler ve Değerlendirme Sıfatları
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800">
            {(['genres', 'routines', 'opinions'] as const).map((key) => {
              const active = vocabTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVocabTab(key)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {VOCAB_SETS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{activeVocab.desc}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {activeVocab.items.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {item.term}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#4338CA]">
                {item.meaning}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                “{item.example}”
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Prefer Builder & Likes/Dislikes */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">02. Preferences</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Tercih Bildirme (Prefer) ve Beğeni Kalıpları
          </h2>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Canlı Tercih Cümlesi Oluşturucu
              </h3>
              <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {currentPreferSet.rule}
              </p>
            </div>

            <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['verb', 'noun'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setPreferMode(mode);
                    setChoiceAIdx(0);
                    setChoiceBIdx(4);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    preferMode === mode
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {PREFER_MODES[mode].label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                Tercih Edilen (Preferred)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {currentPreferSet.options.map((opt, idx) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChoiceAIdx(idx)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      choiceAIdx === idx
                        ? 'border-[#0F2D59] bg-[#0F2D59] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Daha Az Tercih Edilen (Compared To)
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {currentPreferSet.options.map((opt, idx) => {
                  const disabled = idx === choiceAIdx;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setChoiceBIdx(idx)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        disabled
                          ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed dark:border-slate-800 dark:bg-slate-800/70'
                          : safeB.id === opt.id
                            ? 'border-[#4338CA] bg-indigo-50 text-[#4338CA] dark:bg-indigo-950/40'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.en}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-indigo-200/80 bg-indigo-50/40 p-5">
            <p className="text-lg font-bold text-slate-900 sm:text-xl dark:text-slate-100">
              I prefer{' '}
              <span className="text-[#0F2D59] underline decoration-indigo-300 underline-offset-4 dark:text-amber-400">
                {safeA.en}
              </span>{' '}
              <span className="font-mono text-[#4338CA]">to</span>{' '}
              <span className="text-slate-700 underline decoration-slate-300 underline-offset-4 dark:text-slate-300">
                {safeB.en}
              </span>
              .
            </p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              {safeA.tr[0].toUpperCase() + safeA.tr.slice(1)}, {safeB.tr} tercih ederim.
            </p>
            <p className="mt-2 text-xs text-indigo-900 dark:text-indigo-200">
              Dikkat: “prefer” cümlesinde seçenekleri ayırmak için “than” değil her zaman{' '}
              <strong>to</strong> kullanılır.
            </p>
          </div>
        </div>

        {/* Likes vs Dislikes table */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Expressing Likes (+)</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                ['be fond of + V-ing', 'çok sevmek, düşkün olmak'],
                ['be keen on + V-ing', 'meraklı, hevesli olmak'],
                ['be crazy about + V-ing', 'deli gibi sevmek, bayılmak'],
                ['be interested in + V-ing', 'ilgi duymak'],
                ['be good at + V-ing', 'bir konuda iyi olmak'],
              ].map(([en, tr]) => (
                <li
                  key={en}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0 dark:border-slate-800"
                >
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {en}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{tr}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-red-700 dark:text-red-400">Expressing Dislikes (−)</p>
            <ul className="mt-3 space-y-2.5 text-sm">
              {[
                ['can’t stand + V-ing', 'tahammül edememek, dayanamamak'],
                ['hate + V-ing / noun', 'nefret etmek'],
                ['dislike + V-ing / noun', 'hoşlanmamak'],
                ['not be into + noun', 'ilgilenmemek, tarzı olmamak'],
                ['be bored with + V-ing', 'sıkılmak, bıkmak'],
              ].map(([en, tr]) => (
                <li
                  key={en}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0 dark:border-slate-800"
                >
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {en}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">{tr}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Frequency Adverbs & Time Expressions */}
      <section className="mt-14">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <p className="text-xs font-medium text-[#4338CA]">03. Grammar</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Sıklık Zarfları ve “How often?” Kalıpları
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-6">
            {FREQUENCY_ADVERBS.map((item) => {
              const active = item.id === activeFreqId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFreqId(item.id)}
                  className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#0F2D59] bg-blue-50/50'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="w-28 font-display text-sm font-bold text-slate-900 shrink-0 dark:text-slate-100">
                    {item.word}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#4338CA] transition-all duration-200"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-xs font-semibold text-slate-700 tabular-nums shrink-0 dark:text-slate-300">
                    %{item.percent}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="font-mono text-xs text-[#4338CA] tabular-nums">
                %{activeFreq.percent} sıklık
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {activeFreq.word} — <span className="font-normal text-slate-600 dark:text-slate-400">{activeFreq.tr}</span>
              </h3>
              <p className="mt-4 rounded-lg border border-slate-100 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100">
                “{activeFreq.example}”
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {activeFreq.rule}
              </p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Zaman İfadeleri (Cümle Sonunda Kullanılır)
              </p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                once a week · twice a month · three times a year · every day · on weekdays · at weekends
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Quick Grammar & Usage Drill */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#4338CA]">04. Quick Practice</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Edat, Sıklık ve Beğeni Alıştırması
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              Doğru: <strong className="font-mono text-slate-900 dark:text-slate-100">{drillCorrect}</strong> /{' '}
              {DRILL_ITEMS.length}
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
          {DRILL_ITEMS.map((item, idx) => {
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
                    Item {String(idx + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                    {item.sentence}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isAnswer = optIdx === item.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800';
                    if (answered) {
                      if (isAnswer) {
                        cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                      } else if (isPicked && !isAnswer) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-700/70 dark:bg-red-950/40 dark:text-red-200';
                      } else {
                        cls = 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/70';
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
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p
                    className={`mt-3 flex items-start gap-1.5 text-xs leading-relaxed ${
                      correct ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.explanation}</span>
                  </p>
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
            <p className="text-xs font-medium text-[#4338CA]">05. Mini Quiz</p>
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
                <p className="mt-1.5 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 sm:text-[15px] dark:text-slate-100">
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
          onClick={() => onNavigate({ name: 'friendship' })}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Unit 1 — Friendship
        </button>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'exams', mode: 'ingilizce' })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Branş Denemesi
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'in-the-kitchen' })}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0F2D59] px-5 text-sm font-medium text-white hover:bg-[#193d73] whitespace-nowrap shrink-0"
          >
            Unit 3 — In the Kitchen
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
