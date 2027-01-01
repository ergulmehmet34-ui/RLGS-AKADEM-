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

interface ChoresPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'olusturucu' | 'eslestirme' | 'test';

const GUIDE_CARDS = [
  {
    title: '1. Daily Household Chores',
    items: [
      {
        label: 'Kitchen (Mutfak)',
        desc: 'wash/do the dishes (bulaşık yıkamak), load/empty the dishwasher (makineyi doldurmak/boşaltmak), set/clear the table (sofrayı kurmak/toplamak), cook dinner.',
      },
      {
        label: 'Cleaning & Laundry (Temizlik)',
        desc: 'vacuum the carpet (halıyı süpürmek), mop the floor (yeri silmek), dust the furniture (toz almak), do the laundry (çamaşır yıkamak), iron the clothes (ütü yapmak).',
      },
      {
        label: 'Home & Garden (Ev ve Bahçe)',
        desc: 'make the bed (yatağı toplamak), tidy up the room, take out the garbage (çöpü çıkarmak), water the plants, feed the pet, mow the lawn (çim biçmek).',
      },
    ],
    tip: '“Do the chores” ev işlerini yapmak demektir; “share the chores” ise işleri adil paylaşmayı ifade eder.',
  },
  {
    title: '2. Important Verb Collocations',
    items: [
      {
        label: 'do + ...',
        desc: 'do the laundry, do the ironing, do the dishes, do the shopping, do the housework.',
      },
      {
        label: 'make + ... / take out + ...',
        desc: 'make the bed, make breakfast, make dinner · take out the garbage / trash / rubbish.',
      },
      {
        label: 'set / load / empty / dust',
        desc: 'set the table, clear the table, load the dishwasher, empty the dishwasher, dust the shelves.',
      },
    ],
    tip: 'LGS boşluk doldurma sorularında “____ the bed → make” ve “____ the laundry → do” ikilisi sıkça çıkar.',
  },
  {
    title: '3. Obligations & Responsibilities',
    items: [
      {
        label: 'must / mustn’t',
        desc: '“You must obey the rules.” (zorunluluk) · “You mustn’t run in the corridor.” (kesin yasak!).',
      },
      {
        label: 'have to / has to · don’t / doesn’t have to',
        desc: '“She has to tidy her room.” (gereklilik) · “We don’t have to cook today.” (zorunlu değil, yasak değil!).',
      },
      {
        label: 'be responsible for / in charge of + V-ing',
        desc: '“I am responsible for taking out the garbage.” / “He is in charge of feeding the dog.”',
      },
    ],
    tip: 'En büyük tuzak: “mustn’t” = YASAK; “don’t/doesn’t have to” = GEREK YOK (zorunda değil)!',
  },
  {
    title: '4. Classroom & Library Rules',
    items: [
      {
        label: 'Classroom Rules',
        desc: 'raise your hand before speaking, arrive on time, keep your desk neat, listen to the teacher, respect your friends.',
      },
      {
        label: 'Library Rules',
        desc: 'be quiet, keep calm, return books on time, don’t eat or drink inside.',
      },
      {
        label: 'Talking About Feelings',
        desc: '“Do you like doing chores?” → “Actually, I find ironing boring and tiring, but I don’t mind setting the table.”',
      },
    ],
    tip: '“Return books on time” (kitapları zamanında iade etmek) neredeyse her sınavda kütüphane kuralı olarak sorulur.',
  },
];

const SUBJECTS = [
  {
    id: 'i',
    en: 'I',
    tr: 'Ben',
    be: 'am',
    have: 'have to',
    dontHave: 'don’t have to',
    mustTr: 'zorundayım',
    respTr: 'sorumluyum',
    forTr: 'benim',
  },
  {
    id: 'she',
    en: 'She',
    tr: 'O',
    be: 'is',
    have: 'has to',
    dontHave: 'doesn’t have to',
    mustTr: 'zorunda',
    respTr: 'sorumlu',
    forTr: 'onun',
  },
  {
    id: 'they',
    en: 'They',
    tr: 'Onlar',
    be: 'are',
    have: 'have to',
    dontHave: 'don’t have to',
    mustTr: 'zorundalar',
    respTr: 'sorumlular',
    forTr: 'onlar',
  },
];

const CHORES = [
  {
    id: 'laundry',
    base: 'do the laundry',
    ing: 'doing the laundry',
    trBase: 'çamaşırları yıkamak',
  },
  {
    id: 'dishwasher',
    base: 'empty the dishwasher',
    ing: 'emptying the dishwasher',
    trBase: 'bulaşık makinesini boşaltmak',
  },
  {
    id: 'garbage',
    base: 'take out the garbage',
    ing: 'taking out the garbage',
    trBase: 'çöpü dışarı çıkarmak',
  },
  {
    id: 'iron',
    base: 'iron the clothes',
    ing: 'ironing the clothes',
    trBase: 'kıyafetleri ütülemek',
  },
  {
    id: 'vacuum',
    base: 'vacuum the carpet',
    ing: 'vacuuming the carpet',
    trBase: 'halıyı süpürmek',
  },
  {
    id: 'bed',
    base: 'make the bed',
    ing: 'making the bed',
    trBase: 'yatağı toplamak',
  },
];

type BuilderModal = 'must' | 'have-to' | 'dont-have-to' | 'responsible';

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
    prompt: '____ the bed every morning before going to school.',
    options: ['Make', 'Do', 'Take'],
    correct: 'Make',
    note: 'Doğru eşdizim “make the bed”dir (yatağı toplamak/yapmak).',
  },
  {
    id: 2,
    prompt: '____ the laundry when the basket is full.',
    options: ['Do', 'Make', 'Set'],
    correct: 'Do',
    note: '“do the laundry” çamaşırları yıkamak anlamına gelir.',
  },
  {
    id: 3,
    prompt: 'My brother is responsible for ____ out the garbage.',
    options: ['taking', 'take', 'to take'],
    correct: 'taking',
    note: '“responsible for” edatından sonra fiil -ing alır: “taking out”.',
  },
  {
    id: 4,
    prompt: 'You ____ speak loudly in the library. People are reading.',
    options: ['mustn’t', 'don’t have to', 'have to'],
    correct: 'mustn’t',
    note: 'Kütüphanede yüksek sesle konuşmak yasaktır (“mustn’t”).',
  },
  {
    id: 5,
    prompt: 'Today is Sunday, so I ____ get up early for school.',
    options: ['don’t have to', 'mustn’t', 'must'],
    correct: 'don’t have to',
    note: 'Pazar günü erken kalkmaya gerek yoktur (“don’t have to” = zorunda değil).',
  },
  {
    id: 6,
    prompt: 'What does “mow the lawn” mean?',
    options: ['çimleri biçmek', 'camları silmek', 'sofrayı kurmak'],
    correct: 'çimleri biçmek',
    note: 'Bahçe işlerinden biri olan “mow the lawn” çimleri biçmek demektir.',
  },
  {
    id: 7,
    prompt: 'You should put the dirty plates in the machine: “____ the dishwasher.”',
    options: ['load', 'empty', 'dust'],
    correct: 'load',
    note: 'Kirli bulaşıkları makineye doldurmak “load the dishwasher”dır.',
  },
  {
    id: 8,
    prompt: 'What does “return books on time” mean?',
    options: [
      'kitapları zamanında iade etmek',
      'kitapları sıraya dizmek',
      'kitapları evde unutmak',
    ],
    correct: 'kitapları zamanında iade etmek',
    note: 'Temel kütüphane kurallarından biridir.',
  },
  {
    id: 9,
    prompt: 'She is in charge of ____ the table before dinner.',
    options: ['setting', 'set', 'sets'],
    correct: 'setting',
    note: '“in charge of” kalıbından sonra fiil -ing alır: “setting the table”.',
  },
  {
    id: 10,
    prompt: 'Don’t forget to ____ the plants in the balcony; they look very dry.',
    options: ['water', 'iron', 'mop'],
    correct: 'water',
    note: 'Çiçekleri/bitkileri sulamak “water the plants”tır.',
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
    stem: 'Which sentence expresses NO NECESSITY (zorunluluk yok)?',
    options: [
      'You mustn’t talk during the exam.',
      'We have to wear a uniform at school.',
      'She doesn’t have to cook tonight; we ordered pizza.',
      'I must finish my project before Friday.',
    ],
    correctIndex: 2,
    explanation: '“doesn’t have to” zorunluluk olmadığını (gerek olmadığını) anlatır.',
  },
  {
    id: 2,
    stem: 'Mom: “Who is in charge of ____ the dishes today?” · Mert: “It’s my turn, Mom!”',
    options: ['doing', 'do', 'to do', 'did'],
    correctIndex: 0,
    explanation: '“in charge of” ifadesinden sonra fiil -ing alır: “doing the dishes”.',
  },
  {
    id: 3,
    stem: 'Choose the ODD one out (different room / task).',
    options: [
      'load the dishwasher',
      'set the table',
      'wash the dishes',
      'mow the lawn',
    ],
    correctIndex: 3,
    explanation: '“Mow the lawn” (çim biçmek) bahçe işidir; diğer üçü mutfak işleridir.',
  },
  {
    id: 4,
    stem: 'Which of the following is a SCHOOL rule?',
    options: [
      'Feed the dog twice a day.',
      'Raise your hand before you speak.',
      'Take out the garbage in the evening.',
      'Water the plants in the garden.',
    ],
    correctIndex: 1,
    explanation: 'Konuşmadan önce el kaldırmak (“raise your hand”) sınıf/okul kuralıdır.',
  },
  {
    id: 5,
    stem: '“My father ____ the floor after our cat spilled some milk.”',
    options: ['mopped', 'ironed', 'dusted', 'cooked'],
    correctIndex: 0,
    explanation: 'Yere dökülen sütü silmek için “mop the floor” (yeri paspaslamak/silmek) kullanılır.',
  },
  {
    id: 6,
    stem: 'Selin: “What are your responsibilities at home?” · Bora: “____.”',
    options: [
      'I usually go to the cinema on Fridays',
      'I am responsible for making my bed and tidying my room',
      'I think rafting is more exciting than caving',
      'I stayed at a five-star hotel last summer',
    ],
    correctIndex: 1,
    explanation: 'Evdeki sorumluluk sorusuna “I am responsible for ...” kalıbıyla ev işleri sayılarak yanıt verilir.',
  },
  {
    id: 7,
    stem: '“You ____ touch that hot pan! You will burn your hand.”',
    options: ['mustn’t', 'don’t have to', 'has to', 'can'],
    correctIndex: 0,
    explanation: 'Tehlikeli bir davranışa karşı güçlü yasak/uyarı için “mustn’t” kullanılır.',
  },
  {
    id: 8,
    stem: 'Choose the CORRECT verb pair: “____ the clothes” / “____ the furniture”.',
    options: [
      'iron / dust',
      'mop / water',
      'feed / set',
      'mow / take out',
    ],
    correctIndex: 0,
    explanation: 'Kıyafetleri ütülemek “iron the clothes”, mobilyaların tozunu almak “dust the furniture”dır.',
  },
];

export default function ChoresPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ChoresPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [subjectId, setSubjectId] = useState('i');
  const [modal, setModal] = useState<BuilderModal>('responsible');
  const [choreId, setChoreId] = useState('garbage');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('eng-7');
  const subject = SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
  const chore = CHORES.find((c) => c.id === choreId) ?? CHORES[0];

  const built = useMemo(() => {
    if (modal === 'must') {
      return {
        en: `${subject.en} must ${chore.base}.`,
        tr: `${subject.tr} ${chore.trBase} ${subject.mustTr}.`,
        rule: 'must + V₁ (güçlü zorunluluk)',
      };
    }
    if (modal === 'have-to') {
      return {
        en: `${subject.en} ${subject.have} ${chore.base}.`,
        tr: `${subject.tr} ${chore.trBase} ${subject.mustTr}.`,
        rule: 'I/You/We/They have to + V₁ · He/She/It has to + V₁',
      };
    }
    if (modal === 'dont-have-to') {
      return {
        en: `${subject.en} ${subject.dontHave} ${chore.base} today.`,
        tr: `Bugün ${subject.forTr} için ${chore.trBase} şart değil.`,
        rule: 'don’t/doesn’t have to + V₁ (zorunda değil, yasak değil!)',
      };
    }
    return {
      en: `${subject.en} ${subject.be} responsible for ${chore.ing}.`,
      tr: `${subject.tr}, ${chore.trBase.replace('mak', 'maktan').replace('mek', 'mekten')} ${subject.respTr}.`,
      rule: 'be responsible for + V-ing',
    };
  }, [subject, modal, chore]);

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-7' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-violet-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İngilizce · Unit 8’e Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6D28D9] dark:text-violet-400">
            İngilizce · Unit 8 · Household & Rules
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Chores
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Günlük ev işlerini, fiil eşdizimlerini, okul/kütüphane kurallarını
            ve <strong>must / have to / responsible for</strong> kalıplarını
            canlı cümle kurucu ve testle çalış.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('eng-7')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Unit 8 Tamamlandı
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
            { id: 'rehber', label: 'Vocabulary & Rules', icon: BookOpen },
            { id: 'olusturucu', label: 'Obligation Builder', icon: SlidersHorizontal },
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

      {/* TAB 2: Obligation Builder */}
      {activeTab === 'olusturucu' && (
        <div className="mt-6 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
              Canlı Sorumluluk Cümlesi Kurucu
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  1. Özne
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSubjectId(s.id)}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        subjectId === s.id
                          ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {s.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  2. Yapı
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'must', label: 'must' },
                      { id: 'have-to', label: 'have/has to' },
                      { id: 'dont-have-to', label: 'don’t have to' },
                      { id: 'responsible', label: 'responsible for' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModal(m.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        modal === m.id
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
                  htmlFor="chore-select"
                  className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  3. Ev İşi
                </label>
                <select
                  id="chore-select"
                  value={choreId}
                  onChange={(e) => setChoreId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {CHORES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.base}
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
