import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { PageRoute, StudentProgressState } from '../types/lgs';

interface NaturalForcesPageProps {
  progress: StudentProgressState;
  onToggleUnitComplete: (unitId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

type StudioTab = 'rehber' | 'olusturucu' | 'eslestirme' | 'test';

const GUIDE_CARDS = [
  {
    title: '1. Natural Disasters (Doğal Afetler)',
    items: [
      {
        label: 'Land & Earth',
        desc: 'earthquake (deprem), landslide (heyelan / toprak kayması), volcanic eruption (volkan patlaması), avalanche (çığ).',
      },
      {
        label: 'Water & Rain',
        desc: 'flood (sel), tsunami (dev dalga), drought (kuraklık — uzun süre yağış olmaması).',
      },
      {
        label: 'Wind & Fire',
        desc: 'hurricane (kasırga), tornado (hortum), forest fire (orman yangını).',
      },
    ],
    tip: '“Shaking ground” → earthquake · “too much rain” → flood · “no rain for months” → drought · “snow falling down a mountain” → avalanche.',
  },
  {
    title: '2. Environmental Problems',
    items: [
      {
        label: 'Climate & Ice',
        desc: 'global warming (küresel ısınma), climate change, melting glaciers (buzulların erimesi), ozone layer depletion.',
      },
      {
        label: 'Human Impact',
        desc: 'deforestation (ormansızlaşma), air/water/soil pollution, toxic waste (zehirli atık), energy shortage (enerji kıtlığı), extinction (neslin tükenmesi).',
      },
      {
        label: 'Damage Verbs',
        desc: 'destroy (yok etmek), strike/hit (vurmak), threaten (tehdit etmek), suffer from (maruz kalmak/sıkıntısını çekmek).',
      },
    ],
    tip: '“Deforestation” ağaçların yok edilmesi; “water shortage” ise su kıtlığı demektir.',
  },
  {
    title: '3. Precautions & Solutions',
    items: [
      {
        label: '3R Rule (Azalt · Yeniden Kullan · Geri Dönüştür)',
        desc: 'reduce waste, reuse bags and bottles, recycle plastic, glass, and paper.',
      },
      {
        label: 'Daily Habits',
        desc: 'switch off unused lights, save water (take shorter showers), use public transportation, walk or cycle.',
      },
      {
        label: 'Big Actions',
        desc: 'plant more trees, use renewable energy (solar & wind), build earthquake-resistant houses, educate people.',
      },
    ],
    tip: 'Önlem cümleleri genelde “We should ...” ile başlar; “waste water / cut down trees” ise “We shouldn’t ...” ile kullanılır.',
  },
  {
    title: '4. Predictions (will) & Advice (should)',
    items: [
      {
        label: 'Future Predictions: will / won’t + V₁',
        desc: '“I think there **will be** a serious drought in the future.” / “Some animals **won’t survive** if we pollute their habitats.”',
      },
      {
        label: 'Advice: should / shouldn’t + V₁',
        desc: '“We **should** protect forests.” / “People **shouldn’t** use private cars for short distances.”',
      },
      {
        label: 'Cause & Effect',
        desc: 'because (çünkü — sebep), so / as a result (bu yüzden — sonuç): “It rained heavily, **so** there was a flood.”',
      },
    ],
    tip: 'Soru kökünde “What is your prediction about the future?” görürsen “will / won’t” içeren şıkkı ara.',
  },
];

const DISASTERS = [
  {
    id: 'drought',
    name: 'Drought',
    trName: 'Kuraklık',
    causeEn: 'There isn’t enough rainfall and people waste water.',
    causeTr: 'Yeterli yağış olmaması ve insanların suyu israf etmesi.',
    predEn: 'I think there will be serious water shortages in the future.',
    predTr: 'Bence gelecekte ciddi su kıtlıkları yaşanacak.',
    solEn: 'We should save water and take shorter showers.',
    solTr: 'Suyu tasarruflu kullanmalı ve daha kısa duş almalıyız.',
  },
  {
    id: 'global-warming',
    name: 'Global Warming',
    trName: 'Küresel Isınma',
    causeEn: 'Factories release harmful gases and cars cause air pollution.',
    causeTr: 'Fabrikaların zararlı gaz salması ve araçların havayı kirletmesi.',
    predEn: 'Glaciers will melt and sea levels will rise.',
    predTr: 'Buzullar eriyecek ve deniz seviyeleri yükselecek.',
    solEn: 'We should use renewable energy and public transportation.',
    solTr: 'Yenilenebilir enerji ve toplu taşıma kullanmalıyız.',
  },
  {
    id: 'earthquake',
    name: 'Earthquake',
    trName: 'Deprem',
    causeEn: 'Sudden movements under the Earth’s crust shake the ground.',
    causeTr: 'Yer kabuğundaki ani hareketlerin zemini sarsması.',
    predEn: 'Strong earthquakes will cause less damage with safe buildings.',
    predTr: 'Güvenli binalarla güçlü depremler daha az hasar verecek.',
    solEn: 'We should build resistant houses and prepare an emergency kit.',
    solTr: 'Dayanıklı evler inşa etmeli ve acil durum çantası hazırlamalıyız.',
  },
  {
    id: 'deforestation',
    name: 'Deforestation',
    trName: 'Ormansızlaşma',
    causeEn: 'People cut down too many trees for farms and cities.',
    causeTr: 'İnsanların tarım ve şehirler için çok fazla ağaç kesmesi.',
    predEn: 'Many wild animals won’t have safe habitats anymore.',
    predTr: 'Birçok vahşi hayvanın artık güvenli yaşam alanı kalmayacak.',
    solEn: 'We should plant trees and recycle paper products.',
    solTr: 'Ağaç dikmeli ve kâğıt ürünlerini geri dönüştürmeliyiz.',
  },
  {
    id: 'flood',
    name: 'Flood',
    trName: 'Sel',
    causeEn: 'Heavy rain overflows rivers and covers streets with water.',
    causeTr: 'Şiddetli yağışın nehirleri taşırması ve sokakları su altında bırakması.',
    predEn: 'Heavy storms will bring more floods to crowded cities.',
    predTr: 'Şiddetli fırtınalar kalabalık şehirlere daha fazla sel getirecek.',
    solEn: 'We shouldn’t block drains and we should protect wetlands.',
    solTr: 'Giderleri tıkamamalı ve sulak alanları korumalıyız.',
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
    prompt: 'A huge amount of snow suddenly falls down a mountain.',
    options: ['avalanche', 'drought', 'flood'],
    correct: 'avalanche',
    note: 'Dağdan büyük kar kütlesinin kayması “avalanche” (çığ)dır.',
  },
  {
    id: 2,
    prompt: 'A very long period with little or no rain; crops die.',
    options: ['drought', 'hurricane', 'tsunami'],
    correct: 'drought',
    note: 'Uzun süre yağış olmaması “drought” (kuraklık)tır.',
  },
  {
    id: 3,
    prompt: 'Soil and rocks slide rapidly down a hillside after heavy rain.',
    options: ['landslide', 'earthquake', 'forest fire'],
    correct: 'landslide',
    note: 'Toprak ve kayaların yamaçtan kayması “landslide” (heyelan)dır.',
  },
  {
    id: 4,
    prompt: 'Cutting down a large number of trees in a forest.',
    options: ['deforestation', 'recycling', 'education'],
    correct: 'deforestation',
    note: 'Ormanların yok edilmesi “deforestation” (ormansızlaşma)dır.',
  },
  {
    id: 5,
    prompt: 'We ____ switch off the lights when we leave a room.',
    options: ['should', 'shouldn’t', 'won’t'],
    correct: 'should',
    note: 'Odadan çıkarken ışıkları kapatmak olumlu bir öneridir: “should”.',
  },
  {
    id: 6,
    prompt: 'Huge ocean waves caused by an underwater earthquake.',
    options: ['tsunami', 'avalanche', 'drought'],
    correct: 'tsunami',
    note: 'Deniz altındaki depremin yol açtığı dev dalga “tsunami”dir.',
  },
  {
    id: 7,
    prompt: 'We ____ waste water while brushing our teeth.',
    options: ['shouldn’t', 'should', 'will'],
    correct: 'shouldn’t',
    note: 'Suyu israf etmemeliyiz; olumsuz tavsiye “shouldn’t” ile kurulur.',
  },
  {
    id: 8,
    prompt: 'Solar and wind power are examples of ____ energy.',
    options: ['renewable', 'toxic', 'fossil'],
    correct: 'renewable',
    note: 'Güneş ve rüzgâr enerjisi yenilenebilir (“renewable”) enerji kaynaklarıdır.',
  },
  {
    id: 9,
    prompt: 'There was heavy rain for three days, ____ the town suffered a flood.',
    options: ['so', 'because', 'if'],
    correct: 'so',
    note: 'Sonuç bildiren bağlaç “so” (bu yüzden)dur.',
  },
  {
    id: 10,
    prompt: 'I think the Earth ____ much hotter in 2050 if we don’t act now.',
    options: ['will be', 'was', 'is being'],
    correct: 'will be',
    note: 'Gelecek tahmini (“in 2050”, “I think”) için “will be” kullanılır.',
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
    stem: '“The ground shook for 40 seconds and several buildings collapsed.” Which disaster happened?',
    options: ['Flood', 'Earthquake', 'Drought', 'Avalanche'],
    correctIndex: 1,
    explanation: 'Zeminin sallanması (“shook”) ve binaların yıkılması depremi (“earthquake”) tanımlar.',
  },
  {
    id: 2,
    stem: 'Which precaution helps stop GLOBAL WARMING?',
    options: [
      'Cutting down more trees',
      'Using private cars for every short trip',
      'Using public transportation and solar energy',
      'Leaving taps running while brushing teeth',
    ],
    correctIndex: 2,
    explanation: 'Toplu taşıma ve güneş enerjisi kullanmak karbon salımını azaltır ve küresel ısınmayı yavaşlatır.',
  },
  {
    id: 3,
    stem: 'Ali: “What is your prediction about the future of our planet?” · Ece: “____.”',
    options: [
      'I stayed in a tent last August',
      'I think there will be more droughts if we waste water',
      'I am responsible for doing the laundry',
      'He invented the light bulb in 1879',
    ],
    correctIndex: 1,
    explanation: 'Gelecek tahmini sorusuna “I think there will be ...” kalıbıyla yanıt verilir.',
  },
  {
    id: 4,
    stem: '“Because of ____, many forests disappear and wild animals lose their homes.”',
    options: ['deforestation', 'recycling', 'solar power', 'public transport'],
    correctIndex: 0,
    explanation: 'Ormanların yok olması ve hayvanların yaşam alanını kaybetmesi “deforestation” (ormansızlaşma) sonucudur.',
  },
  {
    id: 5,
    stem: 'Choose the CORRECT advice.',
    options: [
      'We should pollute rivers and seas.',
      'We shouldn’t recycle glass bottles.',
      'We should plant more trees to protect nature.',
      'We should waste electricity at home.',
    ],
    correctIndex: 2,
    explanation: 'Doğayı korumak için daha fazla ağaç dikmeliyiz (“should plant more trees”).',
  },
  {
    id: 6,
    stem: 'There was a terrible ____ because it hadn’t rained for eight months.',
    options: ['drought', 'flood', 'avalanche', 'tsunami'],
    correctIndex: 0,
    explanation: 'Sekiz ay boyunca yağmur yağmaması kuraklığa (“drought”) yol açar.',
  },
  {
    id: 7,
    stem: '“You should take shorter showers ____ we can save water.”',
    options: ['so', 'because', 'but', 'ago'],
    correctIndex: 0,
    explanation: '“so” (bu yüzden / böylece) sonuç bildirir: daha kısa duş almalısın, böylece su tasarrufu yapabiliriz.',
  },
  {
    id: 8,
    stem: 'Which of the following is NOT a natural disaster?',
    options: ['Hurricane', 'Landslide', 'Volcanic eruption', 'Recycling'],
    correctIndex: 3,
    explanation: '“Recycling” (geri dönüşüm) bir doğal afet değil, çevre dostu bir çözümdür.',
  },
];

export default function NaturalForcesPage({
  progress,
  onToggleUnitComplete,
  onNavigate,
}: NaturalForcesPageProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('rehber');
  const [disasterId, setDisasterId] = useState('drought');
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const unitCompleted = progress.completedUnitIds.includes('eng-9');
  const disaster = DISASTERS.find((d) => d.id === disasterId) ?? DISASTERS[0];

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
          onNavigate({ name: 'subject-detail', slug: 'ingilizce', unitId: 'eng-9' })
        }
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-[#6D28D9] dark:text-slate-400 dark:hover:text-violet-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        İngilizce · Unit 10’a Dön
      </button>

      <div className="mt-4 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-slate-800">
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6D28D9] dark:text-violet-400">
            İngilizce · Unit 10 · Disasters & Environment
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Natural Forces
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Doğal afetleri, çevre sorunlarını, çözüm önerilerini ve{' '}
            <strong>will / should / because–so</strong> kalıplarını sebep–sonuç
            kartları ve çözümlü testle çalış.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onToggleUnitComplete('eng-9')}
          className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            unitCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {unitCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Unit 10 Tamamlandı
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
            { id: 'olusturucu', label: 'Cause & Solution Cards', icon: ShieldCheck },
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

      {/* TAB 2: Cause & Solution Cards */}
      {activeTab === 'olusturucu' && (
        <div className="mt-6 space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold text-[#6D28D9] dark:text-violet-400">
              Afet / Sorun Seç · Sebep, Tahmin ve Önlem Gör
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DISASTERS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDisasterId(d.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    disasterId === d.id
                      ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {d.name} ({d.trName})
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-[#F9F8F6] p-5 dark:border-slate-700 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Cause (Sebep)
                </p>
                <p className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
                  {disaster.causeEn}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {disaster.causeTr}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
                <p className="text-[11px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                  Prediction (will / won’t)
                </p>
                <p className="mt-2 text-sm font-bold leading-snug text-amber-950 dark:text-amber-100">
                  {disaster.predEn}
                </p>
                <p className="mt-2 text-xs text-amber-900/80 dark:text-amber-200/80">
                  {disaster.predTr}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                  Precaution (should)
                </p>
                <p className="mt-2 text-sm font-bold leading-snug text-emerald-950 dark:text-emerald-100">
                  {disaster.solEn}
                </p>
                <p className="mt-2 text-xs text-emerald-900/80 dark:text-emerald-200/80">
                  {disaster.solTr}
                </p>
              </div>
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
