import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  FlaskConical,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface ScienceEnglishPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'siniflandirma' | 'eslestirme' | 'test';

const GUIDE_CARDS = [
  {
    title: '1. Lab Words & Scientific Verbs',
    items: [
      {
        label: 'Key Verbs',
        desc: 'conduct an experiment (deney yapmak), examine (incelemek), observe (gözlemlemek), invent (icat etmek), discover (keşfetmek), operate (ameliyat/çalıştırmak), diagnose (teşhis etmek).',
      },
      {
        label: 'Lab Equipment',
        desc: 'test tube (deney tüpü), microscope (mikroskop), goggles (koruyucu gözlük), telescope, fossil, cell (hücre), sample (örnek), lab coat.',
      },
      {
        label: 'Scientific Outcomes',
        desc: 'vaccine (aşı), cure (tedavi/çare), prize / award (ödül), achievement (başarı), high-tech device (yüksek teknoloji cihazı).',
      },
    ],
    tip: '“Do/conduct an experiment” ve “examine cells under a microscope” ifadeleri LGS sorularında çok sık geçer.',
  },
  {
    title: '2. Invention vs. Discovery',
    items: [
      {
        label: 'Invention (İcat — invent)',
        desc: 'Daha önce var olmayan bir araç/cihazı insan eliyle üretmek: telephone, light bulb (ampul), compass (pusula), printing press, wheel (tekerlek).',
      },
      {
        label: 'Discovery (Keşif — discover)',
        desc: 'Doğada zaten var olan bir şeyi ilk kez bulmak/fark etmek: gravity (yer çekimi), DNA, radium, fossils, penicillin, new planets.',
      },
      {
        label: 'Quick Test',
        desc: 'Kendine sor: “İnsan olmadan doğada zaten var mıydı?” Evet ise Discovery, hayır ise Invention!',
      },
    ],
    tip: '“Thomas Edison invented the light bulb.” · “Isaac Newton discovered the law of gravity.”',
  },
  {
    title: '3. Famous Scientists',
    items: [
      {
        label: 'Aziz Sancar (2015 Nobel)',
        desc: 'Turkish biochemist who mapped DNA repair mechanisms and won the Nobel Prize in Chemistry.',
      },
      {
        label: 'Marie Curie & Louis Pasteur',
        desc: 'Marie Curie discovered radium and polonium (two Nobel Prizes). Louis Pasteur developed the rabies vaccine and pasteurization.',
      },
      {
        label: 'Bell · Edison · Newton',
        desc: 'Alexander Graham Bell (telephone), Thomas Edison (light bulb), Isaac Newton (gravity).',
      },
    ],
    tip: 'Sorularda “Nobel Prize”, “chemistry”, “vaccine” veya “DNA repair” anahtar kelimelerini hızlıca işaretle.',
  },
  {
    title: '4. Present Continuous & Past Simple',
    items: [
      {
        label: 'Now: Present Continuous (am/is/are + V-ing)',
        desc: '“Look! The scientist is heating the test tube right now.” (now, right now, at the moment, currently).',
      },
      {
        label: 'Past: Past Simple (V₂)',
        desc: '“Alexander Graham Bell invented the telephone in 1876.” (yesterday, in 1876, last century, ago).',
      },
      {
        label: 'Common Questions',
        desc: '“What are they doing in the lab?” / “Who invented the printing press?”',
      },
    ],
    tip: '“At the moment / currently / now” → am/is/are + V-ing; geçmiş bir yıl (“in 1928”) → V₂!',
  },
];

interface ClassifyItem {
  id: number;
  name: string;
  tr: string;
  scientist: string;
  correct: 'Invention' | 'Discovery';
  note: string;
}

const CLASSIFY_ITEMS: ClassifyItem[] = [
  {
    id: 1,
    name: 'The telephone',
    tr: 'Telefon',
    scientist: 'Alexander Graham Bell (1876)',
    correct: 'Invention',
    note: 'İnsan tarafından üretilen yeni bir iletişim cihazıdır (icat).',
  },
  {
    id: 2,
    name: 'The law of gravity',
    tr: 'Yer çekimi yasası',
    scientist: 'Isaac Newton',
    correct: 'Discovery',
    note: 'Yer çekimi doğada zaten vardı; Newton bunu keşfetti.',
  },
  {
    id: 3,
    name: 'Radium and polonium',
    tr: 'Radyum ve polonyum',
    scientist: 'Marie Curie',
    correct: 'Discovery',
    note: 'Doğada var olan radyoaktif elementlerin bulunması bir keşiftir.',
  },
  {
    id: 4,
    name: 'The light bulb',
    tr: 'Ampul',
    scientist: 'Thomas Edison',
    correct: 'Invention',
    note: 'Daha önce bulunmayan elektrikli bir aydınlatma aracıdır (icat).',
  },
  {
    id: 5,
    name: 'Penicillin',
    tr: 'Penisilin',
    scientist: 'Alexander Fleming (1928)',
    correct: 'Discovery',
    note: 'Küf mantarındaki antibiyotik etkinin fark edilmesi keşiftir.',
  },
  {
    id: 6,
    name: 'The printing press',
    tr: 'Matbaa',
    scientist: 'Johannes Gutenberg',
    correct: 'Invention',
    note: 'Kitap basımını sağlayan makine insan icadıdır.',
  },
  {
    id: 7,
    name: 'DNA repair mechanism',
    tr: 'DNA onarım mekanizması',
    scientist: 'Aziz Sancar (2015 Nobel)',
    correct: 'Discovery',
    note: 'Hücrelerde zaten var olan doğal onarım sürecinin aydınlatılması keşiftir.',
  },
  {
    id: 8,
    name: 'The compass',
    tr: 'Pusula',
    scientist: 'Ancient China',
    correct: 'Invention',
    note: 'Yön bulmak için geliştirilen bir alettir (icat).',
  },
];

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
    prompt: 'You use this tool to look at tiny cells and bacteria.',
    options: ['microscope', 'telescope', 'compass'],
    correct: 'microscope',
    note: 'Hücre ve bakteri gibi çok küçük yapıları incelemek için “microscope” kullanılır.',
  },
  {
    id: 2,
    prompt: 'He mapped DNA repair and won the Nobel Prize in Chemistry in 2015.',
    options: ['Aziz Sancar', 'Thomas Edison', 'Isaac Newton'],
    correct: 'Aziz Sancar',
    note: 'Türk bilim insanı Aziz Sancar 2015 Nobel Kimya Ödülü’nü kazanmıştır.',
  },
  {
    id: 3,
    prompt: 'Scientists ____ an experiment in the lab at the moment.',
    options: ['are conducting', 'conducted', 'conducts'],
    correct: 'are conducting',
    note: '“at the moment” şu an yapılan eylemi bildirir: Present Continuous.',
  },
  {
    id: 4,
    prompt: 'A medicine that protects people from dangerous diseases.',
    options: ['vaccine', 'fossil', 'device'],
    correct: 'vaccine',
    note: 'Hastalıkları önlemek için yapılan koruyucu ilaç “vaccine” (aşı)dır.',
  },
  {
    id: 5,
    prompt: 'You use this tool to see faraway stars and planets.',
    options: ['telescope', 'test tube', 'wheel'],
    correct: 'telescope',
    note: 'Yıldız ve gezegenleri gözlemlemek için “telescope” kullanılır.',
  },
  {
    id: 6,
    prompt: 'Louis Pasteur developed the rabies ____.',
    options: ['vaccine', 'telescope', 'printing press'],
    correct: 'vaccine',
    note: 'Louis Pasteur kuduz aşısını (“rabies vaccine”) geliştirmiştir.',
  },
  {
    id: 7,
    prompt: 'What does “examine” mean?',
    options: ['incelemek / muayene etmek', 'silmek / temizlemek', 'saklamak / gizlemek'],
    correct: 'incelemek / muayene etmek',
    note: 'Bilimsel çalışmalarda örnekleri dikkatle incelemek anlamına gelir.',
  },
  {
    id: 8,
    prompt: 'Remains of ancient animals or plants found inside rocks.',
    options: ['fossils', 'goggles', 'awards'],
    correct: 'fossils',
    note: 'Kayaçların içinde bulunan eski canlı kalıntılarına “fossils” (fosiller) denir.',
  },
  {
    id: 9,
    prompt: 'Marie Curie ____ radium and polonium.',
    options: ['discovered', 'invented', 'fixed'],
    correct: 'discovered',
    note: 'Doğada zaten var olan elementleri bulduğu için “discovered” kullanılır.',
  },
  {
    id: 10,
    prompt: 'You pour liquids into this small glass container during chemistry experiments.',
    options: ['test tube', 'compass', 'helmet'],
    correct: 'test tube',
    note: 'Kimya deneylerinde kullanılan cam tüp “test tube” (deney tüpü)dür.',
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
    stem: 'Which sentence correctly uses “invent” or “discover”?',
    options: [
      'Isaac Newton invented gravity in his garden.',
      'Alexander Graham Bell discovered the telephone.',
      'Marie Curie discovered radium and won Nobel Prizes.',
      'Thomas Edison discovered the light bulb.',
    ],
    correctIndex: 2,
    explanation: 'Radyum doğada var olan bir elementtir; Marie Curie onu keşfetmiştir (“discovered”).',
  },
  {
    id: 2,
    stem: 'Look! Dr. Kaya ____ a DNA sample under the microscope right now.',
    options: ['examined', 'is examining', 'examines', 'was examining'],
    correctIndex: 1,
    explanation: '“Look!” ve “right now” şu an gerçekleşen eylemi gösterdiğinden Present Continuous (“is examining”) kullanılır.',
  },
  {
    id: 3,
    stem: 'Teacher: “Which scientific achievement changed the world most for you?” · Mert: “____.”',
    options: [
      'I prefer kayaking to caving',
      'I think the invention of penicillin saved millions of lives',
      'We stayed at a boutique hotel last July',
      'I must vacuum the carpet before dinner',
    ],
    correctIndex: 1,
    explanation: 'Bilimsel başarı sorusuna penisilinin milyonlarca hayat kurtarması yanıtı en uygundur.',
  },
  {
    id: 4,
    stem: '“They are wearing safety ____ to protect their eyes during the experiment.”',
    options: ['goggles', 'wheels', 'fossils', 'prizes'],
    correctIndex: 0,
    explanation: 'Laboratuvarda gözleri koruyan ekipman “safety goggles” (koruyucu gözlük)tür.',
  },
  {
    id: 5,
    stem: 'Which of the following is an INVENTION?',
    options: ['Gravity', 'Fossils', 'Compass', 'Penicillin'],
    correctIndex: 2,
    explanation: 'Pusula (“compass”) insan eliyle üretilmiş bir icattır; diğerleri doğada bulunan keşiflerdir.',
  },
  {
    id: 6,
    stem: 'Who won the 2015 Nobel Prize in Chemistry for mapping DNA repair?',
    options: ['Aziz Sancar', 'Albert Einstein', 'Louis Pasteur', 'Graham Bell'],
    correctIndex: 0,
    explanation: 'DNA onarım mekanizmasıyla 2015 Nobel Kimya Ödülü’nü Aziz Sancar kazanmıştır.',
  },
  {
    id: 7,
    stem: '“Alexander Fleming ____ penicillin in 1928.”',
    options: ['is discovering', 'discovers', 'discovered', 'discover'],
    correctIndex: 2,
    explanation: '“in 1928” geçmişte belirli bir yılı ifade ettiği için Past Simple (“discovered”) kullanılır.',
  },
  {
    id: 8,
    stem: 'Choose the ODD one out (not lab equipment).',
    options: ['microscope', 'test tube', 'safety goggles', 'boarding pass'],
    correctIndex: 3,
    explanation: '“Boarding pass” (biniş kartı) seyahat/Tourism kelimesidir; diğerleri laboratuvar ekipmanıdır.',
  },
];

export default function ScienceEnglishPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: ScienceEnglishPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [classifyAnswers, setClassifyAnswers] = useState<Record<number, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('eng-8');

  const classifyScore = useMemo(
    () =>
      CLASSIFY_ITEMS.reduce(
        (sum, c) => sum + (classifyAnswers[c.id] === c.correct ? 1 : 0),
        0
      ),
    [classifyAnswers]
  );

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-8' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-violet-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İngilizce · Unit 9’a Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6D28D9] dark:text-violet-400">
            İngilizce · Unit 9 · Inventions & Discoveries
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Science
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Laboratuvar kelimelerini, ünlü bilim insanlarını,{' '}
            <strong>invention / discovery</strong> ayrımını ve{' '}
            <strong>Present Continuous / Past Simple</strong> yapılarını
            etkinliklerle öğren.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('eng-8')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Unit 9 Tamamlandı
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
            { id: 'siniflandirma', label: 'Invention / Discovery (8)', icon: FlaskConical },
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

      {/* TAB 2: Invention vs Discovery */}
      {activeTab === 'siniflandirma' && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Cevaplanan:{' '}
              <span className="font-mono tabular-nums text-[#6D28D9] dark:text-violet-400">
                {Object.keys(classifyAnswers).length}/{CLASSIFY_ITEMS.length}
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CLASSIFY_ITEMS.map((c) => {
              const userAns = classifyAnswers[c.id];
              const answered = userAns !== undefined;
              const isRight = userAns === c.correct;
              return (
                <article
                  key={c.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
                    {c.scientist}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                    {c.name}{' '}
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      ({c.tr})
                    </span>
                  </h3>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {(['Invention', 'Discovery'] as const).map((opt) => {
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
                          className={`flex h-10 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors ${
                            showGood
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : showBad
                                ? 'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/40 dark:text-red-200'
                                : 'border-slate-200 bg-[#F9F8F6] text-slate-800 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                          }`}
                        >
                          {showGood && (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {showBad && (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {opt === 'Invention' ? 'Invention (İcat)' : 'Discovery (Keşif)'}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                      {c.note}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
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
