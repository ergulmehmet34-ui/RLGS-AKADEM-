import React, { useEffect, useState } from 'react';
import { CheckCircle2, Dna, Pause, Play, RefreshCw, XCircle } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface DnaReplicationLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'animate' | 'game' | 'quiz';
type Base = 'A' | 'T' | 'G' | 'C';

const COMP: Record<Base, Base> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const BASE_COLOR: Record<Base, string> = {
  A: 'bg-rose-500 text-white border-rose-600',
  T: 'bg-amber-500 text-white border-amber-600',
  G: 'bg-emerald-600 text-white border-emerald-700',
  C: 'bg-sky-600 text-white border-sky-700',
};
const BASE_FILL: Record<Base, string> = {
  A: '#f43f5e',
  T: '#f59e0b',
  G: '#059669',
  C: '#0284c7',
};

const TEMPLATE: Base[] = ['A', 'G', 'T', 'C', 'A', 'C', 'G', 'T'];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'dna-1',
    question: 'Bir DNA molekülünde Adenin (A) nükleotidinin karşısına her zaman hangisi gelir?',
    options: ['Guanin (G)', 'Sitozin (C)', 'Timin (T)', 'Adenin (A)'],
    correctIndex: 2,
    explanation: 'DNA’da organik baz eşleşmesi kuralına göre Adenin (A) karşısına Timin (T), Guanin (G) karşısına Sitozin (C) gelir.',
  },
  {
    id: 'dna-2',
    question: 'Bir DNA zincirinde 1200 nükleotid ve 250 Guanin varsa kaç tane Adenin nükleotidi vardır?',
    options: ['250', '350', '500', '700'],
    correctIndex: 1,
    explanation: 'G = C = 250 (toplam 500). Kalan 1200 − 500 = 700 nükleotid A + T’ye aittir. A = 700 / 2 = 350 olur.',
  },
  {
    id: 'dna-3',
    question: 'DNA kendini eşlerken oluşan iki yeni DNA molekülü için aşağıdakilerden hangisi doğrudur?',
    options: [
      'Birbirinden tamamen farklıdır',
      'Her birinde bir eski, bir yeni zincir bulunur ve dizilimleri aynıdır',
      'İkisi de yalnızca yeni zincirden oluşur',
      'Sitoplazmadan fosfat alınmaz',
    ],
    correctIndex: 1,
    explanation: 'DNA yarı korunumlu eşlenir; oluşan iki yeni DNA hem birbirinin hem de başlangıç DNA’sının aynısıdır.',
  },
  {
    id: 'dna-4',
    question: 'DNA eşlenmesi sırasında sitoplazmada bulunan serbest nükleotid sayısı nasıl değişir?',
    options: ['Artar', 'Azalır', 'Değişmez', 'Önce azalır sonra iki katına çıkar'],
    correctIndex: 1,
    explanation: 'Çekirdek içine girerek yeni zincir yapımında kullanıldıkları için sitoplazmadaki serbest nükleotid sayısı azalır.',
  },
  {
    id: 'dna-5',
    question: 'Aşağıdaki DNA hatalarından hangisi onarılamaz?',
    options: [
      'Tek zincirde bir bazın eksik olması',
      'Karşılıklı iki zincirde de aynı bölgenin boş olması',
      'A’nın karşısına yanlışlıkla G bağlanması',
      'Tek zincirde şeker kopması',
    ],
    correctIndex: 1,
    explanation: 'Karşılıklı her iki zincirde de baz eksikse hangi bazın geleceği belirlenemediği için hata onarılamaz.',
  },
];

export default function DnaReplicationLabPage({ onNavigate }: DnaReplicationLabPageProps) {
  const [tab, setTab] = useState<TabKey>('animate');
  const [step, setStep] = useState(0); // 0..TEMPLATE.length*2 (0..8 unzip, 9..16 replicate)
  const [playing, setPlaying] = useState(false);

  // Matching game state
  const [gameIdx, setGameIdx] = useState(0);
  const [answers, setAnswers] = useState<Base[]>([]);
  const [feedback, setFeedback] = useState<'ok' | 'bad' | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= TEMPLATE.length * 2) {
          setPlaying(false);
          return TEMPLATE.length * 2;
        }
        return prev + 1;
      });
    }, 450);
    return () => window.clearInterval(id);
  }, [playing]);

  const handleBasePick = (pick: Base) => {
    if (gameIdx >= TEMPLATE.length) return;
    const expected = COMP[TEMPLATE[gameIdx]];
    if (pick === expected) {
      setFeedback('ok');
      setScore((s) => s + 1);
      setAnswers((prev) => [...prev, pick]);
      setGameIdx((i) => i + 1);
    } else {
      setFeedback('bad');
    }
  };

  const resetGame = () => {
    setGameIdx(0);
    setAnswers([]);
    setFeedback(null);
    setScore(0);
  };

  const stageLabel =
    step === 0
      ? 'Başlangıç: Çift zincirli ana DNA molekülü'
      : step <= TEMPLATE.length
      ? `1. Aşama: Hidrojen bağları kopuyor, zincir fermuar gibi açılıyor (${step}/${TEMPLATE.length})`
      : step < TEMPLATE.length * 2
      ? `2. Aşama: Serbest nükleotidler uygun eşlerine bağlanıyor (${step - TEMPLATE.length}/${TEMPLATE.length})`
      : 'Tamamlandı: Birebir aynı 2 yeni DNA molekülü oluştu!';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Fen Bilimleri"
        unitLabel="8. Sınıf · 2. Ünite (DNA ve Genetik Kod)"
        title="DNA Eşlenmesi Animasyonu"
        description="Fermuar gibi açılan DNA zincirine serbest nükleotidlerin (A–T, G–C) adım adım yerleşmesini izle ve eşleme oyunuyla yeni zinciri kendin kur."
        accentClass="text-emerald-700 dark:text-emerald-400"
        lessonRoute={{ name: 'dna-structure-replication' }}
        lessonLabel="DNA Konu Anlatımı"
        icon={Dna}
      />

      <LabTabBar
        ariaLabel="DNA eşlenmesi sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'animate', label: 'Eşlenme Animasyonu' },
          { key: 'game', label: 'Eşleme Oyunu' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'animate' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{stageLabel}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (step >= TEMPLATE.length * 2) setStep(0);
                  setPlaying((p) => !p);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F2D59] px-4 text-xs font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? 'Durdur' : step >= TEMPLATE.length * 2 ? 'Tekrar Oynat' : 'Oynat'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(TEMPLATE.length * 2, s + 1));
                }}
                className="inline-flex h-9 items-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                +1 Adım
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                aria-label="Sıfırla"
                className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 600 320" className="w-full min-w-[460px]" role="img" aria-label="DNA yarı korunumlu eşlenme diyagramı">
              <rect x="0" y="0" width="600" height="320" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />

              {TEMPLATE.map((base, idx) => {
                const y = 36 + idx * 34;
                const unzipped = step > idx;
                const replicated = step > TEMPLATE.length + idx;
                const spread = unzipped ? 115 : 0;
                const leftBackboneX = 240 - spread;
                const rightBackboneX = 360 + spread;
                const pair = COMP[base];

                return (
                  <g key={idx}>
                    {/* Backbones dots */}
                    <circle cx={leftBackboneX} cy={y} r="5.5" className="fill-slate-700 dark:fill-slate-300" style={{ transition: 'cx 350ms ease' }} />
                    <circle cx={rightBackboneX} cy={y} r="5.5" className="fill-slate-700 dark:fill-slate-300" style={{ transition: 'cx 350ms ease' }} />

                    {/* Old bond when zipped */}
                    {!unzipped && (
                      <line x1={leftBackboneX + 44} y1={y} x2={rightBackboneX - 44} y2={y} stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
                    )}

                    {/* Left original base */}
                    <rect
                      x={leftBackboneX + 8}
                      y={y - 11}
                      width="36"
                      height="22"
                      rx="5"
                      fill={BASE_FILL[base]}
                    />
                    <text x={leftBackboneX + 26} y={y + 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
                      {base}
                    </text>

                    {/* Right original base */}
                    <rect
                      x={rightBackboneX - 44}
                      y={y - 11}
                      width="36"
                      height="22"
                      rx="5"
                      fill={BASE_FILL[pair]}
                    />
                    <text x={rightBackboneX - 26} y={y + 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
                      {pair}
                    </text>

                    {/* Newly synthesized partners */}
                    {replicated && (
                      <g>
                        {/* Partner for left strand */}
                        <line x1={leftBackboneX + 44} y1={y} x2={leftBackboneX + 58} y2={y} stroke="#64748b" strokeWidth="2" strokeDasharray="2 2" />
                        <rect x={leftBackboneX + 58} y={y - 11} width="36" height="22" rx="5" fill={BASE_FILL[pair]} stroke="#fff" strokeWidth="1.5" />
                        <text x={leftBackboneX + 76} y={y + 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
                          {pair}
                        </text>
                        <circle cx={leftBackboneX + 102} cy={y} r="5" className="fill-emerald-500" />

                        {/* Partner for right strand */}
                        <line x1={rightBackboneX - 44} y1={y} x2={rightBackboneX - 58} y2={y} stroke="#64748b" strokeWidth="2" strokeDasharray="2 2" />
                        <rect x={rightBackboneX - 94} y={y - 11} width="36" height="22" rx="5" fill={BASE_FILL[base]} stroke="#fff" strokeWidth="1.5" />
                        <text x={rightBackboneX - 76} y={y + 4} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800">
                          {base}
                        </text>
                        <circle cx={rightBackboneX - 102} cy={y} r="5" className="fill-emerald-500" />
                      </g>
                    )}
                  </g>
                );
              })}

              {step === TEMPLATE.length * 2 && (
                <>
                  <text x="176" y="308" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                    1. Yeni DNA (1 eski + 1 yeni)
                  </text>
                  <text x="424" y="308" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                    2. Yeni DNA (1 eski + 1 yeni)
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-rose-500" /> A (Adenin)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-amber-500" /> T (Timin)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-600" /> G (Guanin)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-sky-600" /> C (Sitozin)</span>
            <span className="ml-auto font-mono tabular-nums">Adım: {step} / {TEMPLATE.length * 2}</span>
          </div>
        </section>
      )}

      {tab === 'game' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Tamamlayıcı Zinciri Oluştur
            </h2>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="tabular-nums text-emerald-700 dark:text-emerald-400">Doğru: {score} / {TEMPLATE.length}</span>
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Sıfırla
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">Kalıp Zincir → Karşı Zincir</p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {TEMPLATE.map((base, idx) => {
                const filled = answers[idx];
                const isActive = idx === gameIdx;
                return (
                  <div key={idx} className="flex flex-col items-center gap-1.5">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-base font-extrabold ${BASE_COLOR[base]}`}>
                      {base}
                    </div>
                    <span className="text-slate-400 text-xs">↕</span>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-lg border font-mono text-base font-extrabold ${
                        filled
                          ? BASE_COLOR[filled]
                          : isActive
                          ? 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300'
                          : 'border-dashed border-slate-300 text-slate-400 dark:border-slate-700'
                      }`}
                    >
                      {filled ?? (isActive ? '?' : '·')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {gameIdx < TEMPLATE.length ? (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                <strong className="font-mono text-lg">{TEMPLATE[gameIdx]}</strong> bazının karşısına hangisi gelmeli?
              </p>
              <div className="flex flex-wrap gap-3">
                {(['A', 'T', 'G', 'C'] as Base[]).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => handleBasePick(b)}
                    className={`h-12 w-20 rounded-xl border font-mono text-lg font-extrabold transition-transform active:scale-95 cursor-pointer ${BASE_COLOR[b]}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              {feedback === 'ok' && (
                <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> Harika, doğru eşleşme!
                </p>
              )}
              {feedback === 'bad' && (
                <p className="flex items-center gap-1.5 text-sm font-semibold text-rose-700 dark:text-rose-400">
                  <XCircle className="h-4 w-4" /> Tekrar dene (A↔T, G↔C).
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              Tebrikler! Tüm zinciri eksiksiz tamamladın.
            </div>
          )}
        </section>
      )}

      {tab === 'quiz' && <LabQuizPanel items={QUIZ_ITEMS} title="DNA Eşlenmesi Testi" />}
    </div>
  );
}
