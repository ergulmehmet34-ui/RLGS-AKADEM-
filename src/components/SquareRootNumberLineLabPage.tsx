import React, { useMemo, useState } from 'react';
import { CheckCircle2, MoveHorizontal, RefreshCw, Target } from 'lucide-react';
import { PageRoute } from '../types/lgs';
import { LabPageHeader, LabQuizItem, LabQuizPanel, LabTabBar } from './LabShell';

interface SquareRootNumberLineLabPageProps {
  onNavigate: (route: PageRoute) => void;
}

type TabKey = 'explore' | 'guess' | 'quiz';

const GUESS_TARGETS = [10, 18, 29, 41, 55, 68, 77, 92, 110, 130];

const QUIZ_ITEMS: LabQuizItem[] = [
  {
    id: 'sr-1',
    question: '√20 sayısı sayı doğrusunda hangi iki ardışık tam sayı arasındadır ve hangisine daha yakındır?',
    options: [
      '3 ile 4 arasında, 4’e yakın',
      '4 ile 5 arasında, 4’e yakın',
      '4 ile 5 arasında, 5’e yakın',
      '5 ile 6 arasında, 5’e yakın',
    ],
    correctIndex: 1,
    explanation: '√16 = 4 < √20 < √25 = 5. 20 sayısı 16’ya 4 birim, 25’e 5 birim uzakta olduğu için 4’e daha yakındır.',
  },
  {
    id: 'sr-2',
    question: 'Aşağıdaki kareköklü sayılardan hangisinin yaklaşık değeri 7’ye en yakındır?',
    options: ['√42', '√50', '√56', '√60'],
    correctIndex: 1,
    explanation: '7 = √49 olduğundan 49’a yalnızca 1 birim uzaklıktaki √50 en yakındır.',
  },
  {
    id: 'sr-3',
    question: '√72 sayısının a√b biçiminde en sade yazılışı hangisidir?',
    options: ['4√3', '6√2', '8√2', '9√2'],
    correctIndex: 1,
    explanation: '72 = 36 × 2 olduğundan √72 = 6√2 olur.',
  },
  {
    id: 'sr-4',
    question: 'Sayı doğrusunda 8 ile 9 arasında bulunan ve 9’a daha yakın olan bir sayı hangisi olabilir?',
    options: ['√65', '√69', '√76', '√84'],
    correctIndex: 2,
    explanation: '8² = 64 ve 9² = 81. √76 sayısı 81’e 5 birim, 64’e 12 birim uzaklıkta olduğundan 9’a daha yakındır.',
  },
  {
    id: 'sr-5',
    question: 'Tam kare olmayan bir √n sayısının hangi tam sayıya daha yakın olduğunu bulmanın en pratik yolu nedir?',
    options: [
      'n sayısını 2’ye bölmek',
      'n sayısına en yakın iki tam kare sayının uzaklıklarını karşılaştırmak',
      'n sayısının rakamlarını toplamak',
      'Her zaman küçük tam sayıya yuvarlamak',
    ],
    correctIndex: 1,
    explanation: 'Örneğin √n için k² < n < (k+1)² ise n − k² ile (k+1)² − n farkları karşılaştırılır.',
  },
];

function simplifyRoot(n: number): { a: number; b: number } {
  let a = 1;
  let b = n;
  for (let i = 2; i * i <= b; i += 1) {
    while (b % (i * i) === 0) {
      a *= i;
      b /= i * i;
    }
  }
  return { a, b };
}

export default function SquareRootNumberLineLabPage({ onNavigate }: SquareRootNumberLineLabPageProps) {
  const [tab, setTab] = useState<TabKey>('explore');
  const [radicand, setRadicand] = useState(20);

  // Guess game state
  const [targetIdx, setTargetIdx] = useState(0);
  const [guessVal, setGuessVal] = useState<number | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [rounds, setRounds] = useState(0);

  const exact = Math.sqrt(radicand);
  const lower = Math.floor(exact);
  const upper = Math.ceil(exact);
  const isPerfect = lower === upper;
  const distLower = radicand - lower * lower;
  const distUpper = upper * upper - radicand;
  const nearest = isPerfect ? lower : distLower <= distUpper ? lower : upper;
  const simplified = useMemo(() => simplifyRoot(radicand), [radicand]);

  const activeTarget = GUESS_TARGETS[targetIdx % GUESS_TARGETS.length];
  const activeExact = Math.sqrt(activeTarget);

  const handleNumberLineClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (guessVal !== null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 640;
    const clamped = Math.max(40, Math.min(600, relX));
    const val = ((clamped - 40) / 560) * 12; // 0 to 12
    const rounded = Number(val.toFixed(2));
    setGuessVal(rounded);
    const err = Math.abs(rounded - activeExact);
    const pts = Math.max(0, Math.round(100 - err * 45));
    setTotalScore((prev) => prev + pts);
    setRounds((prev) => prev + 1);
  };

  const nextTarget = () => {
    setTargetIdx((prev) => (prev + 1) % GUESS_TARGETS.length);
    setGuessVal(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <LabPageHeader
        onNavigate={onNavigate}
        subjectLabel="Matematik"
        unitLabel="8. Sınıf · 3. Ünite (Kareköklü İfadeler)"
        title="Sayı Doğrusunda Kareköklü Sayı Tahmini"
        description="Tam kare sayılar arasında yakınlaştırarak √n ifadesinin yaklaşık yerini keşfet ve tahmin oyunuyla refleksini geliştir."
        accentClass="text-sky-700 dark:text-sky-400"
        lessonRoute={{ name: 'square-roots' }}
        lessonLabel="Kareköklü İfadeler Konu"
        icon={MoveHorizontal}
      />

      <LabTabBar
        ariaLabel="Karekök sayı doğrusu sekmeleri"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { key: 'explore', label: 'Keşfet ve Yakınlaştır' },
          { key: 'guess', label: 'Tahmin Oyunu' },
          { key: 'quiz', label: 'Hızlı Test (5 Soru)' },
        ]}
      />

      {tab === 'explore' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Seçili Kareköklü Sayı</p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-3xl font-extrabold tabular-nums text-sky-700 dark:text-sky-400">
                    √{radicand}
                  </span>
                  <span className="font-mono text-base font-semibold tabular-nums text-slate-600 dark:text-slate-300">
                    ≈ {exact.toFixed(3)}
                  </span>
                  {simplified.a > 1 && simplified.b > 1 && (
                    <span className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      = {simplified.a}√{simplified.b}
                    </span>
                  )}
                  {isPerfect && (
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      (Tam Kare: {lower})
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[8, 12, 20, 32, 50, 72, 99, 128].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRadicand(n)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-mono font-semibold cursor-pointer ${
                      radicand === n
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    √{n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Kök içi sayıyı değiştir (n)</span>
                <span className="font-mono tabular-nums">1 – 144</span>
              </div>
              <input
                type="range"
                min={1}
                max={144}
                value={radicand}
                onChange={(e) => setRadicand(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            {/* Full 0-12 number line */}
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 640 120" className="w-full min-w-[460px]" role="img" aria-label="Genel sayı doğrusu">
                <rect x="0" y="0" width="640" height="120" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
                <line x1="40" y1="62" x2="600" y2="62" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2.5" />

                {/* Highlight bracket between lower and upper */}
                {!isPerfect && (
                  <rect
                    x={40 + (lower / 12) * 560}
                    y="44"
                    width={560 / 12}
                    height="36"
                    rx="6"
                    className="fill-sky-500/15 stroke-sky-500"
                    strokeWidth="1.5"
                  />
                )}

                {Array.from({ length: 13 }).map((_, i) => {
                  const x = 40 + (i / 12) * 560;
                  return (
                    <g key={i}>
                      <line x1={x} y1="53" x2={x} y2="71" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
                      <text x={x} y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-200">
                        {i}
                      </text>
                      <text x={x} y="106" textAnchor="middle" fontSize="9.5" className="fill-slate-400 dark:fill-slate-500">
                        √{i * i}
                      </text>
                    </g>
                  );
                })}

                {/* Pointer */}
                <g
                  style={{
                    transition: 'transform 250ms cubic-bezier(0.16, 1, 0.3, 1)',
                    transform: `translate(${40 + (exact / 12) * 560}px, 0px)`,
                  }}
                >
                  <line x1="0" y1="30" x2="0" y2="62" className="stroke-rose-600" strokeWidth="2.5" />
                  <circle cx="0" cy="62" r="6" className="fill-rose-600 stroke-white dark:stroke-slate-900" strokeWidth="2" />
                  <rect x="-24" y="10" width="48" height="20" rx="5" className="fill-rose-600" />
                  <text x="0" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">
                    √{radicand}
                  </text>
                </g>
              </svg>
            </div>

            {/* Zoomed view */}
            {!isPerfect && (
              <div className="space-y-2 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Yakınlaştırılmış Aralık: {lower} ile {upper} arası (0,1 adımlı)
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    En yakın tam sayı:{' '}
                    <strong className="text-emerald-700 dark:text-emerald-400 font-mono">{nearest}</strong>
                  </span>
                </div>

                <svg viewBox="0 0 640 110" className="w-full min-w-[460px]" role="img" aria-label="Yakınlaştırılmış sayı doğrusu">
                  <rect x="0" y="0" width="640" height="110" rx="14" className="fill-sky-50/70 dark:fill-sky-950/25" />
                  <line x1="50" y1="58" x2="590" y2="58" className="stroke-sky-600/60" strokeWidth="3" />

                  {Array.from({ length: 11 }).map((_, idx) => {
                    const x = 50 + (idx / 10) * 540;
                    const val = lower + idx / 10;
                    const isEnd = idx === 0 || idx === 10;
                    const isMid = idx === 5;
                    return (
                      <g key={idx}>
                        <line
                          x1={x}
                          y1={isEnd ? 44 : isMid ? 48 : 52}
                          x2={x}
                          y2={isEnd ? 72 : 66}
                          className={isEnd ? 'stroke-slate-700 dark:stroke-slate-200' : 'stroke-slate-400 dark:stroke-slate-500'}
                          strokeWidth={isEnd ? 2.5 : 1.5}
                        />
                        <text
                          x={x}
                          y={isEnd ? 92 : 84}
                          textAnchor="middle"
                          fontSize={isEnd ? 12 : 9.5}
                          fontWeight={isEnd ? 700 : 500}
                          className={isEnd ? 'fill-slate-900 dark:fill-slate-100' : 'fill-slate-500 dark:fill-slate-400'}
                        >
                          {val.toFixed(isEnd ? 0 : 1)}
                        </text>
                      </g>
                    );
                  })}

                  <g
                    style={{
                      transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: `translate(${50 + (exact - lower) * 540}px, 0px)`,
                    }}
                  >
                    <line x1="0" y1="26" x2="0" y2="58" className="stroke-rose-600" strokeWidth="2.5" />
                    <circle cx="0" cy="58" r="7" className="fill-rose-600 stroke-white dark:stroke-slate-900" strokeWidth="2" />
                    <text x="0" y="19" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-rose-700 dark:fill-rose-400">
                      ≈ {exact.toFixed(2)}
                    </text>
                  </g>
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-slate-600 dark:text-slate-400">
                  <div>
                    <span className="block text-slate-500">Alt tam kare ({lower}²) farkı</span>
                    <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      {radicand} − {lower * lower} = {distLower}
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500">Üst tam kare ({upper}²) farkı</span>
                    <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      {upper * upper} − {radicand} = {distUpper}
                    </span>
                  </div>
                  <div>
                    <span className="block text-slate-500">Yakınlık Sonucu</span>
                    <span className="font-semibold text-sm text-emerald-700 dark:text-emerald-400">
                      {nearest} sayısına daha yakın
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'guess' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Target className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>Hedefi sayı doğrusu üzerinde işaretle:</span>
              <span className="font-mono text-xl font-extrabold text-sky-700 dark:text-sky-400">
                √{activeTarget}
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 tabular-nums">
              Toplam Puan: <strong className="text-emerald-700 dark:text-emerald-400">{totalScore}</strong> · Tur: {rounds}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Aşağıdaki sayı doğrusunda <strong>√{activeTarget}</strong> sayısının bulunduğunu düşündüğün noktaya tıkla.
          </p>

          <svg
            viewBox="0 0 640 130"
            onClick={handleNumberLineClick}
            className="w-full min-w-[460px] cursor-crosshair select-none"
            role="img"
            aria-label="Tahmin oyunu sayı doğrusu"
          >
            <rect x="0" y="0" width="640" height="130" rx="14" className="fill-slate-50 dark:fill-slate-950/70" />
            <line x1="40" y1="68" x2="600" y2="68" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="3" />
            {Array.from({ length: 13 }).map((_, i) => {
              const x = 40 + (i / 12) * 560;
              return (
                <g key={i}>
                  <line x1={x} y1="58" x2={x} y2="78" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
                  <text x={x} y="98" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-200">
                    {i}
                  </text>
                </g>
              );
            })}

            {guessVal !== null && (
              <>
                <g transform={`translate(${40 + (guessVal / 12) * 560}, 0)`}>
                  <circle cx="0" cy="68" r="6.5" className="fill-amber-500 stroke-white" strokeWidth="2" />
                  <text x="0" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-amber-700 dark:fill-amber-400">
                    Sen: {guessVal.toFixed(2)}
                  </text>
                </g>
                <g transform={`translate(${40 + (activeExact / 12) * 560}, 0)`}>
                  <circle cx="0" cy="68" r="6.5" className="fill-emerald-600 stroke-white" strokeWidth="2" />
                  <text x="0" y="28" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
                    Gerçek: {activeExact.toFixed(2)}
                  </text>
                </g>
              </>
            )}
          </svg>

          {guessVal !== null && (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>
                  Hata payı:{' '}
                  <strong className="font-mono tabular-nums">
                    {Math.abs(guessVal - activeExact).toFixed(2)}
                  </strong>{' '}
                  · Gerçek değer ≈{' '}
                  <strong className="font-mono tabular-nums">{activeExact.toFixed(2)}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={nextTarget}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F2D59] px-5 text-sm font-semibold text-white hover:bg-[#173f78] cursor-pointer dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Sonraki Sayı
              </button>
            </div>
          )}
        </section>
      )}

      {tab === 'quiz' && <LabQuizPanel items={QUIZ_ITEMS} title="Kareköklü Sayılar Testi" />}
    </div>
  );
}
